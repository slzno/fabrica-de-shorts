"""La miniatura de los vídeos largos (16:9 de 3-4 minutos y recopilaciones): tres variantes de 1280x720 para subirlas a
«Probar y comparar» de YouTube, que se queda con la que más se ve. Los shorts no llevan (YouTube casi no la usa en Shorts),
ni las copias en 16:9 de un short.

    python herramientas/miniatura.py montar <vídeo>     lee <vídeo>/miniatura.json y deja renders/miniatura-A.jpg, -B, -C
                                                        y renders/miniaturas-hoja.jpg (cómo se ven en el feed)
    python herramientas/miniatura.py foto <vídeo> --at 12.4,31 [--de <pieza>]
                                                        fotos limpias (sin subtítulos) a 1920x1080 de la escena del vídeo, o
                                                        de la de una de sus historias (`--de`, en una recopilación): quedan
                                                        en <vídeo>/miniatura/<escena>/fotos/mini/t012.40.jpg
    python herramientas/miniatura.py falta <vídeo>      sale con 0 si es un largo sin miniatura (lo usa el panel)
    python herramientas/miniatura.py portada <vídeo>    la portada de un short para TikTok: lee <vídeo>/portada.json y deja
                                                        renders/portada.jpg (1080x1920) y renders/portada-hoja.jpg (cómo se
                                                        ve en la cuadrícula del perfil y en grande)
    python herramientas/miniatura.py falta-portada <vídeo>   sale con 0 si es un short vertical sin portada (lo usa el panel)

portada.json (lo escribe Claude; la receta, en la skill «La portada de un short»; el dueño, 11-12-2026: en la cuadrícula
de TikTok los fotogramas sueltos no decían de qué iba cada historia y quien entraba al perfil no seguía):

    {"fondo": {"imagen": "miniatura/<escena>/fotos/mini/t031.20.jpg"},   una foto limpia (`foto`), o {"t": 12.4} del máster
     "encuadre": {"x": 0.5, "y": 0.45, "zoom": 1.2},
     "texto": "¡UN PUENTE|FLOJO!", "color": "#FFE600"}

`texto`: de 2 a 4 palabras, el objeto del chiste dicho como algo absurdo; va arriba, dentro del recorte 3:4 que enseña la
cuadrícula del perfil (y lejos de abajo, donde TikTok pone sus botones y el texto del vídeo).

miniatura.json (lo escribe Claude; la receta, en la skill «La miniatura de un largo»):

    {"variantes": [
      {"fondo": {"video": "<nombre, o nada: este>", "t": 12.4},      un fotograma de un máster…
       "encuadre": {"x": 0.42, "y": 0.40, "zoom": 1.6},               …recortado: el centro (0-1) y cuánto se acerca (1-2.2)
       "texto": "¡SE HUNDIÓ!", "lado": "derecha", "color": "#FFE600"},
      {"fondo": {"imagen": "miniatura/<escena>/fotos/mini/t031.20.jpg"}, ...},   o una foto limpia (`foto`): mejor,
                                                                      porque el máster lleva los subtítulos quemados
      ...]}

`texto`: 1 a 3 palabras, en dos líneas como mucho (con «|» se elige el corte); la última línea va en `color`, la primera en
blanco. `lado`: izquierda, derecha o arriba (nunca abajo a la derecha: ahí YouTube pone la duración).
"""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
VIDEOS = RAIZ / "videos"
FUENTE = RAIZ / "motor" / "fuentes" / "nunito-latin-900-normal.woff2"
W, H = 1280, 720
LETRAS = "ABC"


class Falla(Exception):
    pass


def _encargo(v: Path) -> dict:
    try:
        return json.loads((v / "encargo.json").read_text(encoding="utf-8"))
    except Exception:
        return {}


