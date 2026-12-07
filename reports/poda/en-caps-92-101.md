# Poda autónoma, inglés, caps 92-101

Pasada 1, rama `poda-en-pasada-1`, 2026-12-07. Skill `poda`, modo autónomo. Los diez capítulos estaban sin tocar. El español no se tocó, y tampoco ningún archivo fuera de estos capítulos y este informe.

**Aviso de registro.** `registro-rasgos.md` llega hoy hasta el Cap 71 (más el 112). Los caps 72-91 no tienen filas todavía, así que no pude comprobar los rasgos de los cinco capítulos anteriores al 92 (87-91). Dentro del lote no se repite el mismo personaje con rasgo en menos de cinco capítulos, salvo los casos que se señalan abajo, que son de tipos distintos.

## Cifras

Palabras y REVISAR según `meter.py --lang en`; "antes" es la versión de HEAD.

| Cap | Palabras antes | Después | Cambio | REVISAR antes | Después |
|---|---|---|---|---|---|
| 92 | 2500 | 2338 | -6 % | 4 | 0 |
| 93 | 2332 | 2193 | -6 % | 3 | 0 |
| 94 | 2142 | 2034 | -5 % | 5 | 0 |
| 95 | 3225 | 3153 | -2 % | 5 | 1 (negate-correct: el "skill, not a luxury" de Reber en diálogo y "It wasn't the punch Oliver was expecting to block. It was the one he was expecting to *use*", que se gana el sitio) |
| 96 | 2844 | 2736 | -4 % | 3 | 0 |
| 97 | 1938 | 1912 | -1 % | 4 | 2 (negate-correct en la lista del expediente; foreshadow "didn't know yet" en la última línea, que no se toca) |
| 98 | 1987 | 1854 | -7 % | 5 | 2 ("It wasn't a monster... It was her father", que prepara el título; un "didn't answer" en el párrafo final) |
| 99 | 2640 | 2579 | -2 % | 6 | 2 (negate-correct en una enumeración; explains-shown con falsos positivos, "I knew" en diálogo de Anka) |
| 100 | 2135 | 2064 | -3 % | 2 | 0 |
| 101 | 3321 | 3257 | -2 % | 3 | 0 |
| **Total** | **25.064** | **24.120** | **-4 %** | **40** | **7** |

El recorte es corto porque estos capítulos ya eran densos de escena. En el 95 y el 101 casi todo es acción y había poco que quitar sin tocar la pelea.

## Qué se quitó, en general

- **"Exact", "exactly", "precisely", "the same"**, la muletilla más frecuente del lote, de 3-10 por capítulo a 0-1.
- **"Not X, but Y" y "It wasn't X. It was Y"**, sobre todo en las peleas del 95 y del 97 ("Pier went first, not against Dax directly, but...", "This wasn't flight anymore. It was a different decision").
- **Silencios y gestos interpretados.** "the kind of silence Maren used to process", "the kind of silence that gives away that...", "a gesture that meant nothing except...", "the kind of silent acceptance that, evidently, Riku needed". Queda el gesto.
- **"Didn't answer right away"**, cambiado por una acción o cortado.
- **"As if"**, de 2-6 por capítulo a 0-2.
- **Anticipaciones genéricas de Voss en el 93.** "something he'd spend years afterward ashamed of", "not even on the nights, years later, when he still tried to reconstruct it". Se dejaron las concretas, como los ojos que ningún Domain de Apariencia disfraza y "the American boy who would learn to read Odem".
- **Frases repetidas dentro del capítulo.** En el 93, "the man said, and something" dos veces y "right away. When he did" dos veces; en el 99, "one of the few names" y "a little over a week"; en el 101, "angle from where he stood" y "had nothing to do with".

## Cortes con peso por capítulo

