# Plan de trabajo: biblia de la obra por registros de capítulo

Estado: borrador para discutir (2026-12-10). Nada de esto está construido.

## Principios acordados
- Un archivo de registro por capítulo, nuevo (no dentro de chapters/index.md).
- El registro lleva: quién aparece, hechos de una línea, peleas (participantes y resultado) y la huella del texto. Sin papel, técnicas, hilos ni cambios de canon por ahora.
- Claude propone; el autor aprueba, edita o rechaza cada línea. El agente lector solo ve líneas aprobadas.
- Orden: Libro 1, Libro 2, Libro 3 (el 3 está menos definido y es menos canon).
- Semilla: los resúmenes de chapters/index.md (confianza del autor ~80%).
- Tres capas de contexto: línea del índice, registro del capítulo (bajo demanda), artículo de personaje (con tamaño máximo; es lo que se carga normalmente).

## Tandas (10 capítulos, sin cruzar el límite de libro)
- Libro 1 (1-57): 1-10, 11-20, 21-30, 31-40, 41-50, 51-57 (6 tandas)
- Libro 2 (58-122): 58-67, 68-77, 78-87, 88-97, 98-107, 108-117, 118-122 (7 tandas)
- Libro 3 (123-186): 123-132, 133-142, 143-152, 153-162, 163-172, 173-182, 183-186 (7 tandas)

## Fases
0. **Diseño** (antes de construir)
   - Esquema del registro (YAML) y estados propuesto/aprobado.
   - Lista de nombres y alias por personaje, para sacar "quién aparece" sin modelo.
   - Regla de incongruencia: si un hecho extraído contradice el resumen del índice, se marca y no se elige en silencio. Fuente de verdad: el texto del capítulo.
   - Tamaño máximo del artículo de personaje.
1. **Piloto**: caps 1-10 de punta a punta. Medir líneas propuestas, % editadas o rechazadas, tiempo de revisión y tokens. Ajustar antes de seguir.
2. **Dashboard**: cola de revisión (aprobar/editar/rechazar, ancla al párrafo), detección de deriva por huella, botón de regenerar resumen de un capítulo, avisos al terminar tareas (toast y apartado de notificaciones).
3. **Tandas del Libro 1, 2 y 3**, con comprobación de coherencia entre registros al cerrar cada libro.
4. **Artículos de personaje**: parte generada (apariciones, peleas, enlaces) más parte del autor (trasfondo, lo que no salió en prosa). Herramienta para la parte del autor: skill con frontmatter de invocación, llamable desde el dashboard.
5. **Cierre de sesión que reconcilia** (pista aparte): sin preguntas, multi-capítulo; lo mecánico se aplica, lo que implica juicio va a la cola.

## Preguntas abiertas
- ¿Skill o comando para la parte del autor en las fichas? (Inclinación: skill, con alias si hace falta.)
- ¿Regenerar un resumen sobrescribe la fila del índice tras aprobación, o la deja como propuesta?
