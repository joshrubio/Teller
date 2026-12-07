# Poda autónoma, inglés, caps 32-41

Pasada 1, rama `poda-en-pasada-1`, 2026-12-07. Skill `poda`, modo autónomo. Una tanda anterior dejó podados del todo o en parte los caps 32-40, sin informe; el 41 estaba sin tocar. Se revisó cada diff contra la skill, se corrigió lo que no cumplía y el 41 se podó desde cero. El español no se tocó.

## Cifras

| Cap | Palabras antes | Después | Cambio | REVISAR antes | Después |
|---|---|---|---|---|---|
| 32 | 4099 | 3642 | -11 % | 3 | 0 |
| 33 | 3406 | 3163 | -7 % | 4 | 0 |
| 34 | 3081 | 2897 | -6 % | 5 | 0 |
| 35 | 2368 | 2184 | -8 % | 3 | 0 |
| 36 | 2447 | 2223 | -9 % | 5 | 1 (párrafo-golpe en el límite; las cuatro frases cortas se quedan) |
| 37 | 2817 | 2563 | -9 % | 5 | 1 (falso positivo, "didn't know yet" en el diálogo de Pier sobre su pasado) |
| 38 | 3088 | 2865 | -7 % | 4 | 0 |
| 39 | 2747 | 2494 | -9 % | 3 | 1 (negate-correct, dos casos que se quedan) |
| 40 | 2107 | 1993 | -5 % | 4 | 1 (falso positivo, opening-aside) |
| 41 | 2527 | 2398 | -5 % | 1 | 0 |
| **Total** | **28.687** | **26.422** | **-8 %** | **37** | **4** |

Ningún capítulo pasa del 25 %. "Antes" es la versión de HEAD; "después", la del árbol de trabajo. Ninguno tiene dos puntos, paréntesis ni raya fuera del título, y las diez líneas de título siguen en su sitio.

## Correcciones sobre lo que dejó la tanda anterior

- **Cap 32.** Se quitó una frase metida dentro de una réplica de Mariana ("You can smell one kitchen instead of the whole building"), porque tocaba un diálogo existente.
- **Cap 34.** Se quitó el "What for?" añadido a la réplica de Báthory, por lo mismo.
- **Cap 35.** Se quitó "His jacket is still on the chair", de Mariana en la acera. Repetía el rasgo que ya tiene en el Cap 33 y era una cosecha planificada, no textura. Si te gusta el eco, es una opción tuya.
- **Cap 37.** Se restauró la réplica de Pier sobre Lausana tal como estaba ("Third month here. Applied physics lab in Lausanne. I didn't know yet this was where I'd end up."). La reescritura anterior cambiaba el sentido, porque situaba la reunión del laboratorio después de llegar al Centro.
- **Cap 38.** Se quitó "My mother still unplugs the toaster when I visit", de Riku. Inventaba un familiar y unas visitas a casa que la ficha no recoge.
- **Cap 40.** Se varió la segunda "hands on the wheel" ("sat a moment with the engine off").

## Errores de HEAD que se arreglaron

