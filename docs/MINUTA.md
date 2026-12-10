# Minuta rápida

Para leer sin pensar. De arriba hacia abajo.

## 1. Lo que ya está funcionando

- App publicada: **https://match-social.vercel.app**
- Repo público: **https://github.com/nikitadev95/match-social**
- Base de datos con 103 perfiles y 72 solicitudes reales.
- Los cuatro servicios de Supabase probados uno por uno:

| Servicio | Qué se probó | Resultado |
|---|---|---|
| Database | Leer perfiles y solicitudes con la vista de equidad | OK |
| Auth | Crear cuenta e iniciar sesión | OK |
| Storage | Subir una imagen y abrir su URL pública | OK |
| Realtime | Recibir un cambio de la tabla en vivo | OK |

- Registro completo: nombre, apellido, comuna, región, descripción, modo y horas.
- Flujo entero: postular → pregunta → match único → contacto → reseña → certificado.

## 2. Tus dudas de hoy, resueltas

**¿Qué opción del SQL Editor uso?**
`Create new query` es la correcta. `New snippet` también funciona. **No** uses `New log query` (eso es para registros del sistema).

**¿Le pongo nombre al query?**
Da lo mismo. Si quieres, `arreglo trigger`. No cambia nada.

**¿Puedo cerrar la ventana?**
Sí. Si viste `triggers restantes 0`, ya está listo. Cierra sin miedo.

## 3. Lo único que te queda

1. Enviar el proyecto con la URL y el repo de arriba.
2. Marcar la casilla "Lo construí durante el Día del Constructor".
3. Probar una vez el recorrido del demo (abajo).

## 4. Demo en 3 minutos

1. Clic en **Explorar (1 clic)**. Estás en Modo Colaborador, naranja.
2. Postula a una solicitud: 6 horas al mes.
3. En Pre-Match, escribe tu pregunta.
4. **Cambiar vista** → ahora eres la organización, celeste.
5. **Confirmar Match Único** → aparece el contacto.
6. Deja la reseña → sale el certificado con código único.
7. Cierra con: "Base de datos, Auth, Storage y Realtime de Supabase. La equidad se calcula sola".

## 5. Para después del evento

- Borrar el proyecto Vercel `ensayo-match` (está en pausa).
- Instalar Playwright en `harness-rapido` si se quiere usar ese chequeo.
- Pulir la lectura en voz alta.
- Escribir el README con capturas.
