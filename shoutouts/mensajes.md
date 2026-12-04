# Mensajes de shoutouts

Qué mensaje enviar en cada caso y cómo escribirlo. El caso lo da `python shoutouts/historial.py` (ver `skill.md`, "Antes de contactar"). Todos los mensajes van a nombre de Josh, en inglés.

| Caso | Modelo | Aprobación |
|---|---|---|
| Primer contacto, lista 1 (solo Toolkit) | Texto vigente único (abajo) | La lista de autores se cita y se aprueba en bloque antes de enviar |
| Primer contacto, lista 2 (Kindred Quill con ficha en Toolkit) | Genérico de Kindred Quill | Aprobado, se envía sin pedir uno a uno |
| Primer contacto, lista 3 (Kindred Quill sin ficha en Toolkit) | DM de Discord | Aprobado, permanente |
| Recontacto, solicitud vencida | `recontacto-vencida` | Aprobado el 2026-12-01, se envía sin pedir uno a uno |
| Recontacto, la fecha se llenó | `recontacto-fecha-llena` | Aprobado el 2026-12-01, se envía sin pedir uno a uno |
| Recontacto, rechazo sin razón escrita | `recontacto-sin-razon` | Aprobado el modelo, pero siempre se cita al usuario antes de enviar |
| Rechazo con razón de fondo | Nada, no se vuelve a escribir | |

Cada autor admite como máximo cuatro contactos, con esperas de 2 días, 1 semana y 1 mes (`skill.md`). Los modelos se usan con la fecha y el título cambiados y el nombre acortado. En el tercer y cuarto contacto, cambiar "a few days ago" por "a while ago".

## Recontacto (mensajes cortos)

Variables: `{name}` nombre acortado o "there", `{title}` título actual de Royal Road, `{date}` fecha nueva abierta en su calendario (comprobar con `check-date.py`). Menos de 240 caracteres contando `\r\n`. Sin detalle de la obra: el contacto ya se hizo y la intención es solo cerrar una fecha.

**Cuidado con lo que implica cada texto.** Una solicitud vencida es clara, el autor no respondió. Una fecha llena no es un rechazo: la plataforma cerró el día antes de que el autor decidiera, y puede que ni la haya visto. Un rechazo sin texto sí puede ser un no real. Por eso cada caso tiene su redacción y ninguna acusa ni insiste.

`recontacto-vencida`
```
Hey {name}, Josh here.

I sent you a swap request a few days ago for {title}, but it expired before we could settle a date. In case it just got buried, would {date} work for a swap?

No worries at all if it doesn't fit.
```

`recontacto-fecha-llena`
```
Hey {name}, Josh here.

I asked you for a swap a few days ago, but the date I picked filled up before you could answer, so we never got to settle one. Would {date} work instead?

Happy to take any other open day that suits you better.
```

`recontacto-sin-razon`
```
Hey {name}, Josh here.

I reached out about a swap a while ago and we couldn't settle on a date. If the timing was the issue, would {date} suit you better?

Totally fine if not, and thanks for taking a look either way.
```

Por DM de Discord, cambiar "swap request" por "message" y quitar la mención de la plataforma. Casos con acuerdo previo (Silent_Eclipse, que confirmó por Discord y cuya solicitud venció): mensaje propio que cita ese acuerdo, siempre aprobado antes.

## Primer contacto, lista 2 (genérico de Kindred Quill)

`{name}` acortado o "there", `{title}` título actual de RR, `{date}` fecha de ida. Máximo 412 caracteres con `\r\n`. Los 19 mensajes ya enviados están en `archive/tanda-2026-11-30.json` (`msg_generico`).

```
Hey {name}, Josh here.

I saw your swap post in the Kindred Quill channel and found {title} on LitRPG Toolkit, so I'm asking here.

I just launched Ledger of Domains on Royal Road, an urban fantasy mystery with slow burn progression. Book three of the trilogy is almost done, so chapters won't run short.

Would {date} work for a swap? I'm open to more swaps after that too.
```

## Primer contacto, lista 3 (DM de Discord)

