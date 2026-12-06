"""Anade el nivel de tiers.p10 a los posts ya programados cuya fecha haya llegado.

  python -m lib.abrir_acceso [--max N] [--paso] [--ver]
"""
import argparse
import re
import sys
import time
from datetime import date

from lib.comun import OUT_ERR, SELECTORS, guardar_estado, leer_config, leer_estado, leer_json
from lib.editor import abrir_contexto, cerrar, cerrar_avisos, ocultar, elegir_niveles, guardar_error


def pendientes(estado):
    hoy = f"{date.today():%Y-%m-%d}"
    return sorted(
        (cap for cap, d in estado["posts"].items() if not d["abierto"] and d["abrir"] <= hoy < d["publico"]),
        key=int,
    )


def boton_niveles(page):
    return page.get_by_role("button", name=re.compile(r"^(\d+ niveles?|Todos los niveles|Reader|Advanced Reader|Founder)$"))


def abrir(page, sel, cfg, url, paso):
    todos = cfg["tiers"]["p20"] + cfg["tiers"]["p10"]
    page.goto(url)
    page.wait_for_selector(sel["title_input"], timeout=20000)
    elegir_niveles(page, boton_niveles(page), cfg, todos)
    if paso and input("  Revisa y pulsa Enter para guardar (q + Enter para parar) > ").strip().lower() == "q":
        raise RuntimeError("Detenido por el usuario antes de guardar")
    page.get_by_role("button", name=re.compile(r"^(Guardar|Actualizar)$")).click()
    page.wait_for_timeout(8000)
    page.goto(url)
    page.wait_for_selector(sel["title_input"], timeout=20000)
    boton_niveles(page).click()
    for tier in todos:
        opcion = page.locator('button[role="menuitemcheckbox"]').filter(has=page.get_by_text(tier, exact=True))
        if opcion.get_attribute("aria-checked") != "true":
            raise RuntimeError(f"Tras guardar, el nivel {tier} no aparece marcado")
    page.keyboard.press("Escape")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--max", type=int)
    ap.add_argument("--paso", action="store_true", help="pausa antes de guardar cada uno")
    ap.add_argument("--ver", action="store_true", help="solo lista los pendientes, sin abrir el navegador")
    args = ap.parse_args()
    cfg = leer_config()
    estado = leer_estado()
    caps = pendientes(estado)[:args.max]
    print(f"{len(caps)} capitulos por abrir: {', '.join(caps)}")
    if args.ver or not caps:
        return
    sel = leer_json(SELECTORS, {})
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        ctx = abrir_contexto(pw, cfg)
        page = ctx.new_page()
        ocultar(ctx, page, cfg)
        cerrar_avisos(page)
        for i, cap in enumerate(caps):
            if i:
                time.sleep(cfg.get("pausa_segundos", 60))
            print(f"[{i + 1}/{len(caps)}] capitulo {cap}")
            try:
                abrir(page, sel, cfg, estado["posts"][cap]["url"], args.paso)
            except Exception as e:
                guardar_error(page, f"abrir-{cap}")
                cerrar(ctx, page)
                sys.exit(f"Fallo en el capitulo {cap}: {e}\nCaptura y HTML en {OUT_ERR}.")
            estado["posts"][cap]["abierto"] = True
            guardar_estado(estado)
            print(f"  abierto {cap}")
        cerrar(ctx, page)


if __name__ == "__main__":
    main()
