# Poda autónoma, inglés, caps 62-71

Pasada 1, rama `poda-en-pasada-1`, 2026-12-07. Skill `poda`, modo autónomo. Una tanda anterior dejó los caps 62-70 podados del todo o casi, sin informe; el 71 estaba sin tocar. Se revisó lo hecho con `git diff HEAD`, se conservó lo que cumplía la skill, se corrigió lo que no y se podó el 71 desde cero. El español no se tocó.

## Cifras

Palabras y REVISAR según `meter.py --lang en`; "antes" es la versión de HEAD.

| Cap | Palabras antes | Después | Cambio | REVISAR antes | Después |
|---|---|---|---|---|---|
| 62 | 3186 | 2764 | -13 % | 4 | 0 |
| 63 | 3347 | 3046 | -9 % | 4 | 0 |
| 64 | 2679 | 2556 | -5 % | 4 | 1 (falso positivo, "knew that" en diálogo y en "how he knew that") |
| 65 | 3034 | 2859 | -6 % | 6 | 2 (negate-correct en dos líneas de diálogo de Park y Pier; párrafo-golpe de la pelea por intercambios) |
| 66 | 3100 | 2920 | -6 % | 4 | 1 (párrafo-golpe) |
| 67 | 2785 | 2611 | -6 % | 6 | 1 (párrafo-golpe) |
| 68 | 2840 | 2750 | -3 % | 5 | 1 (párrafo-golpe, pelea de entrenamiento) |
| 69 | 3323 | 3081 | -7 % | 5 | 1 (párrafo-golpe) |
| 70 | 2738 | 2596 | -5 % | 5 | 1 (párrafo-golpe, pelea) |
| 71 | 2402 | 2301 | -4 % | 6 | 1 (párrafo-golpe) |
| **Total** | **29.434** | **27.484** | **-7 %** | **49** | **9** |

Los párrafos-golpe que quedan son los de las peleas y los de los beats de una línea ("Seventh exchange.", "Park waited."). Son estructura del autor y no se tocaron. Los "was about to" que el medidor marcaba como anticipación en los caps 63, 65 y 68 eran falsos positivos.

## Qué se quitó, en general

- **"Not X, but Y" y "It wasn't X. It was Y"**, la fórmula más frecuente del lote, sobre todo en las peleas de los caps 65, 67, 68 y 70.
- **"With the precision/attention/cadence of someone who..."** y "the kind of", cambiados por el verbo directo o cortados.
- **Silencios interpretados.** "There was something in that silence that...", "the kind of silence that doesn't need filling", "which was the right answer"; queda el gesto.
- **"The same", "exact", "exactly", "specific"**, casi todos fuera.
- **"As if"**, de 4-6 por capítulo a 0-1. En el 71 se dejó el de los veinte libros de cuentas, que es el eco de *ledger* de la guía de traducción.
- **Cierres que explican.** El párrafo final de Voss en el 62 ("as if it had always been built to do exactly that"), el "It was enough to know there was something to learn. He slept well that night" del 63, que repetía el final del 62.

## Correcciones a la tanda anterior

La tanda anterior había metido un rasgo "diálogo que descarrila" de Oliver en los caps 62 ("They're cold"), 66 ("You never take that off"), 67 ("Your bag's still swinging") y 68 ("The clock's dead"). Es el mismo rasgo del mismo personaje en cuatro de siete capítulos, y en el 67 y el 68 caía dentro de una pelea. Se dejó solo el del 66, donde el shock es real, y se quitaron los otros tres.

También se corrigió esto:
- **Cap 63.** Oliver le decía a Maren "That's twice you've put that down". Era otra línea de Oliver del mismo tipo y se cortó; queda solo el gesto de Maren con el bolígrafo. El precio del libro de flora ya no se mira "out of habit", porque el 67 usa el hábito de contable de Oliver; ahora es un detalle del objeto.
- **Cap 65.** Se cortó el intercambio "You said Yusuf." / "I said Yusuf for the first ten". Daba por hecha una apuesta de Asha que no sale en la página. Se cortó también "Nobody had fixed it all winter" del grifo, que con el fluorescente del 66 y la grieta del 67 hacía tres aparatos sin arreglar seguidos.
- **Cap 67.** La ventana con la grieta tapada con cinta se cambió por un lápiz gastado hasta el cabo junto al teclado, por la misma razón.
- **Cap 69.** "Dara turned her head toward him, which from Dara was a lot" repetía la fórmula del 62 ("which from Asha was quite a lot"); se dejó "Dara turned her head toward him." Además, "Pier's voice came over the intercom. Pause." se cambió por "Over the intercom, Pier called a pause."
- **Cap 66.** Había dos "to his other X" seguidos ("shifted the coat to his other hand" y "switched the receiver to his other ear"); el segundo pasa a "Park let the line hum a moment."
- **Cap 65.** "Oliver looked at his own hands" repetía el gesto de Yusuf unas líneas más abajo y el del 62; ahora es "Oliver turned his hands over on his knees."

