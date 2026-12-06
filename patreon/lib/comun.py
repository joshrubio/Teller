import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
ROOT = HERE.parent
CALENDARIO = ROOT / "launch" / "calendario-publicacion.csv"
MANUSCRITO = ROOT / "manuscript" / "english"
CONFIG = HERE / "config" / "config.json"
SELECTORS = HERE / "config" / "selectors.json"
STATE = HERE / "datos" / "estado.json"
OUT = HERE / "out"
OUT_ERR = OUT / "errores"
OUT_OK = OUT / "hechos"

sys.stdout.reconfigure(encoding="utf-8")


def leer_json(ruta, defecto):
    if ruta.exists():
        return json.loads(ruta.read_text(encoding="utf-8"))
    return defecto


def leer_config():
    cfg = leer_json(CONFIG, None)
    if cfg is None:
        sys.exit("Falta patreon/config/config.json")
    return cfg


def leer_estado():
    return leer_json(STATE, {"posts": {}})


def guardar_estado(estado):
    STATE.parent.mkdir(exist_ok=True)
    STATE.write_text(json.dumps(estado, indent=2), encoding="utf-8")
