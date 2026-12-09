"""La librería de la fábrica: los platós y los objetos que ya se han hecho, para no volver a construirlos (el dueño,
09-12-2026: «vamos haciendo cada vídeo más rápido y teniendo nuestra propia fábrica de objetos»). Va en el repositorio, en
`libreria/`: se sube a GitHub con el código y la comparten todas las máquinas.

    python libreria.py buscar puerto barco noche        los platós que encajan, con su foto (y los objetos, con --objetos)
    python libreria.py ver <id>                         la ficha de un plató: qué es, sus marcas y sus objetos
    python libreria.py usar <id> <vídeo> [--como mar]   copia el plató y sus objetos al vídeo (escena/platos/<como>.js)
    python libreria.py objeto <nombre> <vídeo>          copia un objeto suelto (y lo que importa) al vídeo
    python libreria.py guardar <vídeo>                  guarda en la librería los platós y objetos de un vídeo terminado
    python libreria.py todos                            guardar de todos los vídeos terminados (para llenarla)
    python libreria.py lista                            todo lo que hay

`libreria/platos/<id>/`: `plato.js`, `piezas/*.js` (los objetos que importa, tal cual), `foto.jpg` (la hoja del banco de
pruebas, reducida) y `ficha.json` (qué es, de qué vídeo salió, sus objetos, en qué vídeos se ha usado, su versión).
`libreria/indice.json`: todo, para buscar.

- **Un plató usado y mejorado vuelve mejorado**: `usar` deja en la primera línea del plató copiado `// libreria: <id>`, y
  `guardar` lo reconoce y sube la versión de esa ficha en vez de crear otra.
- Los objetos se registran con su nombre (`registrar('abajo_alga', {desc: …})`) y no pueden repetirse dentro de un vídeo
  (dos con el mismo nombre tumban el kit): `usar` no pisa un fichero distinto con el mismo nombre; avisa.
- Todos los vídeos llevan la misma copia del motor; la ficha apunta la huella de la que se usó, y `usar` avisa si el vídeo
  lleva otra.
"""
from __future__ import annotations

import hashlib
import json
import re
import shutil
import subprocess
import sys
import time
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
VIDEOS = RAIZ / "videos"
LIB = RAIZ / "libreria"
PLATOS = LIB / "platos"
INDICE = LIB / "indice.json"
MARCA = re.compile(r"^// libreria: ([a-z0-9_-]+)", re.M)
IMPORTA = re.compile(r"""import\s+(?:[^'"]*?\s+from\s+)?['"](\.{1,2}/[^'"]+\.js)['"]""")
REGISTRA = re.compile(r"""registrar\(\s*['"]([\w-]+)['"]\s*,\s*\{(.*?)\}\s*,""", re.S)
DESC = re.compile(r"""desc:\s*(['"`])(.*?)(?<!\\)\1""", re.S)


class Falla(Exception):
    pass


def _plano(t: str) -> str:
    t = unicodedata.normalize("NFKD", t.lower())
    return "".join(c for c in t if not unicodedata.combining(c))


def _palabras(t: str) -> set[str]:
    return {w for w in re.findall(r"[a-z0-9ñ]+", _plano(t)) if len(w) > 2}


def _huella(p: Path) -> str:
    return hashlib.sha1(p.read_bytes()).hexdigest()[:12] if p.is_file() else ""


def _cabecera(js: str) -> str:
    """El comentario de arriba del plató (qué es, sus zonas y marcas, sus planos)."""
    lineas = []
    for x in js.splitlines():
        if x.startswith("//"):
            if not MARCA.match(x):
                lineas.append(x[2:].strip())
        elif x.strip():
            break
    return "\n".join(lineas)


def _deps(js: Path, escena: Path, vistos: set[Path] | None = None) -> set[Path]:
    """Los ficheros de la escena que importa (y lo que importan ellos), sin el motor."""
    vistos = vistos if vistos is not None else set()
    for rel in IMPORTA.findall(js.read_text(encoding="utf-8")):
        dest = (js.parent / rel).resolve()
        if "motor" in dest.relative_to(escena.resolve()).parts if dest.is_relative_to(escena.resolve()) else True:
            continue
        if dest.is_file() and dest not in vistos:
            vistos.add(dest)
            _deps(dest, escena, vistos)
    return vistos


