# Minuta del demo

Léela una vez en voz alta. Después solo sigue los números.

## Estado en una mirada

- App: **https://match-social.vercel.app**
- Repo: **https://github.com/nikitadev95/match-social**
- 103 personas y 72 solicitudes reales en la base de datos.
- Cuatro servicios de Supabase probados: Database, Auth, Storage y Realtime.
- Fondo blanco por defecto; el modo negro se activa con el botón de la luna.
- Busco Apoyo en celeste. Colaborador en naranja.

## Antes de presentar (2 minutos)

1. Abre la app en una pestaña nueva y déjala en **Busco Apoyo**.
2. Verifica que arriba se lea "Entrar" (si dice "Salir", cierra sesión).
3. Ten abierta otra pestaña con el repo en GitHub.
4. Sube el brillo de la pantalla.
5. Respira. Todo lo que vas a mostrar ya funciona.
6. Si vas a ensayar dos veces seguidas, postula a una **tarjeta distinta** cada vez: la app no permite dos postulaciones de la misma persona al mismo caso.

## Guion del demo (3 minutos)

**0:00 — La frase de entrada**
"En Chile sobran personas con talento y faltan manos que lo reciban. Match Social los conecta, sin dinero de por medio."

**0:20 — El muro**
Clic en **Explorar (1 clic)**.
"Estoy en Modo Colaborador: 72 solicitudes reales, cada una con su organización, su comuna y su fecha de cierre."
Pasa el mouse por 2 tarjetas y muestra un filtro ("Arquitectura", por ejemplo).

**0:45 — Postular**
Clic en **Postular** en cualquier tarjeta. Escribe 6 en horas.
"Me comprometo a seis horas al mes. La app evita prometer un año completo, porque esos compromisos se abandonan."

**1:10 — Pre-Match**
Escribe una pregunta: "¿Podrías partir la próxima semana con dos visitas?"
"El contacto está oculto. Cada lado hace una pregunta antes de decidir. Esto llega en vivo por Realtime."

**1:40 — El match**
Clic en **Cambiar vista**. Ahora eres la organización (celeste).
Clic en **Confirmar Match Único**.
"La organización elige a una sola persona. El resto del talento queda libre para otra organización."
Espera dos segundos: aparece el nombre completo y el contacto.

**2:10 — El cierre**
Deja la reseña con 5 estrellas y un comentario corto. Clic en **Cerrar y emitir certificado**.
"La reseña es obligatoria. Se actualiza el perfil público y se emite un certificado con código único, verificable."
Muestra el código en pantalla.

**2:35 — La frase final**
"Base de datos, autenticación, almacenamiento y tiempo real sobre Supabase. La equidad se calcula sola: quien ya recibió apoyo no vuelve a acaparar. Match Social convierte experiencia dispersa en comunidad organizada."

## Si algo falla

- **No carga el muro**: recarga la página. Si sigue, muestra las tarjetas igual y di "los datos vienen de Supabase en vivo".
- **No aparece el contacto al confirmar**: espera 4 segundos (la pantalla se refresca sola). Si no, cambia de vista y vuelve.
- **Se cae el navegador**: ten una captura de pantalla del flujo completo. Sigue hablando con ella.
- **Regla de oro**: nunca te quedes en silencio arreglando algo. Di "esto lo reviso después" y avanza.

## Preguntas probables

**"¿En qué se diferencia de LinkedIn?"**
LinkedIn conecta empleo con sueldo. Match Social conecta horas solidarias con organizaciones que no pueden pagar asesoría, y devuelve un certificado verificable.

**"¿Cómo evitan que alguien acapare?"**
Hay dos frenos: la organización elige a un solo colaborador, y la equidad se calcula desde el historial de matches de los últimos 30 días. Nadie la marca a mano.

**"¿Cómo verifican que el trabajo se hizo?"**
La organización deja una reseña obligatoria con estrellas y etiquetas. Sin reseña no hay certificado.

**"¿Cómo se sostiene?"**
En esta etapa, con colaboradores solidarios del área informática. Más adelante, publicidad dirigida afinada con micro-encuestas voluntarias.

## Datos para el pitch (cifras reales, citar la fuente)

- **8%** de desocupación nacional, unas 829.000 personas (INE).
- **22,4%** de desempleo juvenil (INE).
- **71,9%** de las micro y pequeñas empresas no usa software de gestión, pero **84,3%** usaría uno gratuito (Encuesta de Microemprendimiento).
- **7,5%** de las personas de 60 años o más usa Internet de forma intensiva, y **21%** sabe usar ClaveÚnica.

## Para después

- **Lectura en voz alta: pausada.** El botón se retiró de la barra para no ofrecer algo que no funciona bien. El código queda en `App.jsx` (`leerSeccion`) para retomarlo.
- **Botones A− / A+**: auditados y funcionando (mueven el tamaño base entre 15 y 18 px).
- Borrar el proyecto Vercel `ensayo-match` (en pausa).
- Instalar Playwright en `harness-rapido` si se quiere usar ese chequeo.
- README con capturas.

## 6. Antes de presentar: limpiar el demo

Mis pruebas dejaron postulaciones, reseñas y certificados de ejemplo. Para que el jurado vea el flujo desde cero, corre `supabase/limpiar-demo.sql` en el SQL Editor justo antes de presentar. Deja intactos los 100 registros y el historial de equidad.
