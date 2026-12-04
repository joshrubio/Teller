# Mecánica de las plataformas

Cómo se hace cada cosa en LitRPG Toolkit, Royal Road y Discord. El flujo y las reglas están en `skill.md`; los textos en `mensajes.md`. Todo se hace con Claude in Chrome (pestaña nueva, sin reutilizar las del usuario). Patreon está bloqueado para Claude.

## LitRPG Toolkit

URLs: panel `/dashboard/shouts` · todas las fechas y el historial `/dashboard/shouts/all` · swap `/dashboard/shouts/swap/<id>` · descubrimiento `/dashboard/swaps/discover?story=207754` (orden por seguidores: `?sort=followers&page=N`) · nuestra ficha `/dashboard/shouts/story/207754` · ajustes de calendario `.../settings` · guía `/dashboard/shouts/guide` · calendario público `https://litrpgtoolkit.com/swap/207754`.

### Leer el estado
- `/dashboard/shouts`: "Needs You", "Upcoming shouts" (solo 5) y "Waiting on them" (solicitudes enviadas con horas restantes). Una solicitud que desaparece de "Waiting on them" sin aparecer en el historial ni en "Upcoming" venció.
- `/dashboard/shouts/all`: calendario, todos los "Upcoming shouts" y el historial con los rechazos y su razón ("Here Declined"). Texto con `document.querySelector('main').innerText`.
- Los emails de `noreply@litrpgtoolkit.com` (Gmail) traen cada respuesta: "Swap confirmed with X", "X declined your swap request" con la razón, "X's date is now full".
- Código de un swap: en `/dashboard/shouts/swap/<id>`, el bloque "Show their code" es un `<details>` cuyo `div` contiene el HTML. El botón "Copy their code" no se puede leer por JS (el portapapeles cuelga).

### Pedir un swap
1. **Lista:** pulsar "Most followers" y extraer con JS `a[href*="/dashboard/swaps/discover/"]` (título, autor, seguidores, estado, días).
2. **Ficha:** `/dashboard/swaps/discover/<id>`: synopsis, géneros, tags, seguidores. Si dice hiatus o publica poco, confirmar en RR (`window.chapters.slice(-1)` da el último capítulo con fecha).
3. **Su capítulo 1:** en pestaña nueva, `https://www.royalroad.com/fiction/<id>`, `document.querySelector('.chapter-content').innerText` por trozos con `slice` (cada llamada se trunca hacia 1.200). Elegir **un** detalle. Cerrar la pestaña.
4. **Calendario de ida:** cada día es `button[title="AAAA-MM-DD"]`. Abierto = sin `disabled` y con clase `border-accent/30 ... text-accent`; `border-warning` con BOOKED = ya confirmado con otro; `border-negative` = bloqueado por el autor; gris `disabled` = no publica. Mes siguiente `button[aria-label="Next month"]`. Los días con solicitudes pendientes nuestras tienen otro título: usar `button[title^="2026-12-DD"]`. Comprobar el `title` de las celdas antes de pulsar, porque el calendario recuerda el mes. Marcar con `.click()`; debajo aparece "Selected: …".
5. **Fecha:** la abierta más próxima que no hayamos usado con otro autor nuestro (para repartir), validada con `python shoutouts/check-date.py <fecha>`. Si la única abierta ya se usó, se acepta. Fechas lejanas autorizadas por el usuario.
6. **Nuestra obra:** radio `input[name=requester_calendar_id]` (Ledger of Domains), `.click()`.
7. **Filtros del otro autor:** antes de enviar, abrir la página de la solicitud y leer si "Ledger of Domains" aparece deshabilitada y por qué (mínimo de seguidores, etiquetas excluidas como "AI Assisted"). La lista no lo muestra.
8. **Mensaje:** textarea (`maxLength` 500) con el setter nativo: `Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,msg); ta.dispatchEvent(new Event('input',{bubbles:true}))`.
9. **Enviar:** `form.requestSubmit(botón "Send request")` desde el mismo JS que rellena (probado el 2 y el 3 dic; `.click()` no envía). Un autor son navegar, esperar 3 s, ese JS y esperar 3 s, todo en un `browser_batch`. Verificar en `/dashboard/shouts` ("You asked …"); si falta uno, mirar Gmail antes de reenviar, puede haber aceptado ya. El control de permisos de la app puede bloquear un envío en lote: parar, explicarlo y pedir el sí explícito del usuario.
10. Una fecha puede dejar de estar abierta entre mirarla y enviar: si desaparece de "Waiting on them", reenviar con otra.
11. **Sin fechas:** si no hay días abiertos ni en el mes siguiente, no se escribe.

