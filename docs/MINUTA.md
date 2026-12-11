# Minuta para presentar ahora

## Antes de salir (60 segundos)

1. Corre `supabase/limpiar-demo.sql` en SQL Editor → Create new query → Run. Deja el flujo desde cero.
2. Abre `https://match-social.vercel.app` en una pestaña nueva.
3. Confirma que arriba diga **ENTRAR** (si dice SALIR, cierra sesión).
4. Deja la app en **Busco Apoyo** (celeste).
5. Ten otra pestaña con `https://github.com/nikitadev95/match-social`.
6. Sube el brillo. Respira.

---

# Cómo explicar las herramientas (sin ser programadora)

La idea que tienes que transmitir en una frase:

> **Supabase es el motor que guarda y mueve los datos de la app. Yo no lo programé desde cero: usé cuatro piezas que ya vienen armadas y las conecté a mi idea.**

Y por qué lo elegiste:

> **Me daba en un solo lugar las cuatro cosas que necesitaba: guardar datos, identificar personas, guardar fotos y actualizar en vivo. Armarlo por separado me habría tomado semanas.**

## Las cuatro piezas de Supabase

### 1. Base de datos (Database) — el archivador

**Qué es.** Un archivador con cajones. Cada cajón es una **tabla** y cada ficha dentro es una **fila**. En Match Social hay siete cajones: personas, solicitudes, postulaciones, preguntas, matches, reseñas y certificados.

**Dónde se ve en la app.** Cuando una organización publica "reparar el techo de la sede", se guarda una ficha en el cajón de solicitudes. Cuando tú filtras por Arquitectura, la app va al archivador y trae solo esas fichas. Y cuando ves "31 resultados", ese número viene del archivador, no está escrito a mano.

**Cómo lo dices en 10 segundos.**
> "Todo lo que aparece en pantalla vive en una base de datos. Si mañana alguien publica una necesidad, aparece aquí sin que yo toque el código."

**Si te preguntan "¿y si se cae?"** — Las reglas de acceso están en la misma base, así que aunque alguien manipule la página, no puede leer datos que no correspondan. En esta versión las dejé abiertas a propósito, porque el jurado necesita ver todo sin crear cuenta.

---

### 2. Autenticación (Auth) — el portero con la lista

**Qué es.** La persona que está en la puerta con una lista. Le dices quién eres, revisa, y decide si entras y como quién entras.

**Dónde se ve en la app.** El botón **ENTRAR**. Pides nombre, apellido, correo y clave. El portero te crea una ficha y desde ese momento la app sabe si eres una organización o una persona que ofrece su talento. Eso importa porque cambia todo: el color, lo que ves y lo que puedes hacer.

**Cómo lo dices en 10 segundos.**
> "El registro no es un adorno: define tu rol. Si eres organización, publicas. Si eres colaborador, postulas."

**Si te preguntan "¿por qué hay un botón de prueba?"** — Porque un jurado no va a crear una cuenta para entender la app. El botón lo mete con un perfil real ya existente, sin registro.

---

### 3. Almacenamiento (Storage) — el casillero de fotos

**Qué es.** Un casillero donde se guardan archivos pesados: fotos y videos. La base de datos guarda la **dirección** del casillero, no la foto completa.

**Dónde se ve en la app.** Cuando una organización publica una necesidad, puede adjuntar una foto del techo roto o de la sede. Esa foto va al casillero llamado `casos-media` y la tarjeta la muestra. Si la imagen falla, la app muestra un reemplazo: nunca queda un cuadro roto.

**Cómo lo dices en 10 segundos.**
> "Las fotos no viven dentro de la base de datos, viven en un casillero aparte. La base solo guarda dónde encontrarlas."

**Si te preguntan "¿por qué no todo en la base?"** — Porque las imágenes son pesadas y harían lenta la app. Separarlas es la práctica estándar.

---

### 4. Tiempo real (Realtime) — el timbre

**Qué es.** Un timbre que suena en la pantalla de la otra persona en el mismo instante en que algo cambia. Sin recargar, sin apretar "actualizar".

**Dónde se ve en la app.** En el Pre-Match. La organización escribe una pregunta y al colaborador le aparece sola, en vivo. También cuando se confirma el match: el contacto se libera para las dos partes al mismo tiempo.

**Cómo lo dices en 10 segundos.**
> "Si estuviera en dos computadores, la pregunta aparecería en la otra pantalla al instante. Es como un chat, pero dentro del flujo de la app."

**Si te preguntan "¿cuál fue el más difícil?"** — Este. Cada tabla necesita su propio canal; si los juntas, la conexión se cae. Lo aprendí a la mala.

---

## El recorrido de un clic (para que lo entiendas tú)

Cuando aprietas **POSTULAR**, pasan cuatro cosas en menos de un segundo:

1. **Auth** confirma quién eres y que tienes perfil de colaborador.
2. **La base de datos** escribe una ficha nueva: esta persona, esta solicitud, seis horas al mes.
3. **Realtime** avisa a la pantalla de la organización que llegó una postulación.
4. **Storage** no hace nada en ese momento, porque no subiste foto. Solo entra en juego al publicar una necesidad con imagen.

Eso es todo el misterio: cuatro piezas que se pasan la pelota.

---

## Glosario para no perderse

