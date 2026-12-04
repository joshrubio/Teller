# /shoutouts

Pedir, agendar y mantener swaps de shoutouts en LitRPG Toolkit para *Ledger of Domains*. Todo vive en `shoutouts/`.

## On invoke

1. Leer `shoutouts/state.md` (situación y pendientes) y `shoutouts/skill.md` (reglas, permisos y flujos). Cargar `shoutouts/mensajes.md` al redactar y `shoutouts/plataforma.md` al operar en Toolkit, Royal Road o Discord.
2. Ejecutar `python shoutouts/historial.py --resumen` y `python shoutouts/check-date.py --audit`.
3. **Antes de contactar a cualquier autor**, ejecutar `python shoutouts/historial.py "<autor>" "<obra>" <id>` y seguir su veredicto: primer contacto según el origen, recontacto con el mensaje corto que corresponda, o no escribir (pendiente, aceptado, rechazo con razón, descartado, esperar).
4. Cargar las herramientas de Claude in Chrome en una sola llamada de ToolSearch y seguir el flujo que corresponda: respuestas primero (Toolkit y Gmail), recontactos y primeros contactos después, y cambios de fecha si hacen falta.
5. En cada fecha agendada, confirmar con `check-date.py` que publicamos capítulo ese día. Los códigos de los swaps confirmados se pegan en la **nota de cabecera** (`PreAuthorNotes`) del capítulo del día, nunca en el pie (`plataforma.md`).
6. Citar al usuario lo que `skill.md` exige aprobar. Tras cada acción, registrar en `shoutouts/swaps.csv`.

Argumento opcional: `/shoutouts [n]` para preparar n solicitudes seguidas.

Al terminar la sesión, actualizar `shoutouts/state.md`.
