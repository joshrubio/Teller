"""Abre el navegador y guarda el HTML y capturas de las paginas que visites.

  python -m lib.inspeccionar
"""
from lib.comun import OUT, leer_config
from lib.editor import abrir_contexto, cerrar


def main():
    cfg = leer_config()
    from playwright.sync_api import sync_playwright
    destino = OUT / "inspect"
    destino.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        ctx = abrir_contexto(pw, cfg)
        page = ctx.new_page()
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
        cerrar(ctx, page)
    print(f"Capturas en {destino}. Pasame esa carpeta para ajustar config/selectors.json")


if __name__ == "__main__":
    main()
