# Minuta para presentar ahora

## Antes de salir (60 segundos)

1. Corre `supabase/limpiar-demo.sql` en SQL Editor → Create new query → Run. Deja el flujo desde cero.
2. Abre `https://match-social.vercel.app` en una pestaña nueva.
3. Confirma que arriba diga **ENTRAR** (si dice SALIR, cierra sesión).
4. Deja la app en **Busco Apoyo** (celeste).
5. Ten otra pestaña con `https://github.com/nikitadev95/match-social`.
6. Sube el brillo. Respira.

## Herramientas que usé (memoriza esta frase)

> "Construí con React y Vite, Tailwind para el diseño, y todo el backend sobre Supabase: base de datos Postgres con reglas de acceso, autenticación, almacenamiento de archivos y tiempo real. Está desplegado en Vercel desde un repositorio público en GitHub, y lo desarrollé con OpenCode como agente de IA."

| Herramienta | Para qué la usé |
|---|---|
| **Supabase Database** | 7 tablas con Postgres: personas, solicitudes, postulaciones, preguntas, matches, reseñas y certificados |
| **Supabase Auth** | Registro e inicio de sesión con nombre, apellido y modo de uso |
| **Supabase Storage** | Bucket `casos-media` para las fotos de cada solicitud |
| **Supabase Realtime** | La pregunta del Pre-Match aparece en vivo, sin recargar |
| **React 19 + Vite** | Base de la aplicación |
| **Tailwind CSS 4** | Sistema visual propio, sin plantilla |
| **Vercel** | Despliegue y dominio |
| **GitHub** | Repositorio público, 31 commits durante el evento |
| **OpenCode + IA** | Agente de desarrollo durante todo el sprint |
| **Atkinson Hyperlegible** | Tipografía pensada para dislexia y baja visión |

Si preguntan **"¿qué servicio de Supabase fue el más difícil?"**: Realtime, porque cada tabla necesita su propio canal para no caerse.

## Guion (3 minutos)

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
