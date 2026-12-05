"""Las claves de la fábrica: de dónde sale cada una, sin enseñarla nunca.

Por este orden: la variable de entorno; `claves.env` en la raíz de la fábrica (lo que rellenará el panel en la VPS; fuera del
control de versiones); y, en el PC del dueño, `C:\\IA\\secrets\\.env` (Cartesia) y
`~/.config/vastai/vast_api_key` (vast.ai).

    from claves import clave
    clave("CARTESIA_API_KEY")        # la devuelve o lanza FaltaClave con dónde ponerla
    python claves.py                 # qué claves hay (sin su valor)
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
FICHEROS = [RAIZ / "claves.env"] + ([Path(r"C:\IA\secrets\.env")] if os.name == "nt" else [])  # el segundo, solo en el PC del dueño
VAST = Path.home() / ".config" / "vastai" / "vast_api_key"
TODAS = ("CARTESIA_API_KEY", "VAST_API_KEY")


class FaltaClave(RuntimeError):
    pass


def _de_fichero(nombre: str) -> str | None:
    for f in FICHEROS:
        if not f.is_file():
            continue
        for linea in f.read_text(encoding="utf-8-sig").splitlines():
            m = re.match(r"^\s*([A-Z_0-9]+)\s*=\s*(.*)$", linea)
            if m and m.group(1) == nombre and m.group(2).strip():
                return m.group(2).strip().strip("\"'")
    return None


def clave(nombre: str, obligatoria: bool = True) -> str | None:
    v = (os.environ.get(nombre) or "").strip() or _de_fichero(nombre)
    if not v and nombre == "VAST_API_KEY" and VAST.is_file():
        v = VAST.read_text(encoding="utf-8").strip()
    if not v and obligatoria:
        raise FaltaClave(f"falta {nombre}: ponla en el entorno o en {RAIZ / 'claves.env'} (una línea {nombre}=...)")
    return v or None


# ------------------------------------------------------------------------------------------------ la sesión de Claude
# El CLI de Claude guarda su sesión en <carpeta>/.credentials.json en Linux y en Windows; en macOS, en el Llavero, con el
# nombre «Claude Code-credentials» (la carpeta de siempre, ~/.claude) o «Claude Code-credentials-<8 del sha256 de la
# carpeta>» (otra, con CLAUDE_CONFIG_DIR: la del panel). Se mira primero el fichero, así que fuera de macOS nada cambia.

def _llavero(carpeta: Path) -> str:
    c = str(carpeta)
    if Path(c).expanduser() == Path.home() / ".claude":
        return "Claude Code-credentials"
    return "Claude Code-credentials-" + hashlib.sha256(c.encode("utf-8")).hexdigest()[:8]


def hay_sesion_claude(carpeta: Path | str) -> bool:
    """¿Esa carpeta de Claude tiene sesión? Sin leerla: el fichero existe, o (macOS) su entrada del Llavero."""
    carpeta = Path(carpeta)
    if (carpeta / ".credentials.json").is_file():
        return True
    if sys.platform != "darwin":
        return False
    try:
        return subprocess.run(["security", "find-generic-password", "-s", _llavero(carpeta)],
                              capture_output=True, timeout=15).returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        return False


def sesion_claude(carpeta: Path | str) -> dict:
    """El `claudeAiOauth` de la sesión de esa carpeta (su plan, y el token que usa cupo.py), o {}. No sale de quien lo pide."""
    carpeta = Path(carpeta)
    texto = None
    try:
        texto = (carpeta / ".credentials.json").read_text(encoding="utf-8-sig")
    except OSError:
        if sys.platform == "darwin":
            try:
                r = subprocess.run(["security", "find-generic-password", "-s", _llavero(carpeta), "-w"],
                                   capture_output=True, text=True, timeout=15)
                texto = r.stdout if r.returncode == 0 else None
            except (OSError, subprocess.TimeoutExpired):
                texto = None
    try:
        d = json.loads(texto or "{}")
    except ValueError:
        return {}
    return (d.get("claudeAiOauth") or {}) if isinstance(d, dict) else {}


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    for n in TODAS:
        v = clave(n, obligatoria=False)
        print(f"{n:22} {'puesta (…' + v[-4:] + ')' if v else 'FALTA'}")
