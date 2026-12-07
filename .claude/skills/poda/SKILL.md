---
name: poda
description: Sistema de revisión de capítulos ya escritos de Teller (Ledger of Domains y sus spin-offs). Úsala cuando el autor pida podar, revisar, humanizar, reescribir o medir un capítulo existente, buscar tics, o sincronizar una poda con la versión inglesa. Para capítulos, arcos o historias nuevas se usa la skill escritura. Su objetivo es que el texto valga la pena leerse, no esquivar detectores.
---

# Poda

La poda trabaja sobre un capítulo que ya existe. Quita lo que sobra, protege lo que funciona y, si el autor quiere, devuelve un poco de voz. No cambia la trama ni el canon.

La tesis de fondo es la misma en todo Teller: "todo lo escrito por IA es slop" se refuta con páginas que alguien recordaría, no discutiendo el origen del texto. Slop es elegir siempre la opción más probable, el detalle esperado, la frase redonda y el cierre que explica.

**Fuera de alcance:** disfrazar el origen del texto o ajustar la prosa para pasar clasificadores. Si el autor lo pide, se le recuerda que eso no forma parte del sistema.

## Base compartida

Vive en `.claude/prosa/` y la usan también la skill `escritura`:
- `meter.py` y `patterns.json`, el medidor de tics.
- `voz-autor.md`, los rasgos humanos de la escritura propia del autor en AMAT.
- `curation-log.md`, el registro de patrones y de lo que funciona.
- `estados.md`, el estado de cada personaje fuera de la trama, qué cuenta como textura y sus límites.
- `registro-rasgos.md`, los rasgos y estados ya usados por capítulo y lo que persiste.

## Flujo

1. **Leer y medir.**
   ```
   python .claude/prosa/meter.py "manuscript/spanish/Capitulo N.md" --compare "manuscript/spanish/Capitulo N-1.md"
   ```
2. **Proteger lo que funciona.** Antes de tocar nada, lista los detalles específicos e inesperados del capítulo, como el ventilador que cambia de dirección cada cuarenta segundos o el letrero viejo bajo la pintura. La poda no los toca. Los que el autor celebre van a "Lo que funciona" del log.
3. **Diagnosticar, en este orden:**
   - **Estructura.** Si el capítulo abre con un resumen o una escena no se sostiene.
   - **Lo explicado de más.** Lo que la escena ya mostró y el narrador repite, los repasos de lo que el lector sabe, la anticipación del desenlace y más de un aforismo de cierre.
   - **Resúmenes genéricos.** Un resumen de trasfondo puede quedarse, pero tiene que llevar gustos, objetos y recuerdos del personaje, no mecanismo ni comparaciones de manual.
   - **Silencios interpretados.** Si el narrador explica qué significa un silencio o un gesto, se corta la explicación y se deja el gesto.
   - **Tics.** Los REVISAR del medidor y las frases repetidas dentro del capítulo y con el anterior. Las fórmulas y los símiles repetidos pesan más que un desajuste de cifras.
   - **Errores y continuidad.**
4. **Ofrecer formas.** Si el problema es estructural, propón tres opciones al autor, por ejemplo arrancar en escena, dramatizar el resumen o solo podar. Él elige.
5. **Pedir material del autor.** Pregunta por una cosa suya para el capítulo, sea un detalle visto, una opinión sobre el personaje, una incomodidad moral o una manía. Se integra sin nombrarlo. En el Cap 1, la idea del autor de que nadie vende lo suyo de buena gana se volvió el pescador que da las gracias por tres dólares, sin frase de tesis.
6. **Ruido humano y estados, con permiso.** Si el autor está de acuerdo, mete dos o tres añadidos donde el capítulo ya tiene hueco: rasgos de `voz-autor.md` o estados de los presentes según `estados.md`, como un objeto de la escena visto desde el oficio o la infancia de un personaje. En una poda solo entra textura, con sus cuatro condiciones; un desvío con consecuencia exige reescribir y solo se hace si el autor lo pide para ese capítulo. Antes, comprueba en `registro-rasgos.md` que el rasgo no se usó en los 5 capítulos anteriores. En una poda no se inventan subtramas ni canon para colocarlos.
7. **Aplicar, volver a medir y enseñar el antes y el después** con las dos tablas.
8. **Puntos de carga.** Señala la apertura, el clímax y la última línea, y ofrece que el autor los reescriba con su mano.
9. **Versión inglesa.** Si el capítulo tiene traducción, aplícale la poda siguiendo `projects/ledger-of-domains/world/translation-guide.md` y pasa el medidor con los patrones `en`. Un tic quitado en español puede volver a entrar por el inglés.

## Modo autónomo