def es_largo(e: dict) -> bool:
    """Un vídeo largo para YouTube normal: una recopilación o un horizontal de 2 minutos o más (una copia en 16:9 de un
    short no lo es)."""
    if e.get("tipo") == "recopilacion":
        return True
    return (e.get("formato") == "horizontal" and not e.get("horizontal_de")
            and float(e.get("duracion_max") or e.get("duracion_objetivo") or 0) >= 120)


def tiene(v: Path) -> bool:
    return (v / "renders" / "miniatura-A.jpg").is_file()


def _master(nombre: str) -> Path:
    p = VIDEOS / nombre / "renders" / f"{nombre}.mp4"
    if not p.is_file():
        raise Falla(f"{nombre} no tiene máster")
    return p


def _fondo(v: Path, var: dict, destino: Path) -> None:
    f = var.get("fondo") or {}
    if f.get("imagen"):
        img = (v / f["imagen"]).resolve()
        if not img.is_file() or VIDEOS.resolve() not in img.parents:
            raise Falla(f"no encuentro la imagen {f['imagen']} (va dentro de la carpeta del vídeo)")
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(img), "-frames:v", "1", str(destino)], capture_output=True, text=True)
    else:
        m = _master(f.get("video") or v.name)
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(float(f.get("t", 1.0))), "-i", str(m), "-frames:v", "1",
                            str(destino)], capture_output=True, text=True)
    if r.returncode != 0 or not destino.is_file():
        raise Falla("no se pudo sacar el fondo: " + (r.stderr or "")[-200:])


def _lineas(texto: str) -> list[str]:
    texto = " ".join(texto.upper().split())
    if "|" in texto:
        return [x.strip() for x in texto.split("|") if x.strip()][:2]
    p = texto.split(" ")
    if len(p) > 4:
        raise Falla(f"«{texto}»: demasiadas palabras (de 1 a 3; 4 como mucho si son cortas)")
    if len(texto) <= 11 or len(p) == 1:
        return [texto]
    mejor = min(range(1, len(p)), key=lambda i: abs(len(" ".join(p[:i])) - len(" ".join(p[i:]))))
    return [" ".join(p[:mejor]), " ".join(p[mejor:])]


def _esc(t: str) -> str:
    return t.replace("\\", "\\\\").replace(":", "\\:").replace("'", "’").replace("%", "\\%")


def _compone(v: Path, var: dict, destino: Path, tmp: Path) -> None:
    fondo = tmp / "fondo.png"
    _fondo(v, var, fondo)
    enc = var.get("encuadre") or {}
    z = min(2.2, max(1.0, float(enc.get("zoom", 1.0))))
    cx, cy = float(enc.get("x", 0.5)), float(enc.get("y", 0.5))
    # recorte 16:9 del fondo, centrado donde se pidió y sin salirse de la imagen
    filtros = [f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase:flags=lanczos", f"crop={W*2}:{H*2}",
               f"crop=iw/{z}:ih/{z}:min(max(iw*{cx}-iw/{z}/2\\,0)\\,iw-iw/{z}):min(max(ih*{cy}-ih/{z}/2\\,0)\\,ih-ih/{z})",
               f"scale={W}:{H}:flags=lanczos",
               "eq=contrast=1.12:saturation=1.38:brightness=0.01", "unsharp=5:5:0.9", "vignette=angle=PI/5"]
    lineas = _lineas(str(var.get("texto") or ""))
    lado = (var.get("lado") or "derecha").lower()
    color = str(var.get("color") or "#FFE600").lstrip("#")
    if lineas:
        ancho = 0.92 if lado == "arriba" else 0.52           # lo que puede ocupar el texto a lo ancho
        larga = max(len(x) for x in lineas)
        z_txt = int(min(200 if len(lineas) == 1 else 170, ancho * W / (max(larga, 3) * 0.66)))
        alto = len(lineas) * z_txt * 1.02
        y0 = 44 if lado == "arriba" else max(40, int(H * 0.42 - alto / 2))   # en el tercio de arriba: abajo a la derecha está la duración
        for i, l in enumerate(lineas):
            x = {"izquierda": "56", "derecha": "w-text_w-56"}.get(lado, "(w-text_w)/2")
            fc = color if i == len(lineas) - 1 else "FFFFFF"      # la última línea, en color; la de arriba, en blanco
            filtros.append(f"drawtext=fontfile='{_esc(str(FUENTE))}':text='{_esc(l)}':fontsize={z_txt}:fontcolor=0x{fc}"
                           f":borderw={max(6, z_txt // 14)}:bordercolor=black:shadowx=0:shadowy={max(4, z_txt // 22)}"
                           f":shadowcolor=black@0.55:x={x}:y={int(y0 + i * z_txt * 1.02)}")
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(fondo), "-vf", ",".join(filtros), "-frames:v", "1",
                        "-q:v", "2", str(destino)], capture_output=True, text=True)
    if r.returncode != 0 or not destino.is_file():
        raise Falla("no se pudo componer: " + (r.stderr or "")[-300:])
    if destino.stat().st_size > 2_000_000:                   # el tope de YouTube
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(destino), "-q:v", "5", str(destino.with_suffix(".tmp.jpg"))])
        destino.with_suffix(".tmp.jpg").replace(destino)


