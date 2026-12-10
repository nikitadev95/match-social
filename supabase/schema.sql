-- ============================================================
-- Match Social · esquema para Supabase
-- Ejecutar en SQL Editor -> Create a new snippet -> Run
-- Es idempotente: se puede volver a correr sin errores.
-- ============================================================

create extension if not exists pgcrypto;

-- ---------------- LIMPIEZA PREVIA ----------------
-- El proyecto es nuevo y estas tablas no tienen datos que conservar.
-- Esto corrige restos de intentos anteriores con otra estructura.
drop view if exists public.casos_con_equidad;
drop table if exists public.certificados cascade;
drop table if exists public.resenas cascade;
drop table if exists public.matches cascade;
drop table if exists public.prematch_preguntas cascade;
drop table if exists public.postulaciones cascade;
drop table if exists public.casos cascade;
drop table if exists public.profiles cascade;

-- ---------------- PROFILES ----------------
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid unique references auth.users(id) on delete cascade,
  nombre_completo text not null,
  nombre text,
  apellido text,
  modo text not null default 'colaborador' check (modo in ('busco_apoyo','colaborador')),
  categoria_brinda text,
  bio text,
  comuna text,
  region text,
  areas_interes text[] default '{}',
  experiencia text,
  horas_mensuales integer default 10,
  metodo_contacto text default 'whatsapp',
  dato_contacto text,
  avatar_url text,
  estrellas_promedio numeric(2,1) default 0,
  certificados integer default 0,
  created_at timestamptz default now()
);

alter table public.profiles add column if not exists metodo_contacto text default 'whatsapp';
alter table public.profiles add column if not exists dato_contacto text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists nombre text;
alter table public.profiles add column if not exists apellido text;
alter table public.profiles add column if not exists nombre_completo text;
alter table public.profiles add column if not exists auth_id uuid;
alter table public.profiles add column if not exists modo text default 'colaborador';
alter table public.profiles add column if not exists categoria_brinda text;
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists comuna text;
alter table public.profiles add column if not exists region text;
alter table public.profiles add column if not exists areas_interes text[] default '{}';
alter table public.profiles add column if not exists experiencia text;
alter table public.profiles add column if not exists horas_mensuales integer default 10;
alter table public.profiles add column if not exists estrellas_promedio numeric(2,1) default 0;
alter table public.profiles add column if not exists certificados integer default 0;
alter table public.profiles add column if not exists created_at timestamptz default now();

-- ---------------- CASOS ----------------
create table if not exists public.casos (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.profiles(id) on delete cascade,
  titulo text not null,
  descripcion text not null,
  categoria text not null check (categoria in
    ('Arquitectura','Jurídico','Salud','Contabilidad','Comunicaciones',
     'Cultura / Arte y Patrimonio','Social')),
  fecha_limite date,
  ubicacion text,
  media_url text,
  estado text default 'abierto' check (estado in ('abierto','en_prematch','matcheado','cerrado')),
  created_at timestamptz default now()
);

-- ---------------- POSTULACIONES ----------------
create table if not exists public.postulaciones (
  id uuid primary key default gen_random_uuid(),
  caso_id uuid references public.casos(id) on delete cascade,
  profesional_id uuid references public.profiles(id) on delete cascade,
  horas_estimadas integer,
  estado text default 'pendiente' check (estado in ('pendiente','en_prematch','aceptado','rechazado')),
  created_at timestamptz default now(),
  unique (caso_id, profesional_id)
);

create unique index if not exists postulaciones_un_aceptado_por_caso
  on public.postulaciones (caso_id)
  where estado = 'aceptado';

-- ---------------- PRE-MATCH ----------------
create table if not exists public.prematch_preguntas (
  id uuid primary key default gen_random_uuid(),
  postulacion_id uuid references public.postulaciones(id) on delete cascade,
  remitente_id uuid references public.profiles(id) on delete cascade,
  pregunta text,
  respuesta text,
  created_at timestamptz default now()
);

