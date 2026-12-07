# Cuatro parejas AMAT / LoD, test ciego

2026-12-06. Mismo protocolo en todas: lectores Sonnet que predicen cada beat sin haber visto lo que viene y un juez ciego a qué texto es de quién. La pareja 1 tuvo un lector por texto; las demás, dos. Cada pareja la puntuó un juez distinto, así que **solo vale comparar dentro de cada pareja**, no entre parejas: el juez de la 4 fue más generoso con los dos textos.

| Pareja | Escena | EVENTO AMAT | EVENTO LoD | DETALLE AMAT | DETALLE LoD | Fuera de la línea AMAT | Fuera de la línea LoD |
|---|---|---|---|---|---|---|---|
| 1 | Cap 2 / Cap 2 (el trato) | 1.25 | 1.35 (podada) | 33 % | 47 % | — | — |
| 2 | Cap 40 / Cap 177 (pelea) | 1.25 | 1.36 | 30 % | 54 % | 35 % | 13 % |
| 3 | Cap 29 / Cap 61 (Park enseña) | 0.94 | 1.10 | 31 % | 35 % | 32 % | 35 % |
| 4 | Cap 20 / Cap 112 (pelea, Him / Milán) | 1.05 | 1.78 | 60 % | 94 % | 36 % | 27 % |

## Lo que se repite

1. **LoD es más previsible en las cuatro parejas, en lo que pasa y en el detalle.** La distancia va de casi nada (enseñanza) a enorme (Milán). Antes dije que en EVENTO no había diferencia; con cuatro parejas sí la hay, pequeña en tres y grande en una.
2. **La economía no aguanta.** En la pareja 3, LoD sale de la línea igual o más que AMAT. Gastar palabras fuera de la acción no es lo que separa los textos.

## Dónde LoD se hace más previsible

El Cap 112 es el extremo: 1.78 de EVENTO y casi todo el detalle adivinado. Su forma es una línea recta de intenciones cumplidas. Oliver calcula que puede conseguir más placas solo, lo dice, discute, hace la mochila, se va por la ventana, repasa el mapa, encuentra un grupo, entra, gana y llama a emergencias. Cada beat ejecuta lo que el anterior anunció.

En AMAT, lo que nadie predice son beats que no salen de la intención de nadie:
- Pareja 4: Corin baja a por agua y la conversación sobre la campaña de D&D a medias; "I don't have a comeback for that one"; Oliver se queda inconsciente y "so he woke up immediately".
- Pareja 3: el recuerdo de Schram que lo deja blanco; América protestando porque le toca enseñar a pelear "a Wielder"; Oliver sin entender nada.
- Pareja 2: el tigre de la excursión a los doce años; "Your hair", "You're sweating".
- Pareja 1: Doyle desaparece en vez de pagar (este es de LoD, y es de los pocos beats de LoD que nadie vio).

Lo que se cruza en el camino es otra persona con sus propias ganas, un recuerdo que interrumpe o el protagonista que falla o dice algo que no toca. En LoD, los personajes quieren algo y lo consiguen o no, pero por el camino previsto.

## Siembras

| Pareja | AMAT visibles / escondidas | LoD visibles / escondidas |
|---|---|---|
| 3 | 1 / 2 | 3 / 0 |
| 4 | 2 / 1 | 2 / 1 |

En la pareja 3, las siembras de LoD vienen señaladas ("Twelve years, Lev would tell him later"; el cotilleo sobre la chica nueva que trajo Voss). Las de AMAT van escondidas en una broma: "I can hardly do Sympathy" acaba decidiendo quién enseña qué. En la 4 empatan. No hay bastante para afirmar nada.

## Hipótesis que queda

**LoD avanza de intención en intención y AMAT deja que algo ajeno a la intención se cruce.** Explica el Cap 112 (todo intención), el 177 (bastante intención, con los detalles de la enemiga como excepción) y por qué la versión raíz del Cap 2 no mejoró: cambié imágenes, no la cadena de intenciones.

