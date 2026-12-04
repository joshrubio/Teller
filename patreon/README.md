# Patreon (automatización para ejecutar tú)

Script para crear en Patreon los posts de *Ledger of Domains* con el acceso y las fechas de `launch/calendario-publicacion.csv`. **Lo ejecutas tú**: las herramientas de Claude no pueden abrir Patreon (restricción de seguridad), así que Claude escribe y actualiza el script, y tú lo corres con tu sesión iniciada. Revisa las condiciones de Patreon sobre automatización antes de usarlo en tu cuenta.

Estado: **v0.2** (2026-11-29). Funcionan `plan`, `export` y `publish --dry-run` (probados sin tocar Patreon). `selectors.json` ya está rellenado con las capturas y el HTML de la pantalla de edición (`Desktop/Patreon script`), pero **`publish` en vivo no se ha probado nunca**: hay selectores sin verificar (ver "Sin verificar"). Empieza siempre con `--paso`.

## Instalación (una vez)

```powershell
pip install playwright
```

Con Chrome instalado basta `"channel": "chrome"` en `config.json`. Para Opera pon en `browser.executable_path` la ruta de `opera.exe` y deja `channel` vacío. El perfil (`patreon/profile/`) guarda tu sesión de Patreon y no se sube a git.

## Comandos

```powershell
python patreon/patreon_post.py plan --desde 12 --hasta 31
python patreon/patreon_post.py export --desde 12 --hasta 31
python patreon/patreon_post.py publish --desde 12 --hasta 31 --dry-run
python patreon/patreon_post.py inspect
python patreon/patreon_post.py publish --desde 13 --hasta 13 --paso
python patreon/patreon_post.py publish --desde 13 --hasta 31
```

Primera prueba recomendada: `--desde 13 --hasta 13 --paso` (dos posts, Cap13-A y Cap13-B). Con `--paso` el script rellena todo y se detiene antes de pulsar Publicar para que lo revises en el navegador. Si algo falla, guarda captura y HTML en `patreon/out/errores/` y se detiene; tras cada post deja una captura en `patreon/out/hechos/`.

- `plan`: lista los posts con tiers, fecha de publicación y fecha en que pasan a público. Avisa cuando la fecha pública queda a menos de 24 horas (Patreon pide al menos 24 h).
- `export`: deja en `patreon/out/` un HTML por post y `posts.json`, para pegar a mano si hace falta.
- `inspect`: abre tu navegador, inicias sesión, navegas a cada pantalla (nuevo post, acceso, fecha, editar acceso) y pulsas Enter para guardar su HTML y captura en `patreon/out/inspect/`. Esa carpeta me sirve para escribir los selectores sin abrir Patreon.
- `publish`: crea los posts pendientes y apunta en `state.json` los que ya hizo, para no repetirlos.

## Modos (`config.json`)

- `two-posts` (por defecto): dos posts por capítulo con la configuración final desde el inicio. A para 10 USD y Founder (se publica en `fecha_Patreon_20`), B para 5 USD (en `fecha_Patreon_10`), ambos pasan a público en `fecha_RR`. No hay que editar nada después.
- `one-post`: un post por capítulo para el tier +20; el acceso del tier +10 se abre aparte.

## Cómo trabaja `publish` (v0.2)

1. Abre el editor de un post nuevo, escribe título y cuerpo.
2. Deja el acceso en "Acceso de pago" y **desmarca** los niveles que no corresponden. Patreon abre el desplegable con los tres marcados (Reader 5 €, Advanced Reader 10 €, Founder 15 €), así que A deja Advanced Reader y Founder, y B deja solo Reader. Los nombres vienen de `all_tiers` y `tiers` en `config.json`.
3. En "Más opciones" activa "Ofrecer acceso anticipado" y pone la fecha y la hora en que el post pasa a público. La hora sale de `rr_hours` (la hora real a la que sale ese capítulo en RR, en CET), no de `publish_time`.
4. Si `fecha_Patreon` ya pasó (o es hoy), publica en el acto. Si no, activa "Configurar fecha de publicación" y programa a `publish_time` (12:00 CET).

## Sin verificar (pasar capturas si falla)

- `new_post_url` (`https://www.patreon.com/posts/new`) es una suposición; el HTML guardado solo muestra la URL de edición de un borrador existente (`/jdrubio/posts/<id>/edit`).
- Los campos de fecha y hora de "Configurar fecha de publicación" y el botón "Guardar fecha de programación" (el texto aparece en los textos de Patreon, pero no hay captura con el interruptor activado).
- Qué ocurre al pulsar Publicar o Programar (diálogo de confirmación, texto de éxito). `publish_confirm` y `verify_text` están vacíos; el script espera a que la red se calme y guarda una captura.
- El interruptor "Ofrecer acceso anticipado" se localiza por su texto, y los campos de fecha y hora como `input[type=date]` y `input[type=time]` (por el aspecto nativo de las capturas).

## Pendiente

- Capturas que faltan: (1) "Configurar fecha de publicación" activado, con sus campos y botones; (2) lo que aparece al pulsar Programar o Publicar.
- Confirmar en tu cuenta que Patreon deja combinar acceso limitado a un tier con fecha pública (el campo de acceso anticipado sí aparece en "Más opciones").
- Moneda: Patreon muestra los niveles en euros (5, 10 y 15 €/mes); el plan hablaba de USD.
- El Cap 12 pasa a público hoy a las 17:00 CET (menos de 24 h), por eso la prueba empieza en el 13.
- Las horas de `rr_hours` cubren Cap12 a Cap57 según lo programado en RR; ajustar cuando se programen los siguientes.
- El script no incluye notas del autor ni los códigos de shout.