-- ---------------- MATCHES ----------------
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  caso_id uuid references public.casos(id) on delete cascade,
  profesional_id uuid references public.profiles(id) on delete cascade,
  estado text default 'activo' check (estado in ('activo','finalizado')),
  confirmado_at timestamptz default now()
);

-- ---------------- RESEÑAS ----------------
create table if not exists public.resenas (
  id uuid primary key default gen_random_uuid(),
  match_id uuid references public.matches(id) on delete cascade,
  organizacion_id uuid references public.profiles(id) on delete cascade,
  profesional_id uuid references public.profiles(id) on delete cascade,
  estrellas integer check (estrellas between 1 and 5),
  etiquetas text[],
  comentario text,
  created_at timestamptz default now()
);

-- ---------------- CERTIFICADOS ----------------
create table if not exists public.certificados (
  id uuid primary key default gen_random_uuid(),
  profesional_id uuid references public.profiles(id) on delete cascade,
  match_id uuid references public.matches(id) on delete cascade,
  hash_verificable text unique,
  generado_at timestamptz default now()
);

-- ============ EQUIDAD AUTOMÁTICA (calculada, no manual) ============
create or replace function public.org_apoyo_reciente(p_org uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1
    from public.matches m
    join public.casos c on c.id = m.caso_id
    where c.org_id = p_org
      and m.confirmado_at > now() - interval '30 days'
  );
$$;

create or replace view public.casos_con_equidad as
select
  c.*,
  p.nombre_completo as org_nombre,
  p.comuna as org_comuna,
  p.region as org_region,
  public.org_apoyo_reciente(c.org_id) as apoyo_reciente
from public.casos c
join public.profiles p on p.id = c.org_id;

-- ============ RLS (abierta para el evento) ============
alter table public.profiles enable row level security;
alter table public.casos enable row level security;
alter table public.postulaciones enable row level security;
alter table public.prematch_preguntas enable row level security;
alter table public.matches enable row level security;
alter table public.resenas enable row level security;
alter table public.certificados enable row level security;

do $$
declare
  t text;
begin
  foreach t in array array['profiles','casos','postulaciones','prematch_preguntas',
                            'matches','resenas','certificados']
  loop
    execute format('drop policy if exists "lectura publica" on public.%I', t);
    execute format('drop policy if exists "insert demo" on public.%I', t);
    execute format('drop policy if exists "update demo" on public.%I', t);
    execute format('create policy "lectura publica" on public.%I for select using (true)', t);
    execute format('create policy "insert demo" on public.%I for insert with check (true)', t);
    execute format('create policy "update demo" on public.%I for update using (true)', t);
  end loop;
end $$;

grant select, insert, update on public.profiles, public.casos, public.postulaciones,
  public.prematch_preguntas, public.matches, public.resenas, public.certificados
  to anon, authenticated;
grant select on public.casos_con_equidad to anon, authenticated;
grant execute on function public.org_apoyo_reciente(uuid) to anon, authenticated;

-- ============ STORAGE ============
insert into storage.buckets (id, name, public) values ('casos-media','casos-media', true)
  on conflict (id) do update set public = true;

drop policy if exists "storage lectura publica" on storage.objects;
drop policy if exists "storage subida demo" on storage.objects;
create policy "storage lectura publica" on storage.objects
  for select using (bucket_id = 'casos-media');
create policy "storage subida demo" on storage.objects
  for insert with check (bucket_id = 'casos-media');

-- ============ REALTIME ============
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public'
      and tablename = 'prematch_preguntas'
  ) then
    alter publication supabase_realtime add table public.prematch_preguntas;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public'
      and tablename = 'postulaciones'
  ) then
    alter publication supabase_realtime add table public.postulaciones;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public'
      and tablename = 'matches'
  ) then
    alter publication supabase_realtime add table public.matches;
  end if;
end $$;