| Palabra | Qué significa en simple |
|---|---|
| **Tabla** | Un cajón del archivador donde se guardan fichas del mismo tipo |
| **Fila** | Una ficha dentro de ese cajón |
| **Bucket** | El casillero de archivos, como una carpeta en la nube |
| **RLS** | Las reglas de quién puede leer y escribir cada cajón |
| **Repositorio** | La carpeta pública del proyecto en GitHub, con todo el historial |
| **Commit** | Una foto del avance, con fecha y descripción |
| **Despliegue** | Publicar la app en internet para que cualquiera la abra |
| **Build** | El paso donde se arma la versión final antes de publicar |

---

## Las demás herramientas, en una línea cada una

| Herramienta | Para qué la usé |
|---|---|
| **React + Vite** | La base sobre la que se construye la pantalla; Vite la hace rápida |
| **Tailwind** | El sistema de diseño: colores, tamaños y espaciados |
| **Vercel** | Publica la app y le da la dirección web |
| **GitHub** | Guarda el proyecto y su historial, público para que se pueda revisar |
| **OpenCode + IA** | El agente con el que escribí el código durante el sprint |
| **Atkinson Hyperlegible** | Tipografía diseñada para personas con dislexia y baja visión |

## La frase completa de herramientas

> "Construí con React y Vite, Tailwind para el diseño, y todo el backend sobre Supabase: base de datos Postgres con reglas de acceso, autenticación, almacenamiento de archivos y tiempo real. Está desplegado en Vercel desde un repositorio público en GitHub, y lo desarrollé con OpenCode como agente de IA."

Si quieres sonar más humana y menos técnica:

> "La app tiene cuatro necesidades: guardar datos, saber quién entra, guardar fotos y actualizar en vivo. Supabase me daba las cuatro en un solo lugar, así que me concentré en el problema social y no en armar la infraestructura."

## Y si te preguntan algo que no sabes

> "No sé el detalle técnico de eso, pero sé qué hace y por qué lo elegí. Lo puedo revisar y te respondo después."

Eso es una respuesta profesional, no una derrota. Nadie espera que seas programadora.

---

# Guion del demo (3 minutos)

**0:00 — Entrada**
"En Chile sobra gente con talento y faltan manos que lo reciban. Match Social los conecta, sin dinero de por medio."

**0:20 — El muro**
Clic en **EXPLORAR 1 CLIC**. Quedas en Modo Colaborador, naranja.
"72 solicitudes reales. Cada una con su organización, comuna y fecha de cierre."

**0:45 — Postular**
Clic en **POSTULAR**. Escribe 6 en horas. Enviar.
"Me comprometo a seis horas al mes. La app evita prometer un año, porque esos compromisos se abandonan."

**1:10 — Pre-Match**
Escribe: "¿Puedes empezar esta semana?" y envía.
"El contacto está oculto. Cada lado hace una pregunta antes de decidir, y llega en vivo por Realtime."

**1:40 — El match**
Clic en **CAMBIAR VISTA**. Ahora eres la organización, celeste.
Clic en **CONFIRMAR MATCH ÚNICO**. Espera 3 segundos.
"La organización elige a una sola persona. El resto del talento queda libre para otra organización."

**2:10 — Cierre**
Reseña con 5 estrellas. **CERRAR Y EMITIR CERTIFICADO**.
"La reseña es obligatoria y el certificado tiene un código único verificable."

**2:35 — Frase final**
"Cuatro servicios de Supabase: base de datos, autenticación, almacenamiento y tiempo real. Y la equidad se calcula sola: quien ya recibió apoyo no vuelve a acaparar."

---

## Preguntas probables

**¿En qué se diferencia de LinkedIn?**
LinkedIn conecta empleo con sueldo. Match Social conecta horas solidarias con organizaciones que no pueden pagar asesoría, y devuelve un certificado verificable.

**¿Cómo evitan que alguien acapare?**
Dos frenos: la organización elige a un solo colaborador, y la equidad se calcula desde el historial de los últimos 30 días. Nadie la marca a mano.

**¿Cómo verifican que el trabajo se hizo?**
La organización deja una reseña obligatoria. Sin reseña no hay certificado.

**¿Cómo se sostiene?**
Hoy con colaboradores solidarios del área informática. Después, publicidad dirigida afinada con micro-encuestas voluntarias.

## Si algo falla

- **No carga el muro**: recarga. Si sigue, muestra las tarjetas y di "los datos vienen de Supabase en vivo".
- **No aparece el contacto**: espera 4 segundos, la pantalla se refresca sola.
- **"Ya existe una postulación"**: elige otra tarjeta.
- **Regla de oro**: nunca te quedes en silencio arreglando algo. Di "lo reviso después" y avanza.

## Datos para citar

- **8%** de desocupación nacional, unas 829.000 personas (INE).
- **22,4%** de desempleo juvenil (INE).
- **71,9%** de las micro y pequeñas empresas no usa software de gestión, pero **84,3%** usaría uno gratuito.
- **21%** de las personas de 60 años o más sabe usar ClaveÚnica.

## Pendientes después del evento

- Lectura en voz alta: pausada, el botón se retiró de la barra.
- Borrar el proyecto Vercel `ensayo-match` (en pausa).
- Instalar Playwright en `harness-rapido`.
- README con capturas.