## Rasgos de voz y estados añadidos

Todos salen de personajes, objetos y lugares que ya estaban en la escena.

| Cap | Rasgo | Línea |
|---|---|---|
| 62 | Secundario que bromea | Petra sobre el vino de Pier: "He says every year it's the last bottle. It's been the last bottle every year since I got here." |
| 62 | Detalle concreto e inútil | "Nadia's kitchen paper turned out to hold bread, burnt on one side, and it was gone before anyone admitted to eating it." |
| 63 | Detalle concreto e inútil | En el libro de flora: "Inside the front cover someone had penciled a price, four francs, and crossed it out." **Cifra inventada** |
| 63 | Estado, textura | Maren: "She picked the pen up again, then put it back down." |
| 64 | Diálogo que descarrila | Cuando Kaspar nombra a Hana y Maren: "The soup needed salt," Tomás said. / "It always does. I forget." Kaspar didn't move. "Hana. Maren." |
| 64 | Secundario con vida propia | La farmacéutica: "You want something for those knuckles. The cold here cracks them. Everyone thinks they're tougher than the cold the first winter." Tomás se va sin la crema |
| 64 | Gesto pequeño | "Tomás turned the glass a quarter turn on the table." |
| 65 | Detalle concreto | En el vestuario del ala este: "The tap in the corner dripped." Queda junto a "Park had learned not to think about it" |
| 66 | Detalle concreto e inútil | El teléfono de Park: "The cord didn't reach the pillow, so he had to sit up for every call." |
| 66 | Diálogo que descarrila bajo el shock | Tras la confesión de Sisi: "You never take that off," he said. / Sisi looked down at it like she hadn't noticed it was there. / "No," she said. |
| 67 | Detalle concreto | En el despacho de Voss: "A pencil worn down to a stub lay beside the keyboard, apart from the pens." |
| 67 | Oficio del personaje | Oliver en el cuaderno: "out of habit, ruled a line down the right side for cost", y después "The cost column had something in every row." |
| 68 | Humor que desinfla, tras la pelea | Pier: "My knees aren't on the evaluation team." |
| 69 | Detalle concreto e inútil | En la sala del briefing: "Someone had left an afternoon coffee cup on the projector, and a brown ring had dried into the plastic." |
| 70 | Detalle concreto, el único de la pelea | Oliver de rodillas: "One of the worms lay across his boot lace, twitching once, going nowhere." |
| 71 | Vidas que siguen fuera de la trama | Nadia y Sabine en la sala de espera hablan "mostly about whether the bar on the square would open before eleven and whether it served anything but coffee." |
| 71 | Estado del cuerpo, continuidad con el 70 | "The knees of his trousers were still stiff with forest mud." |

Retoques pequeños que también cuentan como voz:
- **Cap 63.** "Riku's index finger still raised without Riku knowing it. Or knowing perfectly well." La duda queda abierta.
- **Cap 66.** "Relief wasn't the word. It was closer to knowing where the ground was."
- **Cap 71.** Símil nuevo de Oliver, "Like the same document printed thirty times over itself, the ink of the first copy still showing through the rest", que sustituye al "as if someone had printed...". Y "The format was familiar; the codec wasn't."

## Puntos de carga para que los reescribas tú

- **Cap 62.** Clímax: Oliver ancla a Sabine y Lev la mira. Última línea: "But he slept better than he had in weeks."
- **Cap 63.** Ahora termina en "and Oliver walked the rest of the corridor with his hand on the stone". Antes era "He slept well that night", que repetía el final del 62.
- **Cap 64.** Última línea: "Outside, the snow at the edge of the road kept retreating."
- **Cap 66.** Clímax: la confesión de Sisi. Última línea: "What he did know was where the ground was."
- **Cap 68.** Última línea: la fecha que no elige. Se dejó porque engancha.
- **Cap 69.** Termina en "Let it finish forming", que engancha con el título del 70. No se tocó.
- **Cap 70.** Última línea: la linterna de Park. Engancha con el 71.
- **Cap 71.** Apertura: un párrafo de resumen ("What remained after that..."), que se dejó por ser estructura. Última línea: "He didn't say anything."

## Dudas de canon