- **92.** "It wasn't a relationship built on grand gestures. It was a relationship built on who did what", que repetía la lista anterior. La explicación de por qué Sabine se calla ("She never said directly that what he did worried her. She said it with her body"). "Lev counted the envelope without it looking like counting" repetía la fórmula de Sabine ("verify without it looking like verifying") y ahora es "Lev ran a thumb along the edge of the bills, a count that took a second".
- **93.** El cierre de la primera sección de Voss pierde la noche en que intenta reconstruir la frase. "with uncomfortable clarity, how much he'd come to depend on that presence without ever admitting it to himself" queda en "how much he'd come to depend on that presence".
- **94.** "Asha put the rest together in her head without needing more than that, the pattern was already clear...", cortado a "Asha put the rest together on her own". La explicación del silencio de Anka en el patio.
- **95.** "The phrase already carried its own weight without needing clarification", tras "everything else". "That was the pattern Oliver had been hunting" pasa a "Oliver had been hunting that pattern".
- **96.** "It wasn't pride. It was that sitting...", sobre Johanna. El párrafo de Noa que leía la cara de Riku y Nadia queda en "Noa looked from one face to the other, saw two people who still hadn't done the math, and went on".
- **97.** Nada de trama; solo las negaciones de la pelea.
- **98.** "with a clarity she hadn't asked for". La interpretación del silencio de Pier al abrir la puerta. **"She found Petra later"** pasa a "Nadia found Petra later": tras la escena de Anka y Oliver, el "she" se leía como Anka. No cambia el hecho, solo aclara el sujeto.
- **99.** "as if he needed his hands busy to say this", de Pier con el nudo. La doble mención de Anka girando la cabeza "the way she turned toward a newly lit Odem". **Pier:** "Eleven years here taught me one thing" pasa a "If my time here taught me anything", porque la ficha de Pier marca "once años" como muletilla del autor que hay que variar.
- **100.** "with the uncomfortable clarity of someone who's spent days gathering pieces", y la segunda "same uncomfortable clarity".
- **101.** La coda de Riku tras perder ("and who'd learned, along the way, that a loaded punch wasn't enough...") la dice ya Noa en la línea siguiente. "and that was why everyone followed his orders instead of their own instincts".

## Rasgos de voz y estados añadidos

Todos salen de personajes, objetos y lugares que ya estaban en la escena. Ninguno dura fuera de ella. En las peleas (95, 97, la caída del 101) no se añadió nada dentro de la acción.

| Cap | Rasgo | Línea |
|---|---|---|
| 92 | Manía pequeña, textura | La taza: "with a chip in the rim that Sabine always turned away from her mouth." |
| 92 | Detalle concreto e inútil | Aurelio: "He wiped his hands on a rag that was dirtier than they were." |
| 93 | Estado de una secundaria | La directora del hogar, que no duerme: "it showed on her face before she said a word, and in the coffee she gave him, which had been reheated more than once." |
| 93 | Vida que sigue fuera de la trama | Voss en la acera: "A delivery van was double-parked with its hazards on, the driver arguing with someone through an earpiece." |
| 94 | Oficio, gesto | Johanna en la sesión de cuerdas: "coiling a rope over her elbow without looking at it" |
| 94 | Detalle concreto | La reunión en el cuarto de Oliver: "There weren't enough places to sit; Petra ended up on the windowsill and Nadia on the foot of the bed." |
| 95 | Estado del cuerpo, continuidad con el 94 | Antes del ejercicio: "Riku tugged his sleeve down over the bruised arm, though nobody across the clearing could have seen it from there." |
| 95 | Detalle concreto e inútil | Las pantallas del hangar: "A dead strip of pixels ran across one of the screens, right through the forties, and Pier had to lean in to find himself." |
| 96 | Detalle concreto e inútil | La explanada: "cones, one of them run over at some point and leaning for good" |
| 96 | Gesto, textura | Noa: "still holding the water bottle, peeling the label off in one long strip." |
| 97 | Vida que sigue fuera de la trama | El piso franco: "Someone upstairs was moving furniture, a long scrape and then a pause, over and over." |
| 97 | Humor que desinfla | En el coche: "Nobody spoke for the first few minutes, except Sofia, once, to say she was bleeding on the rental." |
| 98 | Detalle concreto | El instructor: "advancing the slide with a remote that needed two tries" |
| 98 | Gesto, textura | Petra: "Petra had been untangling the cord of a pair of earphones and kept at it, waiting." |
| 99 | Detalle concreto e inútil | Los carillones: "One chime in the nearest row was a slightly different color from the rest, a replacement, and rang half a tone flat." |
| 99 | Estado, objeto de la escena | Oliver en la fuente: "which ran so weakly it gave him a reason to stand there." |
| 100 | Detalle concreto e inútil | La agencia de viajes: "with a poster of some beach in the window faded by the sun to nothing but blue" |
| 100 | Vida que sigue fuera de la trama | El aeropuerto: "one of them running a floor polisher in slow circles around a single bench, again and again" |
| 101 | Detalle concreto e inútil | La furgoneta: "On the dashboard of the lead van someone had once stuck a cartoon sun, and nobody at AMAT had bothered to peel it off." |
| 101 | Estado, textura | Asha en la enfermería: "her climbing helmet still clipped to her belt, forgotten" |

