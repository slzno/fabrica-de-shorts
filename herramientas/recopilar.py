"""Las recopilaciones: varios shorts ya hechos, en 16:9, encadenados en un vídeo largo para YouTube (el dueño, 09-12-2026:
«sacamos un largo cada 4 shorts, seleccionando los shorts, con algo de intermedio entre cada uno»).

    python recopilar.py crear <short1> <short2> <short3> [<short4>] [--idioma en]   crea videos/recopilacion-xxxx/
    python recopilar.py faltan <recopilación>        lo que hay que hacer antes (la versión en su idioma, la copia en 16:9)
    python recopilar.py montar <recopilación> [--sin-voz]   con su recopilacion.json escrito: graba las voces de la
                                                     presentación, los intermedios y el cierre, monta y deja el máster y
                                                     la descripción (--sin-voz: silencio en su lugar, para probar)

El vídeo: la presentación (sobre la primera imagen de la primera historia), la historia 1, un intermedio antes de cada
historia siguiente (sobre su primera imagen, con una frase puente narrada) y el cierre (sobre la última imagen de la
última). Sin rótulos encima: lo dice la voz, y los títulos van en los capítulos. Cada historia es su copia en 16:9 (`<vídeo>-h`, o la de su versión en el
idioma de la recopilación, `<vídeo>-en-h`): `faltan` dice cuáles no están, y el panel las encarga solo.

`recopilacion.json` (lo escribe el agente, en el idioma de la recopilación):

    {"tema": "lo que une las historias", "titulos": ["…", "…", "…"], "descripcion": "dos líneas de gancho\\n\\ny un párrafo",
     "presentacion": "1-2 frases", "puentes": ["frase antes de la 2", "antes de la 3", …], "cierre": "1-2 frases",
     "hashtags_youtube": "#… (5-8, sin #Shorts)", "hashtags_facebook": "#… (5-8)", "etiquetas": "…, …, … (hasta 15)"}

La descripción la arma `montar`: los títulos, la descripción, **los capítulos** (uno por historia, con su segundo, que solo
él sabe), los hashtags, las etiquetas y los créditos de música y efectos de todas las historias.
"""
from __future__ import annotations

import json
import os
import re
import secrets
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
VIDEOS = RAIZ / "videos"
sys.path.insert(0, str(AQUI))
import idiomas  # noqa: E402

W, H, FPS = 1920, 1080, 30
FUENTES = ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "C:/Windows/Fonts/arialbd.ttf",
           "/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/Library/Fonts/Arial Bold.ttf"]


class Falla(Exception):
    pass


def _enc(nombre: str) -> dict:
    return json.loads((VIDEOS / nombre / "encargo.json").read_text(encoding="utf-8"))


def _master(nombre: str) -> Path:
    return VIDEOS / nombre / "renders" / f"{nombre}.mp4"


def _idioma(idioma: str) -> str:
    return {"en": "en", "es": "es-MX"}.get(idioma, idioma)


def piezas(e: dict) -> list[str]:
    """La copia en 16:9 que usa cada historia: la suya, o la de su versión en el idioma de la recopilación."""
    salida = []
    for p in e["partes"]:
        origen = _enc(p)["idioma"].split("-")[0]
        meta = e["idioma"].split("-")[0]
        fuente = p if origen == meta else f"{p[:47 - len(meta)].rstrip('-')}-{meta}"     # como version.py
        salida.append(f"{fuente[:46].rstrip('-')}-h")                                     # como version.py horizontal
    return salida


def faltan(e: dict) -> list[dict]:
    """Lo que hay que hacer antes de montar, en orden: [{falta, orden: version|horizontal, de, idioma, hecho}]."""
    salida = []
    meta = e["idioma"].split("-")[0]
    for p, h in zip(e["partes"], piezas(e)):
        if _master(h).is_file():
            continue
        fuente = h[:-2]
        if fuente != p and not _master(fuente).is_file():
            salida.append({"falta": fuente, "orden": "version", "de": p, "idioma": e["idioma"],
                           "existe": (VIDEOS / fuente / "encargo.json").is_file()})
            continue
        salida.append({"falta": h, "orden": "horizontal", "de": fuente, "idioma": meta, "existe": (VIDEOS / h / "encargo.json").is_file()})
    return salida


