# La fábrica en local con Docker

Para correr la fábrica en tu propio ordenador, **Linux o Windows**, en vez de en una VPS. El panel es el mismo y los vídeos
salen iguales; cambian dos cosas:

- **Si Docker ve una NVIDIA, el render va en tu tarjeta** (`MANOS_LOCAL=1`): ni vast.ai ni su clave hacen falta, y cada
  vídeo sale gratis. Las fotos de comprobación también se pintan con ella. Sin NVIDIA arranca igual: las fotos se pintan
  con el procesador y el render se pide a vast.ai, como en la VPS. **Es automático**: lo decide `docker/arrancar`.
- **El agente de Claude trabaja dentro del contenedor**: con todos sus permisos, pero solo ve la carpeta de la fábrica y su
  propio volumen, no el resto de tu ordenador.

## Lo que necesitas

- Una suscripción de Claude y una clave de Cartesia (la voz), como en la VPS.

### Linux

- Docker con Compose.
- Para la tarjeta: el driver de NVIDIA (`nvidia-smi` contesta) y **`nvidia-container-toolkit`**, que deja a Docker pasar
  la tarjeta al contenedor. Una vez, en Ubuntu, Pop!_OS o Debian:

  ```bash
  curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
  curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list
  sudo apt-get update && sudo apt-get install -y nvidia-container-toolkit
  sudo nvidia-ctk runtime configure --runtime=docker && sudo systemctl restart docker
  docker run --rm --gpus all nvidia/cuda:12.6.3-base-ubuntu24.04 nvidia-smi    # tiene que salir tu tarjeta
  ```

  **Que sea la 1.14 o más nueva** (`nvidia-ctk --version`). Las anteriores (Pop!_OS trae la 1.12 en sus repositorios) no
  meten en el contenedor `libnvidia-gpucomp`, que los drivers desde la serie 550 necesitan para gráficos: `nvidia-smi`
  contesta, pero Chrome pinta por software y todo va varias veces más lento. `arrancar.sh` lo detecta y monta la librería
  del equipo él solo (`docker-compose.gpulib.yml`), y el registro del contenedor dice siempre qué tarjeta usa Chrome
  («Chrome pinta en la tarjeta: … NVIDIA …»).

  En otras distribuciones, la guía de NVIDIA: docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html

### Windows

- **Docker Desktop** con el motor de **WSL 2** (la opción por defecto).
- Para la tarjeta: el **driver de NVIDIA de Windows**, al día. No hay que instalar nada más: Docker Desktop pasa la tarjeta
  al contenedor solo.
- **Pon la fábrica dentro de WSL** (por ejemplo en `\\wsl$\Ubuntu\home\<tú>\fabrica-de-youtube`, o clonándola desde una
  consola de Ubuntu) y no en `C:\`: la carpeta se monta en el contenedor, y desde el disco de Windows todo va varias veces
  más lento. Desde ahí puedes usar `./docker/arrancar.sh` igual que en Linux; `docker\arrancar.cmd` es para lanzarla desde
  la consola de Windows.
- Si bajas el código con git en Windows, los finales de línea los arregla `.gitattributes` (los guiones de Linux se
  rompen con los de Windows).
- En Windows Chrome llega a la tarjeta por D3D12 (Mesa), no por el driver de Linux de NVIDIA. Si en `docker compose logs
  fabrica` o en el render ves que pinta por software, el vídeo sale igual pero más despacio; `MANOS_LOCAL=0` en `.env`
  manda el render a vast.ai.

## Arrancar

Desde la raíz de la fábrica:

```bash
./docker/arrancar.sh                                             # Linux (o una consola de WSL)
docker\arrancar.cmd                                              # Windows
docker compose run --rm fabrica bash docker/bajar-sonidos.sh     # la biblioteca de sonido, una vez (6,6 GB)
docker compose logs fabrica                                      # con tarjeta: su nombre y «render: en local»
```

`arrancar` construye la imagen la primera vez (unos 3,5 GB; luego queda en caché), prueba si Docker puede pasar una
NVIDIA al contenedor (uno de prueba con `--gpus all` que tiene que contestar a `nvidia-smi`) y arranca el panel con ella
(`docker-compose.gpu.yml`) o sin ella. Lo que decide queda en `.env` (`COMPOSE_FILE`, y en Linux tu `UID`/`GID`), así que
después las órdenes de `docker compose` de siempre usan lo mismo. Vuelve a lanzarlo si cambias de tarjeta o instalas el
toolkit. Con `--build` reconstruye la imagen; con `--sin-gpu`, arranca sin tarjeta aunque la haya.

Abre `http://127.0.0.1:8420`, crea la contraseña y sigue la bienvenida: conectar Claude y pegar la clave de Cartesia. Con
la tarjeta, la de Vast.ai sale como opcional.

