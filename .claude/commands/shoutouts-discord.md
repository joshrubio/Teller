# /shoutouts-discord

Contactar por Discord a autores de swaps que **no tienen enlace de LitRPG Toolkit** (Kindred Quill, canal #swaps). Los que sí tienen ficha en la plataforma se piden por `/shoutouts`, nunca por DM. Todo vive en `shoutouts/`.

## On invoke

1. Leer `shoutouts/skill.md` (sección "Antes de contactar"), `shoutouts/mensajes.md` (DM de la lista 3 y mensajes de recontacto) y `shoutouts/plataforma.md` (sección Discord, con el método de envío).
2. Cargar Claude in Chrome (una sola llamada a ToolSearch con las herramientas de pestañas, navegación, `computer`, `find`, `javascript_tool`, `read_page`). Abrir una pestaña nueva y no reutilizar las del usuario.
3. **Antes de escribir a nadie:** `python shoutouts/historial.py "<autor de Discord>" "<obra>" <id RR>` y seguir su veredicto. Si ya consta (DM enviado, solicitud en Toolkit, rechazo, descartado), no se le escribe de nuevo salvo que el veredicto sea `RECONTACTO`. Comprobar además que su obra no esté en la plataforma (`https://litrpgtoolkit.com/dashboard/swaps/discover/<id RR>`; si está, se pide por `/shoutouts`). Saltar sin preguntar a quien diga "No AI" o "human written" y anotarlo como `No contactar`. No tocar a JJ, Silent Eclipse ni Parksy.
4. **Envío:** método de `plataforma.md` (abrir el DM, comprobar que está vacío, pegar con `paste` y `DataTransfer`, Enter). No pulsar "Añadir amigo".
5. **Mensaje:** el DM de la lista 3 de `mensajes.md`, con `{name}` acortado o "there". Autorización permanente del usuario (2026-11-29) solo con ese texto. Los recontactos por DM usan los modelos cortos de `mensajes.md` (variante de DM), aprobados el 2026-12-01. Cualquier otro mensaje, o una respuesta a lo que contesten, se cita al usuario antes.
6. **Registrar:** una fila en `shoutouts/swaps.csv` (`direccion` `dm`, `canal` `discord`, estado `Enviada`, `enviada` de hoy) y actualizar `shoutouts/state.md`.

## Respuestas

- Revisar la lista de chats privados de Discord (sin abrir conversaciones de autores no relacionados) y avisar al usuario de quién contestó.
- Si aceptan, cerrar la fecha en nuestro calendario (`https://litrpgtoolkit.com/swap/207754`) o acordar un día en el suyo, confirmar con `python shoutouts/check-date.py <fecha>` que publicamos ese día y registrarlo en `swaps.csv`.
- Aceptar o rechazar condiciones que no sean la fecha (mínimos de seguidores, formato de anuncio) se pregunta al usuario.
- Un DM sin respuesta no se da por vencido hasta que lo diga el usuario; al hacerlo, pasa a `Vencida` y rige la regla de cuatro contactos como máximo, con esperas de 2 días, 1 semana y 1 mes.
- Cómo leer las respuestas dentro de cada DM no está probado: hacerlo en la primera ocasión y documentarlo en `plataforma.md`.