def crear(partes: list[str], idioma: str = "en") -> Path:
    if not 3 <= len(partes) <= 4:
        raise Falla("una recopilación lleva 3 o 4 historias")
    if len(set(partes)) != len(partes):
        raise Falla("hay una historia repetida")
    for p in partes:
        if not (VIDEOS / p / "encargo.json").is_file():
            raise Falla(f"no existe el vídeo {p}")
        e = _enc(p)
        if e.get("version_de") or e.get("horizontal_de") or e.get("tipo") == "recopilacion" or e.get("formato") == "horizontal":
            raise Falla(f"{p} no es un short original (se eligen los originales; sus versiones y copias se hacen solas)")
        if not _master(p).is_file():
            raise Falla(f"{p} no está terminado")
    idioma = _idioma(idioma)
    if idioma not in idiomas.IDIOMAS:
        raise Falla(f"no conozco el idioma {idioma}")
    nombre = f"recopilacion-{secrets.token_hex(2)}-{idioma.split('-')[0]}"
    v = VIDEOS / nombre
    v.mkdir(parents=True)
    e0 = _enc(partes[0])
    encargo = {"nombre": nombre, "tipo": "recopilacion", "partes": partes, "idioma": idioma,
               "idioma_nombre": idiomas.IDIOMAS[idioma]["guion"], "formato": "horizontal", "modelo": e0.get("modelo"),
               "modo": "rapido", "nicho": e0.get("nicho") or "", "idea": "", "fuente_url": "", "fuente_fichero": "",
               "duracion_objetivo": 240, "duracion_min": 0, "duracion_max": 0, "voz": "",
               "creado": time.strftime("%Y-%m-%d %H:%M")}
    (v / "encargo.json").write_text(json.dumps(encargo, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return v


# --- montar ---

def _fuente() -> str:
    for f in FUENTES:
        if Path(f).is_file():
            return f
    raise Falla("no encuentro una tipografía para los títulos (DejaVu Sans Bold o Arial Bold)")


def _dura(p: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True)
    return float(r.stdout.strip() or 0)


def _ff(*args) -> None:
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], capture_output=True, text=True)
    if r.returncode != 0:
        raise Falla("ffmpeg: " + r.stderr.strip()[-500:])


def _voz(texto: str, idioma: str, destino: Path, sin_voz: bool, guarda: Path | None = None) -> int:
    """La frase narrada, en la voz de la casa de ese idioma, nivelada a −16 LUFS. Devuelve los caracteres (lo que cuesta).
    Con `guarda` (la carpeta voces/ de la recopilación), una frase ya grabada con el mismo texto no se vuelve a pagar."""
    import hashlib
    hecha = guarda / (hashlib.sha1(f"{idioma}|{texto}".encode()).hexdigest()[:16] + ".wav") if guarda and not sin_voz else None
    if hecha and hecha.is_file():
        shutil.copy2(hecha, destino)
        return 0
    if sin_voz:
        _ff("-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", f"{max(2.5, len(texto.split()) / 3.0):.2f}", destino)
        return 0
    import voz
    _nombre, voz_id = voz._voz_de(idioma, None)
    pcm, _palabras = voz.locuta(texto, voz_id, idioma)
    cruda = destino.with_suffix(".cruda.wav")
    voz._wav(cruda, pcm)
    _ff("-i", cruda, "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5,aresample=48000",
        "-ac", "2", destino)
    cruda.unlink(missing_ok=True)
    if hecha:
        hecha.parent.mkdir(exist_ok=True)
        shutil.copy2(destino, hecha)
    return len(texto)


