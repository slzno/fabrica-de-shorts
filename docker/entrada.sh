#!/usr/bin/env bash
# La entrada del contenedor de la fábrica: mira qué hay (la tarjeta, la biblioteca de sonido, el CLI de Claude), decide si
# el render va en local o en vast.ai (MANOS_LOCAL=auto: en local si la NVIDIA contesta) y lanza lo que se le pida (el panel,
# por defecto). Lo que dice va al registro del contenedor: `docker compose logs fabrica`.
set -uo pipefail
di() { echo "[fábrica] $*"; }

if nvidia-smi >/dev/null 2>&1; then
  TARJETA="$(nvidia-smi --query-gpu=name,memory.total --format=csv,noheader 2>/dev/null | head -1)"
  di "tarjeta: $TARJETA"
  if [ -e /dev/dxg ]; then
    # Windows (Docker Desktop sobre WSL 2): la tarjeta llega por /dev/dxg, sin las librerías gráficas de NVIDIA para Linux;
    # Chrome llega a ella por Mesa y D3D12 (libgl1-mesa-dri), con las librerías de WSL en /usr/lib/wsl/lib
    export LD_LIBRARY_PATH="/usr/lib/wsl/lib${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}" GALLIUM_DRIVER="${GALLIUM_DRIVER:-d3d12}"
    di "Windows (WSL 2): Chrome usa la tarjeta por D3D12"
  else
    ldconfig -p | grep -q libEGL_nvidia || di "⚠ falta libEGL_nvidia: arranca con NVIDIA_DRIVER_CAPABILITIES=all o Chrome pintará por software"
  fi
  # Lo que de verdad importa: qué tarjeta ve el WebGL de Chrome con las opciones de HyperFrames en modo «hardware». nvidia-smi
  # puede contestar y Chrome pintar por software igual (05-12-2026: faltaba libnvidia-gpucomp y todo iba por llvmpipe).
  PAG='data:text/html,<pre id=o></pre><script>var g=document.createElement("canvas").getContext("webgl2"),e=g&&g.getExtension("WEBGL_debug_renderer_info");document.getElementById("o").textContent="GL="+(e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):"ninguno")</script>'
  GL="$(timeout 40 google-chrome-stable --headless=new --no-sandbox --use-gl=angle --use-angle=gl-egl --ignore-gpu-blocklist \
        --disable-software-rasterizer --virtual-time-budget=2000 --dump-dom "$PAG" 2>/dev/null | grep -o 'GL=[^<]*' | head -1)"
  case "$GL" in
    *NVIDIA*|*D3D12*) di "Chrome pinta en la tarjeta: ${GL#GL=}" ;;
    *) di "⚠ Chrome NO llega a la tarjeta (${GL:-sin respuesta}): fotos y render irán por software, varias veces más lentos." \
          "Arranca con docker/arrancar (monta lo que falte) o actualiza nvidia-container-toolkit" ;;
  esac
else
  TARJETA=""
  di "sin NVIDIA (no hay, o se arrancó sin docker-compose.gpu.yml: usa docker/arrancar): fotos por software"
fi

case "${MANOS_LOCAL:-auto}" in
  auto) if [ -n "$TARJETA" ]; then export MANOS_LOCAL=1; else export MANOS_LOCAL=0; fi ;;
  1|0) ;;
  *) export MANOS_LOCAL=0 ;;
esac
if [ "$MANOS_LOCAL" = 1 ]; then
  di "render: en local, con la tarjeta ($MANOS_LOCAL_WORKERS workers); vast.ai no hace falta"
else
  di "render: en vast.ai (hace falta su clave y la llave SSH en ~/.ssh/vast_ed25519)"
fi

if [ -f "${FABRICA_SONIDOS:-/fabrica/sonidos}/sonido.db" ]; then
  di "biblioteca de sonido: lista"
else
  di "⚠ no hay biblioteca de sonido en sonidos/: bájala con  docker compose run --rm fabrica bash docker/bajar-sonidos.sh"
fi

mkdir -p "$HOME/.fabrica-shorts" "$HOME/.ssh" /fabrica/videos 2>/dev/null || true
chmod 700 "$HOME/.ssh" 2>/dev/null || true
# la llave SSH con la que manos.py entra en las máquinas de vast.ai (en la VPS la crea el instalador): sin tarjeta, el
# render y las fotos van allí, y el panel la da de alta en la cuenta de vast.ai al guardar su clave. Vive en el volumen.
LLAVE="${MANOS_SSH_KEY:-$HOME/.ssh/vast_ed25519}"
if [ ! -f "$LLAVE" ]; then
  ssh-keygen -q -t ed25519 -N "" -C "fabrica-de-youtube" -f "$LLAVE" && di "llave SSH para vast.ai creada ($LLAVE)"
fi
di "claude: $(claude --version 2>/dev/null | head -1 || echo 'no está')"

exec "$@"
