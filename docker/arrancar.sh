#!/usr/bin/env bash
# Arranca la fábrica en Docker (Linux y macOS; en Windows, docker\arrancar.cmd), con la NVIDIA si Docker puede pasarla:
#
#   ./docker/arrancar.sh              construye la imagen si hace falta, mira la tarjeta y arranca el panel
#   ./docker/arrancar.sh --build      reconstruye la imagen antes (tras cambiar docker/Dockerfile o docker/entrada.sh)
#   ./docker/arrancar.sh --sin-gpu    sin tarjeta aunque la haya (el render, en vast.ai)
#
# La prueba de la tarjeta es la de verdad: un contenedor de la propia imagen con --gpus all que tiene que contestar a
# nvidia-smi. Si contesta, se añade docker-compose.gpu.yml; si no (sin NVIDIA, sin driver o sin nvidia-container-toolkit),
# arranca sin ella. Lo decidido queda en .env (COMPOSE_FILE, y tu UID/GID), así que `docker compose logs/exec/stop/up`
# usan después lo mismo.
set -euo pipefail
cd "$(dirname "$0")/.."
IMAGEN=fabrica-de-youtube:local
di() { echo "[arrancar] $*"; }

command -v docker >/dev/null || { di "no encuentro docker"; exit 1; }
docker info >/dev/null 2>&1 || { di "Docker no contesta: ¿está arrancado?"; exit 1; }

# .env: cambia solo las líneas que son de este script y deja las demás (PUERTO, MANOS_LOCAL_WORKERS...)
pon() {
  local clave="$1" valor="$2"
  touch .env
  grep -v "^${clave}=" .env > .env.tmp || true
  echo "${clave}=${valor}" >> .env.tmp
  mv .env.tmp .env
}
pon UID "$(id -u)"
pon GID "$(id -g)"
pon COMPOSE_PATH_SEPARATOR ";"
pon COMPOSE_FILE "docker-compose.yml"

if [ "${1:-}" = "--build" ] || ! docker image inspect "$IMAGEN" >/dev/null 2>&1; then
  di "construyendo la imagen (la primera vez, unos minutos)..."
  docker compose build
fi

GPU=0
if [ "${1:-}" != "--sin-gpu" ]; then
  if TARJETA="$(docker run --rm --gpus all --entrypoint nvidia-smi "$IMAGEN" --query-gpu=name,memory.total --format=csv,noheader 2>/dev/null | head -1)" \
     && [ -n "$TARJETA" ]; then
    GPU=1
  fi
fi

if [ "$GPU" = 1 ]; then
  FICHEROS="docker-compose.yml;docker-compose.gpu.yml"
  # Chrome pinta con la NVIDIA por EGL, y los drivers desde la serie 550 necesitan para eso libnvidia-gpucomp, que los
  # nvidia-container-toolkit viejos (antes de la 1.14; Pop!_OS trae la 1.12) no meten en el contenedor: sin ella, CUDA y
  # nvidia-smi van, pero Chrome cae a software sin decir nada (05-12-2026: el check tardaba 11 min en vez de segundos).
  # Si falta, se monta la del equipo (docker-compose.gpulib.yml, que se rehace en cada arranque: vale tras cambiar de driver).
  rm -f docker-compose.gpulib.yml
  if ! docker run --rm --gpus all -e NVIDIA_DRIVER_CAPABILITIES=all --entrypoint sh "$IMAGEN" -c 'ldconfig -p | grep -q libnvidia-gpucomp' 2>/dev/null; then
    LIBS="$(ls /usr/lib/x86_64-linux-gnu/libnvidia-gpucomp.so.* 2>/dev/null || true)"
    if [ -n "$LIBS" ]; then
      { echo "# Lo escribe docker/arrancar.sh: libnvidia-gpucomp del equipo, que este nvidia-container-toolkit no monta."
        echo "services:"; echo "  fabrica:"; echo "    volumes:"
        for l in $LIBS; do echo "      - $l:$l:ro"; done; } > docker-compose.gpulib.yml
      FICHEROS="$FICHEROS;docker-compose.gpulib.yml"
      di "el nvidia-container-toolkit de este equipo no monta libnvidia-gpucomp: la monto yo (mejor: actualízalo, docker/LEEME.md)"
    fi
  fi
  pon COMPOSE_FILE "$FICHEROS"
  di "NVIDIA: $TARJETA → fotos, comprobación y render en la tarjeta"
elif [ "${1:-}" = "--sin-gpu" ]; then
  di "sin tarjeta (--sin-gpu) → fotos con el procesador y el render en vast.ai"
else
  di "sin NVIDIA a la vista de Docker → fotos con el procesador y el render en vast.ai"
  command -v nvidia-smi >/dev/null && nvidia-smi -L >/dev/null 2>&1 && \
    di "  (este equipo tiene NVIDIA, pero Docker no la pasa: falta nvidia-container-toolkit; ver docker/LEEME.md)"
fi

docker compose up -d
PUERTO="$(grep '^PUERTO=' .env 2>/dev/null | cut -d= -f2 || true)"
di "panel: http://127.0.0.1:${PUERTO:-8420}"
di "lo que dice: docker compose logs -f fabrica"