def _fotograma(video: Path, t: float, destino: Path, sin_subtitulo: bool = False) -> None:
    """Un fotograma del máster. Con `sin_subtitulo`, solo la parte de arriba (los subtítulos van al 85 % de la altura),
    ampliada al tamaño entero: lo que queda debajo del 76 % no sale."""
    recorte = f"crop=iw*0.76:ih*0.76:(iw-ow)/2:0," if sin_subtitulo else ""
    _ff("-ss", f"{max(0.0, t):.2f}", "-i", video, "-frames:v", "1", "-vf", f"{recorte}scale={W}:{H}", destino)


def _fondos(v: Path, ps: list[str], tmp: Path) -> dict:
    """Los fondos de la presentación, los intermedios y el cierre, sin subtítulos: fotos limpias de la escena de cada
    historia (miniatura.py foto, con `subtitulos: false`) al empezar y, de la última, al acabar. La narración empieza en el
    primer fotograma y no hay hueco sin subtítulo en el máster; si la escena no se puede pintar, el fotograma del máster
    recortado por arriba. Devuelve {(pieza, "ini"|"fin"): imagen}."""
    import miniatura
    fondos = {}
    for n, p in enumerate(ps):
        fin = round(_dura(_master(p)) - 0.15, 2)
        tiempos = ["0.05"] + ([f"{fin}"] if n == len(ps) - 1 else [])
        try:
            hechas = miniatura.foto(v.name, ",".join(tiempos), de=p, carpeta="fondos")
            fondos[(p, "ini")] = hechas[0]
            if len(tiempos) > 1:
                fondos[(p, "fin")] = hechas[-1]
        except Exception as ex:                          # sin escena o sin navegador: el máster, recortado
            print(f"  (fondo de {p} desde el máster: {str(ex)[:120]})")
        for clave, t in (("ini", 0.02), ("fin", fin)):
            if (p, clave) not in fondos and (clave == "ini" or n == len(ps) - 1):
                f = tmp / f"fondo-{n}-{clave}.png"
                _fotograma(_master(p), t, f, sin_subtitulo=True)
                fondos[(p, clave)] = f
    return fondos


def _a_tamano(imagen: Path, destino: Path) -> Path:
    _ff("-i", imagen, "-frames:v", "1", "-vf", f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}", destino)
    return destino


def _tramo(fondo: Path, voz: Path, lineas: list[tuple[str, int]], destino: Path, tmp: Path, desenfoque: int = 0) -> float:
    """Un tramo de presentación, intermedio o cierre: la imagen con un acercamiento lento y la voz; entra y sale con un
    fundido corto. **Sin letras encima** (el dueño, 09-12-2026: los rótulos grandes le dan un aspecto feo): `lineas` va
    vacío y lo que se cuenta lo dice la voz; los títulos de cada historia van en los capítulos de la descripción."""
    dura = round(max(3.0, _dura(voz) + 0.7), 2)
    marcos = int(dura * FPS)
    filtros = [f"scale={int(W * 1.1)}:{int(H * 1.1)},zoompan=z='min(zoom+0.0006,1.1)':d={marcos}:s={W}x{H}:fps={FPS}",
               "eq=brightness=-0.16:saturation=1.1" if lineas else "eq=saturation=1.05"] + ([f"gblur=sigma={desenfoque}"] if desenfoque else [])
    lineas = _encaja(lineas)
    alto = sum(t for _, t in lineas) + 30 * (len(lineas) - 1)
    y = (H - alto) // 2
    for n, (texto, tam) in enumerate(lineas):
        f = tmp / f"texto-{destino.stem}-{n}.txt"
        f.write_text(texto, encoding="utf-8")
        filtros.append(f"drawtext=fontfile='{_fuente()}':textfile='{f.as_posix()}':fontsize={tam}:fontcolor=white:"
                       f"borderw={max(4, tam // 12)}:bordercolor=black:x=(w-tw)/2:y={y}")
        y += tam + 30
    filtros += [f"fade=t=in:st=0:d=0.3", f"fade=t=out:st={dura - 0.3:.2f}:d=0.3", "format=yuv420p"]
    _ff("-i", fondo, "-i", voz, "-filter_complex",
        f"[0:v]{','.join(filtros)}[v];[1:a]adelay=350|350,apad,atrim=0:{dura},afade=t=out:st={dura - 0.3:.2f}:d=0.3[a]",
        "-map", "[v]", "-map", "[a]", "-t", dura, "-r", FPS, "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", destino)
    return _dura(destino)