def _objetos(js_texto: str) -> list[dict]:
    salida = []
    for nombre, cuerpo in REGISTRA.findall(js_texto):
        m = DESC.search(cuerpo)
        salida.append({"nombre": nombre, "desc": re.sub(r"\s+", " ", m.group(2)).strip() if m else ""})
    return salida


def _lee_indice() -> dict:
    try:
        return json.loads(INDICE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"platos": {}}


def _rehace_indice() -> dict:
    d = {"platos": {}}
    for f in sorted(PLATOS.glob("*/ficha.json")) if PLATOS.is_dir() else []:
        ficha = json.loads(f.read_text(encoding="utf-8"))
        d["platos"][ficha["id"]] = ficha
    LIB.mkdir(exist_ok=True)
    INDICE.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return d


def _foto(escena: Path, plato: str, destino: Path) -> bool:
    """La hoja del banco de pruebas del plató, reducida a 600 px de ancho."""
    hojas = [escena / "fotos-banco" / plato / "contact-sheet.jpg"] + sorted((escena / "fotos-banco").glob(f"{plato}-*/contact-sheet.jpg"))
    hoja = next((h for h in hojas if h.is_file()), None)
    if not hoja:
        return False
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(hoja), "-vf", "scale=600:-2", "-q:v", "5", str(destino)],
                       capture_output=True)
    return r.returncode == 0


