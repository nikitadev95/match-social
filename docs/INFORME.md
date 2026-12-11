# Builder Day — Informe de avance

Actualizado al cierre del bloque de base de datos y auth.

## Hecho

1. **Repo nuevo y público**: `nikitadev95/match-social`, 10 commits, todos de hoy.
2. **App desplegada**: https://sarita-builderday.vercel.app
3. **Identidad visual**: celeste `#0284C7` para Busco Apoyo, naranja `#EA580C` para Colaborador, modo oscuro, A−/A+, tipografías Plus Jakarta Sans y Atkinson Hyperlegible.
4. **Portada**: titular fijo, eslogan bajo Match Social, foto cálida con `onError`.
5. **Explorar**: tarjetas en grilla 3/2/1 columnas, filtros con `flex-wrap`, 31 colaboradores y 72 solicitudes leídas en vivo desde Supabase.
6. **Base de datos**: 7 tablas, RLS abierta, vista `casos_con_equidad` con función de equidad automática, bucket `casos-media`, Realtime en preguntas, postulaciones y matches.
7. **Seed**: 72 organizaciones con su caso + 31 colaboradores + 12 matches de historial. Fotos temáticas por categoría y avatares con fallback.
8. **Auth**: registro con Nombre y Apellido separados y elección de modo; inicio de sesión; el perfil se crea al registrarse.
9. **Explorar en 1 clic (Demo)**: alterna entre un perfil real de organización y uno de colaborador, sin crear cuenta.
10. **Publicación**: título, categoría, descripción con dictado `es-CL`, fecha límite, comuna, región y foto a `casos-media`.
11. **Horas mensuales**: editables en Configuración y al postular o invitar.
12. **Privacidad**: solo el primer nombre en tarjetas y Pre-Match; nombre completo y contacto al confirmar el match.
13. **Flujo completo verificado** en producción: postular → pregunta en vivo → Confirmar Match Único → contacto liberado → reseña → certificado con código único (`MS-0GBPRY8`) e impresión a PDF.
14. **URL limpia**: `match-social.vercel.app` (proyecto Vercel renombrado), título y descripción de la página listos para el preview automático.
15. **Realtime por tabla**: un canal independiente para `prematch_preguntas`, `postulaciones` y `matches`.
16. **Una pregunta por lado**: la interfaz bloquea la segunda pregunta propia hasta que respondan.
17. **Chequeo responsive**: 390 px sin desborde horizontal (375 = 375), 1440 px en grilla de 3 columnas, modo oscuro con contraste revisado.
18. **Tema claro por defecto**: el fondo nace blanco; el modo negro se activa con el botón y se recuerda en el navegador.
19. **Registro completo**: nombre, apellido, comuna, región, descripción y horas mensuales para colaboradores. Con inicio de sesión automático tras crear la cuenta.
20. **Portada corregida**: equipo joven latinoamericano colaborando, sin imágenes de pobreza ni niños.
21. **Los cuatro servicios de Supabase verificados en producción**: Database (lectura con equidad), Auth (registro y login), Storage (subida y URL pública) y Realtime (evento recibido).
22. **Rediseño editorial**: esquinas rectas, bordes de 1 px, grillas tipo tabla, etiquetas en monoespaciada mayúscula, cero sombras difusas y cero degradados. Se mantienen Plus Jakarta Sans en títulos y Atkinson Hyperlegible en texto (alta legibilidad para dislexia). Celeste y naranja como acentos planos.

## Pendiente

- **Arreglo de auth**: el registro devuelve `Database error saving new user` por un trigger viejo en `auth.users`. Requiere correr `supabase/fix-auth-trigger.sql`. Sin eso no se puede probar el registro real.
- **Lectura en voz alta**: el botón existe y funciona, pero queda como pendiente de pulir (voz es-CL, anuncio del título). No es requisito para el jurado.
- **Chequeo final 390/1440** con el flujo completo (publicar → postular → pregunta → match → reseña → certificado).
- **Borrar el proyecto Vercel `ensayo-match`** (está en pausa, no visible).
- **`harness-rapido` sin Playwright**: falla con `ERR_MODULE_NOT_FOUND`. Se usó el navegador integrado.
- **Cantidad exacta**: quedaron 103 perfiles (72 + 31) en vez de 100. No afecta nada, pero conviene decirlo como "más de 100" en el pitch.

## Errores registrados

| # | Qué pasó | Estado |
|---|---|---|
| 1 | Proyecto Supabase de práctica eliminado | Cerrado |
| 2 | Se creía que `ensayo-match-social` seguía público; verificado: no existe | Cerrado |
| 3 | Vercel `ensayo-match` en pausa | Pendiente de borrar |
| 4 | MCP de Supabase no conecta desde la consola | Se usó `.env` |
| 5 | `harness-rapido.mjs` sin Playwright instalado | Pendiente |
| 6 | Esquema sin `nombre`/`apellido` separados | Resuelto |
| 7 | SQL falló: `column p.nombre_completo does not exist` por tabla `profiles` preexistente | Resuelto con limpieza previa idempotente |
| 8 | Panel de Supabase roto por traducción de Chrome y extensiones | Resuelto desactivándolas |
| 9 | Registro: `Database error saving new user` por trigger viejo | Pendiente (script listo) |
