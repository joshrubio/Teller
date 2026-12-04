# Skill: shoutouts (LitRPG Toolkit y Discord)

Pedir, agendar y mantener swaps de shoutouts para *Ledger of Domains*, y mantener sincronizados el plan de posteo, la plataforma y Royal Road. **Versión 3.1 (2026-12-01).**

| Archivo | Para qué |
|---|---|
| [state.md](state.md) | Leer primero al retomar: situación, pendientes y protocolo |
| [swaps.csv](swaps.csv) | **Registro único** de contactos: una fila por solicitud, por fecha de vuelta, por DM y por autor descartado |
| [historial.py](historial.py) | Consulta el historial de un autor y da el veredicto antes de contactar |
| [check-date.py](check-date.py) | Valida fechas contra el calendario de publicación |
| [mensajes.md](mensajes.md) | Qué mensaje va en cada caso, modelos y reglas de estilo |
| [plataforma.md](plataforma.md) | Mecánica de Toolkit, Royal Road y Discord |
| [authors.md](authors.md) | Fichas de los 30 primeros autores contactados |
| [candidatos.md](candidatos.md) | Autores del pool aún sin contactar y por qué |
| `archive/` | Seguimiento, listas y borradores cerrados del 28 al 30 nov, calibración v0 a v2 |

## Cómo funciona un swap

Dos fechas, cada una en un calendario distinto:

| Fecha | Calendario | Quién publica | Quién la elige |
|---|---|---|---|
| **Ida** ("You asked X to shout your story on…") | El de **ellos** | Ellos pegan nuestro código en el capítulo de ese día | **Nosotros**, al pedir |
| **Vuelta** ("in return you'd shout their story on a day they pick") | El **nuestro** | **Nosotros** pegamos su código en el capítulo de ese día | **Ellos**, al aceptar |

El autor tiene 24 horas para responder. La fecha de vuelta la elige el otro autor entre los días que nuestro calendario de la plataforma muestra abiertos, que deben ser solo los días en que publicamos.

## Antes de contactar a nadie (regla obligatoria)

Antes de enviar una solicitud por Toolkit **o** un DM por Discord, ejecutar:

```
python shoutouts/historial.py "<autor>" "<obra>" <id de la obra>
```

El script busca en `swaps.csv` y da el veredicto. Si el autor no aparece, es un primer contacto y se sigue el flujo de su origen. Si aparece, manda su historial. En la plataforma, además, una obra marcada "Previously declined" cuenta como contactada aunque `swaps.csv` no lo diga: registrarla.

**Estados** (columna `estado` de `swaps.csv`):

| Estado | Qué significa |
|---|---|
| `Enviada` | Solicitud o DM sin respuesta aún |
| `Aceptada` | Hay swap. Una fila `ellos_nos_shoutean` y otra `nosotros_los_shoutearemos` |
| `Vencida` | Pasaron las 24 horas sin respuesta (motivo `24h`) |
| `Rechazada sin razon` | Rechazo sin motivo de fondo. Motivo `fecha_llena` (la plataforma cerró el día antes de que el autor decidiera) o `sin_texto` (rechazo explícito sin explicación) |
| `Rechazada con razon` | El autor explicó que no encaja (lectores, género). Motivo `razon`, con el texto en `nota` |
| `No contactar` | Descartado sin haberlo contactado: `filtro` (bloqueados por su calendario), `no_ai`, `usuario` (ya habló con él, o canceló el swap), `sin_capitulos` |
| `Entrante` | Nos pidió él a nosotros |

**Veredicto y acción:**

| Veredicto | Qué hacer | Mensaje |
|---|---|---|
| `NUEVO` | Primer contacto según el origen | Lista 1, 2 o 3 de `mensajes.md` |
| `PENDIENTE` | Esperar a que venza | Ninguno |
| `ACEPTADO` | No solicitar otro swap salvo orden expresa | Ninguno |
| `NO_SOLICITAR` | Rechazo con razón de fondo, o los cuatro contactos ya agotados | Ninguno |
| `NO_CONTACTAR` | Descartado (filtro, "No AI", ya habló con el usuario, sin capítulos) | Ninguno |
| `ESPERAR` | Aún no pasó la espera (2 días, 1 semana o 1 mes según el intento) | Ninguno todavía |
| `RECONTACTO` | Mirar su calendario, elegir otra fecha y enviar el mensaje corto que diga el script | `recontacto-vencida`, `-fecha-llena` o `-sin-razon` |

