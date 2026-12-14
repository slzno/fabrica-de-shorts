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
                                                        renders/portada.png (1080x1920) y renders/portada-hoja.jpg (cómo se
                                                        ve en la cuadrícula del perfil y en grande). Con --numero 12, la
                                                        cinta dice «SE BURLARON DE ÉL #12» (el número lo pone el dueño)
    python herramientas/miniatura.py elige <vídeo>      los 5 mejores segundos del máster para la portada (nitidez, quietud
                                                        y la zona del título lisa), sin pintar nada
    python herramientas/miniatura.py falta-portada <vídeo>   sale con 0 si es un short vertical sin portada (lo usa el panel)

portada.json (lo escribe Claude; la receta, en la skill «La portada de un short»; el dueño, 11-12-2026: en la cuadrícula
de TikTok los fotogramas sueltos no decían de qué iba cada historia y quien entraba al perfil no seguía). La plantilla es
la misma en todas (el dueño, 14-12-2026): PNG; el protagonista y el que se burla, enteros, del 50 al 80 % de la altura;
la zona del título (15-40 %) sobre cielo, con un degradado negro de arriba abajo; el título en mayúsculas blanco con
borde negro, y justo debajo una cinta roja con texto amarillo:

    {"fondo": {"imagen": "miniatura/<escena>/fotos/mini/t019.00.jpg"},   una foto limpia (`foto`), o {"t": 12.4} del máster
     "encuadre": {"x": 0.5, "y": 0.6, "zoom": 1.0, "a": 0.6},            el punto (x, y) de la foto cae a la altura `a`
                                                                           de la portada; zoom de 1 a 2.2
     "texto": "¿UNA VÍA|CON HOYOS?",                                       4 palabras como mucho, 2 líneas («|» corta)
     "cinta": "PARTE 1"}                                                   opcional; sin ella, «SE BURLARON DE ÉL #<número>»

Zonas seguras: nada en el 15 % de arriba, el 20 % de abajo ni el 15 % de la derecha.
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


def foto(nombre: str, tiempos: str, de: str | None = None, carpeta: str = "miniatura", abre: float = 1.0,
         baja: float = 0.0, lado: float = 0.0) -> list[Path]:
    """Fotos de la escena sin subtítulos: una copia de la escena con `subtitulos: false`, pintada con fotos.py.
    (`carpeta`: dónde va la copia dentro del vídeo; recopilar.py usa «fondos» para los de sus intermedios.)
    Para la portada, la cámara del plano se puede retocar en la copia, y la foto sale nativa del 3D (nada pegado):
    `abre` multiplica su campo de visión (1.4: se ve más y los personajes caben enteros), `baja` la inclina hacia arriba
    (de 0 a 0.3: lo de la foto baja esa fracción de la altura y arriba entra cielo) y `lado` la gira (de -0.3 a 0.3: lo de
    la foto se mueve esa fracción del ancho a la derecha si es positivo)."""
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
    if abre != 1.0 or baja or lado:
        m = copia / "motor" / "src" / "motor.js"
        orig = "aplicarCamara(cam, pose, t, pl.sacudidas, this.fps);"
        mt = m.read_text(encoding="utf-8") if m.is_file() else ""
        if orig not in mt:
            raise Falla("el motor de esta escena no deja retocar la cámara (falta aplicarCamara en motor/src/motor.js)")
        # tras colocar la cámara: abrir el campo y girarla en su propio eje (lo de la foto baja / se mueve de lado)
        mt = mt.replace(orig, f"pose.fov = Math.min(110, pose.fov * {abre}); " + orig
                        + f" {{ const fv = pose.fov * Math.PI / 180, fh = 2 * Math.atan(Math.tan(fv / 2) * aspecto);"
                        f" cam.rotateX({baja} * fv); cam.rotateY({-lado} * fh); cam.updateMatrixWorld(true); }}", 1)
        m.write_text(mt, encoding="utf-8")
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
    return (v / "renders" / "portada.png").is_file()


