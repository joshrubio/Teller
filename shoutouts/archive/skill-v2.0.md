# Skill: shoutouts (LitRPG Toolkit)

Pedir, agendar y mantener swaps de shoutouts para *Ledger of Domains* en LitRPG Toolkit, con el navegador del usuario (Claude in Chrome), y mantener sincronizados nuestro plan de posteo, la plataforma y Royal Road.

Archivos de esta carpeta: [state.md](state.md) (retomar sesión) · [README.md](README.md) · [tracker.md](tracker.md) (solicitudes y candidatos) · [authors.md](authors.md) (ficha de cada autor) · [swaps.csv](swaps.csv) (fechas agendadas, lo lee el script) · [check-date.py](check-date.py) (validador de fechas).

URL de descubrimiento: https://litrpgtoolkit.com/dashboard/swaps/discover?story=207754
Nuestra ficha en la plataforma: `/dashboard/shouts/story/207754` · ajustes de calendario: `/dashboard/shouts/story/207754/settings` · guía oficial: `/dashboard/shouts/guide`.

**Estado de calibración:** v2.0 (ver "Registro de calibración").

## Cómo funciona un swap (leído en la guía oficial, 2026-11-28)

Hay dos fechas y cada una vive en un calendario distinto. No confundirlas:

| Fecha | En qué calendario | Quién publica el shout | Quién la elige |
|---|---|---|---|
| **Ida** ("You asked X to shout your story on Fri, Jan 1") | El de **ellos** | Ellos pegan nuestro código en el capítulo que publican ese día | **Nosotros**, al pedir |
| **Vuelta** ("in return you'd shout their story on a day they pick") | El **nuestro** | **Nosotros** pegamos el código de ellos en el capítulo que publicamos ese día | **Ellos**, al aceptar |

Consecuencias:
- La fecha de ida la elegimos entre los días abiertos de su calendario. Hay que mirar que en esa fecha nuestra obra tenga capítulos en vivo para recibir lectores (siempre los hay, pero citarlo en el seguimiento).
- La fecha de vuelta **la elige el otro autor en nuestro calendario de la plataforma**. Por eso nuestro calendario de la plataforma debe mostrar como abiertos **solo los días en que de verdad publicamos** (ver "Sincronizar el calendario"). Si un socio elige un día sin capítulo, no tenemos dónde pegar su código y el shout cuenta como no encontrado, y varios fallos bloquean la cuenta.
- La plataforma lee el capítulo del día reservado y busca el enlace a la otra obra (revisa a los 1, 2, 3, 5 y 7 días). Un capítulo en acceso anticipado de pago no se puede leer.
- Respuesta del autor: 24 horas.

## Permisos acordados con el usuario

- **Siempre pedir aprobación antes de:** enviar una solicitud o un mensaje a un autor, aceptar o rechazar una solicitud entrante, cancelar un swap, usar "Ask them to move it".
- **Se puede hacer sin preguntar, informando después:** mover **nuestra** fecha ("Move my date") o reprogramar capítulos en RR cuando haga falta para que cada swap caiga en un día en que publicamos, y ejecutar `check-date.py`. El resultado se resume al usuario con lo cambiado.
- **Editar el calendario de la plataforma** (días de posteo, días cerrados, "Shouts this day"): es un cambio de ajustes de cuenta, se propone y se hace con el sí del usuario.
- Nunca pegar códigos de shout en capítulos de RR sin que el usuario lo ordene.
- **Autores que declaran "No AI"** (o rechazan la IA: "human written", "not AI") en su synopsis: **saltarlos sin preguntar** (decisión del usuario del 2026-11-28) y anotarlos como saltados en el tracker. Que declaren usar IA solo como ayuda no cuenta como "No AI". Nuestro proyecto es asistido con IA; nunca afirmar autoría en frases absolutas.
- **Tandas autorizadas:** el 2026-11-28 el usuario autorizó enviar una tanda entera de solicitudes sin aprobar cada mensaje, con el criterio de prudencia de Claude. Las reglas de estilo siguen aplicando. Salvo autorización expresa, volver a citar y esperar el sí.

## Reglas del mensaje

