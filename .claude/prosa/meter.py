"""Prosa viva meter: counts curated prose tics in a chapter.

Usage:
  python meter.py CHAPTER.md [CHAPTER2.md ...] [--lang es|en] [--compare PREV.md ...] [--lines]

Patterns and limits live in patterns.json next to this script.
Shared by the poda and escritura skills.
The meter is a floor, not a goal: it points at places to reread.
"""
import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
STOP = {
    "es": set("""el la los las un una unos unas de del al a en y o que se no lo le les su sus
        con por para como más pero si ya era fue había es al me mi te tu nos ni sin
        este esta ese esa eso esto hasta desde cuando donde muy tan otra otro""".split()),
    "en": set("""the a an of to in and or that he she it his her its they them their was
        were had has have is be been not no but if as at by for from on with this
        there what when where who would could into out up so than then""".split()),
}
TIME = re.compile(r"\d{1,2}:\d{2}")
HEADER = re.compile(r"^\s*(#|Cap[ií]tulo \d|Chapter \d|\*[^*]*\d{1,2}:\d{2}[^*]*\*\s*$)")


def load_patterns():
    with open(HERE / "patterns.json", encoding="utf-8") as fh:
        return json.load(fh)


def detect_lang(path, text):
    if "english" in str(path).lower():
        return "en"
    es_hits = len(re.findall(r"\b(que|los|las|una|había)\b", text))
    en_hits = len(re.findall(r"\b(the|and|was|had)\b", text))
    return "es" if es_hits >= en_hits else "en"


def body_lines(text):
    lines = text.splitlines()
    return [(i + 1, l) for i, l in enumerate(lines) if not HEADER.match(l)]


def words(text):
    return re.findall(r"[\wáéíóúñü']+", text.lower())


def ngrams(tokens, n):
    return [" ".join(tokens[i:i + n]) for i in range(len(tokens) - n + 1)]


def content_ngrams(text, n, lang):
    stop = STOP[lang]
    return Counter(g for g in ngrams(words(text), n)
                   if sum(1 for w in g.split() if w not in stop) >= 2)


def meter(path, lang_arg, compare, show_lines, cfg):
    raw = Path(path).read_text(encoding="utf-8")
    lang = lang_arg or detect_lang(path, raw)
    lines = body_lines(raw)
    body = "\n".join(l for _, l in lines)
    total = len(words(body)) or 1
    k = total / 1000

    out = [f"## {Path(path).name}  ({lang}, {total} palabras)", "",
           "| Patrón | Casos | /1000 | Límite | Estado |", "|---|---|---|---|---|"]
    details = []
    for p in cfg[lang]:
        rx = re.compile(p["regex"], re.MULTILINE)
        hits = [(n, m.group(0)) for n, l in lines for m in rx.finditer(l)]
        rate = len(hits) / k
        flag = "REVISAR" if (len(hits) > 0 and rate > p["limit"]) or (p["limit"] == 0 and hits) else "ok"
        out.append(f"| {p['id']} | {len(hits)} | {rate:.1f} | {p['limit']} | {flag} |")
        if flag != "ok" or (show_lines and hits):
            shown = ", ".join(f"l.{n} «{h[:50]}»" for n, h in hits[:8])
            details.append(f"- **{p['id']}**: {shown}{' …' if len(hits) > 8 else ''}  \n  {p['fix']}")

    punct_hits = []
    for n, l in lines:
        clean = TIME.sub("", l)
        for name, ch in (("dos puntos", ":"), ("paréntesis", "("), ("raya", "—")):
            if ch in clean:
                punct_hits.append(f"l.{n} {name}")
    out.append(f"| puntuación prohibida | {len(punct_hits)} | | 0 | {'REVISAR' if punct_hits else 'ok'} |")
    if punct_hits:
        details.append("- **puntuación prohibida**: " + ", ".join(punct_hits[:12]))

    olp = cfg["one_line_paragraph"]
    shorts = [(n, l.strip()) for n, l in lines
              if l.strip() and l.strip()[0] not in "-\"*>|" and l.strip() != "---"
              and len(words(l)) <= olp["max_words"]]
    rate = len(shorts) / k
    out.append(f"| párrafo-golpe (≤{olp['max_words']} palabras) | {len(shorts)} | {rate:.1f} | {olp['limit']} | {'REVISAR' if rate > olp['limit'] else 'ok'} |")
    if rate > olp["limit"] or show_lines:
        if shorts:
            details.append("- **párrafo-golpe**: " + ", ".join(f"l.{n} «{s}»" for n, s in shorts[:10]))

    ng = cfg["ngram"]
    reps = [(g, c) for g, c in content_ngrams(body, ng["n"], lang).most_common(40) if c >= ng["min_repeats"]]
    kept = []
    for g, c in reps:
        if not any(g in big or big in g for big, _ in kept):
            kept.append((g, c))
    if kept:
        details.append("- **frases repetidas dentro del capítulo**: " + "; ".join(f"«{g}» ×{c}" for g, c in kept[:12]))

    stop = STOP[lang]
    bigrams = Counter(g for g in ngrams(words(body), 2) if any(w not in stop for w in g.split()))
    floor = max(5, total // 300)
    heavy = [(g, c) for g, c in bigrams.most_common(15) if c >= floor and not g.split()[0].isdigit()]
    if heavy:
        details.append(f"- **muletillas de vocabulario** (≥{floor}): " + "; ".join(f"«{g}» ×{c}" for g, c in heavy[:8]))

    if compare:
        mine = set(content_ngrams(body, ng["n"], lang))
        for cp in compare:
            other = Path(cp).read_text(encoding="utf-8")
            shared = sorted(mine & set(content_ngrams(other, ng["n"], lang)))
            if shared:
                details.append(f"- **compartido con {Path(cp).name}**: " + "; ".join(f"«{s}»" for s in shared[:10]))

    if details:
        out += ["", "### Dónde mirar", *details]
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--lang", choices=["es", "en"])
    ap.add_argument("--compare", nargs="*", default=[])
    ap.add_argument("--lines", action="store_true")
    a = ap.parse_args()
    cfg = load_patterns()
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n\n".join(meter(f, a.lang, a.compare, a.lines, cfg) for f in a.files))


if __name__ == "__main__":
    main()