Se usa cuando el autor pide podar muchos capítulos sin estar en el bucle, por ejemplo una pasada a toda la obra. Los pasos que dependen de él cambian así:
- **Material del autor.** No se pide. Solo se usa lo que ya está en `voz-autor.md`, en "Lo que funciona" del log y en las fichas de personaje.
- **Formas estructurales.** No se ofrecen. La estructura y el orden de los sucesos se quedan como están.
- **Ruido humano.** Es lo que más valora el autor como lector. Busca dos o tres huecos por capítulo para rasgos de `voz-autor.md` o estados de `estados.md`, siempre con lo que la escena ya tiene, es decir sus personajes, objetos y lugar. Solo textura: nada que dure fuera de la escena, que cambie quién hace qué o que afirme algo nuevo del mundo. En una pelea, como mucho uno. Antes de añadir, consulta `registro-rasgos.md` para no repetir un rasgo de los 5 capítulos anteriores ni dos recursos del mismo tipo en el capítulo; al terminar el lote, añade sus filas. El estado que mejor funcionó en el Cap 112: Oliver oye el clic del termo y sabe qué pieza falla, porque su padre lo habría sabido desde el pasillo. Los rasgos que mejor funcionaron en el piloto (caps 2-11 en inglés):
  - una línea que se le escapa a un personaje desbordado, como "The bell needs oil" o "He had slippers on";
  - un secundario que bromea con algo de su propia vida, como la mujer del capataz que recuerda todos los cumpleaños de la calle menos el suyo;
  - un personaje que actúa según su oficio, como Gary ofreciéndose a arreglar el ventilador;
  - un detalle concreto e inútil, como el abrigo que huele a naftalina y a cigarrillos ajenos.
  No se inventan nombres, hechos de trasfondo, canon ni recuerdos que contradigan las fichas. Si un rasgo pide inventar algo así, se descarta. Una cifra pequeña inventada se anota en el informe.
- **Siembras.** Una anticipación genérica del narrador se poda ("years later he'd wonder", "it would take him years to learn"). Una anticipación que siembra un hecho concreto que se cosecha más adelante se queda, como en el Cap 4, donde se adelanta que Oliver llevará los libros en ese mostrador y que la deuda de Gary acabará pagada. Se puede aligerar su redacción, pero no se corta. En caso de duda, se deja y se anota en el informe.
- **Puntos de carga.** No se ofrecen; se apuntan en el informe del lote.
- **Qué no se toca nunca.** La línea de diálogo que da título al capítulo, los hechos, cifras y nombres, los finales de capítulo que enganchan con el siguiente y lo listado como lo que funciona.
- **Puntuación del autor.** Sin dos puntos, paréntesis ni raya fuera del título. El diálogo va con guion corto en español y con comillas dobles en inglés, según `translation-guide.md`. Los pensamientos van entre asteriscos.
- **Entre capítulos.** Antes de reescribir una frase, comprueba con `--compare` que la versión nueva no repite una fórmula del capítulo anterior.
- **Tamaño.** Un capítulo podado suele perder entre un 5 y un 20 % de palabras. Si pierde más de un 25 %, se revisa que no se haya ido una escena.
- **Informe del lote.** Al final de cada lote se escribe `reports/poda/[idioma]-caps-A-B.md` con, por capítulo, palabras antes y después, REVISAR antes y después, todos los rasgos de voz y estados añadidos con su línea, incluidos los pequeños, como un símil nuevo o un refrán reformulado, los puntos de carga y cualquier duda de canon. El autor revisa a partir de ese informe.
- **Commits.** Cada lote es un commit en la rama de la pasada, solo con los capítulos del lote y su informe.

Si se poda una sola versión, la otra queda desincronizada. Cada lote añade sus filas a `reports/poda/sincronizacion-es.md`, con los cortes con peso y la voz añadida de cada capítulo, para sincronizar en una pasada aparte.

## Reglas del medidor

- Un REVISAR es una invitación a releer ese sitio, no una orden de cambiarlo.
- **Nunca reescribas solo para bajar el número.** Cambiar cada "como si" por "igual que" crea un tic nuevo. Si un caso se queda, que sea porque gana su sitio.
- No todo patrón distingue a un humano de un modelo. AMAT también usa "como si" y explica lo mostrado. Lo que delata a LoD es la dosis, tres o cuatro veces la humana.
- Lo humano también repite, pero la repetición se nota elegida. Una frase que vuelve a propósito se queda; una fórmula del narrador que vuelve sin que nadie la elija se poda.

## Qué no hace la poda

- No cambia la trama, el orden de los sucesos ni el canon sin que el autor lo pida.
- No toca `state.md` ni sugiere `/session-close`. Si cambia el resumen del capítulo, propone la fila nueva de `chapters/index.md`.

## Curación

- **Patrón nuevo.** Cuando el autor o tú detectéis un tic nuevo, añádelo a `.claude/prosa/patterns.json` con `id`, regex, límite y `fix`, en `es` y en `en`. Pruébalo contra un capítulo real antes de guardarlo y regístralo en `curation-log.md` con fecha, capítulo de origen y un ejemplo.
- **Falso positivo.** Si un patrón falla de forma repetida, ajusta la regex o el límite y regístralo.
- **Revisión periódica.** Cada 10 capítulos podados, revisa en el log la tabla de "lo que funciona" y los límites. Un patrón que lleva 10 capítulos en cero se queda. Uno que el autor ya no considera tic se retira.
- **Reglas de puntuación y estilo del autor.** Siguen viviendo en `CLAUDE.md` y en `voice/style.md`. Aquí solo se miden.