- **Una sola solicitud por autor, aunque tenga varias obras** (regla del usuario del 2026-11-30: los mensajes automatizados repetidos pueden ofender). Antes de cada tanda, auditar: leer el campo "by" de todo el pool de Toolkit (`/dashboard/swaps/discover?sort=followers&page=1..7`) y comprobar que ninguna obra pendiente comparte autor con otra ya contactada o ya en la tanda. Si un autor tiene dos obras, se pide solo la más grande. Auditoría del 30 nov: 53 autores contactados, ninguno repetido; quedan sin pedir otras obras de rhealey101, SamanthaKnight y DyingBug por esta regla.
- **Nunca enviar sin aprobación.** Citar el mensaje en el chat y esperar el sí. Si el usuario corrige, aplicar sus correcciones literalmente y reflejarlas aquí.
- Firmar como **Josh** (así se llama a sí mismo), no "J.D Rubio". Mensajes en inglés.
- **Tono natural y casual**, de persona a persona. Saludar con "Hey" y el nombre **acortado** del autor (nunca el nick completo): TRanger pasa a "Ranger". Si el nick no se acorta con naturalidad, "Hey there".
- Términos de la plataforma: la descripción de la obra es la **synopsis**, no "blurb".
- **Citar un detalle granular, nunca un resumen.** Una escena, un personaje o un gesto concreto, con el título de la obra en la misma frase. Prohibido resumir la sinopsis o el capítulo, y prohibido decir qué parte se leyó. **El comentario cabe en una sola frase corta** (unas 20 palabras). Si hace falta contexto para entenderlo, el detalle es demasiado grande: elegir otro más pequeño.
- **Cada mensaje se piensa desde cero, no se rellena una plantilla.** Antes de escribir, preguntarse qué le diría de verdad una persona a ese autor sobre ese detalle y qué quiere saber o sintió. Está prohibido repetir los mismos moldes de frase de un mensaje a otro: abrir, reaccionar, presentarse y cerrar deben variar en estructura y palabras.
- **La reacción es una sola y debe ser creíble.** No reaccionar siempre con risa. Reacciones posibles: curiosidad por lo que pasa después, un detalle que suena real o muy específico, ternura por un personaje, que un giro fue ingenioso, que algo dio un poco de miedo o de pena, una pregunta breve. "Me hizo reír" solo si de verdad es una escena cómica y como mucho una vez cada cuatro mensajes. Revisar la lista de "Reacciones ya usadas" abajo antes de elegir.
- **Abrir el detalle con una frase de cortesía** que explique por qué miramos su obra, y que varíe de un mensaje a otro. Ideas del usuario: "me tomé un tiempo para leer tu obra" porque "me importa la calidad de las obras con las que hago swaps"; o "he estado revisando obras para hacer swaps y la tuya me llamó la atención". Variar la redacción y alternar los enfoques (cuidado con la calidad, curiosidad por su obra, haber visto muchas y destacar la suya). Solo afirmar lo cierto: se leyeron la synopsis y parte del capítulo 1, así que "me tomé un tiempo para leer" vale, pero nunca "la leí entera". Conservar siempre esta cordialidad.
- **Debe sonar a persona, no a texto pulido.** Leerlo en voz alta antes de citarlo: si suena a anuncio o a lista de frases correctas, reescribir. Hablar como se habla: contracciones, frases cortas, algún "funny enough" o "honestly" cuando salga natural. No apilar frases perfectas una tras otra.
- **Usar saltos de línea** (la caja de texto los permite): una línea para el saludo, un párrafo corto para el detalle y la conexión, otro para quién soy, y una línea final para la pregunta de la fecha. Los saltos cuentan como caracteres.
- **Poner cada idea junto a lo que la origina.** Un dato que conecta con un personaje (como Oliver con Olivia) va pegado al comentario sobre ese personaje, nunca añadido al final del mensaje como un apéndice.
- **Buscar un punto de conexión real** entre su obra y la nuestra (un nombre parecido, un rasgo de personaje, un tema) y mencionarlo si es auténtico, en una frase. Es lo que más humaniza el mensaje. Ejemplo de datos propios útiles: Oliver Webb, protagonista de *Ledger of Domains*, destaca por su ojo para los detalles y la observación técnica. Nunca inventar una conexión.
- Cuidar los pronombres del protagonista: si la synopsis no confirma el género, usar construcciones neutras.
- Los otros elementos del mensaje (presentación, backlog, fecha, colaboración futura) también varían de redacción entre autores. Mantener los hechos, cambiar la forma. Mensaje total corto, ideal por debajo de **450 caracteres**.
- **Los saltos de línea cuentan doble** en el límite de 500 (el servidor los cuenta como \r\n). Comprobar con `msg.replace(/\n/g,'\r\n').length` y mantenerlo por debajo de 495. Un mensaje de 496 con 6 saltos fue rechazado ("Message is too long").
- Menos de **500 caracteres** (el cuadro lo limita, pero el script se salta el límite: contar siempre).
- Sin em dash (—). Evitar dos puntos y paréntesis en el texto.
- Leer de verdad antes de elogiar: synopsis completa y parte del capítulo 1.
- Estas reglas valen para cada mensaje escrito a nombre del usuario.

