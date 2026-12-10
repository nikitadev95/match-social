-- Arregla el error "Database error saving new user" al registrarse.
-- Causa típica: un trigger viejo en auth.users que inserta en public.profiles
-- con columnas que ya no existen (típico de plantillas anteriores).
-- Ejecutar en SQL Editor -> Create a new snippet -> Run.

-- 1) Diagnóstico: ver los triggers sobre auth.users
select tgname as trigger, pg_get_triggerdef(oid) as definicion
from pg_trigger
where tgrelid = 'auth.users'::regclass
  and not tgisinternal;

-- 2) Eliminar los triggers personalizados de auth.users
do $$
declare
  t record;
begin
  for t in
    select tgname from pg_trigger
    where tgrelid = 'auth.users'::regclass and not tgisinternal
  loop
    execute format('drop trigger if exists %I on auth.users', t.tgname);
  end loop;
end $$;

-- 3) Verificar que no quedan triggers
select count(*) as triggers_restantes
from pg_trigger
where tgrelid = 'auth.users'::regclass
  and not tgisinternal;
