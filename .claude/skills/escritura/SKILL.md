---
name: escritura
description: Sistema de escritura nueva de Teller (Ledger of Domains y sus spin-offs) con lo aprendido de la prosa propia del autor. Úsala al escribir un capítulo nuevo, al planificar un arco o un libro y al empezar una historia nueva, junto a bundles/write, bundles/plan.md y bundles/develop.md. Para revisar capítulos ya escritos se usa la skill poda. Su objetivo es que el texto valga la pena leerse, no esquivar detectores.
---

# Escritura

La escritura aplica a lo nuevo lo que aprendimos podando LoD y leyendo AMAT. AMAT tiene voz y le falta control; LoD tiene control y estaba perdiendo voz. Se busca el cruce, el control de LoD con la vida de AMAT.

La tesis de fondo es la misma en todo Teller: "todo lo escrito por IA es slop" se refuta con páginas que alguien recordaría al día siguiente. Slop es elegir siempre la opción más probable. Cada nivel de este sistema obliga a elegir otra cosa a propósito.

**Fuera de alcance:** disfrazar el origen del texto o ajustar la prosa para pasar clasificadores.

## Base compartida

Vive en `.claude/prosa/` y la usa también la skill `poda`:
- `voz-autor.md`, los rasgos humanos que rescatar. Léelo antes de planificar o redactar.
- `meter.py` y `patterns.json`, el medidor de tics.
- `curation-log.md`, con la tabla de "lo que funciona" como referencia positiva.
- `estados.md`, cómo imaginar el estado de cada personaje fuera de la trama y sus límites. Léelo antes de planificar un capítulo.
- `registro-rasgos.md`, los rasgos y estados ya usados por capítulo y lo que persiste.

## Regla común a los tres niveles

El material de la raíz lo pone el autor. Pregúntale antes de proponer, una cosa por vez:
- un detalle real visto u oído,
- una opinión suya sobre un personaje,
- una incomodidad moral,
- una manía,
- un recuerdo de su propia vida que encaje.

Si no tiene nada, se sigue sin él, pero se dice. El material se integra sin nombrarlo y nunca se convierte en una frase de tesis.

Nunca se inventan ideas de trama, rasgos ni temas que el autor no haya dado. Se le ofrecen opciones y él elige.

## Nivel historia o libro

Junto a `bundles/develop.md` para una obra nueva y al nivel Libro de `bundles/plan.md`.

1. **La incomodidad del autor.** Pregunta qué le incomoda o le importa de verdad del tema. En AMAT y en LoD es la clase: la beca que sabe a dinero, el hijo segundo que no hereda, el padre que regatea baratijas. Esa incomodidad es la columna, no un adorno.
2. **Personajes con vida fuera de la trama.** Cada principal necesita dos o tres gustos concretos, como lo que lee, ve o escucha, y una manía o contradicción pequeña, como el escéptico que lleva una cruz "just to be sure". Se apuntan en su ficha y se usan con parquedad. Son la fuente de los estados de cada escena (`estados.md`).
3. **Las rarezas del autor.** La metaficción de AMAT, con el Canon Event y el Plot Device, era su firma. Pregunta qué interés propio puede atravesar la historia y deja que sea él quien lo decida.

## Nivel arco

Junto al nivel Arco de `bundles/plan.md`. Además de la estructura, el plan del arco propone:

1. **Siembras y cosechas.** Dos a cuatro detalles pequeños, como un objeto, una mentira o una costumbre, que aparecen sin peso y vuelven capítulos después para decidir algo. Por ejemplo, en AMAT la mentira de Daniel sobre el skate vuelve como la cicatriz que prueba que el chico no es Oliver. El narrador no anuncia la siembra ni subraya la cosecha.
2. **Una pausa entre dos.** Al menos una escena entre dos personajes que no avanza la trama y llega al tema de lado, por un camino de bromas, como el puerto del Cap 26 de AMAT. Las mejores páginas de AMAT son pausas, no peleas.
3. **Una frase que viaja.** Una línea de un personaje que otro reutiliza más tarde con otro sentido, como el "Don't mind it" de AMAT. Una por arco como mucho.
4. **El precio.** Qué cuesta el poder en dinero, apellido o cuerpo, y quién lo paga fuera del campo.
5. **Combate preparado.** Si hay peleas grandes, el plan que las gana se monta delante del lector antes, y el resultado deja daños.