def _numero(nombre: str) -> int | None:
    """El número del vídeo en publicar/ (numeros.json): el suyo, el de su original si es una versión, o el siguiente que
    se va a dar (la portada se hace en la puerta 8, antes de numerar)."""
    try:
        d = json.loads((RAIZ / "numeros.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    vs = d.get("videos") or {}
    if nombre in vs:
        return int(vs[nombre])
    de = _encargo(VIDEOS / nombre).get("version_de")
    if de and de in vs:
        return int(vs[de])
    return int(d.get("siguiente") or 1)


def _cinta(v: Path, var: dict) -> str:
    """El texto de la cinta roja: el de portada.json; «PARTE N» si el vídeo es una parte de una serie (`parte` en el
    encargo o en portada.json); si no, la serie de la fábrica con su número: el que pone el dueño (`numero` en
    portada.json, `portada <vídeo> --numero 12` o el campo del panel) y, si no lo puso, el del vídeo en publicar/."""
    if str(var.get("cinta") or "").strip():
        return _nfc(" ".join(str(var["cinta"]).upper().split()))
    e = _encargo(v)
    en = (e.get("idioma") or "es").startswith("en")
    parte = var.get("parte") or e.get("parte")
    if parte:
        return f"PART {parte}" if en else f"PARTE {parte}"
    n = var.get("numero") or _numero(v.name)
    serie = "THEY LAUGHED AT HIM" if en else "SE BURLARON DE ÉL"
    return f"{serie} #{n}" if n else serie


# --- la letra de las portadas: Lilita One (Google Fonts, OFL; herramientas/fuentes/). Sus medidas se leen del propio
# fichero (cmap, hmtx, OS/2) para saber cuánto ocupa cada línea y que tiene todas las letras del español.
FUENTE_PORTADA = RAIZ / "herramientas" / "fuentes" / "LilitaOne-Regular.ttf"
ESPANOL = "ÁÉÍÓÚÜÑ¿¡ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#?!.,"
_MET: dict = {}


def _nfc(t: str) -> str:
    """Las tildes, siempre compuestas (NFC): «Ó» es una letra y no una O seguida de un acento suelto, que con algunas
    letras se dibuja sobre la letra de al lado."""
    import unicodedata
    return unicodedata.normalize("NFC", t)


def _metricas(ttf: Path = FUENTE_PORTADA) -> dict:
    """{'upem', 'cap', 'asc', 'avance': {código: ancho}} leídos de la fuente (formato TrueType, cmap 4 o 12)."""
    if ttf in _MET:
        return _MET[ttf]
    import struct
    b = ttf.read_bytes()
    n = struct.unpack(">H", b[4:6])[0]
    tablas = {b[12 + 16 * k:16 + 16 * k].decode("latin-1"): struct.unpack(">II", b[20 + 16 * k:28 + 16 * k]) for k in range(n)}
    o = tablas["head"][0]
    upem = struct.unpack(">H", b[o + 18:o + 20])[0]
    o = tablas["hhea"][0]
    asc = struct.unpack(">h", b[o + 4:o + 6])[0]
    nhm = struct.unpack(">H", b[o + 34:o + 36])[0]
    o = tablas["hmtx"][0]
    anchos = [struct.unpack(">H", b[o + 4 * k:o + 4 * k + 2])[0] for k in range(nhm)]
    o, _ = tablas["OS/2"]
    ver = struct.unpack(">H", b[o:o + 2])[0]
    cap = struct.unpack(">h", b[o + 88:o + 90])[0] if ver >= 2 else int(0.7 * upem)
    mapa: dict[int, int] = {}
    o = tablas["cmap"][0]
    for k in range(struct.unpack(">H", b[o + 2:o + 4])[0]):
        _, _, off = struct.unpack(">HHI", b[o + 4 + 8 * k:o + 12 + 8 * k])
        st = o + off
        fmt = struct.unpack(">H", b[st:st + 2])[0]
        if fmt == 4:
            seg = struct.unpack(">H", b[st + 6:st + 8])[0] // 2
            fin = struct.unpack(f">{seg}H", b[st + 14:st + 14 + 2 * seg])
            ini = struct.unpack(f">{seg}H", b[st + 16 + 2 * seg:st + 16 + 4 * seg])
            delta = struct.unpack(f">{seg}h", b[st + 16 + 4 * seg:st + 16 + 6 * seg])
            ro = st + 16 + 6 * seg
            rang = struct.unpack(f">{seg}H", b[ro:ro + 2 * seg])
            for q in range(seg):
                for c in range(ini[q], fin[q] + 1):
                    if c == 0xFFFF:
                        continue
                    if rang[q] == 0:
                        g = (c + delta[q]) & 0xFFFF
                    else:
                        a = ro + 2 * q + rang[q] + 2 * (c - ini[q])
                        g = struct.unpack(">H", b[a:a + 2])[0]
                        g = (g + delta[q]) & 0xFFFF if g else 0
                    if g:
                        mapa.setdefault(c, g)
        elif fmt == 12:
            ng = struct.unpack(">I", b[st + 12:st + 16])[0]
            for q in range(ng):
                c0, c1, g0 = struct.unpack(">III", b[st + 16 + 12 * q:st + 28 + 12 * q])
                for c in range(c0, c1 + 1):
                    mapa.setdefault(c, g0 + c - c0)
    avance = {c: anchos[min(g, nhm - 1)] for c, g in mapa.items()}
    _MET[ttf] = {"upem": upem, "cap": cap, "asc": asc, "avance": avance}
    return _MET[ttf]


def _comprueba_letras(t: str) -> None:
    """Que la fuente tenga cada letra del texto (y las del español): si falta una, saldría un cuadro o nada."""
    m = _metricas()["avance"]
    faltan = sorted({c for c in t + ESPANOL if c != " " and ord(c) not in m})
    if faltan:
        raise Falla(f"la fuente {FUENTE_PORTADA.name} no tiene: {' '.join(faltan)}")


def _ancho(t: str, z: float) -> float:
    m = _metricas()
    return sum(m["avance"].get(ord(c), m["upem"] // 2) for c in t) * z / m["upem"]


def bloque_texto(lineas: list[str], cinta: str, centro: float, aparece: float | None = None) -> tuple[list[str], int, int]:
    """El texto de la plantilla de la fábrica (la portada y el cierre de TikTok, siempre igual): las líneas en Lilita One,
    blancas con borde negro grueso y sombra abajo, con el tamaño que quepa en el 80 % del ancho (del 5 al 85 %: el 15 % de
    la derecha es de los botones de TikTok), y justo debajo la cinta roja con texto amarillo. `centro`: la altura (0-1) del
    centro del bloque. `aparece`: el segundo en que entra (con un fundido de 0,15 s), para un vídeo. Devuelve los filtros
    de ffmpeg (drawtext y drawbox) y la altura de arriba y de abajo del bloque, en píxeles."""
    lineas = [_nfc(x) for x in lineas]
    cinta = _nfc(cinta)
    _comprueba_letras("".join(lineas) + cinta)
    met = _metricas()
    cap = met["cap"] / met["upem"]                     # alto de una mayúscula, en tamaños de letra
    ancho = 0.8 * PW
    centro_x = 0.45 * PW
    z_txt = 175.0
    while z_txt > 50 and max(_ancho(l, z_txt) for l in lineas) + 2 * 0.1 * z_txt > ancho:
        z_txt -= 2
    borde = max(10, int(z_txt * 0.1))
    paso = z_txt * 1.3                                  # de una línea base a la siguiente: sitio para tildes y bordes
    alto_tit = cap * z_txt * 1.25 + (len(lineas) - 1) * paso   # de lo alto de las tildes a la última línea base
    z_cin = 60.0
    while z_cin > 30 and _ancho(cinta, z_cin) + 2 * 30 > ancho:
        z_cin -= 1
    pad_x, pad_y = int(z_cin * 0.45), int(z_cin * 0.36)
    alto_cin = int(cap * z_cin + 2 * pad_y)
    total = alto_tit + borde + 22 + alto_cin
    y0 = int(centro * PH - total / 2)
    base1 = y0 + cap * z_txt * 1.25                    # la línea base de la primera línea
    y_cin = int(base1 + (len(lineas) - 1) * paso + borde + 22)
    w_cin = int(_ancho(cinta, z_cin) + 2 * pad_x)
    fl = _esc(str(FUENTE_PORTADA))
    vis = "" if aparece is None else f":alpha='min(1\\,max(0\\,(t-{aparece:.3f})/0.15))'"
    cuando = "" if aparece is None else f":enable='gte(t\\,{aparece:.3f})'"
    dib = []
    for i, l in enumerate(lineas):
        base = base1 + i * paso
        # y en drawtext: lo alto de la caja de la fuente; con la línea base fija, las tildes no mueven nada
        dib.append(f"drawtext=fontfile='{fl}':text='{_esc(l)}':fontsize={z_txt:.0f}:fontcolor=white"
                   f":borderw={borde}:bordercolor=black:shadowx=0:shadowy={max(7, int(z_txt * 0.07))}"
                   f":shadowcolor=black@0.85:x={centro_x:.0f}-text_w/2:y={base:.0f}-ascent{vis}")
    dib.append(f"drawbox=x={int(centro_x - w_cin / 2)}:y={y_cin}:w={w_cin}:h={alto_cin}:color=0xE3161B@1:t=fill{cuando}")
    dib.append(f"drawtext=fontfile='{fl}':text='{_esc(cinta)}':fontsize={z_cin:.0f}:fontcolor=0xFFE600"
               f":x={centro_x:.0f}-text_w/2:y={y_cin + pad_y + cap * z_cin:.0f}-ascent{vis}")
    return dib, y0, y_cin + alto_cin


def elige_frame(nombre: str, cuantos: int = 3) -> list[tuple[float, float]]:
    """Los mejores segundos del máster para la portada, sin pintar nada (gratis): entre el 20 y el 85 % de la duración,
    a 8 fotogramas por segundo y en pequeño. Cada uno puntúa por
      - nitidez: la varianza del laplaciano (sin la franja de los subtítulos quemados, del 58 al 76 % de la altura);
      - quietud: lo poco que cambia con el siguiente (un corte, una transición o un barrido de cámara cambian mucho);
      - la zona del título lisa: pocos bordes entre el 12 y el 45 % de la altura (cielo o fondo liso, y ninguna cabeza).
    Devuelve [(segundo, puntos)], de mejor a peor, separados al menos 2 s."""
    m = _master(nombre)
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(m)],
                       capture_output=True, text=True)
    dur = float(r.stdout.strip() or 0)
    if dur <= 0:
        raise Falla("no sé cuánto dura el máster")
    w, h, fps = 90, 160, 8
    a, b = 0.2 * dur, 0.85 * dur
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{a:.2f}", "-to", f"{b:.2f}", "-i", str(m), "-vf",
                        f"fps={fps},scale={w}:{h}:flags=area,format=gray", "-f", "rawvideo", "-"], capture_output=True)
    datos = r.stdout
    n = len(datos) // (w * h)
    if n < 3:
        raise Falla("no pude leer fotogramas del máster")
    fr = [datos[k * w * h:(k + 1) * w * h] for k in range(n)]
    sub0, sub1 = int(0.58 * h), int(0.76 * h)
    tit0, tit1 = int(0.12 * h), int(0.45 * h)

    def lap(f: bytes, y0: int, y1: int, saltar=(0, 0)) -> tuple[float, float]:
        vals = []
        for y in range(max(1, y0), min(h - 1, y1)):
            if saltar[0] <= y < saltar[1]:
                continue
            o = y * w
            for x in range(1, w - 1):
                vals.append(f[o + x - w] + f[o + x + w] + f[o + x - 1] + f[o + x + 1] - 4 * f[o + x])
        med = sum(vals) / len(vals)
        return sum((v - med) ** 2 for v in vals) / len(vals), sum(abs(v) for v in vals) / len(vals)

    filas = []
    for k in range(n - 1):
        nit, _ = lap(fr[k], 0, h, (sub0, sub1))
        _, bordes = lap(fr[k], tit0, tit1)
        mov = sum(abs(p - q) for p, q in zip(fr[k][::7], fr[k + 1][::7])) / len(fr[k][::7])
        filas.append((a + k / fps, nit, mov, bordes))

    def z(xs):
        med = sum(xs) / len(xs)
        sd = (sum((x - med) ** 2 for x in xs) / len(xs)) ** 0.5 or 1
        return [(x - med) / sd for x in xs]

    import math
    zn = z([math.log1p(f[1]) for f in filas])
    zm = z([math.log1p(f[2]) for f in filas])
    zb = z([math.log1p(f[3]) for f in filas])
    pts = sorted(((filas[k][0], zn[k] - 1.2 * zm[k] - 1.0 * zb[k]) for k in range(len(filas))), key=lambda x: -x[1])
    elegidos: list[tuple[float, float]] = []
    for t, p in pts:
        if all(abs(t - u) >= 2 for u, _ in elegidos):
            elegidos.append((round(t, 2), round(p, 2)))
        if len(elegidos) >= cuantos:
            break
    return elegidos


