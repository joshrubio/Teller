# Síntesis del análisis de raíz

2026-12-06. Recopila lo que se ha probado en la investigación del slop, qué ha caído, qué se sostiene y cómo podría aplicarse a las skills `escritura` y `poda`. No es un plan cerrado; es material para pensar.

Documentos de detalle: `informe-cap-2.md`, `test1-podada.md`, `control-amat.md`, `cuatro-parejas.md`, `perfil-farid.md`.

## Lo que ha caído

| Idea | Por qué cae |
|---|---|
| La raíz es que la trama se adivina | En lo que pasa, AMAT y LoD se adivinan parecido en tres de cuatro parejas. Un pago preparado tiene que poder adivinarse. |
| Reescribir imágenes desde un perfil de personaje | La versión raíz del Cap 2 no mejoró en nada medible. La mejora que yo vi salía de mi propia puntuación. |
| La economía, gastar palabras fuera de la acción | En la pareja de enseñanza, LoD sale de la línea igual o más que AMAT. |
| La "inversión de papeles" como regla | Salía de cuatro ejemplos míos, puntuados por mí. El juez no la confirmó. |

## Lo que se sostiene, con sus límites

1. **Desvío.** Un 25 % de los beats de AMAT los mueve algo que nadie en la escena buscaba; en LoD, un 6 %. Dos jueces coinciden (kappa 0.83). Está concentrado en las peleas. Los beats que desvían se adivinan menos.
2. **Detalle previsible.** En las cuatro parejas, el detalle concreto de LoD se adivina más que el de AMAT.
3. **Los rasgos de voz funcionan, y ahora se entiende por qué.** "The bell needs oil", el abrigo de once dólares, "Your hair", el tigre a los doce años: son desvíos a escala de frase. Un personaje dice o hace algo que no sirve a su intención en ese momento. La tabla de `voz-autor.md` (diálogo que descarrila, detalle inútil, asociación personal, vidas fuera de la trama) es la misma cosa vista de cerca. El hallazgo nuevo es que en AMAT eso también pasa a escala de beat y en LoD casi nunca.
4. **Siembras escondidas, con poca evidencia.** En una pareja, las siembras de LoD vienen señaladas por el narrador y las de AMAT van dentro de una broma ("I can hardly do Sympathy"; la mentira del skate). En otra empatan.

## Lo que ha aprendido el método

- **El test ciego es barato y útil para comparar, no para puntuar en abstracto.** Sin un control humano, una cifra suelta no dice nada.
- **Un juez con rúbrica cerrada es fiable** (kappa 0.83). Mi propia puntuación no lo fue.
- **El sesgo del asistente apareció también en el proceso**: cerrar antes de tiempo, proponer pasar a la skill, puntuarme a favor. Es el mismo reflejo que se busca quitar de la prosa.

## Cómo podría aplicarse

### Escritura

- **Al planificar una escena, sobre todo una pelea:** primero las intenciones de cada bando, luego una pregunta: ¿qué se cruza que nadie aquí busca? Un tercero con sus propias ganas, el cuerpo que falla, un recuerdo que irrumpe, algo de la casa o del lugar. Tiene que salir del canon y del sitio, no del azar.
- **El desvío puede ser siembra.** En AMAT, varios desvíos se cosechan después (la mentira del skate, el sello del Hex). Es la forma de esconder una siembra: plantarla como algo que no parecía importar.
- **El detalle concreto, desde la vida del personaje y no desde lo que pide el género.** Es lo que ya dice la skill con los rasgos de voz; la medición lo respalda.
- **Verificación opcional después de escribir**: test ciego y juez con rúbrica, como comprobación y nunca como objetivo.

### Poda

- La poda no puede añadir beats sin reescribir, así que el desvío a escala de beat queda fuera. Lo que ya hace, los rasgos de voz, es el desvío a escala de frase, y por eso funciona.
- Podría señalar en el informe las peleas sin ningún desvío, para que el autor decida si las reescribe con la skill escritura.
- Las siembras del narrador que el autor pone a propósito, como la del Cap 4, se quedan. Lo de esconder siembras vale para las de escena, no para la voz del narrador.

### Herramientas compartidas

- El protocolo (cortes, prompt del lector, rúbrica del juez) podría vivir en `.claude/prosa/` para repetirlo con cualquier capítulo.

## Riesgos de aplicarlo

- **Que el desvío se vuelva cuota.** "Un desvío por pelea" sería el tic nuevo, como pasar de "as if" a "as though". AMAT no desvía por regla; desvía porque sus personajes tienen vidas y torpezas.
- **Que cualquier desvío valga.** La teoría de los legos en mitad de la pelea es un desvío, y puede que sea de lo que no se rescata. Desviar no basta; tiene que decir algo del personaje o servir después.
- **Optimizar para el test.** Si se escribe para que el lector ciego falle, se vuelve a medir sorpresa en vez de vida.

## Los desvíos salían solos

El autor confirma que en AMAT los desvíos no eran buscados. Esto cambia cómo se aplica:

- **Pedir un desvío produce un desvío falso.** Si lo humano no lo planificaba, una casilla de "qué se cruza" en la planificación copia el efecto y no la causa.
- **La causa probable es que los personajes tienen una vida en marcha que no depende de la escena.** Corin tiene sed esa noche aunque a la trama le dé igual; Kiki suda; Oliver tiene una campaña de D&D a medias y un tigre visto a los doce años. Cuando la acción pasa por encima de esa vida, algo se cruza. En LoD, los personajes presentes existen para la escena, así que solo pueden cumplir o chocar.
- **La otra fuente es escribir sin saber del todo el siguiente beat.** El autor escribe hacia delante y lo que le viene a la cabeza entra. El modelo planifica los beats y luego los ejecuta, así que lo que no estaba en el plan no entra.

**No hace falta que sea autobiográfico.** El recuerdo del tigre no le pasó al autor, que nunca ha visto un tigre; imaginó qué podría haberle pasado a Oliver. Se apoya en lo que el personaje es: un chico que creció con pocas ocasiones de ver algo así, una excursión escolar y una semana soñándolo. Y los dos lectores ciegos de la pareja 2 no lo predijeron. Lo que importa entonces es imaginar la vida del personaje desde dentro, con su clase y su infancia, no la memoria del autor.

Aplicación que sale de aquí, todavía sin probar: no planificar desvíos, sino **el estado de cada personaje fuera de la trama al entrar en la escena** (qué le pasa hoy, qué tiene a medias, qué le molesta en el cuerpo) y redactar dejando que ese estado choque con la acción cuando toque. Se puede medir igual que hoy: con el juez de desvíos, comparando un capítulo escrito así con uno escrito como siempre.

**Primera prueba, Cap 112** (`exp112/informe.md`). Los estados imaginados sobre la trama ya hecha multiplicaron por cinco o seis los desvíos pequeños dentro de los beats, pero no cambiaron los beats ni bajaron la previsibilidad. La lata con consecuencia quedó como siembra visible y los lectores la siguieron. Falta el juicio de lectura del autor.

## Preguntas abiertas
- ¿Pasa lo mismo en escenas de diálogo o de duelo emocional? Solo se ha medido el trato, la enseñanza y las peleas.
- ¿Lo verían igual lectores humanos? Todos los lectores y jueces han sido modelos.
- ¿Por qué LoD tiene tanto choque? Puede ser el prior del modelo: toda escena como conflicto de intenciones, porque es lo que más rinde.
