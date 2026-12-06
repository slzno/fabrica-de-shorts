# Fábrica de YouTube

Shorts animados con IA mientras duermes. Escribes una idea (o eliges un nicho y te la propone), y la fábrica investiga la
historia, escribe el guion, pone la voz, monta las escenas 3D, elige música y efectos y te deja el vídeo vertical listo
para Shorts, TikTok y Reels, con sus títulos, sus hashtags para cada plataforma y sus créditos.

- **La duración la eliges al crearlo**: 58 s (corto en todas las plataformas) o 62 / 65 s, de más de un minuto, para
  monetizar en TikTok.
- **Ninguna historia se repite**: la fábrica recuerda las que ya contó, aunque borres el vídeo.
- **Modo rápido por defecto** (unos 30 min por vídeo con la GPU en casa), o el completo si lo pides.

## Qué necesitas

- Una **VPS con Ubuntu 24.04**: una KVM 2 de Hostinger va sobrada (2 núcleos, 8 GB).
- Una suscripción de **Claude** (Pro o superior): es el director de cada vídeo.
- Una clave de **Cartesia** (la voz; el plan de 5 $ al mes da para unos 70 vídeos).
- Una cuenta de **Vast.ai** con saldo (el render en GPU por minutos: unos céntimos por vídeo). **Solo en la VPS**: en tu
  ordenador (Linux o Windows con Docker y una NVIDIA, Windows nativo con cualquier tarjeta, o un Mac con Apple Silicon) el
  render va en tu propia GPU y no hace falta.

La música y los efectos no piden nada: la fábrica trae su propia biblioteca de sonido (unos mil temas instrumentales y
unos ocho mil efectos, con licencias Creative Commons que permiten monetizar) y Claude elige de ahí en cada vídeo. La
atribución va sola en la descripción.

## Instalar (una línea)

En la consola web de tu VPS (en Hostinger: **VPS → Consola web**, como root), pega:

```bash
curl -fsSL https://recursos.skilio.com/fabrica-youtube/instalar.sh | bash
```

El instalador y el código se pueden leer antes de lanzarlos: están en esa misma carpeta (`instalar.sh` y
`fabrica-de-youtube.tar.gz`, que deja ahí `panel/empaquetar.py`). Tarda unos 7 minutos (la biblioteca de sonido son 6,6 GB). Al terminar te da un enlace: ábrelo, crea tu contraseña y el panel te guía por lo demás (conectar
Claude con un enlace y un código, y pegar las claves de Cartesia y Vast.ai).

## En tu ordenador, con Docker (Linux o Windows)

La fábrica corre también en local, en un contenedor. **Si Docker ve una NVIDIA, la usa sola** (las fotos y el render van en
tu tarjeta, sin vast.ai); si no, arranca igual sin ella (fotos con el procesador y el render en vast.ai).

**Lo que necesitas**

- **Linux**: Docker con Compose y, para la tarjeta, el driver de NVIDIA y `nvidia-container-toolkit` (una vez; Ubuntu,
  Pop!_OS, Debian):

  ```bash
  curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
  curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list
  sudo apt-get update && sudo apt-get install -y nvidia-container-toolkit
  sudo nvidia-ctk runtime configure --runtime=docker && sudo systemctl restart docker
  ```

- **Windows**: Docker Desktop con WSL 2 y, para la tarjeta, el driver de NVIDIA de Windows. Nada más: Docker Desktop pasa
  la tarjeta solo.

**Arrancar** (desde la raíz de la fábrica; construye la imagen la primera vez, mira la tarjeta y arranca el panel en
`http://127.0.0.1:8420`):

```bash
./docker/arrancar.sh                                          # Linux
docker\arrancar.cmd                                           # Windows
docker compose run --rm fabrica bash docker/bajar-sonidos.sh  # la biblioteca de sonido, una vez (6,6 GB)
```

Lo que decide queda en `.env`, así que después valen las órdenes de siempre (`docker compose logs -f fabrica`,
`docker compose exec fabrica ...`, `docker compose stop`). Lo demás, en `docker/LEEME.md`.

## En Windows, nativo (sin Docker): cualquier tarjeta, también AMD

Docker Desktop solo pasa al contenedor las NVIDIA. Con una AMD (también una Radeon integrada) o una Intel, la fábrica corre
nativa, con el render en la tarjeta del PC por DirectX y sin vast.ai. Instala sola lo que falte (con winget):

```
windows\arrancar.cmd                                 # el panel, en http://127.0.0.1:8420
windows\arrancar.cmd bash docker/bajar-sonidos.sh    # la biblioteca de sonido, una vez (6,6 GB)
```

Lo demás, en `windows/LEEME.md`.

## En un Mac con Apple Silicon (sin Docker)

En un Mac los contenedores no ven la GPU, así que ahí la fábrica corre nativa, con el render en la GPU del Mac (Metal) y
sin vast.ai. Hace falta Homebrew, Node 24 y Google Chrome; lo demás lo pone el script la primera vez:

```bash
./mac/arrancar.sh                                  # el panel, en http://127.0.0.1:8420
./mac/arrancar.sh bash docker/bajar-sonidos.sh     # la biblioteca de sonido, una vez (6,6 GB)
```

Lo demás, en `mac/LEEME.md`.

## Después

| Orden (en la consola de la VPS) | Qué hace |
|---|---|
| `fabrica estado` | Cómo está el panel |
| `fabrica enlace` | El enlace para crear la contraseña, si lo perdiste |
| `fabrica actualizar` | Baja la última versión (tus vídeos, claves y ajustes no se tocan) |
| `fabrica reiniciar` | Reinicia el panel (los vídeos en marcha siguen) |
| `fabrica registro` | Lo último que ha pasado |

## Cómo está hecho

- `panel/`: el panel web (Python estándar y HTML/CSS/JS sin compilar) y su instalador.
- `fabrica.py`: lanza y sigue cada vídeo; cada uno es una sesión de Claude que sigue `.claude/skills/short-animado/`.
- `formato/BIBLIA.md`: lo que hace que el formato funcione (guion, imagen, sonido) y la lista de comprobación.
- `motor/`: el motor de render (three.js sobre HyperFrames): mundos 3D de dibujos, personajes, cámara y subtítulos.
- `herramientas/`: la voz (Cartesia), el sonido (la biblioteca, `sonidos/`), las fotos de comprobación, las máquinas de
  Vast.ai, la mezcla y los idiomas (57 acentos de 40 idiomas, cada uno con su narrador nativo).

## Créditos

three.js (MIT), las tipografías Nunito y Noto Sans (SIL OFL 1.1), las banderas de flag-icons (MIT) y los iconos de marca de
Simple Icons (CC0) y de cada servicio. Las marcas son de sus dueños. Detalle en `motor/CREDITOS.md`.
