"""Comprueba fechas de shoutouts contra el calendario de publicacion de Ledger of Domains.

Uso:
  python shoutouts/check-date.py 2026-12-28 2027-01-01   capitulos que salen en RR esos dias
  python shoutouts/check-date.py --calendar [desde] [hasta]  plan dia a dia para la plataforma (dias de posteo y "Shouts this day")
  python shoutouts/check-date.py --audit                    revisa shoutouts/swaps.csv contra el calendario

Fuente de verdad del calendario: launch/calendario-publicacion.csv (se regenera con launch/generar-calendario.py).
"""
import csv
import sys
from collections import defaultdict
from datetime import date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CALENDARIO = ROOT / "launch" / "calendario-publicacion.csv"
SWAPS = Path(__file__).resolve().parent / "swaps.csv"
DIAS = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"]


def cargar():
    with open(CALENDARIO, encoding="utf-8-sig", newline="") as f:
        filas = list(csv.DictReader(f))
    por_dia = defaultdict(list)
    for r in filas:
        por_dia[r["fecha_RR"]].append(int(r["cap"]))
    return filas, por_dia


def en_vivo(filas, dia):
    return sum(1 for r in filas if r["fecha_RR"] <= dia)


def fecha(texto):
    return datetime.strptime(texto, "%Y-%m-%d").date()


def describir(dia, filas, por_dia):
    caps = por_dia.get(dia.isoformat(), [])
    nombre = DIAS[dia.weekday()]
    if caps:
        rango = f"Cap{caps[0]}" if len(caps) == 1 else f"Cap{caps[0]}-{caps[-1]}"
        return f"{dia} ({nombre}): SI publicamos, {len(caps)} capitulo(s) ({rango}). En vivo ese dia: {en_vivo(filas, dia.isoformat())}"
    return f"{dia} ({nombre}): NO publicamos. En vivo ese dia: {en_vivo(filas, dia.isoformat())}"


def fechas(args):
    filas, por_dia = cargar()
    for t in args:
        print(describir(fecha(t), filas, por_dia))


def calendario(args):
    filas, por_dia = cargar()
    ini = fecha(args[0]) if args else date.today()
    fin = fecha(args[1]) if len(args) > 1 else ini + timedelta(days=56)
    print("fecha;dia;publicamos;shouts_this_day;capitulos")
    d = ini
    while d <= fin:
        caps = por_dia.get(d.isoformat(), [])
        lista = f"{caps[0]}-{caps[-1]}" if len(caps) > 1 else (str(caps[0]) if caps else "")
        print(f"{d};{DIAS[d.weekday()]};{'si' if caps else 'no'};{len(caps)};{lista}")
        d += timedelta(days=1)


def auditar():
    filas, por_dia = cargar()
    if not SWAPS.exists():
        print("No existe swaps.csv")
        return 1
    errores = 0
    with open(SWAPS, encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            if r["estado"] not in ("Enviada", "Aceptada") or not r["fecha"]:
                continue
            dia = fecha(r["fecha"])
            caps = por_dia.get(dia.isoformat(), [])
            etiqueta = f"#{r['id']} {r['autor']} {r['direccion']} {r['fecha']} ({r['estado']})"
            if r["direccion"] == "nosotros_los_shoutearemos":
                if caps:
                    print(f"OK    {etiqueta}: salen Cap{caps[0]}-{caps[-1]}, hay capitulo donde pegar el codigo")
                else:
                    errores += 1
                    print(f"ERROR {etiqueta}: ese dia NO publicamos. Mover la fecha en la plataforma (Move my date)")
            else:
                print(f"INFO  {etiqueta}: ellos nos shoutean; en vivo ese dia {en_vivo(filas, dia.isoformat())} capitulos")
    return 1 if errores else 0


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 0
    if sys.argv[1] == "--calendar":
        calendario(sys.argv[2:])
        return 0
    if sys.argv[1] == "--audit":
        return auditar()
    fechas(sys.argv[1:])
    return 0


if __name__ == "__main__":
    sys.exit(main())