def guardar(nombre: str) -> list[str]:
    v = VIDEOS / nombre
    e = json.loads((v / "encargo.json").read_text(encoding="utf-8"))
    if e.get("version_de") or e.get("tipo") == "recopilacion":
        return []                                    # una versión en otro idioma o una recopilación no hacen platós nuevos
    # una copia en 16:9: lo que haya completado (los lados) mejora los platós de su original, con su misma ficha
    sufijo = (e.get("horizontal_de") or nombre)[-4:]
    escena = v / "escena"
    titulo = next((x.strip() for x in (v / "guion.txt").read_text(encoding="utf-8").splitlines() if x.strip()), "") \
        if (v / "guion.txt").is_file() else ""
    motor = _huella(escena / "motor" / "src" / "motor.js")
    hechos = []
    for js in sorted((escena / "platos").glob("*.js")):
        texto = js.read_text(encoding="utf-8")
        m = MARCA.search(texto)
        pid = m.group(1) if m else f"{js.stem}-{sufijo}".lower()
        pid = re.sub(r"[^a-z0-9_-]+", "-", pid)
        carpeta = PLATOS / pid
        previa = json.loads((carpeta / "ficha.json").read_text(encoding="utf-8")) if (carpeta / "ficha.json").is_file() else None
        deps = sorted(_deps(js, escena))
        huella = hashlib.sha1((texto + "".join(d.read_text(encoding="utf-8") for d in deps)).encode()).hexdigest()[:12]
        if previa and previa.get("huella") == huella:
            continue                                 # igual que el que ya está
        if carpeta.exists():
            shutil.rmtree(carpeta)
        (carpeta / "piezas").mkdir(parents=True)
        (carpeta / "plato.js").write_text(MARCA.sub("", texto, count=1).lstrip("\n"), encoding="utf-8")
        objetos = _objetos(texto)
        for d in deps:
            rel = d.relative_to(escena.resolve())
            destino = carpeta / ("piezas" if rel.parts[0] == "piezas" else "otros") / Path(*rel.parts[1:]) \
                if len(rel.parts) > 1 else carpeta / "otros" / rel.name
            destino.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(d, destino)
            objetos += _objetos(d.read_text(encoding="utf-8"))
        foto = _foto(escena, js.stem, carpeta / "foto.jpg")
        ficha = {
            "id": pid, "plato": js.stem, "version": (previa or {}).get("version", 0) + 1,
            "de": (previa or {}).get("de", nombre), "mejorado_en": ((previa or {}).get("mejorado_en", []) + [nombre]) if previa else [],
            "usado_en": (previa or {}).get("usado_en", []), "titulo_video": (previa or {}).get("titulo_video", titulo),
            "idioma_video": (previa or {}).get("idioma_video", e.get("idioma")),
            "que_es": _cabecera(texto), "objetos": objetos, "piezas": sorted(p.name for p in (carpeta / "piezas").glob("*.js")),
            "foto": "foto.jpg" if foto else "", "motor": motor, "huella": huella, "fecha": time.strftime("%Y-%m-%d"),
        }
        (carpeta / "ficha.json").write_text(json.dumps(ficha, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        hechos.append(f"{pid} (v{ficha['version']})")
    _rehace_indice()
    return hechos


def buscar(consulta: str, objetos: bool = False, n: int = 8) -> list[tuple[float, dict, str]]:
    q = _palabras(consulta)
    if not q:
        raise Falla("¿qué buscas? (palabras: puerto barco noche)")
    d = _lee_indice()
    salida = []
    for ficha in d["platos"].values():
        if objetos:
            for o in ficha.get("objetos", []):
                texto = _palabras(o["nombre"].replace("_", " ") + " " + o["desc"])
                p = len(q & texto)
                if p:
                    salida.append((p, ficha, o["nombre"]))
            continue
        nombre = _palabras(ficha["plato"] + " " + ficha["id"].replace("-", " "))
        cuerpo = _palabras(ficha.get("que_es", "") + " " + ficha.get("titulo_video", "") + " "
                           + " ".join(o["nombre"].replace("_", " ") + " " + o["desc"] for o in ficha.get("objetos", [])))
        p = 2 * len(q & nombre) + len(q & cuerpo) + 0.1 * len(ficha.get("usado_en", []))
        if p > 0:
            salida.append((p, ficha, ""))
    salida.sort(key=lambda x: -x[0])
    return salida[:n]


def _copia(origen: Path, destino: Path, avisos: list[str]) -> None:
    if destino.is_file():
        if destino.read_bytes() == origen.read_bytes():
            return
        avisos.append(f"no piso {destino.name}: el vídeo ya tiene uno distinto con ese nombre (cámbiale el nombre a uno)")
        return
    destino.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(origen, destino)


def usar(pid: str, nombre: str, como: str | None = None) -> list[str]:
    carpeta = PLATOS / pid
    if not (carpeta / "ficha.json").is_file():
        raise Falla(f"no hay ningún plató {pid} en la librería (python herramientas/libreria.py buscar ...)")
    ficha = json.loads((carpeta / "ficha.json").read_text(encoding="utf-8"))
    escena = VIDEOS / nombre / "escena"
    if not escena.is_dir():
        raise Falla(f"no hay {escena}")
    como = re.sub(r"[^a-z0-9_]+", "_", (como or ficha["plato"]).lower())
    destino = escena / "platos" / f"{como}.js"
    if destino.exists():
        raise Falla(f"el vídeo ya tiene un plató {como}.js: usa --como <otro nombre>")
    avisos = []
    motor = _huella(escena / "motor" / "src" / "motor.js")
    if ficha.get("motor") and motor and ficha["motor"] != motor:
        avisos.append("el vídeo lleva otra versión del motor que la de este plató: mira bien su foto del banco")
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(f"// libreria: {pid} v{ficha['version']} (python herramientas/libreria.py ver {pid})\n"
                       + (carpeta / "plato.js").read_text(encoding="utf-8"), encoding="utf-8")
    for p in sorted((carpeta / "piezas").rglob("*.js")):
        _copia(p, escena / "piezas" / p.relative_to(carpeta / "piezas"), avisos)
    for p in sorted((carpeta / "otros").rglob("*.js")) if (carpeta / "otros").is_dir() else []:
        _copia(p, escena / p.relative_to(carpeta / "otros"), avisos)
    if nombre not in ficha["usado_en"]:
        ficha["usado_en"].append(nombre)
        (carpeta / "ficha.json").write_text(json.dumps(ficha, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        _rehace_indice()
    return avisos


def objeto(nombre_obj: str, video: str) -> list[str]:
    for ficha in _lee_indice()["platos"].values():
        carpeta = PLATOS / ficha["id"]
        for p in sorted((carpeta / "piezas").rglob("*.js")):
            if any(o["nombre"] == nombre_obj for o in _objetos(p.read_text(encoding="utf-8"))):
                escena = VIDEOS / video / "escena"
                avisos: list[str] = []
                _copia(p, escena / "piezas" / p.name, avisos)
                for rel in IMPORTA.findall(p.read_text(encoding="utf-8")):      # lo que importa ese objeto, si es de la escena
                    dep = (p.parent / rel).resolve()
                    if dep.is_file() and "motor" not in rel:
                        _copia(dep, escena / "piezas" / dep.name, avisos)
                return [f"copiado {p.name} (de {ficha['id']}): impórtalo en tu plató con import '../piezas/{p.name}';"] + avisos
    raise Falla(f"no hay ningún objeto {nombre_obj} en la librería (python herramientas/libreria.py buscar ... --objetos)")


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return 2
    try:
        if a[0] == "buscar":
            objs = "--objetos" in a
            r = buscar(" ".join(x for x in a[1:] if not x.startswith("--")), objs)
            if not r:
                print("nada en la librería con esas palabras: se construye nuevo")
            for p, ficha, obj in r:
                if obj:
                    o = next(x for x in ficha["objetos"] if x["nombre"] == obj)
                    print(f"{obj:28} {o['desc'][:110]}  (en {ficha['id']}; python herramientas/libreria.py objeto {obj} <vídeo>)")
                else:
                    que = (ficha.get("que_es") or "").splitlines()
                    print(f"{ficha['id']:28} v{ficha['version']} · usado {len(ficha['usado_en'])} veces · {que[0][:100] if que else ''}"
                          f"\n{'':28} foto: libreria/platos/{ficha['id']}/{ficha.get('foto') or '(sin foto)'}"
                          f" · {len(ficha['objetos'])} objetos: {', '.join(o['nombre'] for o in ficha['objetos'][:8])}")
        elif a[0] == "ver":
            ficha = json.loads((PLATOS / a[1] / "ficha.json").read_text(encoding="utf-8"))
            print(f"{ficha['id']} · v{ficha['version']} · de {ficha['de']} («{ficha.get('titulo_video', '')[:80]}»)")
            print(f"usado en: {', '.join(ficha['usado_en']) or 'ninguno todavía'}")
            print(f"foto: libreria/platos/{ficha['id']}/{ficha.get('foto') or '(sin foto)'}\n")
            print(ficha.get("que_es", ""))
            print("\nobjetos:")
            for o in ficha["objetos"]:
                print(f"  {o['nombre']:26} {o['desc']}")
        elif a[0] == "usar":
            como = a[a.index("--como") + 1] if "--como" in a else None
            avisos = usar(a[1], Path(a[2]).name, como)
            print(f"plató {a[1]} copiado a {Path(a[2]).name}: escena/platos/{(como or json.loads((PLATOS / a[1] / 'ficha.json').read_text(encoding='utf-8'))['plato'])}.js"
                  " · ajústalo (luz, marcas, detalles) y fotografíalo en el banco antes de usarlo")
            for x in avisos:
                print("  ⚠ " + x)
        elif a[0] == "objeto":
            for x in objeto(a[1], Path(a[2]).name):
                print(x)
        elif a[0] == "guardar":
            r = guardar(Path(a[1]).name)
            print(f"{Path(a[1]).name}: " + (", ".join(r) if r else "nada nuevo para la librería"))
        elif a[0] == "todos":
            hechos = [p for p in sorted(VIDEOS.iterdir()) if (p / "renders" / f"{p.name}.mp4").is_file()] if VIDEOS.is_dir() else []
            for v in hechos:
                r = guardar(v.name)
                if r:
                    print(f"{v.name}: {', '.join(r)}")
            d = _rehace_indice()
            print(f"la librería tiene {len(d['platos'])} platós y {sum(len(f['objetos']) for f in d['platos'].values())} objetos")
        elif a[0] == "lista":
            for ficha in _lee_indice()["platos"].values():
                que = (ficha.get("que_es") or "").splitlines()
                print(f"{ficha['id']:28} v{ficha['version']} usado {len(ficha['usado_en'])}  {que[0][:90] if que else ''}")
        else:
            print(__doc__)
            return 2
    except Falla as x:
        print(f"✗ {x}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