### Cambiar fechas
Desde "Manage swap" en `/dashboard/shouts`:
- **Move my date:** mueve nuestra fecha a cualquier día abierto desde mañana, al instante y avisa por email. Se puede hacer sin preguntar (informando).
- **Ask them to move it:** pide al socio que mueva la suya. Se pregunta antes.
- **I posted on another day / They posted on another day:** corrige un shout que salió otro día.
- **Borrar un swap externo** (acordado fuera de Toolkit): "Edit" en `/dashboard/shouts`, botón "Delete booking" con clic real; no avisa al otro autor.
- **Cancel this swap:** se pregunta antes. En la lista de enviadas, "Cancel" abre un cuadro nativo del navegador que bloquea la extensión: no pulsarlo.

### Sincronizar el calendario de la plataforma
La plataforma abre todos los días de "posting days" y los socios eligen entre ellos, así que debe coincidir con lo que publicamos en RR.
- `python shoutouts/check-date.py --calendar [desde] [hasta]` da día a día si publicamos y cuántos capítulos ("Shouts this day").
- Ajustes en `/dashboard/shouts/story/207754/settings`: **Posting days** (`input[name=weekday]`, 0 = domingo, se guarda con "Save changes") y **Day by day** (cuadrícula de `button[aria-label="Tue, Dec 1"]`; "Open this day", "Close this day" y "Shouts this day" con − y +, se guardan al instante). Verificar recargando y comparando con `check-date.py --calendar`.
- Estado (2026-12-02): martes, jueves y sábado; días extra abiertos hasta el 24 dic, "Shouts this day" = 2 del 4 al 17 dic, 25 dic sin abrir; excepciones abiertas y cerradas según `SEMANAS_FIJAS` de `launch/generar-calendario.py`. Al cambiar los posting days, los días con swap pierden la marca de reservado si no se abren a mano (los swaps siguen vivos). Tras cualquier cambio de ritmo, regenerar el CSV de `launch/` y volver a sincronizar. Editar estos ajustes se hace con el sí del usuario.
- Si un socio elige un día sin capítulo, no hay dónde pegar su código y varios fallos bloquean la cuenta. La plataforma revisa el capítulo del día y busca el enlace a la otra obra (a los 1, 2, 3, 5 y 7 días; un capítulo de acceso anticipado de pago no se puede leer).

## Royal Road