## Historias de usuario (ponerse en sus zapatos)

### El autor que recibe la solicitud
Autor de Royal Road con una obra en curso. Recibe solicitudes de desconocidos por email y en la plataforma, y tiene 24 horas para contestar. Abre el mensaje, lo lee en diez segundos y decide.
- **Quiere:** una persona real detrás, que alguien miró su obra de verdad, un socio fiable (capítulos, ritmo, que no desaparecerá) y una fecha que le encaje. Un sí fácil.
- **Le suena bien:** una reacción concreta a algo suyo dicha como la diría un lector; frases cortas; fecha clara; puerta abierta sin presión.
- **Le suena mal:** halagos genéricos, resúmenes de su propia obra, jerga de marketing, listas de méritos, demasiado entusiasmo, promesas que no puede comprobar, mensajes largos, parecer plantilla enviada a cien autores.
- **Decide con:** género y público compatibles, tamaño parecido o mayor, fecha libre y sensación de buen socio.

### El autor que solicita (Josh)
Escribe en inglés como segunda lengua, tono casual, se presenta como Josh. Acaba de lanzar *Ledger of Domains* en Royal Road (27 nov 2026): pocos capítulos en vivo, pocos seguidores y casi sin reseñas, pero backlog enorme (libros 1 y 2 completos, libro 3 escrito hasta el Cap186 y a falta del epílogo). Quiere una colaboración a largo plazo, no un favor suelto.
- **Es propio:** una reacción personal a un detalle concreto; el nombre de su obra y el género; que está terminando el libro 3 de una trilogía y por eso tiene backlog; la fecha que pide; volver a pedir slots; humor discreto y calidez.
- **No es propio:** resumir la obra del otro; decir qué parte leyó; halagar la prosa en abstracto; presumir cifras que no tiene; hablar de la mecánica de la plataforma; prometer reseñas, follows u otros favores; declararse fan de toda la vida; frases absolutas de autoría ("I wrote every word") mientras no decida cómo declarar el uso de IA (pendiente en la estrategia); sonar a anuncio o pitch.
- **Frase clave:** un lector curioso que encontró algo que le hizo gracia en tu obra y propone ayudarse.

## Flujo: pedir un swap

