# Sincronización ES con la poda EN

Registro de lo que cambió en la versión inglesa durante la poda, para llevarlo después al español. La pasada en inglés va en la rama `poda-en-pasada-1`.

## Cómo sacar el detalle exacto de un capítulo

Cada lote es un commit propio. El diff completo de un capítulo se obtiene así:

```
git diff 5f2be77~1 HEAD -- "manuscript/english/Chapter N.md"
```

`5f2be77~1` es el estado previo a la pasada. El informe de cada lote (`en-caps-A-B.md`) resume qué se cortó y lista todos los rasgos de voz añadidos.

## Qué llevar al español, por tipo de cambio

1. **Rasgos de voz añadidos.** Son nuevos y hay que traducirlos. Están listados uno a uno en cada informe.
2. **Cortes de anticipación y de cierres que explican.** Se cortan también en español. Las siembras concretas se quedaron (ver el Cap 4).
3. **Cortes de muletillas** ("the same", "exact", "not X but Y", "as if"). En español no se traducen uno por uno: se pasa el medidor con los patrones `es` y se poda con su propia lista, porque los tics no coinciden palabra por palabra.
4. **Frases repetidas entre capítulos.** Revisar en español con `--compare`.

## Estado por capítulo

| Caps | EN | Commit | Informe | ES |
|---|---|---|---|---|
| 1 | Podado antes de la pasada | 2728fe3 | — | Sincronizado |
| 2-11 | Podado (piloto) | 5f2be77, 6ac7c9d | `en-caps-2-11.md` | Pendiente |
| 12-71 | Podado, seis lotes de diez, 2026-12-07, con la skill de estados (textura limitada) | Pendiente | `en-caps-12-21.md` a `en-caps-62-71.md`, sección "Filas para sincronizacion-es.md" de cada uno | Pendiente |
| 72-180 | Sin podar | — | — | — |
| 112 | Versión de estados aprobada por el autor (experimento de raíz, ver `reports/raiz/exp112/`) | — | `reports/raiz/exp112/informe.md` | Sincronizado: añadidos los estados; la poda ligera del inglés no se llevó |

## Correcciones de canon ya aplicadas en las dos versiones (2026-12-07)

No hay que llevarlas: ya están en español y en inglés.
- Cartwright es hombre (caps 39, 41, 54, 56 en inglés; el español ya era neutro). Fijado en su ficha.
- Cap 12: el sector norte, setenta y dos años, como el resto del capítulo.
- Cap 18: título "No soy un experimento". Cap 20: título "Fue otra cosa". Actualizado `chapters/index.md`.
- Cap 21: Park relee el mensaje dos semanas después de la operación, no seis.
- Cap 30: cuarenta mil muertos en 1755, como en el Cap 29.
- Cap 43 (ES): seis agentes, no cinco.
- Cap 59 (ES): "la noche que usted llegó"; quitado el "lo" sobrante.
- Cap 61: Park llama "Webb" a Oliver, no "Hayashi".
- Cap 69 (ES): Pier va solo al flanco norte y pide la pausa por el intercomunicador, como en inglés.
- Sin tocar por decisión del autor: "Three missions" seguido de cuatro en el Cap 57.

## Caps 2-11, cambios que importan para el español

| Cap | Cortes con peso | Voz añadida que hay que traducir |
|---|---|---|
| 2 | Las anticipaciones "Years later" y el aforismo final ("that feeling... was exactly the price"); el capítulo acaba en "a tool worthy of the work" | Farid dice "The bell needs oil" a la tienda vacía; el abrigo de piel huele a naftalina y a cigarrillos ajenos y Farid paga once dólares |
| 3 | Que Farid descubriría "much later" la cuenta de Silas; el párrafo del hombre de la cara difícil y la mentira como un fuego, reducido a dos frases | El capataz: "You'd have to ask my wife. She remembers every birthday on this street and couldn't tell you mine" |
| 4 | Nada de trama. La siembra de Oliver en el mostrador y la deuda pagada se mantiene, aligerada | Gary se ofrece a arreglar el cojinete del ventilador en veinte minutos y Farid dice "Leave it"; refrán del padre reformulado |
| 5 | El párrafo final pasa de la ignorancia de Farid a la decisión del chico | La ruta del cartero "and which houses he'd skipped" |
| 6 | El cierre "before he knew that the time he had left was never going to run out that quietly" | — |
| 7 | Explicaciones del narrador; la última línea queda en "an account had just opened in his name" | — |
| 8 | La última línea "something... had just written his name", que repetía el cierre del Cap 7; ahora acaba cuando se apagan las luces | "like a man carrying a library book hours overdue" |
| 9 | Nada de trama | Oliver: "He had slippers on" |
| 10 | El párrafo de Dunmore y "Only a twenty-two-year-old kid... was still dark on the inside" | — |
| 11 | Poda ligera, sin cortes de trama | — |
| 59 (afina) | Escena de Voss a solas fundida en la de Park; ediciones del autor de RR en el diálogo Voss–Park (espejo, "on the record", Grayhaven); diálogos aclarados, ver `reports/afina/en-cap-59.md` | — |
| varios (oficio) | Analogías informáticas del Oliver anterior al retcon sustituidas en ES y EN a la vez, ver `reports/afina/oficio-oliver.md`; ya sincronizado | — |
| 22 (autor) | Ediciones del autor en RR: fuera la frase de la ropa demasiado ropa, fuera "Sector two was territory of individual gwisin...", el movimiento de los gwisin reescrito ("Not fast... they appeared and disappeared"), "It passed through the space Bak occupied" | Pendiente de llevar al ES |