### Pegar el código de un swap en un capítulo
Se hace para todos los swaps confirmados (orden del usuario del 2026-11-30), un código por capítulo. Si dos shouts caen el mismo día, uno en cada capítulo del día.
**Dónde (regla del usuario, 2026-12-01): el código va en la nota de CABECERA (`PreAuthorNotes`), nunca en el pie.** El pie (`PostAuthorNotes`) es de la nota de autor del capítulo (`launch/notas-autor.md`). Los 20 códigos que estaban en el pie (Cap13 a 23, 25, 33, 38, 45, 48, 49, 52, 53 y 58) se movieron a la cabecera el 2026-12-01 y se verificaron.
1. En `/dashboard/shouts/swap/<id>` (dominio Toolkit), extraer con `fetch` de la página y `DOMParser` el `div` del `<details>` "Show their code", y guardar `div.innerHTML` en `window.name` (sobrevive al cambio de dominio). Para saber de qué autor es cada código, mirar los `fiction/<id>` de sus enlaces. No imprimir el HTML crudo: la salida con `?`, `=` o `&` puede salir bloqueada ("Cookie/query string data").
2. Los ids de borrador no son consecutivos. Listarlos con `fetch('/author-dashboard/chapters/drafts/207754?page=N')` (3 páginas de 20) y buscar por título (`Chapter N: …`). Comprobar el título al abrir `https://www.royalroad.com/author-dashboard/chapters/editdraft/<id>`.
3. **Ancho moderado (regla del usuario, 2026-12-01).** Los códigos de Toolkit traen la tabla exterior a `width: 100%` y ocupan una sección enorme del capítulo. Antes de pegar, a la **primera** `<table style="...">` se le quitan `width`, `max-width` y `margin` y se le añade `width: 100%; max-width: 540px; margin: 12px auto` (en escritorio mide unos 540 px centrada, en móvil ocupa todo). Función que lo hace sin tocar el resto del HTML:
   `const norm=h=>h.replace(/<table\b([^>]*?)style="([^"]*)"/i,(m,pre,st)=>{const s=st.replace(/(^|;)\s*(width|max-width|margin)\s*:[^;]*/gi,'$1').replace(/;{2,}/g,';').replace(/^;|;\s*$/g,'').trim(); return '<table'+pre+'style="'+(s?s+'; ':'')+'width: 100%; max-width: 540px; margin: 12px auto"';})`
   Es idempotente: sirve igual para arreglar un código ya pegado (`ed.setContent(norm(ed.getContent()))`). Verificar al releer que el estilo de la tabla contiene `max-width: 540px; margin: 12px auto`.
   **Si el código no empieza por `<table>` sino por `<div>` (Fei Yun, Buddman22, 2026-12-02):** RR borra `max-width` de los `div` y también el `background` de color (deja `background-image: initial`), así que `norm` no basta. Envolver todo el código en `<table style="border-collapse: collapse; width: 100%; max-width: 540px; margin: 12px auto"><tbody><tr><td style="padding: 0">...</td></tr></table>` (el `max-width` sí sobrevive en la tabla) y, antes de pegar, cambiar cada `background: #rrggbb` por `background-image: linear-gradient(#rrggbb, #rrggbb)`, que RR conserva. Comprobar al releer `linear-gradient(rgba(...` en la cabecera.
4. En esa página: esperar a que TinyMCE esté listo (`tinymce.get('PreAuthorNotes')` es `null` unos segundos tras cargar: bucle de espera de hasta 15 s), comprobar que `PreAuthorNotes` esté vacío (si ya hay texto, conservarlo y poner el código **encima**), `tinymce.get('PreAuthorNotes').setContent(norm(html)); tinymce.triggerSave()` y pulsar "Save & Schedule" (mantiene `ScheduledRelease`, que está en UTC). No pulsar nunca "Publish Chapter", que publica al instante. El clic con `.click()` desde JS sobre el botón de guardar sí envía el formulario en RR (probado el 2026-12-01; en un capítulo ya publicado el botón es "Save Changes" en `/author-dashboard/chapters/edit/<id>`). Un capítulo = una navegación, un JS con relleno y clic, una espera de 4 s (`computer wait`, no un `sleep` que cruce la navegación) y un `fetch` de verificación, y todo cabe en un `browser_batch`. **Nunca tocar `PostAuthorNotes`: es de la nota de autor.**
5. Verificar releyendo la página de edición con `fetch`: la cabecera contiene el título de la obra del socio, el estilo de la tabla lleva el ancho moderado, el pie conserva lo que tenía y `ScheduledRelease` no cambió. La salida de la consola no puede llevar `=`, `?` ni `&` (se bloquea como "Cookie/query string data"): resumir con palabras.