Retoques pequeños que también cuentan como voz:
- **92.** "When something really mattered, they spoke slower, not louder." Se quedó la frase y se cortó la coda con "as if".
- **93.** "Strangely, it sounded like the truth." Y la duda que no se resuelve del final de Kaspar: "The sentence trailed off, or Voss never managed to remember it whole."
- **95.** Dax se queda mirando "as if whatever happened to Yegor wasn't his concern, or was the kind of thing he preferred not to prevent". Se dejó la duda abierta.
- **96.** Riku se ata la chaqueta, no los cordones, en la primera escena, porque al final del capítulo vuelve a atarse las botas.
- **101.** "her whole body shaking harder than the cold could explain."

Repeticiones de personaje dentro del lote, todas de tipo distinto: Petra en el 94 (sitio en el alféizar, de grupo) y en el 98 (cable de los auriculares); Pier en el 95 (píxeles) y ningún otro; Riku en el 95 (manga) y ningún otro; Oliver solo en el 99.

## Puntos de carga para que los reescribas tú

- **92.** Apertura: "The apartment smelled like nothing, and that was what Lev wanted." Última línea: el coche gris aparcado delante del edificio vacío. Engancha con el 97 y no se tocó.
- **93.** Clímax: Furrer y el hallazgo Verhoeven. Última línea: "Voss felt like the ground, though tilted, was still holding him up."
- **94.** Última línea: quién tendrá que decidir cuánto arriesga contando la verdad. Engancha con el 98.
- **95.** Clímax: el giro de Oliver contra Yegor. Última línea: "He filed the comparison away for later..."
- **96.** Última línea: "it wasn't the number that had really changed that day."
- **97.** Clímax: el contenedor de Lev. Última línea: "...run toward each other's danger instead of away from it."
- **98.** Apertura: el olor de la Sala de Clasificación. Última línea: "...stopping to wonder if it hurt on the other side."
- **99.** Última línea: "Oliver opened the Registry and said nothing else. Neither did she." Engancha con el 100-101.
- **100.** Última línea: el embarque de Yusuf. Engancha con Colombia.
- **101.** Clímax: los dos Dobles de Dara. Última línea: "the only number the system had decided was worth moving was one."

## Dudas de canon

- **Caps 92 y 97, la estación.** En el 92, Lev y Sabine se citan en la estación pequeña de las afueras y de ahí van a la estación central para comprar billetes. En el 97, el equipo de Park rastrea la huida por "the small station on the outskirts" y un empleado confirma allí a los dos pasajeros. No se tocó.
- **Caps 92 y 97, Aurelio.** En el 97, Aurelio dice que le contaron "that they were leaving that same night" y que se llevaron lo que tenía sin esperar al pedido completo. En la escena del 92 no se lo dicen. Puede ser una visita que no sale en página. Además, en el 97 Park reconoce a Aurelio por haberlo visto "weeks earlier, in another city... stepping out of a double-parked car with a blanket in the back seat still holding the shape of a body", algo que no he encontrado en estos capítulos.
- **Cap 93, edad de Anke.** Voss la encuentra con "eight or nine" años hace treinta. Eso le da unos 38-39 años en 2026, y la ficha dice ~40-45. Es una diferencia pequeña.
- **Anka / Anke.** El manuscrito inglés usa "Anka" en los caps 83-119 y la ficha es "Anke Verhoeven". Supongo que es intencionado (nombre que usa en San Gotardo), pero conviene confirmarlo.
- **Cap 95, nombres.** "The other two, still nameless to the rest of the group, but not to Oliver" y unas líneas después el narrador nombra a Lukas y Rasmus y Asha ya los tiene en su informe. No se tocó.
- **Cap 95, orden del grito de Dax.** El grito "I need backup here, now!" se cuenta en la sección de Pier y Petra; luego la sección siguiente vuelve atrás ("Dax saw it first") y lo sitúa después de ver a Yegor. Se lee, pero el salto temporal puede confundir.
- **Cap 99, el viento.** Oliver oye fragmentos "when the wind shifted" en el foso secundario, que parece interior. No se tocó.
- **Cap 101, el hombro.** Se describe como dislocado ("her shoulder dislocated") y Dara dice "once your shoulder isn't broken". Puede ser habla suelta.
- **Cap 99, Pier.** Cambié "Eleven years here" por "If my time here", según la nota de la ficha de Pier sobre la muletilla de los once años. El dato sigue siendo canon; solo cambia la fórmula.
- **Cifras pequeñas inventadas:** ninguna.