def _encaja(lineas: list[tuple[str, int]]) -> list[tuple[str, int]]:
    """Que cada texto quepa en el 88 % del ancho: si es largo, se parte en dos líneas por la mitad (en un espacio), y si
    aun así no cabe, se achica. (Una letra de esta tipografía, en negrita, mide de media 0,6 de su tamaño.)"""
    salida = []
    for texto, tam in lineas:
        cabe = lambda t, z: len(t) * z * 0.6 <= W * 0.88
        if not cabe(texto, tam) and " " in texto and len(texto) > 24:
            mitad = len(texto) // 2
            corte = min((i for i, c in enumerate(texto) if c == " "), key=lambda i: abs(i - mitad))
            partes = [texto[:corte].strip(), texto[corte:].strip()]
        else:
            partes = [texto]
        for p in partes:
            z = tam
            while not cabe(p, z) and z > 28:
                z -= 2
            salida.append((p, z))
    return salida


def _titulo(nombre: str) -> str:
    import publicar
    return publicar.titulo(nombre)


def _creditos(nombre: str) -> list[str]:
    d = VIDEOS / nombre / "renders" / "descripcion.txt"
    if not d.is_file():
        return []
    return [x.strip() for x in d.read_text(encoding="utf-8").splitlines() if re.match(r"^(Music|Sound|Música|Sonido): ", x)]


def _mmss(s: float) -> str:
    s = int(s)
    return f"{s // 60}:{s % 60:02d}"