**Cuidados:**
- **Clasificar bien el rechazo al anotarlo.** "That date filled up with another swap" no es un rechazo del autor: es `Rechazada sin razon` con motivo `fecha_llena`. Un texto como "not a good fit for my readers" o "my readers skew toward X" es `Rechazada con razon` y cierra la puerta para siempre. Un rechazo sin texto es `sin_texto`: puede ser un no real, así que su recontacto se cita al usuario antes.
- **Una sola solicitud por autor aunque tenga varias obras**, porque los mensajes automatizados repetidos pueden ofender. El script avisa si el autor tiene más de una obra.
- **Cuatro contactos como máximo por autor** (el primero y tres recontactos, decisión del usuario del 2026-12-01). Esperas desde el intento anterior: 2 días antes del segundo, **1 semana** antes del tercero y **1 mes** antes del cuarto. El script lo calcula.
- **Un autor con swap aceptado no recibe más solicitudes** (Mistbind tiene dos por decisión del usuario).
- Los autores que declaran "No AI" o "human written" en su synopsis se saltan sin preguntar y se anotan como `No contactar`. Declarar IA como ayuda no cuenta.
- Antes de cada tanda, auditar el campo "by" del pool de Toolkit contra `swaps.csv` para que ningún autor repita.

## Origen del contacto (primer contacto)

| Lista | Origen | Dónde se pide | Mensaje |
|---|---|---|---|
| 1 | Solo Toolkit (pool ordenado por seguidores, sin contactar) | Plataforma | Texto vigente de `mensajes.md` |
| 2 | Kindred Quill (Discord) con ficha en Toolkit | Plataforma | Genérico de Kindred Quill |
| 3 | Kindred Quill sin ficha en Toolkit | DM de Discord | DM de `mensajes.md` |

Si el usuario pega el post de Discord de un autor ("solicítale también"), se pide por Toolkit con el genérico (lista 2). Si dice que un autor ya confirmó por Discord, no escribirle nada más y pedir la primera fecha abierta, citando el acuerdo si hace falta. Orden fijado el 30 nov: tier A de la lista 2, autores grandes de la lista 1, luego tiers B y C de la lista 2. Dentro de cada tier, de más a menos seguidores.

## Permisos acordados

- **Siempre pedir aprobación antes de:** enviar mensajes personalizados de la lista 1 (se citan y se aprueban en bloque), `recontacto-sin-razon`, cualquier mensaje fuera de los modelos, aceptar o rechazar solicitudes entrantes, cancelar un swap, "Ask them to move it", editar el calendario de la plataforma y escribir a autores que declaran "No AI".
- **Autorización permanente:** genérico de Kindred Quill (lista 2), DM de la lista 3 y, desde el 2026-12-01 (modelos aprobados), `recontacto-vencida` y `recontacto-fecha-llena`.
- **Sin preguntar, informando después:** mover **nuestra** fecha ("Move my date"), reprogramar capítulos en RR para que cuadre un swap, ejecutar `check-date.py` y `historial.py`.
- **Códigos de shout en RR:** el usuario ordenó el 2026-11-30 pegar los códigos de todos los swaps confirmados, uno por capítulo (método en `plataforma.md`). **Desde el 2026-12-01 van en la nota de CABECERA (`PreAuthorNotes`), nunca en el pie**: el pie es de la nota de autor (`launch/notas-autor.md`). Los 20 códigos ya pegados se movieron a la cabecera ese día. Los de swaps nuevos se pegan al revisar los confirmados. **Ancho moderado obligatorio** (regla del 2026-12-01): ningún código se pega a ancho completo, siempre con `max-width: 540px` centrado, según el paso 3 de `plataforma.md`. Un swap cerrado por Discord se registra en Toolkit como swap externo, sin mensaje.
- Nunca afirmar autoría en frases absolutas: el proyecto es asistido con IA.