def _hoja(v: Path, hechas: list[Path]) -> Path:
    """Cómo se ven en el feed: cada variante a 168x94 (el móvil, junto a otros vídeos) y a 360x202 (el ordenador), sobre el
    gris de YouTube. Si a 168 no se lee el texto ni se entiende la cara, no sirve."""
    destino = v / "renders" / "miniaturas-hoja.jpg"
    ent, fil = [], []
    for i, f in enumerate(hechas):
        ent += ["-i", str(f)]
        fil.append(f"[{i}:v]split[a{i}][b{i}];[a{i}]scale=360:202:flags=lanczos,pad=380:222:10:10:0x0f0f0f[g{i}];"
                   f"[b{i}]scale=168:94:flags=area,pad=188:222:10:64:0x0f0f0f[p{i}];[g{i}][p{i}]hstack[f{i}]")
    fil.append("".join(f"[f{i}]" for i in range(len(hechas))) + f"vstack=inputs={len(hechas)}[o]" if len(hechas) > 1 else "[f0]null[o]")
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", ";".join(fil), "-map", "[o]", "-frames:v", "1",
                        "-q:v", "3", str(destino)], capture_output=True, text=True)
    if r.returncode != 0:
        raise Falla("no se pudo hacer la hoja: " + (r.stderr or "")[-200:])
    return destino


def foto(nombre: str, tiempos: str, de: str | None = None, carpeta: str = "miniatura") -> list[Path]:
    """Fotos de la escena sin subtítulos: una copia de la escena con `subtitulos: false`, pintada con fotos.py.
    (`carpeta`: dónde va la copia dentro del vídeo; recopilar.py usa «fondos» para los de sus intermedios.)"""
    import re
    import shutil
    v = VIDEOS / nombre
    origen = VIDEOS / (de or nombre) / "escena"
    if not (origen / "index.html").is_file():
        raise Falla(f"{de or nombre} no tiene escena")
    copia = v / carpeta / (de or nombre)
    if copia.exists():
        shutil.rmtree(copia)
    shutil.copytree(origen, copia, ignore=shutil.ignore_patterns("fotos", "renders", "node_modules"))
    h = copia / "historia.js"
    t = h.read_text(encoding="utf-8")
    t2, n = re.subn(r"subtitulos\s*:\s*(\{[^{}]*\}|false|true)", "subtitulos: false", t)
    if not n:
        t2, n = re.subn(r"crearCorto\(\s*\{", "crearCorto({ subtitulos: false,", t, count=1)
    if not n:
        raise Falla("no encuentro dónde quitar los subtítulos en historia.js")
    h.write_text(t2, encoding="utf-8")
    r = subprocess.run([sys.executable, str(RAIZ / "herramientas" / "fotos.py"), str(copia), "--at", tiempos, "--entero",
                        "--nombre", "mini"], capture_output=True, text=True)
    hechas = sorted((copia / "fotos" / "mini").glob("t*.jpg"))
    if r.returncode != 0 or not hechas:
        raise Falla("fotos.py: " + ((r.stdout or "") + (r.stderr or "")).strip()[-400:])
    return hechas