def _compone_portada(v: Path, var: dict, destino: Path, tmp: Path) -> None:
    """La plantilla de todas las portadas (el dueño, 14-12-2026), siempre igual: el fotograma llena los 1080x1920
    (recortado para cubrir, como object-fit: cover; nunca encogido ni con nada borroso detrás); un degradado negro suave
    detrás del título; el título en Lilita One, mayúsculas, blanco con borde negro grueso y sombra negra abajo, 2 líneas
    como mucho, con el tamaño que quepa en el 80 % del ancho, centrado en la zona del 15 al 40 % de la altura; justo
    debajo, la cinta roja con texto amarillo. El texto lo pone este código. Zonas seguras: nada en el 15 % de arriba, el
    20 % de abajo ni el 15 % de la derecha (el texto se centra en el 5-85 % del ancho)."""
    fondo = tmp / "fondo.png"
    _fondo(v, var, fondo)
    enc = var.get("encuadre") or {}
    # zoom de 1 a 2.2 acerca; para alejar o bajar a los personajes no se rellena nada: se rehace la foto con la cámara
    # más abierta (`foto --abre --baja`), nativa del 3D. (x, y): el punto de la foto que va a la altura `a` de la portada
    z = min(2.2, max(1.0, float(enc.get("zoom", 1.0))))
    cx, cy = float(enc.get("x", 0.5)), float(enc.get("y", 0.5))
    a = float(enc.get("a", 0.5))
    texto = _nfc(" ".join(str(var.get("texto") or "").split()))
    if not texto:
        raise Falla("portada.json no trae texto (el título, 4 palabras como mucho)")
    if len(texto.replace("|", " ").split()) > 4:
        raise Falla(f"«{texto}»: el título lleva 4 palabras como mucho")
    t = texto.upper()
    lineas = [x.strip() for x in t.split("|") if x.strip()][:2] if "|" in t else _lineas_libres(t)
    cinta = _cinta(v, var)
    _comprueba_letras("".join(lineas) + cinta)
    dib, y0, y1 = bloque_texto(lineas, cinta, 0.275)  # el bloque entero, centrado en la zona del 15 al 40 %
    fw, fh = int(PW * z) // 2 * 2, int(PH * z) // 2 * 2
    ox, oy = int(0.5 * PW - cx * fw), int(a * PH - cy * fh)
    ox, oy = min(0, max(PW - fw, ox)), min(0, max(PH - fh, oy))     # un recorte que no se sale de la foto
    fil = [f"[0:v]scale={PW}:{PH}:force_original_aspect_ratio=increase:flags=lanczos,crop={PW}:{PH},"
           f"eq=contrast=1.08:saturation=1.22:brightness=-0.01,unsharp=5:5:0.6,"
           f"scale={fw}:{fh}:flags=lanczos,crop={PW}:{PH}:{-ox}:{-oy}[f]",
           # el degradado negro: oscuro arriba, nada hacia la mitad (detrás del título y la cinta)
           f"color=black:s={PW}x{int(0.5 * PH)},format=rgba,geq=r=0:g=0:b=0:a='190*pow(1-Y/H\\,1.4)'[deg]",
           "[f][deg]overlay=0:0[g]"]
    fil.append("[g]" + ",".join(dib) + "[o]")
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(fondo), "-filter_complex", ";".join(fil), "-map", "[o]",
                        "-frames:v", "1", str(destino)], capture_output=True, text=True)
    if r.returncode != 0 or not destino.is_file():
        raise Falla("no se pudo componer la portada: " + (r.stderr or "")[-300:])
    print(f"  el texto ocupa del {y0 / PH:.0%} al {y1 / PH:.0%} de la altura (la zona del título: 15-40 %):"
          " ninguna cabeza ahí")