## Flujo: primer contacto

1. `historial.py` (arriba). Si no es `NUEVO`, seguir su veredicto.
2. Ficha del candidato y su capítulo 1 (solo lista 1, para el detalle). Descartar hiatus.
3. Mirar su calendario y elegir la fecha de ida, la abierta más próxima que no hayamos usado con otro autor. `check-date.py <fecha>` para saber cuántos capítulos tendremos en vivo.
4. Comprobar en la página de la solicitud que "Ledger of Domains" no esté deshabilitada por un filtro.
5. Redactar según `mensajes.md` y, si hace falta, citar al usuario y esperar el sí.
6. Enviar (`plataforma.md`) y verificar en `/dashboard/shouts`.
7. **Registrar** una fila en `swaps.csv` (estado `Enviada`, `origen`, `canal`, `enviada`). Si es lista 1, añadir ficha a `authors.md` solo si aporta datos para responder.

## Flujo: respuestas

Revisar cada día `/dashboard/shouts`, `/dashboard/shouts/all` y Gmail (`from:litrpgtoolkit.com`).
- **Acepta y elige fecha de vuelta:** cambiar la fila a `Aceptada`, añadir la fila `nosotros_los_shoutearemos`, ejecutar `check-date.py --audit` (si ese día no publicamos, mover nuestra fecha), pegar su código en el capítulo (`plataforma.md`) y anotar el capítulo y el borrador en la nota.
- **Rechaza:** clasificar (con razón, sin razón con `fecha_llena` o `sin_texto`) y anotar `motivo`. Con razón, no volver a escribir.
- **Vence:** por eliminación (ya no está en "Waiting on them" ni en el historial) pasa a `Vencida`.
- **Solicitud entrante:** preguntar siempre al usuario antes de aceptar o rechazar. Registrar como `Entrante`.

## Flujo: recontacto

`python shoutouts/historial.py --recontactos` lista los autores a los que se puede volver a escribir y con qué modelo. Para cada uno: mirar su calendario, elegir una fecha abierta nueva (no la anterior si se llenó), `check-date.py`, enviar el modelo que corresponda, y anotar una fila nueva `Enviada` con `enviada` de hoy. Con `ESPERAR`, no tocar. En el tercer y cuarto contacto, cambiar "a few days ago" por "a while ago" en el modelo.

## Cambiar fechas, calendario y RR

Mover fechas, sincronizar el calendario de la plataforma, programar capítulos y pegar códigos: `plataforma.md`. En cada fecha agendada, confirmar con `check-date.py` que publicamos capítulo ese día.

## Registro

`swaps.csv`: `id, autor, obra, id_toolkit, direccion, fecha, estado, motivo, origen, canal, enviada, nota`. `direccion` es `ellos_nos_shoutean` (la solicitud, fecha de ida), `nosotros_los_shoutearemos` (la vuelta), `dm` (DM de Discord) o vacío (autor descartado). `origen` es `toolkit` o `kindred`; `canal` es `toolkit` o `discord`. `id_toolkit` es también el id de la obra en RR. Al terminar una sesión, actualizar `state.md`.

## Cambios

- **v3.1 (2026-12-01):** el código de shoutout pasa de la nota de pie a la nota de **cabecera** (`PreAuthorNotes`) del capítulo, y el pie queda para la nota de autor. Migrados y verificados los 20 capítulos con código (Cap13 a 23, 25, 33, 38, 45, 48, 49, 52, 53 y 58).
- **v3.0 (2026-12-01):** registro único con estados y motivo; script de historial obligatorio antes de contactar; mensajes cortos de recontacto; skill dividida en `skill.md`, `mensajes.md` y `plataforma.md`; seguimiento y listas cerrados movidos a `archive/`. Antes: calibración v0.1 a v2.0 en `archive/calibracion-skill-v0-v2.md`.