- **Cap 69, Pier.** En HEAD, Pier avanza con Oliver por el flanco oeste ("Asha, Dara, Pier advancing with him on the west flank") y luego habla "from the other side of the grid" como flanco norte, y además hace una señal con la mano que Oliver ve. La tanda anterior lo corrigió: Pier va solo hacia el flanco norte y la pausa llega por el intercomunicador. Coincide con el briefing ("separate flanks, west and north"), pero conviene que lo confirmes.
- **Caps 70-71, minutos.** En el 70 Oliver dice "Twelve minutes" y lee "Thirteen minutes" en el Registro; en el 71, Voss archiva "the fourteen-minute figure". No se tocó.
- **Cap 64.** Tomás tiene ahora los nudillos agrietados por el frío. Es textura, pero si vuelve a salir sus manos, que no choque.
- **Cap 62.** Que lo que Nadia trae envuelto sea pan es nuevo, pero no sale de la escena.
- **Cap 66.** Se quitó una de las dos menciones de "page forty-three"; la cifra sigue en el texto.

## Filas para registro-rasgos.md

| Cap | Personaje | Rasgo | Tipo | Persiste |
|---|---|---|---|---|
| 62 | Petra | Broma sobre la "última botella" de Pier cada año | voz | - |
| 62 | Nadia | Lo que trae envuelto es pan quemado por un lado; desaparece sin que nadie admita comérselo | voz | - |
| 63 | (objeto) | Libro de flora con un precio a lápiz, cuatro francos, tachado | voz | - |
| 63 | Maren | Coge el bolígrafo y lo vuelve a dejar | textura | - |
| 64 | Tomás / Kaspar | "The soup needed salt" / "It always does. I forget." | voz | - |
| 64 | Farmacéutica de Riddes | Le recomienda crema para los nudillos; el frío de aquí los agrieta | voz | Nudillos agrietados de Tomás |
| 64 | Tomás | Gira el vaso un cuarto de vuelta | textura | - |
| 65 | Park | El grifo del vestuario del ala este gotea | textura | - |
| 66 | Park | El cable del teléfono de la mesilla no llega a la almohada | textura | - |
| 66 | Oliver | "You never take that off", el abrigo de Sisi, bajo el shock | voz | - |
| 67 | Voss | Lápiz gastado hasta el cabo junto al teclado | textura | - |
| 67 | Oliver | Traza por hábito una columna de coste en el cuaderno | voz | - |
| 68 | Pier | "My knees aren't on the evaluation team" | voz | - |
| 69 | (objeto) | Cerco de café seco sobre el proyector de la sala de briefing | textura | - |
| 70 | Oliver | Un gusano sobre el cordón de su bota, en la pelea | textura | - |
| 71 | Nadia y Sabine | Hablan de si el bar de la plaza abrirá antes de las once | voz | - |
| 71 | Oliver | Rodilleras del pantalón tiesas de barro del bosque | textura | - |

## Filas para sincronizacion-es.md

| Cap | Cortes con peso | Voz añadida que hay que traducir |
|---|---|---|
| 62 | El cierre de la escena de Voss ("as if it had always been built to do exactly that"); el comentario sobre la presencia de Lev; las explicaciones del silencio entre Lev y Sabine y entre Oliver y Sisi | Petra y la "última botella" de Pier; el pan quemado de Nadia |
| 63 | El cierre "It was enough to know there was something to learn. He slept well that night"; ahora acaba con Oliver y la mano en la piedra | El precio a lápiz tachado del libro de flora; Maren coge y deja el bolígrafo |
| 64 | El párrafo final de Tomás se queda en el centímetro que Kaspar se inclina | "The soup needed salt" y la respuesta de Kaspar; la farmacéutica y los nudillos, Tomás se va sin la crema; el vaso girado un cuarto de vuelta |
| 65 | Nada de trama; solo las fórmulas de la pelea | El grifo que gotea en el vestuario |
| 66 | Nada de trama | El cable del teléfono de Park; "You never take that off" y la respuesta de Sisi |
| 67 | Nada de trama | El lápiz gastado de Voss; la columna de coste en el cuaderno de Oliver |
| 68 | Nada de trama | Pier, "My knees aren't on the evaluation team" |
| 69 | **Continuidad:** Pier ya no avanza con Oliver por el oeste; va solo al flanco norte y pide la pausa por el intercomunicador. Revisar si el español tiene la misma contradicción | El cerco de café en el proyector |
| 70 | Nada de trama | El gusano sobre el cordón de la bota |
| 71 | El párrafo "Oliver understood, fourteen minutes was a documentable threshold...", que explicaba la mirada de Voss | Nadia y Sabine y el bar de la plaza; el barro en las rodillas de Oliver; el símil del documento impreso treinta veces |

## Revisión entre lotes

- Cap 63: quitado el bolígrafo de Maren y Cap 67: quitado el lápiz gastado de Voss. Los bolígrafos y lápices salían en siete capítulos entre el 22 y el 67.