1. **Lista.** Abrir la URL de descubrimiento y pulsar **Most followers**. Extraer con JS las tarjetas: `a[href*="/dashboard/swaps/discover/"]` con título, autor, seguidores, estado y días. El orden por seguidores quita `?story=207754`, es normal.
2. **Ficha del candidato.** `/dashboard/swaps/discover/<id>`. Leer synopsis, géneros, tags, seguidores y valoración.
3. **Hiatus.** Si la plataforma dice hiatus, o si la obra publica poco, confirmar en Royal Road: la ficha muestra HIATUS y `window.chapters.slice(-1)` da el último capítulo con fecha. Si se confirma, descartar y pasar al siguiente.
4. **Su obra en RR.** "View on Royal Road" (`https://www.royalroad.com/fiction/<id>`), en pestaña nueva. Primer capítulo: enlace "Start Reading" o primera fila de `#chapters`. Leer `document.querySelector('.chapter-content').innerText` los primeros ~3.500 caracteres, por trozos con `slice` (cada llamada se trunca hacia 1.200). Elegir **un** detalle. Cerrar la pestaña.
5. **Volver a la ficha del swap** (misma pestaña de la plataforma).
6. **Fecha de ida.** El calendario muestra un mes; cada día es `button[title="AAAA-MM-DD"]`. Estados: sin `disabled` y con clase `border-accent/30 ... text-accent` = **abierto**; `border-warning` con BOOKED = ya confirmado con otro; `border-negative` (rojo) = bloqueado por el autor; gris `disabled` = no publica. Mes siguiente: `button[aria-label="Next month"]` (anterior `"Previous month"`). Elegir la **fecha abierta más próxima** que no tengamos ya reservada en [swaps.csv](swaps.csv).
   - Ventana del plan: **4 al 24 dic 2026** (el primer shoutout entrante es el 4 dic). Elegir la fecha abierta **más próxima dentro de la ventana**, aunque haya días abiertos antes (el autor tarda hasta 24 horas en responder y antes del 4 dic hay pocos capítulos en vivo). Si no hay ninguna dentro de la ventana, la más próxima después, anotándolo.
   - Al cambiar de mes, contar bien los clics: el calendario recuerda el mes en que quedó. Comprobar con `title` de las celdas antes de pulsar un día.
   - Ejecutar `python shoutouts/check-date.py <fecha>` y apuntar cuántos capítulos tendremos en vivo ese día.
   - Preferir una fecha que **no hayamos usado ya con otro autor**, para repartir las apariciones por la ventana. Si la única abierta ya la usamos, se acepta.
   - Marcar con `document.querySelector('button[title="2026-12-28"]').click()`. Debajo aparece "Selected: …".
7. **Nuestra obra.** Radio `input[name=requester_calendar_id]` (Ledger of Domains), `.click()`.
8. **Mensaje.** Textarea (`maxLength` 500). Por script, con el setter nativo: `Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,msg); ta.dispatchEvent(new Event('input',{bubbles:true}))`.
9. **Citar el mensaje al usuario y esperar aprobación.** Indicar autor, seguidores, fecha, por qué esa fecha y qué capítulo nuestro cae ese día.
10. **Con el sí:** pulsar **Send request** con `find` y `click` por ref (el clic desde JS no envió el formulario) y comprobar "Request sent", mejor leyendo `/dashboard/shouts` y su lista de "You asked".
11. **Registrar:** [tracker.md](tracker.md), [swaps.csv](swaps.csv) y la ficha en [authors.md](authors.md) (se crea al preparar la solicitud y se actualiza con la respuesta).
12. Siguiente candidato.

## Flujo: cuando el autor responde

- **Acepta y elige la fecha de vuelta** (día de nuestro calendario): ejecutar `python shoutouts/check-date.py --audit`. Si ese día publicamos, anotar el capítulo (ej. Cap52) en [swaps.csv](swaps.csv) como `nosotros_los_shoutearemos` y recordar al usuario que ese día hay que pegar el código de ellos. Si no publicamos, **mover nuestra fecha** (ver abajo), informando después.
- **Rechaza o no responde en 24 horas:** actualizar el estado, no insistir, pasar al siguiente. La fecha de ida vuelve a quedar libre.
- **Solicitudes entrantes** (otros autores nos piden): aparecen en "Needs You". Aceptar exige elegir un día de **su** calendario para su shout; aceptar o rechazar se pregunta antes al usuario.

## Flujo: cambiar fechas

La plataforma (guía oficial, "How do I…"). Abrir el swap con "Manage swap" desde `/dashboard/shouts`:
- **Move my date**: mueve nuestra fecha a cualquier día abierto de nuestro calendario desde mañana. Se aplica al instante y avisa por email al socio. Su fecha no cambia.
- **Ask them to move it**: pedir al socio que mueva la suya a uno de sus días abiertos, con nota opcional. No cambia nada hasta que acepte. Se pregunta antes al usuario.
- **I posted on another day / They posted on another day**: corregir cuando un shout salió otro día.
- **Cancel this swap**: abre ambas fechas y avisa con motivo. No se puede cancelar si ya publicaron su parte. Se pregunta antes.

