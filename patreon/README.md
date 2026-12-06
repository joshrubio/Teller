# Patreon

Programa los capitulos de *Ledger of Domains* con las fechas de `launch/calendario-publicacion.csv`. **Lo ejecutas tu**: las herramientas de Claude no pueden abrir Patreon. Revisa las condiciones de Patreon sobre automatizacion.

## Ejecutables

Doble clic, con Opera cerrado:

| Archivo | Que hace |
|---|---|
| `1-programar.cmd` | Programa la siguiente tanda de 40 capitulos |
| `2-abrir-acceso.cmd` | Anade Reader a los posts cuya fecha de 5 EUR ya llego. Una vez por semana o mas |

Con opciones, desde una terminal: `.-programar.cmd --max 5 --paso`.

Herramientas, desde la carpeta `patreon/`: `python -m lib.ver_plan` (que falta por programar, sin abrir Patreon) y `python -m lib.inspeccionar` (guarda capturas de pantallas).

## Carpetas

- `config/`: `config.json` (horas, niveles, pausas, navegador) y `selectors.json`.
- `lib/`: todo el codigo Python.
- `datos/estado.json`: capitulos programados, su direccion y si ya se abrieron. No se sube a git. No lo borres: sin el se duplicarian posts.
- `out/`: capturas (`hechos/`, `errores/`) y exportaciones.

## Como funciona

1. Un post por capitulo, programado en `fecha_Patreon_20` para Advanced Reader y Founder.
2. Acceso anticipado: pasa a publico en `fecha_RR` a la hora de `rr_hours`. Si eso ya paso o queda a menos de 24 h, se omite.
3. En `fecha_Patreon_10`, `2-abrir-acceso.cmd` anade Reader al mismo post. Ejecutalo una vez por semana o mas. Si esa fecha ya llego al programar, sale con los tres niveles.
4. Pausa de `pausa_segundos` entre posts. Se detiene ante cualquier fallo.

## Navegador

Usa tu perfil habitual de Opera, con acceso a todas sus sesiones. Cierra Opera por completo antes de ejecutar. Con `browser.fuera_de_pantalla` la ventana se abre fuera de la vista; ponlo en `false` para verla (necesario con `--paso` o para iniciar sesion). Necesita `pip install playwright`.

## Estado (2026-12-06)

- Probado en vivo: programar con acceso anticipado (capitulo 23).
- Sin probar en vivo: tandas de varios capitulos y `2-abrir-acceso.cmd`.
- Las horas de `rr_hours` solo estaban confirmadas hasta el capitulo 57.