Los planes se discuten en el chat. Cuando una siembra ya está escrita, se apunta en una línea en el archivo del arco, en `plot/`, con el capítulo, y se borra al cosecharla. Es el único registro.

## Nivel capítulo

Junto a `bundles/write/` y su plan de capítulo.

1. **Pedir el material del autor** para el capítulo.
2. **Estados de los presentes.** Para cada escena, una línea por personaje presente: qué le pasa hoy al margen de la trama, qué tiene a medias, qué le molesta en el cuerpo y cómo mira algún objeto del lugar desde su vida. Sale de las fichas y de `voz-autor.md`, se comprueba en `registro-rasgos.md` que el rasgo no se usó en los 5 capítulos anteriores y no se decide dónde entra. No se planifican desvíos, solo estados. Va en el plan de capítulo que se discute en el chat, nunca en la biblioteca.
3. **Descartar lo obvio.** Para cada beat clave, escribe en una línea la versión que se le ocurriría a cualquiera y táchala delante del autor antes de elegir. Siguen valiendo las opciones antes de escribir.
4. **Ruido humano.** Elige uno o dos rasgos de `voz-autor.md` que encajen en el capítulo:
   - un detalle inútil y concreto,
   - un diálogo que descarrila bajo el shock,
   - una asociación personal que salga de la vida del personaje,
   - roce y humor entre personajes,
   - humor que desinfla una escena épica,
   - una duda que no se cierra,
   - un personaje que admite el cliché que el lector también ve.
   La contención es del narrador, no de los personajes. El humor sale de un personaje, nunca del narrador.
5. **Confiar en el lector.**
   - Lo que la escena muestra no se explica después.
   - Un silencio se marca y se sigue, no se interpreta.
   - No hay repasos de lo que el lector sabe.
   - Como mucho, un aforismo de cierre por capítulo.
   - El narrador no anticipa el desenlace.
   - Si hace falta un resumen de trasfondo, lleva gustos, objetos y recuerdos, no mecanismo.
6. **Redactar hacia delante.** Se escribe dejando que los estados choquen con la acción cuando toque, sin forzar ninguno. Límites de `estados.md`: hasta 6 añadidos de textura por capítulo y 2 por escena, de 0 a 2 desvíos con consecuencia, como mucho 1 en una pelea. Un desvío con consecuencia entra sin que el narrador lo señale y vuelve sin anuncio. Nada de familiares, lugares con nombre ni efectos de poderes nuevos sin el visto bueno del autor.
7. **Medir y releer cada REVISAR.**
   ```
   python .claude/prosa/meter.py "manuscript/spanish/Capitulo N.md" --compare "manuscript/spanish/Capitulo N-1.md"
   ```
   Nunca se reescribe solo para bajar un número.
8. **Puntos de carga.** Señala la apertura, el clímax y la última línea, y ofrece que el autor los reescriba con su mano.
9. **Entregar con la tabla del medidor y la lista de estados que entraron**, con su tipo. Al aprobar el capítulo, se añaden sus filas a `registro-rasgos.md` y se anota en `curation-log.md` lo que el autor celebre.

## Verificación opcional

Si el autor quiere comprobar un capítulo, el protocolo del análisis de raíz sirve: cortes por beats, lectores ciegos que predicen el siguiente y jueces con la rúbrica CUMPLE / CHOCA / DESVÍA / NADA (`reports/raiz/`). Es una comprobación, nunca un objetivo; no se escribe para que el lector falle.

## Qué no se toma de AMAT

- La estructura sin plan.
- Las reglas del sistema explicadas en bloque. Se aprenden de un personaje, con su ritmo, como la mnemotecnia de Park.
- Las peleas encadenadas en un solo párrafo, sin respiro.
- Los saltos de punto de vista dentro de una escena.
- La mirada que cosifica a un personaje en mitad de la acción.
- Los errores de idioma y las acotaciones en párrafo aparte.
