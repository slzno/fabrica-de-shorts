#!/usr/bin/env bash
# La fábrica nativa en un Mac con Apple Silicon (M1 o más nuevo), sin Docker: el render y las fotos en la GPU del Mac (Chrome
# con Metal por ANGLE, que HyperFrames elige solo con --browser-gpu), con todos sus núcleos y su memoria. Docker (Colima o
# Docker Desktop) en un Mac no llega a la GPU y la imagen de docker/ es de amd64 con CUDA: ahí todo iría por software.
#
#   ./mac/arrancar.sh                              comprueba lo que hace falta y arranca el panel (http://127.0.0.1:8420)
#   ./mac/arrancar.sh python fabrica.py estado     cualquier orden de la fábrica, con el mismo entorno
#   ./mac/arrancar.sh bash docker/bajar-sonidos.sh la biblioteca de sonido, una vez (6,6 GB)
#
# No toca nada de docker/ ni de la VPS: solo pone un entorno de Python propio (.venv-mac/) y unas órdenes de Linux que
# macOS no trae (mac/bin/: timeout, google-chrome-stable) delante en el PATH de lo que lanza. Ver mac/LEEME.md.
set -euo pipefail
cd "$(dirname "$0")/.."
RAIZ="$(pwd)"
di() { echo "[mac] $*"; }
falla() { echo "[mac] ✗ $*" >&2; exit 1; }

[ "$(uname -s)" = Darwin ] || falla "esto es para macOS; en Linux y Windows, docker/arrancar"
[ "$(uname -m)" = arm64 ] || di "⚠ este Mac no es Apple Silicon: el render irá por la GPU que tenga, pero no está probado"

# Homebrew (python y ffmpeg)
if ! command -v brew >/dev/null; then
  for b in /opt/homebrew/bin/brew /usr/local/bin/brew; do [ -x "$b" ] && eval "$("$b" shellenv)" && break; done
fi
command -v brew >/dev/null || falla "falta Homebrew: https://brew.sh"

# Python 3.11 o más nuevo (el de macOS es el 3.9)
PY=""
for v in 3.13 3.12 3.11; do
  c="$(brew --prefix)/bin/python$v"; [ -x "$c" ] && { PY="$c"; break; }
done
if [ -z "$PY" ]; then
  di "instalando Python 3.12 con Homebrew..."
  brew install python@3.12 >/dev/null
  PY="$(brew --prefix)/bin/python3.12"
fi
VENV="$RAIZ/.venv-mac"
if [ ! -x "$VENV/bin/python" ]; then
  di "creando el entorno de Python en .venv-mac/ ..."
  "$PY" -m venv "$VENV"
  "$VENV/bin/python" -m pip install -q --upgrade pip numpy
fi

# ffmpeg (la mezcla, el máster, las miniaturas del panel)
command -v ffmpeg >/dev/null || { di "instalando ffmpeg con Homebrew..."; brew install ffmpeg >/dev/null; }

# Node 24 (el que piden las recetas de render y fotos). Con nvm, el 24 si lo tiene.
if [ -s "${NVM_DIR:-$HOME/.nvm}/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "${NVM_DIR:-$HOME/.nvm}/nvm.sh" >/dev/null 2>&1 && nvm use 24 >/dev/null 2>&1 || true
fi
command -v node >/dev/null || falla "falta Node 24: brew install node@24 (o nvm install 24)"
[ "$(node -p 'process.versions.node.split(".")[0]')" -ge 24 ] || falla "hace falta Node 24 o más nuevo (hay $(node -v))"

# El CLI de Claude (el director de cada vídeo; el de la app de escritorio no sirve: la fábrica lo lanza ella)
command -v claude >/dev/null || { di "instalando el CLI de Claude..."; npm install -g --no-fund --no-audit @anthropic-ai/claude-code >/dev/null; }

# Lo que lleva el entorno de la fábrica en este Mac
export PATH="$RAIZ/mac/bin:$VENV/bin:$PATH"
export PYTHONUTF8=1 LANG="${LANG:-es_ES.UTF-8}"
export MANOS_LOCAL="${MANOS_LOCAL:-1}"                     # el render aquí, con la GPU del Mac (0: en vast.ai)
export MANOS_LOCAL_WORKERS="${MANOS_LOCAL_WORKERS:-0}"     # 0: los que caben (render.sh: uno por cada 3 núcleos y 4 GB)
# render.sh calcula los workers con un Chrome por cada 3 hilos (los de vast.ai, con hyperthreading). Un núcleo de Apple
# Silicon rinde como hilo y medio: en un M1 Pro de 8 núcleos y 16 GB salen 4 (medido el 05-12-2026 con la demo del motor a
# calidad final: 2 → 20,6 s de captura, 3 → 15,4 s, 4 → 13,6 s, 6 → 13,9 s; sin fotogramas negros)
export MANOS_LOCAL_HILOS="${MANOS_LOCAL_HILOS:-$(( $(sysctl -n hw.ncpu) * 3 / 2 ))}"
export NOCTURNO_HOST=127.0.0.1 NOCTURNO_PUERTO="${PUERTO:-8420}"
chmod +x "$RAIZ/mac/bin/"* 2>/dev/null || true

if [ $# -gt 0 ]; then
  exec "$@"
fi

NUCLEOS="$(sysctl -n hw.ncpu)"; GB=$(( $(sysctl -n hw.memsize) / 1024 / 1024 / 1024 ))
di "$(sysctl -n machdep.cpu.brand_string) · $NUCLEOS núcleos · $GB GB · render: $([ "$MANOS_LOCAL" = 1 ] && echo 'en este Mac (Metal)' || echo 'en vast.ai')"
[ -f "${FABRICA_SONIDOS:-$RAIZ/sonidos}/sonido.db" ] && di "biblioteca de sonido: lista" \
  || di "⚠ no hay biblioteca de sonido: ./mac/arrancar.sh bash docker/bajar-sonidos.sh"
di "claude: $(claude --version 2>/dev/null | head -1)"

# Dos paneles sobre la misma carpeta (este y el del contenedor) se pisarían los vídeos y los datos
if lsof -nP -iTCP:"$NOCTURNO_PUERTO" -sTCP:LISTEN >/dev/null 2>&1; then
  falla "el puerto $NOCTURNO_PUERTO ya está ocupado (¿el panel de Docker/Colima? páralo con: docker compose stop)"
fi

di "panel: http://127.0.0.1:$NOCTURNO_PUERTO  (Ctrl+C para pararlo; el Mac no se duerme mientras corre)"
exec caffeinate -i python panel/servidor.py
