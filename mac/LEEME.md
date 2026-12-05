# La fábrica nativa en un Mac con Apple Silicon

Para correr la fábrica en un Mac M1 o más nuevo **sin Docker**, con el render y las fotos en la GPU del Mac. El panel es
el mismo y los vídeos salen iguales; el render no cuesta nada. **En macOS vast.ai no se usa nunca**: ni para el render, ni para las fotos, ni
para la guardia; `manos.py` se niega a hablar con su API aunque haya clave.

**¿Por qué no con Docker (Colima o Docker Desktop)?** En un Mac los contenedores corren en una máquina virtual de Linux que
no ve la GPU (Metal no se puede pasar), y la imagen de `docker/` es de amd64 con CUDA: en un M1 iría emulada y pintando
por software, varias veces más lenta. Lo de `docker/` sigue siendo el camino para Linux y Windows con NVIDIA, y esto no lo
toca.

## Lo que hace falta

- **Homebrew** (https://brew.sh), **Node 24** (`nvm install 24` o `brew install node@24`) y **Google Chrome** en
  `/Applications` (de reserva: HyperFrames baja el suyo).
- Una suscripción de Claude y una clave de Cartesia, como siempre.

Lo demás lo pone `mac/arrancar.sh` la primera vez: Python 3.12 y ffmpeg con Homebrew, un entorno de Python propio
(`.venv-mac/`, con `python` dentro, como piden las órdenes de la fábrica) y el CLI de Claude.

## Arrancar

Desde la raíz de la fábrica:

```bash
./mac/arrancar.sh                                 # el panel en http://127.0.0.1:8420 (Ctrl+C lo para)
./mac/arrancar.sh bash docker/bajar-sonidos.sh    # la biblioteca de sonido, una vez (6,6 GB)
./mac/arrancar.sh python fabrica.py estado        # cualquier orden de la fábrica, con el mismo entorno
```

Mientras el panel corre, el Mac no se duerme (`caffeinate`). Si el panel de Docker/Colima está arrancado sobre esta misma
carpeta, páralo antes (`docker compose stop`): dos paneles se pisarían los vídeos y los datos.

## Qué usa del Mac

- **GPU**: Chrome pinta con Metal (HyperFrames, con `--browser-gpu`, lo elige solo en macOS). El registro del render lo
  dice: `hardware gpu` en `renders/manos-render/tiempos.txt`.
- **Núcleos y memoria**: los workers (Chrome a la vez) salen de `render.sh` contando cada núcleo de Apple Silicon como hilo
  y medio (`MANOS_LOCAL_HILOS`). En un M1 Pro de 8 núcleos y 16 GB, 4 workers. Medido con la demo del motor (20 s, 600
  fotogramas) a calidad final: con 2 workers, 20,6 s de captura; con 3, 15,4 s; con 4, 13,6 s; con 6, 13,9 s.
- **Fotos de comprobación**: también en la GPU, aquí mismo (`fotos.py` ve que no es un Linux sin tarjeta).

## Ajustes (variables de entorno, delante de `./mac/arrancar.sh`)

| Variable | Por defecto | Qué hace |
|---|---|---|
| `MANOS_LOCAL_WORKERS` | `0` | `0`: los que caben (hasta 4 a calidad final); un número los fija |
| `MANOS_LOCAL_HILOS` | núcleos × 1,5 | Los «hilos» con que `render.sh` calcula cuántos caben |
| `PUERTO` | `8420` | El puerto del panel (solo escucha en 127.0.0.1) |

## Qué cambia respecto a Linux

Nada de lo de Linux: `mac/` solo existe para esto. En el código común hay tres cambios que en Linux hacen lo mismo que
antes: `render.sh` usa `time -l` si el `time -v` de GNU no está, `manos.py` lee la memoria con `sysctl` si no hay
`/proc/meminfo` (y con `MANOS_LOCAL=auto` da por buena la GPU de un Mac con Apple Silicon), y `bajar-sonidos.sh` mide el
fichero con el `stat` de macOS si el de GNU no está. Las órdenes de Linux que macOS no trae (`timeout`,
`google-chrome-stable`) las ponen `mac/bin/`, que solo entra en el PATH de `mac/arrancar.sh`.

**La sesión de Claude**: en macOS el CLI no la guarda en `<carpeta>/.credentials.json` sino en el Llavero («Claude
Code-credentials-…»). `herramientas/claves.py` (`hay_sesion_claude`, `sesion_claude`) mira el fichero y, solo en macOS,
el Llavero; el panel (conectar la cuenta, su plan) y el cupo pasan por ahí.
