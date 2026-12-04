---
type: routes
updated: 2026-06-17
---

# Route Map

Path pattern: `projects/[project]/[module]/[node-id].md`

## System routes

| Route | Purpose |
|---|---|
| `manifest.md` | Entry point. Always load first. |
| `routes.md` | Full path map (this file). |
| `bundles/` | Task bundles |
| `_templates/` | Node templates for new entries |
| `shoutouts/` | Automatización de shoutouts en LitRPG Toolkit (skill, tracker, authors, swaps.csv, check-date.py) |
| `patreon/` | Script para crear posts de Patreon con accesos y fechas (lo ejecuta el usuario); ver `patreon/README.md` |
| `_ideas/` | Standalone spinoff pitches, not active projects — see `_ideas/README.md` |

## ledger-of-domains

| Route | Module | Content |
|---|---|---|
| `projects/ledger-of-domains/index.md` | — | Project entry point |
| `projects/ledger-of-domains/world/` | world | Lore, AMAT structure, locations, Odem |
| `projects/ledger-of-domains/characters/` | characters | Character nodes |
| `projects/ledger-of-domains/system/` | system | Domains, Odem mechanics, power rules |
| `projects/ledger-of-domains/plot/` | plot | Arcs, chapter beats, timeline |
| `projects/ledger-of-domains/relations/` | relations | Relationship web |
| `projects/ledger-of-domains/voice/` | voice | Style guide, narrative voice, reference works |
| `projects/ledger-of-domains/themes/` | themes | Thematic framework, motifs |
| `projects/ledger-of-domains/bestiary/` | bestiary | Potestades, anomaly classification |
| `projects/ledger-of-domains/chapters/` | chapters | Chapter navigation index |
| `projects/ledger-of-domains/notes.md` | notes | Writing process journal |

## Bundles

| Route | Task | Trigger |
|---|---|---|
| `bundles/continuity-check.md` | Verify chapter against canon | User-invoked |
| `bundles/update-nodes.md` | Propose node updates after new chapter | User-invoked |
| `bundles/write/index.md` | Write — parent, infers sub-task | User-invoked or agent-inferred |
| `bundles/write/dialogue.md` | Write dialogue scenes | User-invoked or agent-inferred |
| `bundles/write/action.md` | Write action / Domain-use scenes | User-invoked or agent-inferred |
| `bundles/write/introspection.md` | Write introspective / internal scenes | User-invoked or agent-inferred |
| `.claude/commands/session-close.md` | End-of-session protocol — update state, chapters index, offer update-nodes, commit + push | `/session-close` slash command or agent-prompted |
| `.claude/commands/notes.md` | Writing process journal — create, add entry, edit entry | `/notes` |
| `.claude/commands/shoutouts.md` | Pedir, agendar y mantener swaps de shoutouts en LitRPG Toolkit; carpeta `shoutouts/` (skill, tracker, fichas de autores, swaps.csv, check-date.py) | `/shoutouts [n]` |
| `.claude/commands/spinoff-idea.md` | Generate standalone spinoff pitch, connected to a universe's world rules only | `/spinoff-idea [universe]` |