def montar(nombre: str, sin_voz: bool = False) -> dict:
    v = VIDEOS / nombre
    e = _enc(nombre)
    if e.get("tipo") != "recopilacion":
        raise Falla(f"{nombre} no es una recopilación")
    pendientes = faltan(e)
    if pendientes:
        raise Falla("faltan antes: " + ", ".join(f"{x['falta']} ({x['orden']})" for x in pendientes))
    rec = json.loads((v / "recopilacion.json").read_text(encoding="utf-8"))
    ps = piezas(e)
    if len(rec.get("puentes") or []) != len(ps) - 1:
        raise Falla(f"recopilacion.json: hacen falta {len(ps) - 1} puentes (uno antes de cada historia menos la primera)")
    titulos = [_titulo(p) for p in ps]
    (v / "renders").mkdir(exist_ok=True)
    caracteres = 0
    with tempfile.TemporaryDirectory(prefix="recopilar-") as t:
        tmp = Path(t)
        trozos: list[Path] = []
        inicios: list[float] = []                       # cuándo empieza el capítulo de cada historia
        reloj = 0.0
        # la presentación, sobre la primera imagen de la primera historia
        fondos = _fondos(v, ps, tmp)
        f = _a_tamano(fondos[(ps[0], "ini")], tmp / "f0.png")
        caracteres += _voz(rec["presentacion"], e["idioma"], tmp / "v0.wav", sin_voz, v / "voces")
        d = _tramo(f, tmp / "v0.wav", [], tmp / "t0.mp4", tmp)
        trozos.append(tmp / "t0.mp4")
        inicios.append(0.0)
        reloj += d
        for n, p in enumerate(ps):
            if n > 0:                                   # el intermedio, sobre la primera imagen de la historia que viene
                f = _a_tamano(fondos[(p, "ini")], tmp / f"f{n}.png")
                caracteres += _voz(rec["puentes"][n - 1], e["idioma"], tmp / f"v{n}.wav", sin_voz, v / "voces")
                inicios.append(reloj)
                d = _tramo(f, tmp / f"v{n}.wav", [], tmp / f"t{n}.mp4", tmp)
                trozos.append(tmp / f"t{n}.mp4")
                reloj += d
            trozos.append(_master(p))
            reloj += _dura(_master(p))
        # el cierre, sobre la última imagen de la última historia
        f = _a_tamano(fondos[(ps[-1], "fin")], tmp / "fz.png")
        caracteres += _voz(rec["cierre"], e["idioma"], tmp / "vz.wav", sin_voz, v / "voces")
        trozos.append(tmp / "tz.mp4")
        reloj += _tramo(f, tmp / "vz.wav", [], tmp / "tz.mp4", tmp)
        # todo junto, con la misma imagen y el mismo sonido para todos los trozos
        entradas, filtros = [], []
        for i, tr in enumerate(trozos):
            entradas += ["-i", tr]
            filtros.append(f"[{i}:v]scale={W}:{H},setsar=1,fps={FPS},format=yuv420p[v{i}];"
                           f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}]")
        une = "".join(f"[v{i}][a{i}]" for i in range(len(trozos))) + f"concat=n={len(trozos)}:v=1:a=1[v][a]"
        master = v / "renders" / f"{nombre}.mp4"
        _ff(*entradas, "-filter_complex", ";".join(filtros) + ";" + une, "-map", "[v]", "-map", "[a]",
            "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", master)
    total = _dura(master)
    # la descripción: títulos, descripción, capítulos (uno por historia), hashtags, etiquetas y créditos de todas
    creditos = []
    for p in ps:
        for c in _creditos(p):
            if c not in creditos:
                creditos.append(c)
    capitulos = "\n".join(f"{_mmss(s)} {n + 1} · {t}" for n, (s, t) in enumerate(zip(inicios, titulos)))
    texto = (f"Títulos posibles:\n" + "\n".join(f"{n}. {x}" for n, x in enumerate(rec["titulos"][:3], 1))
             + f"\n\n{rec['descripcion'].strip()}\n\nCapítulos:\n{capitulos}\n\nYouTube:\n{rec['hashtags_youtube'].strip()}"
             + f"\n\nFacebook:\n{rec['hashtags_facebook'].strip()}\n\nEtiquetas (YouTube):\n{rec['etiquetas'].strip()}\n\n"
             + "\n".join(creditos) + "\n")
    (v / "renders" / "descripcion.txt").write_text(texto, encoding="utf-8")
    # el encargo, con la duración de verdad (el control de calidad la comprueba) y lo que costó la voz
    e |= {"duracion_objetivo": round(total), "duracion_min": round(total - 1.5, 1), "duracion_max": round(total + 1.5, 1),
          "piezas": ps, "voz_caracteres": caracteres}
    (v / "encargo.json").write_text(json.dumps(e, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return {"master": master, "duracion": total, "capitulos": capitulos, "caracteres": caracteres}


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if len(a) < 2:
        print(__doc__)
        return 2
    try:
        if a[0] == "crear":
            partes = [Path(x).name for x in a[1:] if not x.startswith("--") and (a.index(x) == 0 or a[a.index(x) - 1] != "--idioma")]
            v = crear(partes, a[a.index("--idioma") + 1] if "--idioma" in a else "en")
            print(v.name)
            for x in faltan(_enc(v.name)):
                print(f"  falta: {x['falta']} ({x['orden']})")
        elif a[0] == "faltan":
            fl = faltan(_enc(Path(a[1]).name))
            print("\n".join(f"{x['falta']} ({x['orden']} de {x['de']})" for x in fl) or "no falta nada: ya se puede montar")
        elif a[0] == "montar":
            r = montar(Path(a[1]).name, "--sin-voz" in a)
            print(f"✓ {r['master']} · {r['duracion']:.1f} s · {r['caracteres']} caracteres de voz\nCapítulos:\n{r['capitulos']}")
        else:
            print(__doc__)
            return 2
    except Falla as x:
        print(f"✗ {x}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