No está probada. Para medirla habría que marcar en cada beat si su resultado es el que un personaje anunció o buscaba, o si lo desvía algo que nadie buscaba, y contar en las ocho piezas.

## Límites

Todos los lectores y jueces son modelos. Hay ocho capítulos en total. AMAT es de 2023-2024, con un inglés todavía en formación, y el juez tenía orden de ignorar el estilo. El juez de cada pareja es distinto.

---

# Medición directa: qué mueve cada beat

2026-12-06. Dos jueces independientes (Sonnet) clasificaron los 98 beats de los ocho capítulos, mezclados y sin saber de quién era cada uno ni qué se buscaba. Etiquetas: CUMPLE (sale como un personaje quería o anunció), CHOCA (lo frena la intención del rival dentro del conflicto ya planteado), DESVÍA (lo cambia algo que nadie en la escena buscaba: un accidente, un tercero con sus propias ganas, un recuerdo, un comentario fuera de lugar, un fallo por torpeza o cansancio) y NADA (descripción sin giro). Rúbrica y etiquetas en el scratchpad de la sesión (`juez5/`).

**Acuerdo entre jueces:** 86 de 98 beats iguales, kappa 0.83. Es un acuerdo alto; la clasificación es fiable.

| | CUMPLE | CHOCA | DESVÍA | NADA |
|---|---|---|---|---|
| AMAT (44 beats), juez A / B | 32 % / 34 % | 18 % / 16 % | **27 % / 23 %** | 23 % / 27 % |
| LoD (54 beats), juez A / B | 37 % / 44 % | 35 % / 30 % | **6 % / 6 %** | 22 % / 20 % |

Por capítulo, beats DESVÍA (juez A / B):

| Pareja | AMAT | LoD |
|---|---|---|
| Cap 2 / Cap 2 | 2 / 1 de 13 | 1 / 1 de 18 |
| Cap 40 / Cap 177 | 4 / 4 de 11 | 2 / 2 de 15 |
| Cap 29 / Cap 61 | 1 / 0 de 9 | 0 / 0 de 11 |
| Cap 20 / Cap 112 | 5 / 5 de 11 | 0 / 0 de 10 |

**¿Los beats que desvían se predicen menos?** Cruzando con los tests de las parejas 2-4: los DESVÍA tienen 1.11 de EVENTO y un 39 % de detalle acertado; los CUMPLE, 1.38 y un 60 %. Van en la dirección esperada, con solo nueve beats DESVÍA en los que coinciden los dos jueces.

## Qué sale

1. **La diferencia existe y es grande: AMAT desvía cuatro veces más que LoD**, un 25 % de sus beats frente a un 6 %, y los dos jueces lo ven igual.
2. **No es que LoD "cumpla planes".** Cumple solo un poco más que AMAT. Lo que tiene de más es CHOQUE: casi todos los giros de LoD salen de la intención de alguien, propia o del rival. En AMAT, uno de cada cuatro sale de algo que nadie buscaba.
3. **Está concentrado en las peleas.** En el Cap 2 y en la pareja de enseñanza casi no hay diferencia. En las dos peleas de AMAT, entre cuatro y cinco beats de once desvían; en las de LoD, entre cero y dos.
4. **Los desvíos de AMAT, concretos:** Corin bajando a por agua y la campaña de D&D, el abrazo justo antes de que aparezca Him, la teoría sobre los legos en mitad de la pelea, el desmayo y "so he woke up immediately", Kiki llegando y descubriendo que Oliver no tiene ningún punto, el tigre de la excursión, el pánico que lo paraliza. **Los de LoD:** Doyle que desaparece en vez de pagar, el chico de los cubos que pregunta por una chica pelirroja.

## Límites

Ocho capítulos, jueces que son modelos, y el estilo de AMAT delata su origen aunque los jueces tuvieran orden de ignorarlo. Los textos de AMAT son de 2023-2024. La diferencia se apoya sobre todo en dos capítulos de pelea de AMAT.
