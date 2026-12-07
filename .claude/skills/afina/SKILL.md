---
name: afina
description: Afinado de verbosidad y diálogo para capítulos ya escritos de Teller (Ledger of Domains y sus spin-offs). Trabaja a nivel de escena y capítulo, no de frase. Úsala cuando el autor diga que un capítulo es verboso, difícil de seguir, repetitivo o con diálogos ambiguos, o pida afinar, destilar o aclarar diálogos. La poda de tics y voz va con la skill poda; un capítulo nuevo, con escritura.
---

# Afina

La poda trabaja frase a frase y deja la estructura intacta. Afina trabaja un nivel más arriba: qué información entrega el capítulo, cuántas veces, en qué escenas, y si cada réplica se entiende sin releerla. Es una edición grande y peligrosa, así que todo lo que corta pasa por un mapa previo y una lista de lo que no se toca.

No cambia la trama, el orden de los sucesos ni el canon. Comparte la base de `.claude/prosa/` con poda y escritura.

## Paso 0, fusionar versiones

Antes de tocar nada, la versión local tiene que contener todo el trabajo del autor.
- Si el capítulo existe como borrador en Royal Road, se lee sin abrir el editor: `fetch('/author-dashboard/chapters/editdraft/ID')`, se parsea el `textarea` del contenido y se compara con el local. El id se busca por título en `/author-dashboard/chapters/drafts/207754?page=N`.
- Lo que el autor cambió a mano gana siempre sobre la versión local, aunque la local esté podada. Se conserva su intención y su voz; solo se corrigen erratas, puntuación y desajustes con la narración, y cada corrección va al informe.
- Si una edición suya choca con el canon o con otra parte del capítulo, se resuelve con el cambio mínimo y se anota.

## Paso 1, mapa de información

Antes de reescribir, una tabla con cada dato que el capítulo entrega, dónde aparece y cuántas veces.
- **Regla:** una entrega y, como mucho, un eco elegido. El eco tiene que hacer algo nuevo, por ejemplo convertirse en objeto, en una nota a mano, o pasar a otro personaje que lo necesita saber.
- Los repasos del narrador de lo que un personaje acaba de decir se cortan, como "No physical contact, unhurt, a late report" justo después del diálogo que lo dice.
- Antes de cortar una repetición, se comprueba en los dos capítulos siguientes y en `chapters/index.md` si se retoma. Si es una siembra, se queda.

## Paso 2, cada escena cambia algo

Por escena, una línea con lo que cambia: quién sabe algo nuevo, qué decisión se toma, qué se rompe. Una escena que solo repite se funde con la contigua o se reduce a su único dato nuevo. Se respeta el POV y el orden de los sucesos. Si fundir dos escenas obliga a reordenar, no se hace sin el autor.

## Paso 3, diálogo réplica a réplica

Para cada intercambio:
- **¿Quién habla?** Si hay que contar líneas para saberlo, se añade una acotación o una acción.
- **¿Qué quiere la réplica?** Si el lector no puede resumirla con sus palabras, se reescribe hasta que pueda, con el registro del personaje.
- **Lo elidido.** Una réplica que contesta a algo que nadie dijo, como un "What isn't expected" sin el "that's expected" previo, se completa.
- **Referencias sin ancla.** "The three earlier cases", una sigla o un nombre nuevo llevan el mínimo para ubicarse, si el canon lo permite.
- **Jerga.** Como mucho un término técnico por réplica, salvo que la jerga sea el rasgo del personaje, como Brenner hablando en informe. Un personaje que explica algo a otro habla para que el otro lo entienda.
- **Aforismos.** Una réplica que suena a eslogan y no dice nada concreto se cambia por lo concreto que quería decir.
- **La instrucción implícita.** Si una escena termina con una orden velada, el lector tiene que poder decir cuál es.

## Paso 4, el subtexto explicado

La narración que explica lo que el diálogo acaba de dejar implícito se corta, como "Both of them knew..." o "which was the correct answer". Se queda solo si sin ella la réplica es ambigua, y entonces en su forma más corta, un dato y no una interpretación.

## Paso 5, cronología y cifras

Si el lector tiene que hacer cuentas, como días desde la llegada, días hasta la sesión o la semana del programa, se deja una sola referencia por escena y se quitan las que se contradicen. Ante la duda, se quita la cifra en lugar de inventar otra.

## Qué no se toca nunca

- La línea de diálogo que da título al capítulo, literal.
- Hechos, nombres, cifras de canon, siglas de expedientes y siembras concretas.
- Los rasgos de voz y estados que ya metió la poda o el autor, y lo listado en "Lo que funciona" de `.claude/prosa/curation-log.md`.
- El final del capítulo si engancha con el siguiente.
- Puntuación del autor: sin dos puntos, paréntesis ni raya; comillas dobles en inglés, guion corto en español, pensamientos entre asteriscos.

## Comprobaciones al terminar

1. Las siembras de la lista siguen en el texto, comprobado con grep.
2. `python .claude/prosa/meter.py` sobre el capítulo, con `--compare` al anterior, para no meter fórmulas nuevas.
3. Grep de `:`, `(`, `—` en la prosa.
4. **Tamaño.** Lo normal es perder entre un 15 y un 30 %. Si pierde más de un 35 %, se revisa que no se haya ido una escena o una siembra.

## Informe

`reports/afina/[idioma]-cap-N.md`, con:
- Palabras antes y después.
- Ediciones del autor fusionadas y las correcciones que se les hicieron.
- El mapa de información resumido, con lo que se cortó por repetido.
- Todos los cambios, escena por escena, con el antes y el después de cada réplica tocada.
- Dudas de canon.

Se añade una fila a `reports/poda/sincronizacion-es.md` para llevar los cambios con peso a la otra versión en una pasada aparte. No se sube nada a Royal Road sin que el autor lo pida.

## Modo autónomo

Si el autor no quiere estar en el bucle, se hacen los pasos 0 a 5 sin preguntar y se le entrega solo el informe. Lo que en otro caso se le preguntaría se resuelve con el cambio mínimo y va a "Dudas" del informe.