def _lineas_libres(t: str) -> list[str]:
    """Un título de hasta 5 palabras en una línea si es corto, o en dos lo más parejas posible."""
    p = t.split(" ")
    if len(t) <= 12 or len(p) == 1:
        return [t]
    mejor = min(range(1, len(p)), key=lambda i: abs(len(" ".join(p[:i])) - len(" ".join(p[i:]))))
    return [" ".join(p[:mejor]), " ".join(p[mejor:])]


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


def portada(nombre: str, numero: int | None = None) -> Path:
    """`numero`: el de la cinta («SE BURLARON DE ÉL #12»), lo pone el dueño; se guarda en portada.json para las siguientes."""
    v = VIDEOS / nombre
    f = v / "portada.json"
    if not f.is_file():
        raise Falla(f"falta {f.relative_to(RAIZ)} (la receta, en la skill: «La portada de un short»)")
    var = json.loads(f.read_text(encoding="utf-8"))
    if numero is not None:
        var["numero"] = int(numero)
        f.write_text(json.dumps(var, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    if not var.get("fondo"):                        # sin fondo: el mejor segundo del máster, pintado limpio
        t = elige_frame(nombre, 1)[0][0]
        c = var.get("camara") or {}
        hecha = foto(nombre, f"{t:.2f}", abre=float(c.get("abre", 1)), baja=float(c.get("baja", 0)),
                     lado=float(c.get("lado", 0)))[0]
        var["fondo"] = {"imagen": str(hecha.relative_to(v))}
        print(f"  el fotograma: el segundo {t:.2f} (nitidez, quietud y la zona del título lisa)")
    (v / "renders").mkdir(exist_ok=True)
    d = v / "renders" / "portada.png"
    (v / "renders" / "portada.jpg").unlink(missing_ok=True)   # la de la plantilla anterior
    with tempfile.TemporaryDirectory() as t:
        _compone_portada(v, var, d, Path(t))
    _hoja_portada(v, d)
    return d


def main(argv: list[str]) -> int:
    if len(argv) < 2 or argv[0] not in ("montar", "falta", "foto", "portada", "falta-portada", "elige"):
        print(__doc__)
        return 2
    v = VIDEOS / argv[1]
    if argv[0] == "falta":
        return 0 if es_largo(_encargo(v)) and not tiene(v) else 1
    if argv[0] == "falta-portada":
        return 0 if es_short(_encargo(v)) and not tiene_portada(v) else 1
    if argv[0] == "elige":
        try:
            for t, p in elige_frame(argv[1], 5):
                print(f"  {t:6.2f} s   {p:+.2f}")
        except Falla as e:
            print(f"✗ {e}")
            return 1
        return 0
    if argv[0] == "portada":
        try:
            num = argv[argv.index("--numero") + 1] if "--numero" in argv[:-1] else None
            if num is not None and not num.isdigit():
                raise Falla(f"--numero {num}: tiene que ser un número entero")
            d = portada(argv[1], int(num) if num else None)
        except Falla as e:
            print(f"✗ {e}")
            return 1
        print(f"✓ {d.relative_to(RAIZ)}")
        print(f"  mírala en la cuadrícula: {(v / 'renders' / 'portada-hoja.jpg').relative_to(RAIZ)}")
        return 0
    if argv[0] == "foto":
        a = {k: argv[i + 1] for i, k in enumerate(argv) if k in ("--at", "--de", "--abre", "--baja", "--lado")
             and i + 1 < len(argv)}
        if "--at" not in a:
            print("falta --at 12.4,31")
            return 2
        try:
            for x in foto(argv[1], a["--at"], a.get("--de"), abre=float(a.get("--abre", 1)),
                          baja=float(a.get("--baja", 0)), lado=float(a.get("--lado", 0))):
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
