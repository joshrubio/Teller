import sys
from pathlib import Path

from lib.comun import HERE, OUT_ERR, OUT_OK


def abrir_contexto(pw, cfg):
    b = cfg["browser"]
    opciones = {"headless": False, "viewport": {"width": 1280, "height": 900}, "chromium_sandbox": True, "timeout": 60000}
    if b.get("executable_path"):
        opciones["executable_path"] = b["executable_path"]
    elif b.get("channel"):
        opciones["channel"] = b["channel"]
    if b.get("fuera_de_pantalla"):
        opciones["args"] = ["--window-position=-32000,-32000"]
    perfil = Path(b["user_data_dir"])
    if not perfil.is_absolute():
        perfil = HERE / perfil
    try:
        return pw.chromium.launch_persistent_context(str(perfil), **opciones)
    except Exception as e:
        sys.exit(f"No se pudo abrir el navegador. Cierra todas las ventanas de ese navegador (revisa que no quede en segundo plano) y repite. {str(e).splitlines()[0]}")


def ocultar(ctx, page, cfg):
    if not cfg["browser"].get("fuera_de_pantalla"):
        return
    for pestana in ctx.pages:
        try:
            cdp = ctx.new_cdp_session(pestana)
            ventana = cdp.send("Browser.getWindowForTarget")["windowId"]
            cdp.send("Browser.setWindowBounds", {"windowId": ventana, "bounds": {"windowState": "minimized"}})
            cdp.detach()
        except Exception:
            pass


def cerrar_avisos(page):
    page.add_locator_handler(page.get_by_role("button", name="Vale", exact=True), lambda boton: boton.click())


def cerrar(ctx, page):
    for pestana in list(ctx.pages):
        try:
            if pestana == page or pestana.url == "about:blank":
                pestana.close()
        except Exception:
            pass
    try:
        ctx.close()
    except Exception:
        pass


def guardar_error(page, nombre):
    OUT_ERR.mkdir(parents=True, exist_ok=True)
    try:
        page.screenshot(path=str(OUT_ERR / f"{nombre}.png"), full_page=True)
        (OUT_ERR / f"{nombre}.html").write_text(page.content(), encoding="utf-8")
    except Exception:
        pass


def llenar(page, selector, valor):
    campo = page.locator(selector).last
    campo.fill(valor)
    if campo.input_value() != valor:
        raise RuntimeError(f"El campo {selector} no acepto {valor}")


def elegir_niveles(page, boton, cfg, deseados):
    boton.click()
    opciones = {t: page.locator('button[role="menuitemcheckbox"]').filter(has=page.get_by_text(t, exact=True)) for t in cfg["all_tiers"]}
    for tier, opcion in opciones.items():
        if (opcion.get_attribute("aria-checked") == "true") != (tier in deseados):
            opcion.click()
    for tier, opcion in opciones.items():
        if (opcion.get_attribute("aria-checked") == "true") != (tier in deseados):
            raise RuntimeError(f"El nivel {tier} no quedo como debia")
    page.keyboard.press("Escape")


def abrir_editor(page, sel):
    while True:
        page.goto(sel["new_post_url"])
        try:
            page.wait_for_selector(sel["title_input"], timeout=20000)
            return
        except Exception:
            if "/login" not in page.url:
                raise RuntimeError(f"No aparece el editor en {page.url}. Revisa new_post_url en selectors.json")
        resp = input("  Inicia sesion en la ventana del navegador y, cuando termines, pulsa Enter aqui (q + Enter para parar) > ")
        if resp.strip().lower() == "q":
            raise RuntimeError("Detenido por el usuario antes de iniciar sesion")


def crear_post(page, sel, cfg, p, titulo, cuerpo, paso):
    abrir_editor(page, sel)
    p["url"] = page.url
    if "/edit" not in p["url"]:
        page.wait_for_url("**/edit", timeout=20000)
        p["url"] = page.url
    page.fill(sel["title_input"], titulo)
    page.evaluate(
        "([s,h]) => {const e=document.querySelector(s); e.focus(); document.execCommand('selectAll'); document.execCommand('insertHTML', false, h);}",
        [sel["body_editor"], cuerpo],
    )
    if p.get("gratis"):
        page.check(sel["access_free_radio"], force=True)
        if not page.is_checked(sel["access_free_radio"]):
            raise RuntimeError("No quedo marcado el acceso gratuito")
    else:
        if not page.is_checked(sel["access_paid_radio"]):
            page.check(sel["access_paid_radio"], force=True)
        elegir_niveles(page, page.locator(sel["tier_dropdown_button"]), cfg, p["tiers"])
        if p["anticipado"]:
            page.click(sel["more_options_button"])
            toggle = page.locator(sel["early_access_toggle"])
            toggle.wait_for(timeout=10000)
            if toggle.get_attribute("aria-checked") != "true":
                toggle.click()
            llenar(page, sel["early_access_date_input"], p["publico"])
            llenar(page, sel["early_access_time_input"], p["hora_publico"])
            page.locator(sel["back_button"]).last.click()
    page.click(sel["schedule_toggle"])
    llenar(page, sel["publish_date_input"], p["publicar"])
    llenar(page, sel["publish_time_input"], p["hora"])
    if paso:
        resp = input(f"  {p['id']} listo en el navegador. Revisa y pulsa Enter para programar (q + Enter para parar) > ").strip().lower()
        if resp == "q":
            raise RuntimeError("Detenido por el usuario antes de publicar")
    page.click(sel["schedule_button"])
    try:
        page.wait_for_selector(sel["verify_text"], timeout=20000)
    except Exception as e:
        raise RuntimeError(f"Se pulso publicar pero no aparecio la confirmacion. Antes de repetir, mira en Patreon si el post existe; si existe, anade \"{p['id']}\" a datos/estado.json. {e}")
    try:
        OUT_OK.mkdir(parents=True, exist_ok=True)
        page.screenshot(path=str(OUT_OK / f"{p['id']}.png"), full_page=True, timeout=10000)
    except Exception:
        print("  (sin captura)")