Royal Road (si hay que mover capítulos para que cuadre un swap, o si cambia el plan):
1. Decidir la nueva fecha y regenerar el calendario con `python launch/generar-calendario.py [fecha-lanzamiento] [apertura-Patreon]`; ejecutar `python shoutouts/check-date.py --audit`.
2. En RR, `https://www.royalroad.com/author-dashboard/chapters/drafts/207754` lista los capítulos programados con "Edit". Al editar, el selector de fecha de "Scheduled Release" se maneja por script (ver "Referencia RR").
3. Reflejar el cambio en `launch/progreso.md` y en Patreon (fechas `fecha_Patreon_10` y `fecha_Patreon_20` del CSV).

## Sincronizar el calendario de la plataforma

La plataforma abre **todos los días** que figuren como "posting days", y los socios eligen entre ellos. Debe coincidir con nuestro plan de RR.
- `python shoutouts/check-date.py --calendar [desde] [hasta]` imprime día a día si publicamos y cuántos capítulos (el valor de "Shouts this day").
- Ajustes en `/dashboard/shouts/story/207754/settings`: **Posting days** (días de la semana), **Day by day** (cerrar un día, abrir uno extra, "Shouts this day" para dobles), códigos y filtros.
- **Hecho el 2026-11-28 (aprobado por el usuario):** Posting days = **Mon, Wed, Fri**; abiertos como "Extra day" los días sin patrón en que sí publicamos (29 nov, 1, 3, 5, 6, 8, 10, 12, 13, 15, 17, 19, 20, 22 y 24 dic); "Shouts this day" = 2 del 4 al 17 dic; cerrado el vie 25 dic. Verificado tras recargar: los 64 días del 29 nov al 31 ene coinciden con `check-date.py --calendar`. El 28 nov (hoy) no se tocó.
- **Cómo se edita (mecánica):** en `/dashboard/shouts/story/207754/settings`, los días de la semana son `input[name=weekday]` (0 = domingo) y se guardan con "Save changes". El "Day by day" es una cuadrícula de `button[aria-label="Tue, Dec 1"]`; al pulsar un día el panel ofrece "Open this day" (día fuera del patrón), "Close this day" (día del patrón) y el control "Shouts this day" con `−` y `+`. Esos cambios **se guardan al instante**, sin recargar. Mes siguiente: `button[aria-label="Next month"]`. Verificar siempre recargando y comparando con `check-date.py --calendar`.
- Tras cualquier cambio de ritmo (regenerar el CSV), volver a sincronizar la plataforma y auditar.

## Referencia RR (programar y mover capítulos)

- Nuevo capítulo: `https://www.royalroad.com/author-dashboard/chapters/new/207754`. Editor TinyMCE: `tinymce.get('contentEditor').setContent(html)` y `tinymce.triggerSave()`; título en `#Title`; notas en `PreAuthorNotes` y `PostAuthorNotes`. Formato de título: `Chapter N: Título`. Salto de escena: `<p>---</p>`.
- Calendario de programación (`#sdate` abre `#sdate-calendar-popup`): los días son `.release-calendar-day` (el primero es el inicio de la semana que contiene hoy, orden por fecha), la hora es `[data-release-calendar-hour]` y `[data-release-calendar-minute]` (poner `value`, lanzar `input`, `change` y `blur`), y se confirma con `[data-release-calendar-done]`. El campo oculto `ScheduledRelease` queda en **UTC**. Botón final: "Save & Schedule" (los capítulos quedan como borradores programados).
- Fijar `ScheduledRelease` directamente no sirve: el botón no cambia. Hay que usar el selector.
- Para pegar capítulos largos sin retranscribir: servir los archivos desde un servidor local con CORS (puerto 8765) y leerlos con `fetch` desde la página. Chrome pide permiso de red local la primera vez. Parar el servidor al terminar.

## Contenido del mensaje (no es una plantilla de frases)

Elementos que debe cubrir, en el orden y con las palabras que mejor encajen con cada autor. Ninguna frase se copia de un mensaje anterior:

Unas 3 a 5 frases, menos de 500 caracteres:
1. Saludo corto con el nombre acortado y que es Josh.
2. Frase de cortesía sobre por qué miramos su obra (varía en cada mensaje) y, a continuación, una frase con un detalle concreto, el título de la obra y una reacción creíble.
3. Quién soy: lanzo *Ledger of Domains* (urban fantasy, progression) y el libro 3 de la trilogía está por terminar, así que hay backlog.
4. La fecha propuesta, como invitación y no como trámite, y la puerta abierta a más swaps.

