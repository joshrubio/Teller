---
id: style
type: voice
project: ledger-of-domains
module: voice
tags: [style, editorial-rules, ai-detection]
load-with: []
updated: 2026-06-19
---

# Narrative Style

## Libro 1

## Voice and register

- Omniscient narrator. Default is one character's POV per chapter, shifting between chapters based on which narrative thread needs to breathe — but a chapter may split POV between two characters when the scene needs it (a paired-character beat, a flashback belonging to a different character than the chapter's "present," a POV handoff at a reunion). Mark the shift clearly (scene break, time marker, or clear grammatical handoff) — never blend two POVs within the same unbroken scene.
- Close third person, centered on sensory perception and contained thought.
- Atmospheric and deliberate prose: short sentences in tension; longer paragraphs in observation.
- Mix of technical language (nodos, logs, monolito) with body/ambient horror.
- Tone: contemplative-unsettling in setup → cinematic-kinetic in action.

## Strengths to preserve

- Reveal supernatural rules through observation + proof, not AMAT exposition.
- Park's dry dialogue vs. Oliver's analytical impulsiveness.
- Chapter closing with amplified consequence.
- Effective structural repetition ("No fallando. Ausente.").

## Editorial rules

- AMAT must feel dangerous, not just bureaucratic.
- Gary's repair business must pay a thematic dividend at some point.
- Spanish register: contemporary neutral — not too Latin American, not distinctly Peninsular.
- No deus ex machina: Oliver's awakening has setup (IT work, logs, seeing omissions = seeing threads).

---

## Libro 2 (added 2026-07-07)

- **Target length: ~2,500–3,000 words per chapter.** Standing rule, all chapters, no exceptions for "opening"/secondary-line chapters — check word count before considering a chapter done, same discipline as the cliffhanger rule below.
- **Every chapter ends on a cliffhanger.** Standing rule for the whole book, same discipline as BSA. Not optional per-chapter — check this before considering a chapter done. Doesn't have to be action (Cap 78 closed on an unsigned text from Voss); a withheld piece of information, an unanswered call, or a reversal of what the scene just established all count, as long as the chapter doesn't land on a settled, resting beat.

---

## Narration layers (all books, added 2026-10-23)

- **Close POV chain** is the default. Two other layers exist and are used on purpose, never blended in one unbroken passage.
- **Inner voice:** one short line per beat; under pressure it shrinks to commands. Never inside an action chain.
- **Elevated narrator:** outside any head, may know what the POV does not (Cap5) or run a chapter as a mosaic of places and hours (Cap162). Definition, patterns taken from those two chapters and rules: `voice/narration.md`.
- Hand-offs between layers happen at a scene break (`---`, a time header or a clear grammatical handoff).
- Never name the theme or the feeling directly (`themes/writing-rules.md`).

---

## Statistical-average prose — patterns to eliminate

> Measured and curated by the shared prose base (`.claude/prosa/`), used by the `poda` and `escritura` skills. New patterns go to its `patterns.json` and `curation-log.md`; the tables below are the older, manually-found list. The goal is prose worth reading, not passing classifiers.

### Eliminated in editorial review — do NOT reintroduce

| Pattern | Instances removed | Replace with |
|---|---|---|
| `— [Character] hizo una pausa —` / `— Una pausa —` | ~35 | Concrete physical action, speech ellipsis, or direct connection |
| `la atención de alguien que [verb]` | ~12 | Direct verb or concrete description |
| `Guardó [eso/esa X] ... en el mismo sitio (de siempre / donde guardaba todo lo demás). Completo/a. Sin usar[lo/la] todavía.` — flagged 2026-09-24, Libro3 Arco1 Cap123-124 | ~6 en 2 capítulos | Motivo válido (Kaspar/Herzog acumula sin usar) pero usar como mucho una vez por capítulo, variando la redacción — no repetir la fórmula "en el mismo sitio... completo/a... sin usar todavía" palabra por palabra |

### Global patterns to monitor

- **"Performative cleverness"** — scenes that try to be "cool" without tonal support. AMAT's defense against AI detection is restraint — narrator does not try to be funny or impressive.
- Oliver's analogies — maximum **one per scene**, drawn from bookkeeping and the pawnshop counter, never computing (retcon 2026-09-26, see `pov-oliver.md`). Never stack multiple in the same paragraph.
- Specific measurements in Voss's voice — only when the number matters narratively.
- **`Oliver procesó eso`** as transition — vary or eliminate.

---

## Dialogue formatting (Spanish)

| Case | Format |
|---|---|
| Speech with attribution | `—texto —dijo X.` |
| Speech without attribution | `—texto.` |
| Interrupted speech | `—texto —` |
| Attribution mid-sentence | `—texto —dijo X— continuación.` |

- No space between em-dash and first word of speech.
- No space between closing em-dash and attribution verb.
- Attribution verb lowercase after closing em-dash.
- Interrupted speech ends with `—`, no punctuation after.
- Prefer `dijo`, `respondió`, `preguntó` — avoid elaborate attribution verbs unless register demands it.

