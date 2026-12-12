# Prueba de punta a punta (E2E) — 11 de diciembre de 2026

Prueba de la app web MatchSocial usada como lo haría una persona real: abrir la página, navegar, iniciar sesión, postular, conversar en Pre-Match, confirmar el match, reseñar y obtener el certificado.

- Quién la pidió: Sarita (nikitadev95)
- Quién la hizo: Devin — sesión https://app.devin.ai/sessions/e5190b7bcea849c895fc5879d7c06fe4
- Código probado: rama `master`, último commit `3b08222`

## Resultado en una frase

Casi todo funciona. Se encontraron **2 fallas** y **1 detalle menor** (abajo). Nada se corrigió todavía.

## Fallas encontradas (pendientes)

| # | Qué pasa | Dónde está en el código | Estado |
|---|---|---|---|
| 1 | Sin Supabase conectado, el botón **"Mirar sin crear cuenta"** no hace nada: la ventana de inicio de sesión queda abierta y no aparece ningún mensaje. | `src/App.jsx`, función `activarDemo()`: si no hay Supabase, sale sin avisar (`if (!supabase \|\| cargandoDemo) return`). | Pendiente |
| 2 | Al confirmar el match aparece el aviso "Match confirmado · contacto liberado para ambas partes", pero la tarjeta solo muestra **nombres y comuna**. No muestra el método ni el dato de contacto, aunque el texto de la página promete que se liberan. | `src/components/PreMatch.jsx`, líneas 423-433 (tarjeta `contacto-card`). | Pendiente |
| 3 (menor) | Después de confirmar y cerrar el match, la lista de conversaciones sigue diciendo `en_prematch`. Puede deberse a que el backend falso no tiene actualizaciones en vivo; falta confirmarlo con Supabase real. | `src/components/PreMatch.jsx` (lista de conversaciones). | Por confirmar |

## Qué funcionó

**Sin backend (usando los datos de ejemplo de `src/data.js`):**
- Carga inicial, encabezado y cambio entre "Busco Apoyo" y "Quiero Colaborar".
- 8 personas y 9 casos en la lista; el filtro "Salud" muestra 2.
- "Postular" sin sesión abre la ventana de inicio de sesión.
- Iniciar sesión sin Supabase muestra un error claro.
- Páginas "Qué es" y "Cómo funciona"; Pre-Match y Configuración sin sesión.
- Modo oscuro, botones A+ / A− y ventana de reglas de convivencia.

**Con un backend falso que imita a Supabase** (no había claves de Supabase disponibles):
- Casos cargados desde el backend, cifras en vivo y mensaje de clave incorrecta ("Correo o clave incorrectos").
- Colaboradora (Sofía) inicia sesión, postula a un caso y llega a Pre-Match.
- Envía una pregunta en Pre-Match.
- Guarda cambios de su perfil en Configuración (horas 8 → 10).
- Organización (Junta de Vecinos Los Cipreses) inicia sesión, confirma el match, deja reseña de 5 estrellas y se emite el certificado `MS-1AZ68DX`.

## Qué NO se probó

- Supabase real: crear cuenta, confirmar correo, permisos (RLS) y actualizaciones en vivo.
- Subir archivos a `casos-media`.
- Imprimir el certificado a PDF.
- La versión publicada en Vercel.
- Apps de escritorio o celular: el proyecto es solo web.

## Contenido de esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `LEEME.md` | Este informe. |
| `grabacion.mp4` | Video de la prueba completa, con marcas de qué pasó y qué falló. |
| `anotaciones-grabacion.json` | Lista de cada prueba del video y su resultado (pasó / falló). |
| `capturas/` | 28 capturas en orden. Las más útiles: `21` perfil guardado, `25` aviso de match confirmado, `26` reseña, `27` certificado emitido. |
| `backend-falso.py` | El backend falso que imita a Supabase, para repetir la prueba sin claves. |

## Cómo repetir la prueba

1. En la carpeta del proyecto: `npm install` y luego `npm run dev`. Abrir http://127.0.0.1:5173
2. Sin archivo `.env`, la app usa los datos de ejemplo (sirve para la primera parte).
3. Para la parte con backend falso:
   - Crear `.env.local` con `VITE_SUPABASE_URL=https://mock-supabase.example.com` y una `VITE_SUPABASE_ANON_KEY` cualquiera de más de 20 caracteres.
   - Abrir Chrome con depuración remota en el puerto 29229, instalar `pip install playwright` y ejecutar `python3 backend-falso.py`.
   - Usuarios de prueba (clave `demo123`): `colab@demo.cl` (colaboradora) y `org@demo.cl` (organización).
   - Al terminar, borrar `.env.local` para no confundirlo con el Supabase real.

## Resumen de la conversación

1. Se pidió una prueba de punta a punta de la app y un informe.
2. Devin levantó la app, la probó sin backend y luego con un backend falso (no había claves de Supabase).
3. Se grabó todo en video y se entregó el informe en el chat.
4. Devin preguntó si corregir las fallas; queda pendiente la decisión.
5. Sarita pidió guardar todo en una carpeta de pruebas del proyecto para poder cerrar el chat: es esta carpeta.
