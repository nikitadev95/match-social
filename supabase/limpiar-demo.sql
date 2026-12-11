-- Limpieza previa al demo.
-- Borra solo lo generado por las pruebas de hoy y deja intacto el universo
-- de 100 registros. Ejecutar en SQL Editor -> Create new query -> Run.

-- Conversaciones y cierres de prueba
delete from public.certificados;
delete from public.resenas;
delete from public.matches where confirmado_at > now() - interval '1 day';
delete from public.prematch_preguntas;
delete from public.postulaciones;

-- Las solicitudes vuelven a estar abiertas
update public.casos set estado = 'abierto';

-- Perfiles de prueba creados con correos desechables
delete from public.profiles where dato_contacto like '%mailinator%';

-- Perfiles públicos sin historial
update public.profiles set estrellas_promedio = 0, certificados = 0;

-- Verificación
select
  (select count(*) from public.profiles) as perfiles,
  (select count(*) from public.casos) as casos,
  (select count(*) from public.postulaciones) as postulaciones,
  (select count(*) from public.matches) as matches_historial;
