#!/usr/bin/env bash
# La biblioteca de sonido de la fábrica (unos 6,6 GB) a sonidos/, la primera vez. La misma que baja panel/instalar.sh en la
# VPS y del mismo sitio (NOCTURNO_SONIDOS lo cambia). Se baja a un fichero que sigue donde se quedó si se corta: volver a
# lanzar esto continúa. Desde la raíz de la fábrica:
#     docker compose run --rm fabrica bash docker/bajar-sonidos.sh
# (o sin Docker, también en un Mac: bash docker/bajar-sonidos.sh)
set -euo pipefail
ORIGEN="${NOCTURNO_SONIDOS:-https://recursos.skilio.com/fabrica-sonidos}"
ORIGEN="${ORIGEN%/}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
SON="${FABRICA_SONIDOS:-$RAIZ/sonidos}"
TAR="$RAIZ/sonidos.tar.parte"
tam() { stat -c %s "$1" 2>/dev/null || stat -f %z "$1" 2>/dev/null || echo 0; }   # GNU (Linux) o BSD (macOS)

if [ -f "$SON/sonido.db" ]; then
  echo "Ya hay biblioteca en $SON ($(cat "$SON/VERSION" 2>/dev/null || echo 'sin versión')). Bórrala para bajarla de nuevo."
  exit 0
fi
TAM="$(curl -fsSIL --max-time 30 "$ORIGEN/sonidos.tar" | tr -d '\r' | awk 'tolower($1) == "content-length:" {print $2}' | tail -1)"
[ -n "$TAM" ] || { echo "El servidor de la biblioteca no contesta ($ORIGEN)."; exit 1; }
echo "Bajando $(( TAM / 1000000 )) MB de $ORIGEN/sonidos.tar ..."
for intento in $(seq 1 30); do
  [ "$(tam "$TAR")" -ge "$TAM" ] && break
  curl -fL -C - --connect-timeout 20 --speed-limit 50000 --speed-time 60 -o "$TAR" "$ORIGEN/sonidos.tar" || sleep 5
done
[ "$(tam "$TAR")" = "$TAM" ] || { echo "No se pudo bajar entera. Vuelve a lanzar esto: sigue desde ahí."; exit 1; }
rm -rf "$SON.nueva" && mkdir -p "$SON.nueva"
tar -x -f "$TAR" -C "$SON.nueva"
[ -f "$SON.nueva/sonido.db" ] || { rm -rf "$SON.nueva" "$TAR"; echo "La biblioteca ha llegado rota: vuelve a lanzar esto."; exit 1; }
rm -rf "$SON" && mv "$SON.nueva" "$SON" && rm -f "$TAR"
echo "Biblioteca lista en $SON."