## Reacciones y fórmulas ya usadas (no repetir)

| Autor | Reacción usada | Fórmulas de cierre y presentación |
|---|---|---|
| Ranger | "made me laugh, then oddly made me want to hug him" | "I'm launching Ledger of Domains...", "the backlog is big", "find more slots together" |
| Saccade | "totally cracked me up" | "I've got a big backlog to keep it going", "the first open date I saw on your calendar", "gladly do more together down the line" |
| Asher | "made me laugh" | igual que Saccade, con "looks like a great fit" |
| Every Map is Wrong (v1, enviado) | "won me over" (Silas y el papeleo), conexión real: Oliver lleva los libros | apertura: "I'm picky about who I swap with, and X made the cut"; "those two would get along"; "plenty in reserve"; "How about Dec 9 for a swap? Keen to keep this going" |
| SCRAPBARD (v1, enviado) | cariño ("I'm already rooting for those two") | apertura: "Spent some time with SCRAPBARD today"; "I won't run dry anytime soon"; "Could we line up a swap on Dec 16? Would be great to do more later" |
| Rust & Rails (v1, enviado) | curiosidad ("what he forges first with no furnace") | apertura: "stood out while I was picking swap partners"; "chapters won't run short"; "Could we do Dec 17? I'd be glad to line up more after" |
| The Twenty-Ninth Aspect (v1, enviado) | ternura ("such a gentle twist on isekai, and I like him already") | apertura: "I took a closer look at X before reaching out"; "deep backlog"; "Would Dec 18 work for a swap? Hope we can team up again after" |
| Twilight Soul / Goddess / Evermore / A Place to Stand / Soggy's Witch (v1, enviados) | curiosidad por el ritual; compasión con wit (Sylvie); ganas de invitar una copa a Darmek; emoción (la mesa de la cocina); cariño por Frank | aperturas: "I've spent some time with X while lining up swap partners", "Poor Sylvie...", "made me want to buy him a drink", "hit me hard", "had me attached" |
| Bob / Lamp / Archdruid / Soul Shepherd (v1, enviados) | afecto por Robert y conexión de deuda con Oliver; admiración por la línea del hambre; curiosidad por el champiñón; curiosidad por la secta | aperturas: "made me care about him before the monster part even starts", "the kind of line that earns my trust fast", "I'm choosy about swap partners", "I've been looking for stories I'd actually read" |
| Blood Autarch / Cultivator's Path / Dark Lord / Stillpoint / How To Be A System / Stella Draconum / Relic Hunter (v1, enviados) | curiosidad por el asteroide; ganas de empezar por el capítulo uno; empatía y conexión con la deuda del padre de Oliver; admiración por una frase; gracia ante el pánico; ganas de que una protagonista entre; gusto por una vena mezquina | aperturas: "is a big swing", "makes me want to start from chapter one", "made me wince for him", "an opening line I'd happily steal", "a small masterpiece of panic", "had me rooting for her within a page", "a delightfully petty streak" |
| Ken (v1, enviado) | ternura por el momento de duelo de Ash ("stuck with me"), conexión real: su libro de cuentas y nuestro título | apertura de cortesía: "Before reaching out I wanted to actually spend some time in The Last Lantern"; "With my story's title, I think we share some taste"; "the chapters keep coming"; "Does Dec 7 work for a swap? If it goes well, count me in for more" |
| Jake (v1, enviado) | admiración por la voz del narrador ("a voice I'd follow anywhere"), conexión real: ambos en el libro 3 de una trilogía | apertura de cortesía: "I've been going through a lot of stories to swap with, and The Arcana Reborn stuck with me"; "Looks like we're both deep in a trilogy"; "Would Dec 14 work for a swap? I'd love to do it again sometime" |
| Damon (v3, enviado) | curiosidad ("Now I'm curious what it does with a kid who asks that much") | apertura de cortesía: "I care about what I swap with, so I took some time to read Pathbreaker"; "I just started posting", "I won't run out of chapters", "Could we swap on Dec 11? Hope to do more later" |
| Dr. MSC (v5, enviado) | detalle real ("such an Oxford touch") y conexión Olivia/Oliver ("a keen eye for the details everyone else misses") | "Funny enough, my lead is Oliver", "Book three of the trilogy is almost done, so there's plenty of backlog", "Would you be up for a swap on Dec 29? Happy to do more down the road too" |

