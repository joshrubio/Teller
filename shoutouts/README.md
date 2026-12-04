# Shoutouts (LitRPG Toolkit y Discord)

Automatización de swaps de shoutouts para *Ledger of Domains*. Se invoca con `/shoutouts [n]` (Toolkit) y `/shoutouts-discord` (DM), ver `.claude/commands/`.

| Archivo | Para qué |
|---|---|
| [state.md](state.md) | **Leer primero al retomar**: situación, pendientes y protocolo |
| [skill.md](skill.md) | Reglas, permisos, la regla del historial antes de contactar y los flujos |
| [mensajes.md](mensajes.md) | Qué mensaje va en cada caso, modelos y reglas de estilo |
| [plataforma.md](plataforma.md) | Mecánica de Toolkit, Royal Road y Discord |
| [swaps.csv](swaps.csv) | **Registro único** de contactos, estados y fechas |
| [historial.py](historial.py) | Historial y veredicto de un autor antes de contactarlo |
| [check-date.py](check-date.py) | Valida fechas contra `launch/calendario-publicacion.csv` |
| [authors.md](authors.md) | Fichas de los 30 primeros autores contactados |
| [candidatos.md](candidatos.md) | Autores del pool sin contactar y por qué |
| `archive/` | Seguimiento, listas y borradores cerrados del 28 al 30 nov; copia de la skill v2.0 |

## Comandos

```powershell
python shoutouts/historial.py "Autor" "Obra" 123456
python shoutouts/historial.py --recontactos
python shoutouts/historial.py --resumen
python shoutouts/historial.py --estado Vencida
python shoutouts/check-date.py 2026-12-28 2027-01-01
python shoutouts/check-date.py --calendar 2026-11-28 2027-01-31
python shoutouts/check-date.py --audit
```

- `historial.py`: busca por autor, obra o id en `swaps.csv` y da el veredicto (`NUEVO`, `PENDIENTE`, `ACEPTADO`, `NO_SOLICITAR`, `NO_CONTACTAR`, `ESPERAR`, `RECONTACTO`). **Se ejecuta antes de enviar cualquier solicitud o DM.**
- `check-date.py`: sin opciones dice si publicamos cada fecha; `--calendar` da el plan día a día para la plataforma; `--audit` revisa `swaps.csv` y da `ERROR` si un shout que nosotros debemos publicar cae en un día sin capítulo.

Si cambia el ritmo de publicación, regenerar `launch/calendario-publicacion.csv` con `python launch/generar-calendario.py`, auditar y volver a sincronizar la plataforma.
