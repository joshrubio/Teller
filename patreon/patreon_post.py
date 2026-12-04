"""Prepara y publica los capitulos de Ledger of Domains en Patreon.

Comandos:
  python patreon/patreon_post.py plan [--desde N] [--hasta N]      lista los posts que toca crear, con sus fechas
  python patreon/patreon_post.py export [--desde N] [--hasta N]    escribe los textos listos para pegar en patreon/out/
  python patreon/patreon_post.py inspect                           abre tu navegador y guarda el HTML y capturas de las paginas que visites
  python patreon/patreon_post.py publish [--desde N] [--hasta N] [--dry-run] [--paso]   crea los posts (--paso pausa antes de cada Publicar)

Modos (config.json, "mode"):
  two-posts    dos posts por capitulo, con la configuracion final desde el inicio. Sin editar nada despues.
                 A: tiers +20 (10 USD y Founder), se publica en fecha_Patreon_20, pasa a publico en fecha_RR.
                 B: tier +10 (5 USD), se publica en fecha_Patreon_10, pasa a publico en fecha_RR.
  one-post     un post por capitulo con el tier +20; el acceso del tier +10 se abre despues a mano o con "open-access".

Fuente del calendario: launch/calendario-publicacion.csv. Textos: manuscript/english/Chapter N.md.
"""
import argparse
import csv
import html
import json
import re
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CALENDARIO = ROOT / "launch" / "calendario-publicacion.csv"
MANUSCRITO = ROOT / "manuscript" / "english"
CONFIG = HERE / "config.json"
SELECTORS = HERE / "selectors.json"
STATE = HERE / "state.json"
OUT = HERE / "out"
OUT_ERR = OUT / "errores"
OUT_OK = OUT / "hechos"


def leer_json(ruta, defecto):
    if ruta.exists():
        return json.loads(ruta.read_text(encoding="utf-8"))
    return defecto


def filas_calendario():
    with open(CALENDARIO, encoding="utf-8-sig", newline="") as f:
        return [r for r in csv.DictReader(f) if r["fecha_Patreon_20"]]


def capitulo_html(n):
    texto = (MANUSCRITO / f"Chapter {n}.md").read_text(encoding="utf-8").replace("\r\n", "\n")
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
    return titulo, "\n".join(parrafos)


def hora_rr(cfg, n):
    for r in cfg.get("rr_hours", []):
        if r["from"] <= n <= r["to"]:
            return r["time"] if "time" in r else (r["odd"] if n % 2 else r["even"])
    return cfg["publish_time"]


def construir_posts(cfg, desde, hasta):
    posts = []
    hoy = date.today()
    for r in filas_calendario():
        n = int(r["cap"])
        if n < desde or n > hasta:
            continue
        publica = r["fecha_RR"]
        variantes = [("A", cfg["tiers"]["p20"], r["fecha_Patreon_20"])]
        if cfg["mode"] == "two-posts":
            variantes.append(("B", cfg["tiers"]["p10"], r["fecha_Patreon_10"]))
        for letra, tiers, fecha_pub in variantes:
            demasiado_cerca = date.fromisoformat(publica) - max(hoy, date.fromisoformat(fecha_pub)) < timedelta(days=1)
            posts.append({
                "id": f"{n}-{letra}", "cap": n, "variante": letra, "tiers": tiers,
                "publicar": fecha_pub, "hora": cfg["publish_time"],
                "inmediato": date.fromisoformat(fecha_pub) <= hoy,
                "publico": publica, "hora_publico": hora_rr(cfg, n), "titulo_csv": r["titulo"],
                "aviso": "la fecha publica queda a menos de 24 h; Patreon pide al menos 24 h" if demasiado_cerca else "",
            })
    return posts


def rango(args):
    return args.desde, args.hasta


def cmd_plan(args, cfg):
    posts = construir_posts(cfg, *rango(args))
    print(f"Modo: {cfg['mode']} · {len(posts)} posts")
    print("id;titulo;tiers;se publica;pasa a publico;aviso")
    for p in posts:
        cuando = "ahora" if p["inmediato"] else f"{p['publicar']} {p['hora']}"
        print(f"{p['id']};{p['titulo_csv']};{'+'.join(p['tiers'])};{cuando};{p['publico']} {p['hora_publico']};{p['aviso']}")


