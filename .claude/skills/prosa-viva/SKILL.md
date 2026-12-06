---
name: prosa-viva
description: Sistema de calidad de prosa para Teller (Ledger of Domains y sus spin-offs). Úsala al escribir un capítulo nuevo, al reescribir o podar uno existente, al traducirlo al inglés, y cuando el autor pida humanizar la prosa, revisar tics, medir un capítulo o curar la lista de patrones. Su objetivo es que el texto valga la pena leerse, no esquivar detectores.
---

# Prosa viva

La tesis a refutar es "todo lo escrito por IA es slop". No se refuta discutiendo el origen del texto, sino con páginas que alguien recordaría al día siguiente. Slop es elegir siempre la opción más probable, el detalle esperado, la frase redonda y el cierre que explica. Este sistema trabaja contra eso en tres capas, de la raíz a la superficie.

**Fuera de alcance:** disfrazar el origen del texto o ajustar la prosa para pasar clasificadores. Si el autor lo pide, se le recuerda que eso no forma parte del sistema y que la decisión de declarar el uso de IA es aparte.

## Capa 1. Material del autor (la raíz)

Cada escena se construye alrededor de algo que no salga de un modelo, aportado por el autor.
- Un detalle real visto u oído.
- Una opinión suya sobre el personaje.
- Una incomodidad moral.
- Una manía.

Antes de redactar o reescribir, pregúntale por ese material, una cosa por escena o por capítulo. Si no tiene nada, se sigue sin él, pero se dice.

El material se integra sin nombrarlo. Ejemplo del Cap 1: el autor cree que vender da asco y que nadie lo acepta de buena gana, solo finge. Eso se volvió el pescador que da las gracias por tres dólares y el padre que nunca mira a nadie al pagar. Nunca se convirtió en una frase de tesis.

## Capa 2. Decisiones de escena

1. **Descartar lo obvio.** Para cada beat clave, escribe en una línea la versión que se le ocurriría a cualquiera y táchala delante del autor antes de elegir. Sigue valiendo la regla de dar opciones antes de escribir.
2. **Confiar en el lector.**
   - Si la escena ya lo mostró, no se explica después.
   - No hay repasos de lo que el lector sabe.
   - Como mucho, un aforismo de cierre por capítulo.
   - El narrador no anticipa el desenlace.
3. **Proteger lo que funciona.** Antes de podar, lista los detalles específicos e inesperados del texto, como el ventilador que cambia de dirección cada cuarenta segundos o el letrero viejo bajo la pintura. La poda no los toca, y la reescritura se apoya en ellos.
4. **Puntos de carga para el autor.** Señala la apertura, el clímax y la última línea, y ofrece que el autor los reescriba con su mano.

## Capa 3. Medidor (el suelo, no el techo)

```
python .claude/skills/prosa-viva/meter.py "manuscript/spanish/Capitulo N.md" --compare "manuscript/spanish/Capitulo N-1.md"
python .claude/skills/prosa-viva/meter.py "manuscript/english/Chapter N.md"
```

Qué mide:
- Los patrones de `patterns.json`, con su tasa por cada 1.000 palabras y su límite.
- Puntuación prohibida, es decir dos puntos, paréntesis y raya. Quedan exentos el título y las horas.
- Párrafos-golpe.
- Frases de 5 palabras repetidas dentro del capítulo.
- Muletillas de vocabulario, como "su padre" ×17.
- Frases compartidas con el capítulo anterior.

Reglas de uso:
- Un REVISAR es una invitación a releer ese sitio, no una orden de cambiarlo. Algunos casos son correctos.
- **Nunca reescribas solo para bajar el número.** Cambiar cada "como si" por "igual que" crea un tic nuevo. Si un caso se queda, que sea porque gana su sitio.
- Ejecuta el medidor antes y después de trabajar, y enseña al autor las dos tablas.

## Flujos

**Capítulo nuevo** (junto a `bundles/write/`):
1. Pedir el material de la Capa 1.
2. Descartar lo obvio, según la Capa 2.
3. Redactar.
4. Pasar el medidor y releer cada REVISAR.
5. Entregar con la tabla.

**Reescritura o poda** (junto a `bundles/edit.md`):
1. Leer el capítulo y pasar el medidor.
2. Diagnosticar en este orden:
   - estructura,
   - lo explicado de más,
   - tics,
   - errores y continuidad,
   - lo que hay que proteger.
3. Si el problema es estructural, ofrecer tres formas al autor, por ejemplo arrancar en escena, dramatizar o solo podar. Él elige.
4. Pedir el material de la Capa 1.
5. Aplicar los cambios, volver a medir y enseñar el antes y el después.

**Traducción al inglés:** sigue `projects/ledger-of-domains/world/translation-guide.md`. Después pasa el medidor con los patrones `en`, porque un tic eliminado en español puede volver a entrar por el inglés.

## Curación (el sistema aprende)

El sistema mejora con el tiempo si se mantiene vivo:
- **Patrón nuevo.** Cuando el autor o tú detectéis un tic nuevo, añádelo a `patterns.json` con `id`, regex, límite y `fix`, en `es` y en `en`. Pruébalo contra un capítulo real antes de guardarlo, y regístralo en `curation-log.md` con fecha, capítulo de origen y un ejemplo.
- **Falso positivo.** Si un patrón da falsos positivos de forma repetida, ajusta la regex o el límite y regístralo.
- **Revisión periódica.** Cada 10 capítulos trabajados, revisa la tabla de "lo que funciona" del log y los límites. Un patrón que lleva 10 capítulos en cero se queda, porque es una regla aprendida. Uno que el autor ya no considera tic se retira.
- **Lo que funciona.** Anota en el log los detalles que el autor celebre o que protegiste. Es la referencia positiva, para saber hacia dónde ir y no solo qué evitar.
- **Reglas de puntuación y estilo del autor.** Siguen viviendo en `CLAUDE.md` y en `voice/style.md`. Aquí solo se miden.