def montar(nombre: str) -> list[Path]:
    v = VIDEOS / nombre
    f = v / "miniatura.json"
    if not f.is_file():
        raise Falla(f"falta {f.relative_to(RAIZ)} (la receta, en la skill: «La miniatura de un largo»)")
    variantes = (json.loads(f.read_text(encoding="utf-8")).get("variantes") or [])[:3]
    if not variantes:
        raise Falla("miniatura.json no trae variantes")
    (v / "renders").mkdir(exist_ok=True)
    hechas = []
    with tempfile.TemporaryDirectory() as t:
        for letra, var in zip(LETRAS, variantes):
            d = v / "renders" / f"miniatura-{letra}.jpg"
            _compone(v, var, d, Path(t))
            hechas.append(d)
    for letra in LETRAS[len(hechas):]:                        # las que sobraran de una vuelta anterior
        (v / "renders" / f"miniatura-{letra}.jpg").unlink(missing_ok=True)
    _hoja(v, hechas)
    return hechas


# ------------------------------------------------------------------------------------------------ la portada de un short

PW, PH = 1080, 1920
CUADRICULA = (240, 1680)          # lo que enseña la cuadrícula del perfil de TikTok: el centro 3:4 (1080x1440)


def es_short(e: dict) -> bool:
    """Un short vertical (original o versión en otro idioma); ni las copias en 16:9 ni los largos ni las recopilaciones."""
    return e.get("tipo") != "recopilacion" and (e.get("formato") or "vertical") == "vertical"


def tiene_portada(v: Path) -> bool:
    return (v / "renders" / "portada.jpg").is_file()


def _compone_portada(v: Path, var: dict, destino: Path, tmp: Path) -> None:
    fondo = tmp / "fondo.png"
    _fondo(v, var, fondo)
    enc = var.get("encuadre") or {}
    z = min(2.2, max(1.0, float(enc.get("zoom", 1.0))))
    cx, cy = float(enc.get("x", 0.5)), float(enc.get("y", 0.5))
    filtros = [f"scale={PW*2}:{PH*2}:force_original_aspect_ratio=increase:flags=lanczos", f"crop={PW*2}:{PH*2}",
               f"crop=iw/{z}:ih/{z}:min(max(iw*{cx}-iw/{z}/2\\,0)\\,iw-iw/{z}):min(max(ih*{cy}-ih/{z}/2\\,0)\\,ih-ih/{z})",
               f"scale={PW}:{PH}:flags=lanczos",
               "eq=contrast=1.1:saturation=1.3:brightness=0.01", "unsharp=5:5:0.8",
               # una sombra arriba para que el título se lea sobre cualquier cielo
               f"drawbox=x=0:y={CUADRICULA[0]}:w=iw:h=520:color=black@0.28:t=fill"]
    texto = " ".join(str(var.get("texto") or "").split())
    if not texto:
        raise Falla("portada.json no trae texto (de 2 a 4 palabras)")
    lineas = _lineas(texto)
    color = str(var.get("color") or "#FFE600").lstrip("#")
    larga = max(len(x) for x in lineas)
    z_txt = int(min(230 if len(lineas) == 1 else 200, 0.9 * PW / (max(larga, 3) * 0.64)))
    y0 = CUADRICULA[0] + 70
    for i, l in enumerate(lineas):
        fc = color if i == len(lineas) - 1 else "FFFFFF"
        filtros.append(f"drawtext=fontfile='{_esc(str(FUENTE))}':text='{_esc(l)}':fontsize={z_txt}:fontcolor=0x{fc}"
                       f":borderw={max(8, z_txt // 12)}:bordercolor=black:shadowx=0:shadowy={max(5, z_txt // 20)}"
                       f":shadowcolor=black@0.6:x=(w-text_w)/2:y={int(y0 + i * z_txt * 1.04)}")
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(fondo), "-vf", ",".join(filtros), "-frames:v", "1",
                        "-q:v", "2", str(destino)], capture_output=True, text=True)
    if r.returncode != 0 or not destino.is_file():
        raise Falla("no se pudo componer la portada: " + (r.stderr or "")[-300:])


