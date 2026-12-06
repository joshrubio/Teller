"""Programa en Patreon un post por capitulo.

  python -m lib.programar [--max N] [--desde N] [--hasta N] [--paso] [--fecha "AAAA-MM-DD HH:MM"]

Sale para los niveles de tiers.p20 y pasa a publico en la fecha de Royal Road.
El nivel de tiers.p10 se anade despues con 2-abrir-acceso.cmd.
"""
import argparse
import sys
import time
from datetime import datetime

from lib.calendario import ajustar_fecha, ajustar_publico, capitulo_html, construir_posts, ya_publico
from lib.comun import OUT_ERR, SELECTORS, guardar_estado, leer_config, leer_estado, leer_json
from lib.editor import abrir_contexto, cerrar, cerrar_avisos, ocultar, crear_post, guardar_error


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--desde", type=int, default=11)
    ap.add_argument("--hasta", type=int, default=9999)
    ap.add_argument("--max", type=int, help="numero maximo de capitulos en esta tanda")
    ap.add_argument("--paso", action="store_true", help="pausa antes de programar cada uno")
    ap.add_argument("--fecha", help="programa todos para esa fecha y hora en vez de la del calendario")
    ap.add_argument("--publicos", action="store_true", help="solo los que ya no admiten acceso anticipado, como posts gratuitos")
    args = ap.parse_args()
    cfg = leer_config()
    estado = leer_estado()
    fija = None
    if args.fecha:
        fija = datetime.strptime(args.fecha, "%Y-%m-%d %H:%M")
        if fija <= datetime.now():
            sys.exit("--fecha necesita una fecha y hora futuras")
    posts = [p for p in construir_posts(cfg, args.desde, args.hasta) if p["id"] not in estado["posts"]]
    if args.publicos:
        posts = [p for p in posts if ya_publico(p)]
    ajustar = ajustar_publico if args.publicos else lambda c, p: ajustar_fecha(c, p, fija)
    for p in posts:
        ajustar(cfg, p)
        if p["aviso"]:
            print(f"Omitido {p['id']}: {p['aviso']}")
    posts = [p for p in posts if not p["aviso"]][:args.max]
    if not posts:
        print("Nada que programar.")
        return
    for p in posts:
        capitulo_html(p["cap"])
    sel = leer_json(SELECTORS, {})
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        ctx = abrir_contexto(pw, cfg)
        page = ctx.new_page()
        ocultar(ctx, page, cfg)
        cerrar_avisos(page)
        for i, p in enumerate(posts):
            if i:
                time.sleep(cfg.get("pausa_segundos", 60))
            if not fija:
                ajustar(cfg, p)
                if p["aviso"]:
                    print(f"Omitido {p['id']}: {p['aviso']}")
                    continue
            titulo, cuerpo = capitulo_html(p["cap"])
            print(f"[{i + 1}/{len(posts)}] {titulo} · {p['publicar']} {p['hora']}")
            try:
                crear_post(page, sel, cfg, p, titulo, cuerpo, args.paso)
            except Exception as e:
                guardar_error(page, p["id"])
                cerrar(ctx, page)
                sys.exit(f"Fallo en el capitulo {p['id']} ({p.get('url', '')}): {e}\nCaptura y HTML en {OUT_ERR}.")
            estado["posts"][p["id"]] = {"url": p["url"], "abrir": p["abrir"], "publico": p["publico"], "abierto": p["abierto"]}
            guardar_estado(estado)
            print(f"  hecho {p['id']}")
        cerrar(ctx, page)


if __name__ == "__main__":
    main()