## Filas para registro-rasgos.md

| Cap | Personaje | Rasgo | Tipo | Persiste |
|---|---|---|---|---|
| 92 | Sabine | Gira la muesca del borde de la taza para no beber por ahí | textura | - |
| 92 | Aurelio | Se limpia las manos con un trapo más sucio que ellas | voz | - |
| 93 | Directora del hogar | Café recalentado más de una vez | textura | - |
| 93 | (calle) | Furgoneta en doble fila con los intermitentes; el conductor discute por el auricular | voz | - |
| 94 | Johanna | Enrolla una cuerda en el codo sin mirarla | textura | - |
| 94 | Petra y Nadia | No hay sitio en el cuarto de Oliver: alféizar y pie de la cama | textura | - |
| 95 | Riku | Se baja la manga sobre el moratón del brazo | textura | Moratón del brazo de Riku (Cap 94) |
| 95 | Pier | Franja de píxeles muertos en la pantalla del hangar; se acerca para encontrarse | textura | - |
| 96 | (objeto) | Cono atropellado que se quedó torcido | textura | - |
| 96 | Noa | Despega la etiqueta de la botella en una sola tira | textura | - |
| 97 | (piso franco) | Alguien arrastra muebles en el piso de arriba, con pausas | textura | - |
| 97 | Sofia | Herida, dice que está sangrando en el coche de alquiler | voz | - |
| 98 | Instructor de Clasificación | El mando del proyector necesita dos intentos | textura | - |
| 98 | Petra | Desenreda el cable de unos auriculares mientras Nadia habla | textura | - |
| 99 | (objeto) | Un carillón de repuesto, de otro color, suena medio tono bajo | voz | - |
| 99 | Oliver | La fuente sale tan floja que le da excusa para quedarse | textura | - |
| 100 | (agencia de viajes) | Póster de una playa desteñido por el sol hasta quedar solo azul | voz | - |
| 100 | (aeropuerto) | Pulidora dando vueltas lentas alrededor de un solo banco | textura | - |
| 101 | (furgoneta) | Pegatina de un sol de dibujos en el salpicadero que nadie despegó | voz | - |
| 101 | Asha | El casco de escalada aún enganchado al cinturón en la enfermería | textura | - |

## Filas para sincronizacion-es.md

| Cap | Cortes con peso | Voz añadida que hay que traducir |
|---|---|---|
| 92 | "It wasn't a relationship built on grand gestures..."; la explicación del cuerpo de Sabine; "counted the envelope without it looking like counting" pasa a contar con el pulgar | La muesca de la taza que Sabine gira; el trapo de Aurelio |
| 93 | Las anticipaciones genéricas de Voss (la vergüenza de años, las noches reconstruyendo la frase); la dependencia de Cartwright "without ever admitting it" | El café recalentado de la directora; la furgoneta en doble fila |
| 94 | La deducción de Asha "without needing more than that"; la explicación del silencio de Anka en el patio | Johanna enrolla la cuerda; el alféizar y el pie de la cama |
| 95 | "The phrase already carried its own weight..."; las negaciones de la pelea | La manga de Riku sobre el moratón; los píxeles muertos y Pier |
| 96 | "It wasn't pride" sobre Johanna; la lectura de caras de Noa; Riku se sube la cremallera en vez de atarse los cordones en la primera escena | El cono torcido; la etiqueta de la botella de Noa |
| 97 | Nada de trama | Los muebles arrastrados arriba; Sofia y el coche de alquiler |
| 98 | **Sujeto:** "Nadia found Petra later" en lugar de "She found Petra later". Revisar si el español tiene la misma ambigüedad | El mando del proyector; el cable de los auriculares de Petra |
| 99 | **Pier:** "Eleven years here taught me one thing" pasa a "If my time here taught me anything"; revisar el "once años" en español. "That night Petra tried" en lugar de "she" | El carillón de medio tono; la fuente floja de Oliver |
| 100 | Las dos "uncomfortable clarity"; "the kind of business that survived precisely because..." | El póster desteñido de la agencia; la pulidora del aeropuerto |
| 101 | La coda de Riku tras perder con Noa; "and that was why everyone followed his orders" | La pegatina del sol en la furgoneta; el casco de Asha |