def _hoja_portada(v: Path, portada: Path) -> Path:
    """Cómo se ve: en la cuadrícula del perfil (el recorte 3:4 a 166x221, entre dos grises como sus vecinas) y entera a
    270x480. Si en la cuadrícula no se lee el título, no sirve."""
    destino = v / "renders" / "portada-hoja.jpg"
    y, h = CUADRICULA[0], CUADRICULA[1] - CUADRICULA[0]
    fil = (f"[0:v]split[a][b];[a]crop={PW}:{h}:0:{y},scale=166:221:flags=area,pad=206:500:20:20:0x121212[c];"
           f"[b]scale=270:480:flags=lanczos,pad=290:500:10:10:0x121212[g];[c][g]hstack[o]")
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(portada), "-filter_complex", fil, "-map", "[o]",
                        "-frames:v", "1", "-q:v", "3", str(destino)], capture_output=True, text=True)
    if r.returncode != 0:
        raise Falla("no se pudo hacer la hoja de la portada: " + (r.stderr or "")[-200:])
    return destino


def portada(nombre: str) -> Path:
    v = VIDEOS / nombre
    f = v / "portada.json"
    if not f.is_file():
        raise Falla(f"falta {f.relative_to(RAIZ)} (la receta, en la skill: «La portada de un short»)")
    var = json.loads(f.read_text(encoding="utf-8"))
    (v / "renders").mkdir(exist_ok=True)
    d = v / "renders" / "portada.jpg"
    with tempfile.TemporaryDirectory() as t:
        _compone_portada(v, var, d, Path(t))
    _hoja_portada(v, d)
    return d


def main(argv: list[str]) -> int:
    if len(argv) < 2 or argv[0] not in ("montar", "falta", "foto", "portada", "falta-portada"):
        print(__doc__)
        return 2
    v = VIDEOS / argv[1]
    if argv[0] == "falta":
        return 0 if es_largo(_encargo(v)) and not tiene(v) else 1
    if argv[0] == "falta-portada":
        return 0 if es_short(_encargo(v)) and not tiene_portada(v) else 1
    if argv[0] == "portada":
        try:
            d = portada(argv[1])
        except Falla as e:
            print(f"✗ {e}")
            return 1
        print(f"✓ {d.relative_to(RAIZ)}")
        print(f"  mírala en la cuadrícula: {(v / 'renders' / 'portada-hoja.jpg').relative_to(RAIZ)}")
        return 0
    if argv[0] == "foto":
        a = {k: argv[i + 1] for i, k in enumerate(argv) if k in ("--at", "--de") and i + 1 < len(argv)}
        if "--at" not in a:
            print("falta --at 12.4,31")
            return 2
        try:
            for x in foto(argv[1], a["--at"], a.get("--de")):
                print(f"✓ {x.relative_to(v)}")
        except Falla as e:
            print(f"✗ {e}")
            return 1
        return 0
    try:
        hechas = montar(argv[1])
    except Falla as e:
        print(f"✗ {e}")
        return 1
    for h in hechas:
        print(f"✓ {h.relative_to(RAIZ)}")
    print(f"  mírala en el feed: {(v / 'renders' / 'miniaturas-hoja.jpg').relative_to(RAIZ)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