### Pegar la nota de autor en el pie de un capítulo
Mismo método que arriba pero sobre `PostAuthorNotes` y con el texto de `launch/notas-autor.json`. El procedimiento completo (estados, qué pegar y qué no, qué anotar en el JSON) está en `launch/notas-autor.md`, «Procedimiento al subir o programar un capítulo en RR». Resumen: solo notas en estado `lista` y sin `[ ]`; un `<p>` por párrafo; verificar; marcar `pegada` en el JSON.
6. Un swap agendado fuera de la plataforma (acuerdo por Discord) se registra en Toolkit con "Add a swap booked elsewhere" (`/dashboard/swaps/external/new`): historia, dirección ("We swap" si van las dos), `swap_date` (cuándo posteamos nosotros), `their_date` (cuándo postean ellos) y el enlace de RR de su obra. No lleva mensaje y no avisa al otro autor.

### Programar y mover capítulos
- Nuevo capítulo: `https://www.royalroad.com/author-dashboard/chapters/new/207754`. Editor TinyMCE: `tinymce.get('contentEditor').setContent(html)` y `tinymce.triggerSave()`; título en `#Title` con formato `Chapter N: Título`; notas en `PreAuthorNotes` (cabecera: **código de shoutout**) y `PostAuthorNotes` (pie: **nota de autor** de `launch/notas-autor.json`, solo si está `lista`). Al crear o programar un capítulo, rellenar las dos según corresponda. Salto de escena: `<p>---</p>`.
- Fecha de programación: `#sdate` abre `#sdate-calendar-popup`. Los días son `.release-calendar-day`, la hora `[data-release-calendar-hour]` y `[data-release-calendar-minute]` (poner `value` y lanzar `input`, `change` y `blur`), y se confirma con `[data-release-calendar-done]`. Fijar `ScheduledRelease` directamente no sirve. Botón final "Save & Schedule".
- Para mover capítulos y que cuadre un swap: decidir la fecha, regenerar con `python launch/generar-calendario.py [fecha-lanzamiento] [apertura-Patreon]`, `python shoutouts/check-date.py --audit`, y reflejarlo en `launch/progreso.md` y en Patreon.
- Capítulos largos sin retranscribir: servir los archivos desde un servidor local con CORS (puerto 8765) y leerlos con `fetch`. Parar el servidor al terminar.
- El listado de borradores está en `/author-dashboard/chapters/drafts/207754`.

## Discord (DM a autores de Kindred Quill)

Solo para autores sin ficha en Toolkit. Con Claude in Chrome: abrir `https://discord.com/users/<id>`, pulsar el botón de mensaje (la burbuja junto a "Añadir amigo", o "Mensaje" en el centro), comprobar que el DM esté vacío ("Este es el comienzo de tu historial"), pegar el texto con un evento `paste` y `DataTransfer` (conserva los saltos de línea; Enter por teclado enviaría el mensaje a medias) y pulsar Enter. **No pulsar "Añadir amigo".**
- Respuestas: revisar la lista de chats privados sin abrir conversaciones de autores no relacionados. Cómo leer las respuestas dentro de cada DM no está probado: hacerlo la primera vez y documentarlo aquí.
- Si aceptan, cerrar la fecha en nuestro calendario público o en el suyo, confirmar con `check-date.py` y registrarlo en `swaps.csv`.
- Mínimos de seguidores (Celestial 100+, PilotXzephroz 200+) hacen probable el rechazo. No insistir.
- Mensaje para el canal #swaps de los servidores de autores: borrador en `archive/discord.md`, sin publicar (falta confirmar etiqueta explícita, seguidores y la línea de review swaps).

## Notas
- Los saltos de línea cuentan doble en el límite de 500 del mensaje.
- La plataforma lista algunas obras con nombre antiguo: usar el título actual de RR en el mensaje.
- Autores que publican pocos días dejan pocas fechas abiertas: mirar el mes siguiente.
- Hiatus confirmados y descartados: Goblin Foundry, The Great Weaver.
- Opera no está conectado a la extensión de Claude.