Para autores de Kindred Quill (#swaps) que piden contacto por DM y no tienen ficha en Toolkit. Los que tienen ficha se piden por la plataforma, nunca por DM. Aprobado el 2026-11-29 con su redacción, incluido "if your interested". Etiqueta explícita nuestra, por si la piden: No, con algo de violencia de acción.

```
Hey {name}, Josh here.

I saw your post in the swaps channel at Kindred Quill and wanted to reach out directly.

I just launched Ledger of Domains on Royal Road, an urban fantasy mystery with slow burn progression. Book three of the trilogy is almost done, so chapters won't run short.

Would you be up for a shoutout swap? I post most days through December, so you can pick whichever day suits you on my calendar here https://litrpgtoolkit.com/swap/207754 and I'll take a day on yours. Also if your interested in any other kind of swap, I'm open:)
```

Enviados el 29 nov (saludo): homura_did_nothing_wrong ("Hey Homura"), ItzWoOdy ("Hey Woody"), Celestial ("Hey there"), PilotXzephroz ("Hey Pilot"). Método de envío en `plataforma.md`.

## Primer contacto, lista 1 (texto vigente)

Desde el 2026-12-02 el usuario sustituyó los mensajes personalizados por este texto único (usado el 2 y el 3 dic). Antes de enviar se sigue citando la lista de autores y se aprueba en bloque. `{name}` nombre acortado o "there", `{title}` título de RR, `{date}` fecha abierta en su calendario.

```
Hey {name}, Josh here.

I came across {title} on Toolkit and would love to swap shoutouts. I'm launching Ledger of Domains, an urban fantasy progression story, and book three of the trilogy is nearly done.

Would {date} work for you?
```

## Primer contacto, lista 1 (personalizado, en desuso)

Elementos, en el orden y con las palabras que mejor encajen con cada autor. Ninguna frase se copia de un mensaje anterior. Unas 3 a 5 frases, menos de 450 caracteres.

1. Saludo corto con el nombre acortado y "Josh here".
2. Frase de cortesía sobre por qué miramos su obra (varía en cada mensaje) y, a continuación, un detalle concreto, el título de la obra y una reacción creíble.
3. Quién soy: lanzo *Ledger of Domains* (urban fantasy, progression) y el libro 3 de la trilogía está por terminar, así que hay backlog.
4. La fecha propuesta como invitación, no como trámite, y la puerta abierta a más swaps.

### Reglas de estilo

- **Detalle granular, nunca resumen.** Una escena, un personaje o un gesto concreto, con el título de la obra en la misma frase. El comentario cabe en una frase corta (unas 20 palabras). Prohibido resumir la synopsis o el capítulo y decir qué parte se leyó. Se leyeron la synopsis y parte del capítulo 1: "me tomé un tiempo para leer" vale, "la leí entera" nunca.
- **Una sola reacción, creíble y variada.** Curiosidad por lo que sigue, un detalle que suena real, ternura por un personaje, un giro ingenioso, algo de miedo o pena, una pregunta breve. La risa solo si la escena es cómica y como mucho una vez cada cuatro mensajes.
- **Cortesía de apertura variable:** "me tomé un tiempo para leer tu obra" porque me importa la calidad de los swaps; "he estado revisando obras y la tuya me llamó la atención". Alternar los enfoques.
- **Conexión real, si existe,** pegada a lo que la origina y en una frase (un nombre parecido, un rasgo, un tema). Dato propio útil: Oliver Webb, protagonista de *Ledger of Domains*, destaca por su ojo para los detalles. Nunca inventar una conexión.
- **Que suene a persona.** Leerlo en voz alta. Contracciones, frases cortas, algún "funny enough" cuando salga natural. Nada de halagos genéricos, jerga de marketing ni listas de méritos.
- **Variar** apertura, reacción, presentación y cierre entre mensajes. Mantener los hechos, cambiar la forma.
- **Sin frases absolutas de autoría** ("I wrote every word"), sin cifras que no tenemos, sin prometer reseñas o follows, sin hablar de la mecánica de la plataforma. Pronombres neutros si la synopsis no confirma el género.
- **Formato:** saludo, párrafo del detalle, párrafo de quién soy y línea final con la fecha, separados por saltos de línea. Sin em dash, evitar dos puntos y paréntesis. La descripción de la obra es la **synopsis**, no "blurb".
- **Límite:** 500 caracteres y los saltos de línea cuentan doble (`msg.replace(/\n/g,'\r\n').length`). Mantener por debajo de 495. El script se salta el límite del cuadro, contar siempre.
- **Antes de elogiar, leer** la synopsis completa y parte del capítulo 1.

### Lo que decide el autor que recibe

Tiene 24 horas, lo lee en diez segundos. Le suena bien una reacción concreta dicha como la diría un lector, fecha clara y una puerta abierta sin presión. Le suena mal el halago genérico, el resumen de su propia obra, la jerga, el exceso de entusiasmo y parecer una plantilla enviada a cien autores. Decide por género y público, tamaño parecido o mayor, fecha libre y sensación de buen socio. Josh escribe en inglés como segunda lengua, acaba de lanzar (27 nov 2026), tiene pocos seguidores y un backlog enorme, y busca una colaboración a largo plazo.

### Reacciones y fórmulas ya usadas (no repetir)

Las fichas de los 30 primeros autores están en `authors.md`. Los mensajes de la lista 1 del 30 nov están en `archive/lista1-borradores.json`. Resumen de lo gastado:

- **Reacciones:** risa (Ranger, Saccade, Asher), cariño (SCRAPBARD, Frank de Soggy's Witch), curiosidad (Rust & Rails, Damon, Soul Shepherd, asteroide de Blood Autarch), ternura (Twenty-Ninth Aspect, Ken), compasión con humor (Goddess), ganas de invitar una copa (Evermore), emoción (A Place to Stand), admiración por una línea (Lamp, Stillpoint, Jake), gracia ante el pánico (How To Be A System), gusto por una vena mezquina (Relic Hunter).
- **Aperturas de cortesía:** "I'm picky about who I swap with", "Spent some time with X today", "stood out while I was picking swap partners", "I took a closer look at X before reaching out", "I've been going through a lot of stories to swap with", "I care about what I swap with, so I took some time to read X".
- **Cierres:** "How about Dec 9 for a swap? Keen to keep this going", "Could we line up a swap on Dec 16?", "Would Dec 18 work for a swap? Hope we can team up again", "Would you be up for a swap on Dec 29? Happy to do more down the road too".
- **Presentación:** "the backlog is big", "plenty in reserve", "chapters won't run short", "deep backlog", "Book three of the trilogy is almost done".

Ejemplo vigente (Dr. MSC, aprobado por el usuario):

> Hey there, Josh here.
>
> Olivia listening for the A34 before she admits she's somewhere else in The Chemistry of Healing was such an Oxford touch. Funny enough, my lead is Oliver, and the two of them share a keen eye for the details everyone else misses.
>
> I'm launching Ledger of Domains, an urban fantasy progression story. Book three of the trilogy is almost done, so there's plenty of backlog.
>
> Would you be up for a swap on Dec 29? Happy to do more down the road too.
