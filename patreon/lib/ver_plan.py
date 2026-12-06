"""Muestra que se programaria, sin abrir Patreon.

  python -m lib.ver_plan [--desde N] [--hasta N] [--exportar]
"""
import argparse
import json

from lib.calendario import ajustar_fecha, capitulo_html, construir_posts
from lib.comun import MANUSCRITO, OUT, leer_config, leer_estado


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--desde", type=int, default=11)
    ap.add_argument("--hasta", type=int, default=9999)
    ap.add_argument("--exportar", action="store_true", help="escribe los textos en patreon/out/ para pegarlos a mano")
    args = ap.parse_args()
    cfg = leer_config()
    hechos = leer_estado()["posts"]
    posts = [ajustar_fecha(cfg, p) for p in construir_posts(cfg, args.desde, args.hasta) if p["id"] not in hechos]
    print("cap;titulo;niveles al salir;se publica;se abre a Reader;pasa a publico;aviso")
    for p in posts:
        abre = "al salir" if p["abierto"] else p["abrir"]
        print(f"{p['id']};{p['titulo_csv']};{'+'.join(p['tiers'])};{p['publicar']} {p['hora']};{abre};{p['publico']} {p['hora_publico']};{p['aviso']}")
    print(f"{sum(not p['aviso'] for p in posts)} por programar, {sum(bool(p['aviso']) for p in posts)} omitidos, {len(hechos)} ya hechos")
    if args.exportar:
        OUT.mkdir(exist_ok=True)
        posts = [p for p in posts if (MANUSCRITO / f"Chapter {p['cap']}.md").exists()]
        for p in posts:
            p["titulo"], cuerpo = capitulo_html(p["cap"])
            (OUT / f"Chapter {p['cap']}.html").write_text(cuerpo, encoding="utf-8")
        (OUT / "posts.json").write_text(json.dumps(posts, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"{len(posts)} capitulos exportados a {OUT}")


if __name__ == "__main__":
    main()