Los tres mensajes ya enviados repiten el molde (risa, "big backlog to keep it going", "gladly do more together") y el usuario lo señaló como defecto. No copiarlos: sirven solo de registro de lo que no hay que repetir.

Ejemplo actual (Dr. MSC, v5 con saltos de línea y la conexión pegada al personaje, enviado y aprobado por el usuario):

> Hey there, Josh here.
>
> Olivia listening for the A34 before she admits she's somewhere else in The Chemistry of Healing was such an Oxford touch. Funny enough, my lead is Oliver, and the two of them share a keen eye for the details everyone else misses.
>
> I'm launching Ledger of Domains, an urban fantasy progression story. Book three of the trilogy is almost done, so there's plenty of backlog.
>
> Would you be up for a swap on Dec 29? Happy to do more down the road too.

Ejemplo enviado a Ranger (v3, antes de las reglas de detalle granular; resume y dice qué se leyó, no copiarlo como modelo): "...I read the synopsis and the start of chapter one of Unfortunately Familiar, and a former psychiatrist waking up as a kobold and running an amnesia checklist on himself made me laugh...".

## Notas de la plataforma

- El panel de descubrimiento lista 44 historias abiertas a swaps (28 nov 2026). Por seguidores: Unfortunately Familiar (1.130), Goblin Foundry (880, hiatus), My Kaiju Evolution (790), Keeper of the Infinite Archive (737), The Great Weaver (701, hiatus), The Chemistry of Healing (472), Pathbreaker (465), The Arcana Reborn (250), Euphony (248), The Last Lantern (234).
- Hiatus confirmados en RR el 28 nov 2026: Goblin Foundry y The Great Weaver.
- Autores que publican pocos días dejan pocas fechas abiertas: mirar siempre el mes siguiente. Los de calendario lleno (My Kaiju Evolution) pueden tener todo diciembre reservado.
- Si el mes del calendario no es el esperado, comprobar los `title` de las celdas.
- La plataforma da a cada día una capacidad ("Shouts this day"), normalmente 1.

## Registro de calibración