def cmd_export(args, cfg):
    OUT.mkdir(exist_ok=True)
    posts = construir_posts(cfg, *rango(args))
    for p in posts:
        titulo, cuerpo = capitulo_html(p["cap"])
        p["titulo"] = titulo
        (OUT / f"Chapter {p['cap']}-{p['variante']}.html").write_text(cuerpo, encoding="utf-8")
    (OUT / "posts.json").write_text(json.dumps(posts, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(posts)} posts exportados a {OUT}")


def abrir_contexto(pw, cfg):
    b = cfg["browser"]
    opciones = {"headless": False, "viewport": {"width": 1280, "height": 900}}
    if b.get("executable_path"):
        opciones["executable_path"] = b["executable_path"]
    elif b.get("channel"):
        opciones["channel"] = b["channel"]
    perfil = Path(b["user_data_dir"])
    if not perfil.is_absolute():
        perfil = HERE / perfil
    return pw.chromium.launch_persistent_context(str(perfil), **opciones)


def cmd_inspect(args, cfg):
    from playwright.sync_api import sync_playwright
    destino = OUT / "inspect"
    destino.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        ctx = abrir_contexto(pw, cfg)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        page.goto(cfg["campaign_url"])
        print("Inicia sesion si hace falta. Navega a cada pantalla que quieras capturar")
        print("(nuevo post, acceso, fecha, editar acceso de un post existente...).")
        print("Pulsa Enter aqui para capturar la pagina actual. Escribe q y Enter para salir.")
        i = 1
        while input("> ").strip().lower() != "q":
            nombre = f"{i:02d}"
            (destino / f"{nombre}.html").write_text(page.content(), encoding="utf-8")
            page.screenshot(path=str(destino / f"{nombre}.png"), full_page=True)
            print(f"Guardado {nombre} ({page.url})")
            i += 1
        ctx.close()
    print(f"Capturas en {destino}. Pasame esa carpeta para ajustar selectors.json")


def pendientes_selectores(sel):
    return [k for k, v in sel.items() if isinstance(v, str) and v.startswith("TODO")]


def cmd_publish(args, cfg):
    posts = construir_posts(cfg, *rango(args))
    estado = leer_json(STATE, {"hechos": []})
    posts = [p for p in posts if p["id"] not in estado["hechos"]]
    if args.dry_run:
        for p in posts:
            titulo, cuerpo = capitulo_html(p["cap"])
            cuando = "ahora" if p["inmediato"] else f"{p['publicar']} {p['hora']}"
            print(f"[ensayo] {p['id']} {titulo} · tiers {'+'.join(p['tiers'])} · publica {cuando} · publico {p['publico']} {p['hora_publico']} · {len(cuerpo)} caracteres {p['aviso']}")
        print(f"{len(posts)} posts pendientes. Nada se ha enviado.")
        return
    sel = leer_json(SELECTORS, {})
    faltan = pendientes_selectores(sel)
    if faltan or not sel:
        sys.exit("selectors.json esta incompleto. Ejecuta 'inspect', pasame las capturas y lo completo. Faltan: " + ", ".join(faltan or ["todo"]))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        ctx = abrir_contexto(pw, cfg)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        for p in posts:
            titulo, cuerpo = capitulo_html(p["cap"])
            print(f"Creando {p['id']}: {titulo}")
            try:
                crear_post(page, sel, cfg, p, titulo, cuerpo, args.paso)
            except Exception as e:
                OUT_ERR.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(OUT_ERR / f"{p['id']}.png"), full_page=True)
                (OUT_ERR / f"{p['id']}.html").write_text(page.content(), encoding="utf-8")
                ctx.close()
                sys.exit(f"Fallo en {p['id']} ({page.url}): {e}\nCaptura y HTML en {OUT_ERR}. Pasamelos para ajustar selectors.json. Los posts anteriores quedaron apuntados en state.json.")
            estado["hechos"].append(p["id"])
            STATE.write_text(json.dumps(estado, indent=2), encoding="utf-8")
            print(f"  hecho {p['id']}")
        ctx.close()


def llenar(page, selector, valor):
    page.locator(selector).last.fill(valor)


def elegir_niveles(page, sel, cfg, deseados):
    page.click(sel["tier_dropdown_button"])
    for tier in cfg["all_tiers"]:
        if tier not in deseados:
            page.get_by_text(tier, exact=True).last.click()
    page.keyboard.press("Escape")
    if page.locator(sel["tier_dropdown_button"]).count():
        raise RuntimeError("El desplegable de niveles sigue en 'Todos los niveles'")


def crear_post(page, sel, cfg, p, titulo, cuerpo, paso):
    page.goto(sel["new_post_url"])
    try:
        page.wait_for_selector(sel["title_input"], timeout=20000)
    except Exception:
        raise RuntimeError(f"No aparece el editor en {page.url}. Revisa new_post_url en selectors.json")
    page.fill(sel["title_input"], titulo)
    page.evaluate(
        "([s,h]) => {const e=document.querySelector(s); e.focus(); document.execCommand('selectAll'); document.execCommand('insertHTML', false, h);}",
        [sel["body_editor"], cuerpo],
    )
    if not page.is_checked(sel["access_paid_radio"]):
        page.check(sel["access_paid_radio"], force=True)
    elegir_niveles(page, sel, cfg, p["tiers"])
    page.click(sel["more_options_button"])
    toggle = page.locator(sel["early_access_toggle"])
    toggle.wait_for(timeout=10000)
    if toggle.get_attribute("aria-checked") != "true":
        toggle.click()
    llenar(page, sel["early_access_date_input"], p["publico"])
    llenar(page, sel["early_access_time_input"], p["hora_publico"])
    page.locator(sel["back_button"]).last.click()
    if not p["inmediato"]:
        page.click(sel["schedule_toggle"])
        llenar(page, sel["publish_date_input"], p["publicar"])
        llenar(page, sel["publish_time_input"], p["hora"])
        if sel.get("schedule_save"):
            page.click(sel["schedule_save"])
    if paso:
        resp = input(f"  {p['id']} listo en el navegador. Revisa y pulsa Enter para publicar (q + Enter para parar) > ").strip().lower()
        if resp == "q":
            raise RuntimeError("Detenido por el usuario antes de publicar")
    page.click(sel["publish_button"])
    if sel.get("publish_confirm"):
        page.click(sel["publish_confirm"])
    if sel.get("verify_text"):
        page.wait_for_selector(sel["verify_text"], timeout=20000)
    else:
        page.wait_for_load_state("networkidle", timeout=20000)
    OUT_OK.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(OUT_OK / f"{p['id']}.png"), full_page=True)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("comando", choices=["plan", "export", "inspect", "publish"])
    ap.add_argument("--desde", type=int, default=12)
    ap.add_argument("--hasta", type=int, default=31)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--paso", action="store_true", help="en publish, pausa antes de pulsar Publicar para que lo revises")
    args = ap.parse_args()
    cfg = leer_json(CONFIG, None)
    if cfg is None:
        sys.exit("Falta patreon/config.json")
    {"plan": cmd_plan, "export": cmd_export, "inspect": cmd_inspect, "publish": cmd_publish}[args.comando](args, cfg)


if __name__ == "__main__":
    main()
