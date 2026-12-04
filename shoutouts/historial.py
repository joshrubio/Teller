"""Consulta el historial de contacto de un autor ANTES de enviarle nada.

Uso:
  python shoutouts/historial.py <autor | obra | id> [otro ...]   historial y veredicto de cada coincidencia
  python shoutouts/historial.py --resumen                        conteo por estado
  python shoutouts/historial.py --recontactos                    autores a los que se puede volver a escribir
  python shoutouts/historial.py --estado Vencida                 filas en un estado

Fuente unica: shoutouts/swaps.csv (una fila por solicitud, por fecha de vuelta, por DM o por autor descartado).
Veredictos y mensajes: ver skill.md ("Antes de contactar") y mensajes.md.
"""
import csv
import re
import sys
import unicodedata
from datetime import date, datetime
from pathlib import Path

SWAPS = Path(__file__).resolve().parent / "swaps.csv"
MAX_INTENTOS = 4          # primer contacto + tres recontactos como maximo
ESPERA_DIAS = {1: 2, 2: 7, 3: 30}   # dias a esperar tras el intento N antes del siguiente (2 dias, 1 semana, 1 mes)


def norm(t):
    t = unicodedata.normalize("NFKD", t or "")
    t = "".join(c for c in t if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]", "", t.lower())


def cargar():
    with open(SWAPS, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def por_autor(filas):
    grupos = {}
    for r in filas:
        grupos.setdefault(norm(r["autor"]), []).append(r)
    return grupos


def coincide(r, consultas):
    for q in consultas:
        nq = norm(q)
        if not nq:
            continue
        if nq in norm(r["autor"]) or nq in norm(r["obra"]) or q.strip() == r["id_toolkit"]:
            return True
    return False


def dias_desde(texto):
    try:
        return (date.today() - datetime.strptime(texto, "%Y-%m-%d").date()).days
    except (ValueError, TypeError):
        return None


def veredicto(filas_autor):
    """Devuelve (codigo, texto). Codigos: NUEVO, PENDIENTE, ACEPTADO, NO_SOLICITAR, NO_CONTACTAR, ESPERAR, RECONTACTO."""
    if not filas_autor:
        return "NUEVO", "Sin historial. Mensaje segun el origen del contacto (lista 1, 2 o 3 en mensajes.md). Comprobar tambien que la plataforma no lo marque 'Previously declined'."
    estados = [r["estado"] for r in filas_autor]
    solicitudes = [r for r in filas_autor if r["direccion"] in ("ellos_nos_shoutean", "dm")]
    if "Aceptada" in estados:
        return "ACEPTADO", "Ya hay un swap aceptado con este autor. No solicitar otro salvo orden expresa del usuario."
    if "Enviada" in estados:
        r = next(x for x in filas_autor if x["estado"] == "Enviada")
        return "PENDIENTE", f"Solicitud enviada el {r['enviada']} sin respuesta aun. Esperar a que venza."
    if "Rechazada con razon" in estados:
        r = next(x for x in filas_autor if x["estado"] == "Rechazada con razon")
        return "NO_SOLICITAR", f"Rechazo con razon de fondo: {r['nota']}"
    if "No contactar" in estados:
        r = next(x for x in filas_autor if x["estado"] == "No contactar")
        return "NO_CONTACTAR", f"Descartado ({r['motivo']}): {r['nota']}"
    if "Entrante" in estados:
        return "NUEVO", "Solo consta una solicitud entrante suya. Primer contacto nuestro: seguir el flujo del origen."
    intentos = len([r for r in solicitudes if r["estado"] in ("Vencida", "Rechazada sin razon")])
    if intentos >= MAX_INTENTOS:
        return "NO_SOLICITAR", f"Ya hubo {intentos} intentos sin cerrar fecha. Regla: cuatro contactos como maximo por autor."
    ultima = sorted(solicitudes, key=lambda r: int(r["id"]))[-1]
    dias = ESPERA_DIAS.get(intentos, 2)
    espera = dias_desde(ultima["enviada"])
    if espera is not None and espera < dias:
        return "ESPERAR", f"Intento {intentos} el {ultima['enviada']}. Esperar {dias} dias antes del contacto {intentos + 1}."
    siguiente = f" Sera el contacto {intentos + 1} de {MAX_INTENTOS}" + (" (cambiar 'a few days ago' por 'a while ago')." if intentos >= 2 else ".")
    if ultima["estado"] == "Vencida":
        return "RECONTACTO", "Vencida sin respuesta. Mensaje: recontacto-vencida." + siguiente
    if ultima["motivo"] == "fecha_llena":
        return "RECONTACTO", "La fecha se lleno antes de que respondiera (puede no haber visto la solicitud). Mensaje: recontacto-fecha-llena." + siguiente
    return "RECONTACTO", "Rechazo sin razon escrita (puede ser un no real). Mensaje: recontacto-sin-razon; citarlo al usuario antes de enviar." + siguiente


def mostrar(filas_autor, nombre):
    otras = sorted({r["obra"] for r in filas_autor if r["obra"]})
    print(f"== {nombre}  ({'; '.join(otras)})")
    for r in sorted(filas_autor, key=lambda r: int(r["id"])):
        extra = f" motivo={r['motivo']}" if r["motivo"] else ""
        print(f"   #{r['id']:>3} {r['estado']:<20} {r['direccion'] or '-':<26} fecha={r['fecha'] or '-':<10} enviada={r['enviada'] or '-':<10} canal={r['canal']}{extra}")
    cod, txt = veredicto(filas_autor)
    print(f"   -> {cod}: {txt}")
    if len(otras) > 1:
        print("   Aviso: tiene varias obras. Una sola solicitud por autor.")


def consulta(args):
    filas = cargar()
    grupos = por_autor(filas)
    for q in args:
        claves = []
        for r in filas:
            if coincide(r, [q]) and norm(r["autor"]) not in claves:
                claves.append(norm(r["autor"]))
        if not claves:
            print(f"== '{q}': sin coincidencias")
            cod, txt = veredicto([])
            print(f"   -> {cod}: {txt}")
            continue
        for k in claves:
            mostrar(grupos[k], grupos[k][0]["autor"])
    return 0


def recontactos():
    grupos = por_autor(cargar())
    n = 0
    for k, fs in grupos.items():
        cod, txt = veredicto(fs)
        if cod in ("RECONTACTO", "ESPERAR"):
            n += 1
            obras = sorted({r["obra"] for r in fs if r["obra"]})
            print(f"{cod:<10} {fs[0]['autor']:<26} {obras[0] if obras else '':<42} {txt}")
    print(f"{n} autores")
    return 0


def resumen():
    cont = {}
    for r in cargar():
        cont[r["estado"]] = cont.get(r["estado"], 0) + 1
    for e, n in sorted(cont.items(), key=lambda x: -x[1]):
        print(f"{n:>4}  {e}")
    return 0


def estado(args):
    objetivo = norm(" ".join(args))
    for r in cargar():
        if norm(r["estado"]) == objetivo:
            print(f"#{r['id']:>3} {r['autor']:<26} {r['obra']:<44} {r['motivo'] or '-':<14} enviada={r['enviada'] or '-'}")
    return 0


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return 0
    if a[0] == "--resumen":
        return resumen()
    if a[0] == "--recontactos":
        return recontactos()
    if a[0] == "--estado":
        return estado(a[1:])
    return consulta(a)


if __name__ == "__main__":
    sys.exit(main())