| Fecha | Versión | Cambio pedido por el usuario |
|---|---|---|
| 2026-11-28 | v0.1 | Primera versión, mensaje pendiente de aprobación |
| 2026-11-28 | v0.2 | Más natural y casual, tutear con el nick acortado (Ranger, no TRanger), firmar como Josh, "synopsis" y no "blurb", comentario sobre la obra menos técnico, más informativo y con wit. Aplica a todos los mensajes. Una ficha por autor |
| 2026-11-28 | v0.3 | El usuario aprueba la v2 pidiendo una reacción más personal y sentimental ("me hizo reír") y manda reservar. Se envía a Ranger. Confirmar hiatus antes de pedir y pasar al siguiente si se confirman |
| 2026-11-28 | v0.4 | Error recurrente: el mensaje daba una descripción general de la synopsis o del capítulo. Citar un solo detalle granular y no decir qué parte se leyó |
| 2026-11-28 | v0.5 | Releer y hacer más natural; historias de usuario de ambos autores. Frases cortas y de conversación |
| 2026-11-28 | v0.6 | Error: el mensaje abría con la escena sin nombrar el libro. El título de la obra va siempre en la frase del detalle. Se envía a Saccade |
| 2026-11-28 | v0.7 | El usuario pide confirmar, en cada agendado, que publicamos capítulo ese día, y poder agendar, confirmar el plan de posteo y cambiar fechas en la plataforma y en RR. La automatización pasa a la carpeta `Teller/shoutouts/` con script de validación (`check-date.py`), `swaps.csv`, flujos de respuesta y de cambio de fechas, y la sincronización del calendario de la plataforma. Se documenta la diferencia entre fecha de ida (calendario de ellos) y de vuelta (calendario nuestro) |
| 2026-11-28 | v0.8 | El usuario aprueba editar el calendario de la plataforma. Se aplica el plan de posteo (lunes, miércoles y viernes, extras hasta el 24 dic, dobles del 4 al 17 dic, 25 dic cerrado) y se documenta la mecánica de edición y verificación |
| 2026-11-28 | v0.9 | El usuario aprueba el mensaje a Asher (v1 sin cambios). Regla de fecha afinada: dentro de la ventana 4-24 dic se elige la fecha abierta más próxima aunque haya días abiertos antes de ella |
| 2026-11-28 | v1.0 | Defecto señalado por el usuario: los mensajes llevaban un comentario demasiado largo con contexto de lo leído y reaccionaban siempre con risa, lo que no es realista y parece una plantilla copiada. Reglas nuevas: el comentario cabe en una frase corta; una sola reacción creíble y variada (la risa casi nunca); cada mensaje se piensa desde cero; las demás frases también varían de redacción; registro de reacciones y fórmulas ya usadas. La sección de plantilla pasa a ser una lista de elementos, no de frases |
| 2026-11-28 | v1.1 | El usuario aprueba el estilo de la v3 (reacción creíble, una frase de detalle, invitación en pregunta). Para Dr. MSC pide mencionar que su Olivia y el Oliver del usuario se llaman casi igual y comparten un ojo para los detalles. Regla nueva: buscar y mencionar una conexión real entre ambas obras cuando exista |
| 2026-11-28 | v1.2 | El usuario señala que el mensaje v4 sonaba robótico: la conexión Olivia/Oliver estaba añadida al final como apéndice y faltaban saltos de línea. Reglas nuevas: que suene a persona (se lee en voz alta), saltos de línea por bloques, cada idea pegada a lo que la origina |
| 2026-11-28 | v1.3 | El usuario aprueba y se envía el mensaje a Dr. MSC (v5). Este es el modelo de estilo vigente: saltos de línea, una reacción creíble, conexión pegada al personaje, fecha como pregunta |
| 2026-11-28 | v1.4 | El usuario pide abrir el detalle con una frase de cortesía que explique por qué leímos su obra (calidad de los swaps, obras revisadas, la suya llamó la atención), variando en cada mensaje y manteniendo la cordialidad. Regla añadida |
| 2026-11-28 | v1.5 | El usuario aprueba y se envía el mensaje a Damon (v3), el primero con frase de cortesía inicial |
| 2026-11-28 | v1.6 | El usuario aprueba y se envía el mensaje a Jake (v1). Primer mensaje con la variante de cortesía "he estado revisando obras y la suya me llamó la atención" y con conexión real (ambos en el libro 3) |
| 2026-11-28 | v1.7 | Se avisa al usuario de que la synopsis de Ken dice "No AI"; el usuario decide enviar igualmente y se envía. Regla añadida: avisar siempre antes con autores que declaren No AI |
| 2026-11-28 | v1.8 | El usuario autoriza una tanda entera de solicitudes sin aprobar cada mensaje y pide saltar sin preguntar a los autores con "No AI". Se envían 4 solicitudes más (Every Map is Wrong, SCRAPBARD, Rust & Rails, The Twenty-Ninth Aspect) y se descartan LitRPG Goddess (sin fechas hasta el 19 ene), Twilight Soul (diciembre lleno), Washing Weevil ("not AI") y otros. Aprendido: los saltos de línea cuentan doble en el límite de 500 y el clic por JS no envía el formulario |
| 2026-11-28 | v1.9 | El usuario autoriza coger también fechas lejanas y autores más pequeños, y avisa de que su perfil ahora muestra autores mucho mayores de otros géneros. Se envían 9 solicitudes más (Twilight Soul, LitRPG Goddess, Evermore, A Place to Stand, Soggy's Witch, Bob the Walking Bank, The Lamp That No Longer Shines, Archdruid Alchemist, Soul Shepherd). Aprendido: una fecha puede dejar de estar abierta entre que se mira y se envía, hay que verificar la lista de enviadas y reenviar con otra fecha |
| 2026-11-28 | v2.0 | El usuario pide seguir con los autores grandes que quedan. Se envían 7 solicitudes más (Blood Autarch, Cultivator's Path to Infamy, The Dark Lord Saved the Heroine, Stillpoint, How To Be A System, Stella Draconum, Relic Hunter), hasta 27 pendientes. Se usa el título actual de RR y no el de la plataforma cuando difieren ("Heroine", no "Hero"). El capítulo 1 de For the Union no se pudo leer y queda pendiente |
