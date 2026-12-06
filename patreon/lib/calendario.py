import csv
import html
import re
from datetime import datetime, timedelta

from lib.comun import CALENDARIO, MANUSCRITO


def filas_calendario():
    with open(CALENDARIO, encoding="utf-8-sig", newline="") as f:
        return [r for r in csv.DictReader(f) if r["fecha_Patreon_20"]]


def capitulo_html(n):
    texto = (MANUSCRITO / f"Chapter {n}.md").read_text(encoding="utf-8-sig").replace("\r\n", "\n")
    m = re.match(r"#\s*Chapter\s+(\d+)\s*[—-]\s*(.+)\n", texto)
    if not m or int(m.group(1)) != n:
        raise ValueError(f"Cabecera inesperada en Chapter {n}.md")
    titulo = f"Chapter {n}: {m.group(2).strip()}"
    parrafos = []
    for bloque in re.split(r"\n\s*\n", texto[m.end():].strip()):
        bloque = bloque.strip()
        if not bloque:
            continue
        if re.fullmatch(r"-{3,}", bloque):
            parrafos.append("<p>---</p>")
            continue
        e = html.escape(bloque, quote=False).replace("\n", "<br />")
        e = re.sub(r"\*([^*\n]+)\*", r"<em>\1</em>", e)
        parrafos.append(f"<p>{e}</p>")
    return titulo, "".join(parrafos)


def hora_rr(cfg, n):
    for r in cfg.get("rr_hours", []):
        if r["from"] <= n <= r["to"]:
            return r["time"] if "time" in r else (r["odd"] if n % 2 else r["even"])
    return cfg["publish_time"]


def construir_posts(cfg, desde, hasta):
    posts = []
    for r in filas_calendario():
        n = int(r["cap"])
        if desde <= n <= hasta:
            posts.append({
                "id": str(n), "cap": n, "tiers": list(cfg["tiers"]["p20"]),
                "publicar": r["fecha_Patreon_20"], "hora": cfg["publish_time"], "abrir": r["fecha_Patreon_10"],
                "publico": r["fecha_RR"], "hora_publico": hora_rr(cfg, n), "titulo_csv": r["titulo"],
            })
    return posts


def ajustar_publico(cfg, p):
    sale = max(
        datetime.fromisoformat(f"{p['publico']}T{p['hora_publico']}"),
        datetime.now().replace(second=0, microsecond=0) + timedelta(minutes=cfg.get("margen_minutos", 15)),
    )
    p.update(publicar=f"{sale:%Y-%m-%d}", hora=f"{sale:%H:%M}", gratis=True, anticipado=False, abierto=True, tiers=[])
    p["aviso"] = "" if (MANUSCRITO / f"Chapter {p['cap']}.md").exists() else "no existe el manuscrito"
    return p


def ya_publico(p):
    publico = datetime.fromisoformat(f"{p['publico']}T{p['hora_publico']}")
    return publico - datetime.now() < timedelta(days=1)


def ajustar_fecha(cfg, p, fija=None):
    sale = fija or max(
        datetime.fromisoformat(f"{p['publicar']}T{p['hora']}"),
        datetime.now().replace(second=0, microsecond=0) + timedelta(minutes=cfg.get("margen_minutos", 15)),
    )
    publico = datetime.fromisoformat(f"{p['publico']}T{p['hora_publico']}")
    p.update(publicar=f"{sale:%Y-%m-%d}", hora=f"{sale:%H:%M}", anticipado=publico - sale >= timedelta(days=1))
    p["aviso"] = ""
    if not p["anticipado"] and not fija:
        p["aviso"] = "la fecha publica ya paso o queda a menos de 24 h; Patreon pide al menos 24 h"
    if not (MANUSCRITO / f"Chapter {p['cap']}.md").exists():
        p["aviso"] = "no existe el manuscrito"
    p["abierto"] = p["abrir"] <= p["publicar"]
    p["tiers"] = cfg["tiers"]["p20"] + (cfg["tiers"]["p10"] if p["abierto"] else [])
    return p