- **Cap 34.** La réplica de Park por radio estaba rota en HEAD ("...on Rua do Carmo..." he said, catching the street name..., ," another...). Se rehízo en dos frases sin cambiar la información.
- **Cap 35.** Báthory aparecía con pronombres femeninos (her, she, herself) en todo el capítulo. Se pasó a masculino, según la ficha y el español. Costa aparecía con "his"; se pasó a "her", como en el resto de capítulos. "Vigília" pasa a "Vigil", como en el Cap 33.

## Cortes con peso

- **Cap 32.** El párrafo final duplicado ("Park thought about the courtyard, about the candle...") y la frase "There was no way to settle that question tonight". También se fueron el silencio interpretado de Ferreira junto a la ventana y "something ancient showing through the young face".
- **Cap 33.** Los silencios explicados del cierre de la reunión y del temblor ("The silence that followed was worse than the tremor itself", reescrito como hecho).
- **Cap 34.** Nada de trama. Se quitaron los "not X, but Y" de la pelea y los "as if".
- **Cap 35.** "There was nothing left to say in that room." La reflexión de Park en la acera se condensó, y el remate "That, this time, didn't feel like a victory either" se fue.
- **Cap 36.** Los dos aforismos de cierre, "The difference between the two versions was what separated an accident from a tool" y la última línea "The difference mattered." Ahora acaba en "...or that she needed to control him better."
- **Cap 37.** Explicaciones de Yusuf y de la postura. No hay cortes de trama.
- **Cap 38.** Los silencios interpretados ("The silence that followed had a specific quality..."). La conclusión de Riku se reformuló sin la negación ("it's the precision that changes with calm, and the size is something else... two variables"). El eco de Oliver queda en "*two variables*".
- **Cap 39.** La frase repetida de la ciudad que no sabe lo que perdió (aparecía dos veces seguidas) y el aforismo "That was, maybe, what no one had ever fully explained to him about strength..."
- **Cap 40.** Nada de trama, solo muletillas.
- **Cap 41.** "She didn't have to. Park heard it anyway, in the exact weight..." (queda "She didn't say the word trust."). La última frase antes del cierre repetía la fórmula final del Cap 39 ("for the first time since landing... the clock"); ahora es "Somebody with rank was on the clock with him now." También se fueron la repetición de Park a Cartwright de lo que acababa de oír, los "before Park could ask" duplicados, "Katalin didn't answer right away" y "something finishing its click into place". Katalin ya no se pone de pie dos veces.

## Rasgos de voz y estados añadidos

Todos salen de personajes, objetos o lugares que ya estaban en la escena.

| Cap | Rasgo | Línea |
|---|---|---|
| 32 | Secundario que bromea con su vida | El viejo de las cartas: "Eight months for a candle. Forty years I've been losing to him and nobody gives me a certificate." Su compañero recoge la baza "and didn't dignify it" |
| 32 | Oficio | Salgado saca un bolígrafo y busca dónde escribir; al final ha llenado el reverso de un recibo por las dos caras |
| 32 | Diálogo que descarrila | Bruno, tras el primer Manto, mira la ventana abierta: "Somebody's burning garlic." La chica del pelo corto: "Third floor always burns the garlic." **El tercer piso es un detalle inventado**; la escena ya tenía a alguien cocinando arriba con ajo |
| 33 | Manía de oficio | Costa apunta "forty-something", luego "twelve", y hace la suma en el margen |
| 33 | Detalle concreto bajo angustia | Mariana: "He didn't even take a jacket. It was on the chair." |
| 33 | Transeúnte | Durante el temblor, un viejo junto a Park ahueca la palma alrededor de la llama de su vela y la mantiene así mientras la calle se mueve |
| 34 | Diálogo que descarrila | El hombre del andamio, recién despertado: "I was holding the candle. I was only holding the candle." |
| 34 | Detalle inútil | Un calendario de un año ya lejano cuelga de un clavo junto al panel de la sala de máquinas |
| 35 | Detalle concreto | El cabestrillo de Ferreira lo improvisó Salgado con el paño de la cocina, que aún olía un poco a café |
| 36 | Símil nuevo | La firma de Asha está organizada "the way a desk looks after someone has spent the night sorting it" |
| 36 | Oficio | Maren pega una tira de cinta junto a la grieta del cristal y escribe la hora con rotulador |
| 36 | Detalle inútil | Oliver traza una línea en el dorso de la mano con el bolígrafo doblado. "It still wrote." |
| 37 | Oficio | Yusuf le toca la zona lumbar con dos dedos y la columna de Oliver encuentra la línea sola |
| 37 | Secundario que bromea con su vida | Riku: "I haven't finished a video in two years. They all freeze at the good part." **Los dos años son una cifra inventada** |
| 38 | Detalle concreto | Hana: "I found the pens this morning. Half of them were dry." |
| 38 | Textura | El móvil muerto de Pier, boca abajo en el banco durante la sesión con Riku; al final lo recoge y se lo guarda |
| 38 | Gesto pequeño | Riku arranca musgo de una junta del suelo mientras habla |
| 39 | Roce entre personajes | Vitória, al darle el cargador: "Bring it back. It's the only one in the building that fits Rui's phone." |
| 39 | Oficio | El recepcionista del hotel mira el billete al trasluz de la lámpara, le da la vuelta, lo vuelve a mirar y solo entonces le da la llave |
| 39 | Retoque | "Park let a few seconds of road go by" sustituye un silencio |
| 40 | Detalle inútil | La guantera traquetea en cada bache; Katalin le da con el talón de la mano y vuelve a traquetear |
| 40 | Secundario que bromea con su vida | Katalin: "I still go to the gatherings. I'm the cousin who brings the wine and leaves before the speeches." |
| 41 | Gesto de confianza | La tía abuela le tiende una rodaja de pimiento sin girar la cabeza y Katalin la coge sin detenerse |
| 41 | Manía de rutina | En el pasillo, Katalin pasa por encima de la tercera tabla sin mirar. Park la pisa |
| 41 | Detalle inútil | La única silla libre del despacho tiene un cojín atado al asiento con cordel |
| 41 | Retoque | "The line went quiet, longer than the last time. No typing." Recoge el tecleo de Cartwright del Cap 39 sin explicarlo |

El Cap 35 se queda con un solo rasgo. Casi todo el capítulo es pelea y duelo, y no había más huecos de textura que no pesaran.

## Puntos de carga para que los reescribas tú

- **Cap 32.** Apertura: "The hospital couldn't do anything for Bruno." Última línea: "He wondered how many of the people Mariana loved as family had already chosen, quietly, the other house."
- **Cap 33.** Apertura: "AMAT-HU had opened its file." Última línea: "It was the stampede."
- **Cap 34.** Clímax: la mancha de aceite y la llamarada azul. Última línea: Rafa a punto de intervenir.
- **Cap 35.** Clímax: la bola de fuego que se traga a Rafa. Última línea: "Four hours. That was all the lead Báthory had on them toward a city none of them knew yet."
- **Cap 36.** Última línea: Oliver no sabe si Maren confía más en él o necesita controlarlo mejor.
- **Cap 37.** Última línea: "It was noise. But the noise had frequency."
- **Cap 38.** Última línea: "Oliver filed that with the data he didn't yet know what to do with, but knew wasn't small." Sigue cerca de la fórmula "filed it away".
- **Cap 39.** Última línea: el reloj de Cartwright, que ya no es lo único que corre.
- **Cap 40.** Última línea: lo que Katalin quiere enseñarle está dentro de la casa.
- **Cap 41.** Clímax: la marca en la muñeca de Katalin. Última línea: "No," she said... "We're not."

## Dudas de canon

- **Cap 32.** El "tercer piso" de la cocina de la vecindad de Mouraria es inventado.
- **Cap 33 y 35.** Mariana dice que Rafa se dejó la chaqueta en la silla. Es textura del Cap 33 y no se recoge después.
- **Cap 37.** Riku lleva dos años sin terminar un vídeo. La cifra es inventada; según la ficha, la estática se manifestó en la pubertad.
- **Cap 39.** En HEAD el cargador era "a charger that wasn't hers", y más abajo sigue "Vitória's charger". La tanda anterior quitó "that wasn't hers" y añadió que es el único que sirve para el móvil de Rui. No contradice nada, pero conviene que lo mires.
- **Cap 40.** Que Katalin siga yendo a las reuniones familiares cuadra con la ficha, porque fue Zoltán quien dejó de ir. Lo del vino es un hábito suyo inventado.
- **Cap 41.** Park resume a Cartwright como "Two armed men", sin decir que uno es Báthory. Katalin solo menciona el brazo vendado.
- **Español.** Los caps 32-41 en español conservan todo lo cortado y no tienen los rasgos nuevos.

## Filas para registro-rasgos.md

| Cap | Personaje | Rasgo | Tipo | Persiste |
|---|---|---|---|---|
| 32 | Viejo de las cartas (Mouraria) | Cuarenta años perdiendo y nadie le da un certificado | voz | - |
| 32 | Salgado | Llena el reverso de un recibo por las dos caras mientras Mariana enseña | textura | - |
| 32 | Bruno | "Somebody's burning garlic" tras el primer Manto; el tercer piso siempre quema el ajo | voz | - |
| 33 | Costa | Hace la suma de la edad de Báthory en el margen | textura | - |
| 33 | Mariana | Rafa no se llevó la chaqueta, estaba en la silla | voz | - |
| 33 | Viejo de la Vigilia | Ahueca la palma alrededor de la llama durante el temblor | textura | - |
| 34 | Hombre del andamio | "I was only holding the candle" | voz | - |
| 34 | Sala de máquinas de Santa Justa | Calendario de un año lejano colgado de un clavo | textura | - |
| 35 | Salgado / Ferreira | Cabestrillo con el paño de la cocina, que huele a café | textura | - |
| 36 | Asha | Firma organizada como un escritorio ordenado de noche, símil | voz | - |
| 36 | Maren | Cinta junto a la grieta con la hora a rotulador | textura | La grieta del cristal lleva una tira de cinta con la hora |
| 36 | Oliver | Prueba en el dorso de la mano que el bolígrafo doblado sigue escribiendo | textura | - |
| 37 | Yusuf | Dos dedos en la zona lumbar y la columna de Oliver encuentra la línea | textura | - |
| 37 | Riku | Hace dos años que no termina un vídeo, todos se congelan en lo mejor | voz | - |
| 38 | Hana | Encontró los bolígrafos esa mañana y la mitad estaban secos | voz | - |
| 38 | Pier | Móvil muerto boca abajo en el banco durante la sesión de Riku | textura | - |
| 38 | Riku | Arranca musgo de una junta del suelo | textura | - |
| 39 | Vitória | El cargador es el único del edificio que sirve para el móvil de Rui, que se lo devuelva | voz | Park lleva el cargador de Vitória |
| 39 | Recepcionista del hotel de Nyugati | Mira el billete al trasluz dos veces antes de dar la llave | textura | - |
| 40 | Katalin | Golpea la guantera que traquetea, y sigue traqueteando | textura | - |
| 40 | Katalin | Sigue yendo a las reuniones familiares, lleva el vino y se va antes de los discursos | voz | - |
| 41 | Tía abuela de Katalin | Le tiende una rodaja de pimiento sin mirar | textura | - |
| 41 | Katalin | Pasa por encima de la tercera tabla del pasillo sin mirar; Park la pisa | textura | - |
| 41 | Despacho de Katalin | Silla con un cojín atado con cordel | textura | - |

## Filas para sincronizacion-es.md

| Cap | Cortes con peso | Voz añadida que hay que traducir |
|---|---|---|
| 32 | El párrafo final duplicado y "There was no way to settle that question tonight"; el silencio de Ferreira junto a la ventana; "something ancient showing through the young face" | El viejo de las cartas y el certificado; Salgado y el recibo; Bruno: "Somebody's burning garlic" y la chica: "Third floor always burns the garlic" |
| 33 | Silencios explicados en la reunión y en el temblor | Costa suma en el margen; Mariana: la chaqueta en la silla; el viejo que ahueca la palma sobre la vela |
| 34 | Ninguno de trama. Revisar en ES la réplica de radio que en EN estaba rota | El hombre del andamio: "I was only holding the candle"; el calendario viejo en la sala de máquinas |
| 35 | "There was nothing left to say in that room"; la reflexión de la acera condensada y sin "didn't feel like a victory either". En EN se corrigió el género de Báthory y de Costa; comprobar que en ES estén bien | El cabestrillo con el paño de cocina que huele a café |
| 36 | Los dos aforismos finales, "accident from a tool" y "The difference mattered" | Símil del escritorio ordenado; Maren y la cinta con la hora; "It still wrote" |
| 37 | Ninguno de trama | Yusuf, dos dedos en la zona lumbar; Riku y los vídeos que se congelan |
| 38 | Silencios interpretados; la conclusión de Riku reformulada sin negación ("two variables") | Hana y los bolígrafos secos; el móvil muerto de Pier; Riku y el musgo |
| 39 | La frase duplicada de la ciudad que no sabe; el aforismo "what no one had ever fully explained to him about strength" | Vitória y el cargador de Rui; el recepcionista y el billete al trasluz |
| 40 | Ninguno de trama | La guantera de Katalin; Katalin trae el vino y se va antes de los discursos |
| 41 | "She didn't have to. Park heard it anyway..."; la frase del reloj que repetía el final del Cap 39, ahora "Somebody with rank was on the clock with him now"; Park ya no repite la información a Cartwright | La rodaja de pimiento de la tía abuela; la tercera tabla del pasillo; el cojín atado con cordel; "No typing" |
