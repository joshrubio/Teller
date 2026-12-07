---
name: rr-reviews
description: Comentarios de capítulo y reviews para obras de otros autores en Royal Road (socios de shoutout, review swaps, advance reviews). Úsala cuando el usuario pase un enlace de Royal Road y pida comments, comentarios, una review o una advance review. No sirve para Ledger of Domains; las reacciones de lector a LoD van con la skill lod-reviews.
---

# Reviews y comments en Royal Road

El usuario pega en Royal Road, desde su cuenta, lo que aquí se redacta. Claude no publica, no comenta ni califica en la web; solo lee y entrega texto para aprobar.

## Antes de leer

1. Busca la obra en `shoutouts/swaps.csv` (por id de ficción o título) para saber la relación: shoutout, review swap o ninguna. Menciónala en una línea.
2. Mira `shoutouts/reviews.md` por si ya hay algo hecho con esa obra o ese autor.

## Leer

- Usa Claude in Chrome. `curl` choca con Cloudflare y `javascript_tool` trunca la salida a ~1000 caracteres, así que no sirven para el texto.
- En la ficha, `get_page_text` con `max_chars` 80000 da la sinopsis, la lista de capítulos y las reviews de una vez. Saca los enlaces de los caps con `javascript_tool` sobre `#chapters a`.
- Capítulos: `browser_batch` con `navigate` + `get_page_text` (`max_chars` 40000), dos caps por lote.
- Por defecto se leen los 5 primeros capítulos, salvo que el usuario pida otro corte.
- Cierra la pestaña al terminar.

## Qué anotar al leer

- Qué dicen ya las reviews: qué elogian todas y qué peros aparecen. La nuestra debe aportar algo que no esté dicho, no repetir lo de los demás.
- Por capítulo, uno o dos detalles concretos (una frase, una escena, un giro, un personaje) que prueben que se leyó.
- Fallos reales y verificables: typos con ejemplo, nombres inconsistentes, escenas que se alargan, frases repetidas. Nada inventado.

## Comments (uno por capítulo)

- En inglés, 1 a 3 frases, tono de lector que disfruta.
- Cada uno cita o nombra algo concreto de ese capítulo. Se permite una cita corta del propio texto.
- Varía la forma: reacción a un giro, risa con una línea, pregunta o teoría sobre lo que viene. Que no empiecen todos igual.
- Sin críticas en los comments.
- No reveles en un comment lo que pasa en capítulos posteriores.

## Review

- **Longitud**: entre 220 y 260 palabras, porque Royal Road exige un mínimo de 200 y hay que dejar margen. Un solo bloque de párrafos, sin encabezados por categoría aunque sea advance review.
- **Solo elogios**, sin crítica constructiva, salvo que el usuario la pida para esa obra. Los fallos detectados se le cuentan al usuario aparte, no van en la review.
- Estructura: un gancho concreto (lo que más atrapó), dos o tres aciertos con capítulo y un cierre corto.
- Si el usuario aporta una frase propia, intégrala con su voz y corrige solo la ortografía.
- Un título breve que no sea un elogio genérico.
- Indica el capítulo al que se reviewea (`Reviewed at`).
- Sin raya larga (—), sin listas, sin palabras de relleno tipo "tapestry", "testament", "delve".

## Calificación

- Recomienda las notas en una tabla: Overall, Style, Story, Grammar, Character, con medias estrellas si hace falta.
- Notas honestas según lo leído. Si hay errores visibles, Grammar no lleva 5 aunque el resto de reviews lo diga. Si una nota más alta también se puede defender, dilo en una línea y que decida el usuario.

## Entrega

1. Relación con el autor y un resumen de 2 o 3 líneas de lo que dicen las reviews existentes.
2. Lo que pida el usuario en el orden que lo pida (comments, review o ambos).
3. La tabla de notas.
4. Tras la aprobación, añade una fila a `shoutouts/reviews.md`.
