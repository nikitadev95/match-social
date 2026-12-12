# Incidencias del Builder Day

Registro para revisar con calma después del evento. No se corrige en caliente.

| # | Momento | Qué pasó | Estado |
|---|---|---|---|
| 1 | Pre-evento | El proyecto de práctica de Supabase fue eliminado. El respaldo de código queda en `sarita-archivos/match-social-backup` (solo referencia, no se usó). | Cerrado |
| 2 | Pre-evento | Se creía que el repo `nikitadev95/ensayo-match-social` seguía público. Verificado: **no existe** en GitHub. | Cerrado |
| 3 | Pre-evento | El proyecto Vercel `ensayo-match` sigue creado pero está en **Paused**, por lo que no es visible públicamente. | Informativo (borrar cuando haya tiempo) |
| 4 | Ejecución | El conector MCP de Supabase no se pudo conectar desde la consola; se usó `.env` con URL y publishable key. | Workaround aceptado |
| 5 | Ejecución | `harness-rapido.mjs` falla con `ERR_MODULE_NOT_FOUND: playwright` porque la carpeta no tiene playwright instalado. Se usó el navegador integrado en su lugar. | Pendiente (instalar `playwright` en `harness-rapido`) |
| 6 | Diseño | El esquema original no separaba `nombre` y `apellido`; se agregaron columnas al esquema propio y al registro. | Resuelto |
| 7 | Prueba E2E (11-dic) | 2 fallas: "Mirar sin crear cuenta" no hace nada sin Supabase, y el match confirmado no muestra el contacto. Detalle en `docs/pruebas/2026-12-11-e2e/LEEME.md`. | Pendiente |
