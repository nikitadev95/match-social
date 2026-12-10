# Match Social

> Talento que impulsa comunidades, experiencia que abre puertas.

Red de apoyo solidario: organizaciones comunitarias publican lo que necesitan y
personas con oficio postulan con una bolsa mensual de horas. Sin dinero de por medio.

**App:** https://match-social-eta.vercel.app

## Servicios de Supabase

- **Database** — perfiles, solicitudes, postulaciones, matches, reseñas y certificados.
- **Auth** — registro e inicio de sesión con nombre, apellido y modo de uso.
- **Storage** — bucket público `casos-media` para fotos de las solicitudes.
- **Realtime** — preguntas del Pre-Match, postulaciones y matches en vivo.

## Flujo

1. Perfil y solicitud
2. Interés mutuo (Pre-Match anónimo)
3. Preguntas cruzadas en vivo
4. Elección única, reseña y certificado digital verificable

## Correr

``bash
npm install
npm run dev
``

Variables en `.env`: `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.

## Base de datos

1. Abre Supabase → SQL Editor → Create a new snippet → pega `supabase/schema.sql` → Run.
2. Carga los datos:

``bash
npm run seed
``

El seed crea 70 organizaciones con su solicitud y 30 colaboradores (100 registros),
más un historial de matches que alimenta la equidad automática.
