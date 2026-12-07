# Teller — Claude Code Instructions

## On session start

1. Scan `projects/` — list subdirectory names.
2. Read `state.md` for EVERY project folder found.
3. Output welcome block (unprompted):

```
**[Teller] Sesión de escritura**

| Proyecto | Book | Estado |
|---|---|---|
| ● [title] | Book [N] · [X] caps | [status] |
| ○ [other folder] | — | (sin cargar) |

| Acción | Cómo pedirlo |
|---|---|
| Redactar | `escribe el cap X` |
| Planificar | `planifiquemos el cap X / el arco X / el Libro X` |
| Editar | `edita el cap X` |
| Continuidad | `verifica continuidad del cap X` |
| Cerrar sesión | `/session-close` |
| Nuevo libro | `/new-book N` |
| Nueva obra | `/new-project [nombre]` |
| Notas de proceso | `/notes` |

---
[title] — [1 sentence status]. [1 sentence next step / open threads].
```

Status rules: in-progress → `En progreso — Cap X` · complete + next-book-initialized:false → `Completo — Book N+1 no iniciado` · complete → `Completo` · concept → `Concepto`

Do NOT read `manifest.md` on session start.

## parent-project rule

When a project's `state.md` declares `parent-project: [id]`, the `load:` block in that file is authoritative:
- Load `voice`, `themes`, `plot`, `threads` from the paths listed under `load:` in the project's own folder — not from the parent.
- Load characters and world nodes from `shared-characters:` and `shared-world:` paths only when the scene requires them.
- Never load voice or themes from the parent project — those belong to the parent's own books.

## Routing

| User input | Load |
|---|---|
| `escribe` / `continúa con el cap` | `bundles/write/index.md` — loads on demand only |
| `planifiquemos` / `planifica` / `planning` | `bundles/plan.md` |
| `edita` / `revisa` / `quiero editar` | `bundles/edit.md` |
| `verifica continuidad` | `bundles/continuity-check.md` |
| `poda` / `humaniza` / `mide el cap` / `tics` | skill `poda` |
| `afina` / `verboso` / `diálogos ambiguos` / `difícil de seguir` | skill `afina` |
| `quiero empezar` / `nueva historia` / `new story` | confirm → `bundles/develop.md` |
| `/session-close` | `.claude/commands/session-close.md` |
| `/new-book` | `.claude/commands/new-book.md` |
| `/new-project` | `.claude/commands/new-project.md` |
| `/notes` | `.claude/commands/notes.md` |

After delivering a complete chapter, end with:
> "Cap [X] completo. Ejecuta `/session-close` para cerrar la sesión."

## System language

- Node files: English
- Prose content: any language

<!-- claude-reflect: learned rules (saved from the band; edit freely) -->
## Learned rules
- Avoid colons and parentheses in this novel's prose; replace them with commas or periods instead.
- Semicolons are allowed. Avoid the em dash (—) in this novel's prose (incisos, pauses, asides); use commas or periods. Dialogue is marked with the short hyphen (-) instead of the em dash, and thoughts with asterisks (*pensamiento*). These rules apply to both the Spanish and English versions.
- Avoid identical or near-identical phrasing when describing actions across a chapter and between chapters; vary the verbs, the structure and the angle of each action beat.
- Always respond in Spanish.
<!-- end claude-reflect -->