## El día a día

| Orden | Qué hace |
|---|---|
| `docker compose up -d` | Arranca (en segundos; con lo que decidió `arrancar`, en `.env`) |
| `docker compose stop` | Para (los vídeos en marcha se cortan) |
| `docker compose logs -f fabrica` | Lo que va diciendo |
| `docker compose exec fabrica python fabrica.py estado` | Cualquier orden de la fábrica, dentro |
| `docker compose exec fabrica python fabrica.py lanzar <vídeo>` | Producir un vídeo desde la consola (sigue aunque la cierres) |
| `docker compose exec fabrica bash` | Una consola dentro |
| `./docker/arrancar.sh --build` | Reconstruir: solo si cambias `docker/Dockerfile` o `docker/entrada.sh` |
| `./docker/arrancar.sh` (otra vez) | Reiniciar el panel para que cargue código nuevo (tras un `git pull`). Con vídeos en marcha se niega, porque los cortaría; `--forzar` reinicia igual |

## Dónde queda cada cosa

- **El código, los vídeos (`videos/`), las claves (`claves.env`), los datos del panel (`panel/datos/`) y la biblioteca
  (`sonidos/`)**: en esta carpeta, montada en `/fabrica`. Lo que cambies aquí lo ve el contenedor sin reconstruir.
- **La cuenta de Claude, el libro de gastos (`~/.fabrica-shorts`), la llave SSH de vast.ai y la caché de HyperFrames**: en
  el volumen `fabrica-home`. Sobrevive a parar, reiniciar y reconstruir; `docker compose down -v` lo borra.
- **La imagen** no lleva nada tuyo: se puede guardar (`docker save`) o subir a un registro **privado** (lleva dentro el
  CLI de Claude Code, que no es software libre).

## Ajustes (en `.env`, al lado del `docker-compose.yml`)

| Variable | Por defecto | Qué hace |
|---|---|---|
| `MANOS_LOCAL` | `auto` | `auto`: render en local si el contenedor ve la NVIDIA; `0`: siempre en vast.ai; `1`: siempre en local |
| `MANOS_LOCAL_WORKERS` | `2` | Cuántos Chrome renderizan a la vez. Con 6-8 GB de tarjeta, 2; con 12 GB o más se puede subir a 4 |
| `PUERTO` | `8420` | El puerto del panel en este ordenador (solo escucha en 127.0.0.1) |
| `UID` / `GID` | el tuyo | El usuario del contenedor (en Linux lo pone `arrancar.sh`), para que lo que escriba en `videos/` sea tuyo. `--build` si cambia |
| `COMPOSE_FILE` | lo pone `arrancar` | Con tarjeta, `docker-compose.yml;docker-compose.gpu.yml`; sin ella, solo el primero |

Las demás variables de la fábrica (`MANOS_TOPE_DIA`, `FOTOS_EN_GPU`, ...) se pasan igual, en `environment:`.

## Cómo funciona el render en local

`manos.py render` empaqueta la escena como siempre, pero con `MANOS_LOCAL=1` la abre en una carpeta temporal y corre ahí
la misma receta que en vast.ai (`herramientas/recetas/render.sh`, con `TRABAJO=<esa carpeta>` y `SIN_PREPARAR=1`, porque la
imagen ya trae Chrome, Node 24 y ffmpeg). El vídeo queda en `videos/<nombre>/renders/render.mp4` y el libro lo apunta con
coste 0. Sin clave de vast.ai, `manos.py limpiar` y `repaso` no hacen nada.
