"""La versión de un vídeo terminado en otro idioma: la misma imagen, la misma cámara, la misma música y los mismos efectos,
con otra voz y otros subtítulos (el dueño, 09-12-2026: el inglés para YouTube y el español para TikTok y Facebook).

    python version.py crear <vídeo> [--idioma en]     crea videos/<vídeo>-<idioma>/ a partir del vídeo terminado (por
                                                      defecto: inglés si el original es español, español latino si no)
    python version.py tiempos <versión>               recoloca cada tiempo atado a una palabra en las palabras de la voz nueva
    python version.py idioma <vídeo>                  el idioma que le tocaría a su versión
    python version.py horizontal <vídeo>              crea videos/<vídeo>-h/, su copia en 16:9 (misma escena, voz y sonido)
    python version.py base <vídeo>                    el original del que sale (el que lleva el número)

Todo lo que acompaña a la voz está atado a una palabra (`'p46'`, `'p46f'`, `'p46+0.2'` en los actos y platós; `"palabra"`
en sonido.json), y el guion va una frase por línea, con una palabra de la voz por cada palabra del guion. Así que, si la
traducción tiene **las mismas líneas** que el original, cada palabra del original tiene su sitio en la versión: la misma
frase, en la misma posición dentro de ella (la primera con la primera, la última con la última y las de en medio, en
proporción). `tiempos` lo hace siempre desde la copia del original que `crear` guarda en `<versión>/original/`: se puede
repetir tras cada toma de voz sin que los tiempos se corran.

Lo que no se hace aquí: traducir (lo hace el agente, con la carta de versión de fabrica.py), la voz (voz.py), el render
(manos.py) ni la mezcla (mezcla.py).
"""
from __future__ import annotations

import json
import re
import shutil
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
VIDEOS = RAIZ / "videos"
sys.path.insert(0, str(AQUI))
import idiomas  # noqa: E402

# lo que viaja del original a la versión (lo demás se rehace: voz, renders, informe, críticas, sesiones)
COPIA = ["escena", "audio", "sonido.json", "creditos.json", "investigacion.md", "verificacion.md", "planos.md"]
NO_COPIA = {"fotos", "fotos-banco", "renders", "node_modules", "snapshots", ".cache", "planos.json"}
# 'p46', 'p46f', 'p46+0.2', 'p46-0.1', con comillas simples o dobles
REF = re.compile(r"""(['"])p(\d+)(f?)((?:[+-]\d+(?:\.\d+)?)?)\1""")


class Falla(Exception):
    pass


def idioma_de_version(original: str) -> str:
    """Inglés si el original es español; español latino si es cualquier otro."""
    return "en" if original.split("-")[0] == "es" else "es-MX"


def _lineas(guion: Path) -> list[list[str]]:
    return [x.split() for x in guion.read_text(encoding="utf-8").splitlines() if x.strip()]


def _posiciones(lineas: list[list[str]], palabras: list[dict]) -> list[tuple[int, int, int]]:
    """De cada palabra de la voz: (línea, posición en la línea, palabras de la línea). La voz trae una palabra por cada
    palabra del guion (comprobado en todos los vídeos el 09-12-2026); si no cuadra, se dice."""
    total = sum(len(x) for x in lineas)
    if total != len(palabras):
        raise Falla(f"el guion tiene {total} palabras y la voz {len(palabras)}: no se pueden emparejar (¿guion.txt cambiado "
                    "después de grabar la voz? vuelve a pasar voz.py)")
    salida = []
    for n, linea in enumerate(lineas):
        for k in range(len(linea)):
            salida.append((n, k, len(linea)))
    return salida


def mapa(original: Path, version: Path) -> dict[int, int]:
    """Índice de palabra del original → índice de palabra de la versión."""
    lo, lv = _lineas(original / "guion.txt"), _lineas(version / "guion.txt")
    if len(lo) != len(lv):
        raise Falla(f"el original tiene {len(lo)} frases y la versión {len(lv)}: la traducción tiene que tener una línea por "
                    "cada línea del original, en el mismo orden (guion.txt)")
    po = _posiciones(lo, json.loads((original / "palabras.json").read_text(encoding="utf-8")))
    inicio, acc = [], 0
    for x in lv:
        inicio.append(acc)
        acc += len(x)
    m = {}
    for i, (n, k, largo) in enumerate(po):
        nuevo = len(lv[n])
        m[i] = inicio[n] + (0 if largo <= 1 or nuevo <= 1 else round(k * (nuevo - 1) / (largo - 1)))
    return m


def _recoloca_texto(texto: str, m: dict[int, int]) -> tuple[str, int]:
    cuantos = [0]

    def cambia(x: re.Match) -> str:
        q, i, f, desfase = x.group(1), int(x.group(2)), x.group(3), x.group(4)
        if i not in m:
            raise Falla(f"una referencia a la palabra {i} y el original solo tiene {len(m)}")
        cuantos[0] += 1
        return f"{q}p{m[i]}{f}{desfase}{q}"
    return REF.sub(cambia, texto), cuantos[0]


def crear(nombre: str, idioma: str | None = None) -> Path:
    o = VIDEOS / nombre
    e = json.loads((o / "encargo.json").read_text(encoding="utf-8"))
    if e.get("version_de"):
        raise Falla(f"{nombre} ya es una versión (de {e['version_de']}): se versiona el original")
    if not (o / "renders" / f"{nombre}.mp4").is_file():
        raise Falla(f"{nombre} no está terminado (no tiene máster)")
    idioma = idioma or idioma_de_version(e["idioma"])
    if idioma not in idiomas.IDIOMAS:
        raise Falla(f"no conozco el idioma {idioma}")
    if idioma.split("-")[0] == e["idioma"].split("-")[0]:
        raise Falla(f"{nombre} ya está en {e['idioma']}")
    corto = idioma.split("-")[0].lower()
    v = VIDEOS / f"{nombre[:47 - len(corto)].rstrip('-')}-{corto}"      # 48 como mucho: fabrica.py recorta los nombres ahí
    if v.exists():
        raise Falla(f"ya existe {v.name}")
    v.mkdir(parents=True)

    def ignora(_carpeta, nombres):
        return [n for n in nombres if n in NO_COPIA]
    for cosa in COPIA:
        origen = o / cosa
        if origen.is_dir():
            shutil.copytree(origen, v / cosa, ignore=ignora)
        elif origen.is_file():
            shutil.copy2(origen, v / cosa)
    # el original, tal como quedó, para recolocar los tiempos siempre desde él (version.py tiempos)
    org = v / "original"
    (org / "escena").mkdir(parents=True)
    shutil.copy2(o / "guion.txt", org / "guion.txt")
    shutil.copy2(o / "voz" / "palabras.json", org / "palabras.json")
    shutil.copy2(o / "sonido.json", org / "sonido.json") if (o / "sonido.json").is_file() else None
    for js in (o / "escena").rglob("*.js"):
        rel = js.relative_to(o / "escena")
        if rel.parts[0] in ("motor", "node_modules") or rel.parts[0] in NO_COPIA:
            continue
        (org / "escena" / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(js, org / "escena" / rel)
    if (o / "renders" / "descripcion.txt").is_file():
        shutil.copy2(o / "renders" / "descripcion.txt", org / "descripcion.txt")
    encargo = {**e, "nombre": v.name, "idioma": idioma, "idioma_nombre": idiomas.IDIOMAS[idioma]["guion"], "voz": "",
               "version_de": nombre, "idioma_original": e["idioma"]}
    (v / "encargo.json").write_text(json.dumps(encargo, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return v


def base_de(nombre: str) -> str:
    """El vídeo original del que sale este (una versión en otro idioma, una copia en 16:9, o las dos cosas): el que lleva
    el número en publicar/."""
    vistos = set()
    while nombre not in vistos:
        vistos.add(nombre)
        try:
            e = json.loads((VIDEOS / nombre / "encargo.json").read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return nombre
        siguiente = e.get("horizontal_de") or e.get("version_de")
        if not siguiente:
            return nombre
        nombre = siguiente
    return nombre


def crear_horizontal(nombre: str) -> Path:
    """La copia en 16:9 de un short terminado (el dueño, 09-12-2026: «Pasar a 16:9», con repaso): la misma escena, la misma
    voz y el mismo sonido, renderizada a 1920x1080. El repaso de los encuadres lo hace el agente (su carta, fabrica.py)."""
    o = VIDEOS / nombre
    e = json.loads((o / "encargo.json").read_text(encoding="utf-8"))
    if e.get("formato") == "horizontal" or e.get("horizontal_de"):
        raise Falla(f"{nombre} ya es horizontal")
    if e.get("tipo") == "recopilacion":
        raise Falla(f"{nombre} es una recopilación")
    if not (o / "renders" / f"{nombre}.mp4").is_file():
        raise Falla(f"{nombre} no está terminado (no tiene máster)")
    v = VIDEOS / f"{nombre[:46].rstrip('-')}-h"
    if v.exists():
        raise Falla(f"ya existe {v.name}")
    v.mkdir(parents=True)

    def ignora(_carpeta, nombres):
        return [n for n in nombres if n in NO_COPIA]
    for cosa in COPIA + ["guion.txt", "guion.md", "voz"]:
        origen = o / cosa
        if origen.is_dir():
            shutil.copytree(origen, v / cosa, ignore=ignora)
        elif origen.is_file():
            shutil.copy2(origen, v / cosa)
    (v / "original").mkdir()
    if (o / "renders" / "descripcion.txt").is_file():
        shutil.copy2(o / "renders" / "descripcion.txt", v / "original" / "descripcion.txt")
    indice = v / "escena" / "index.html"
    html = indice.read_text(encoding="utf-8")
    html = re.sub(r'data-width="\d+"', 'data-width="1920"', html)
    html = re.sub(r'data-height="\d+"', 'data-height="1080"', html)
    html = re.sub(r'(<meta name="viewport" content=")[^"]*(")', r"\g<1>width=1920, height=1080\g<2>", html)
    indice.write_text(html, encoding="utf-8")
    encargo = {k: x for k, x in e.items() if k != "version_de"}
    encargo |= {"nombre": v.name, "formato": "horizontal", "horizontal_de": nombre}
    (v / "encargo.json").write_text(json.dumps(encargo, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return v


def tiempos(nombre: str) -> dict:
    v = VIDEOS / nombre
    org = v / "original"
    if not (org / "guion.txt").is_file():
        raise Falla(f"{nombre} no es una versión (no tiene original/)")
    nuevas = v / "voz" / "palabras.json"
    if not nuevas.is_file():
        raise Falla("todavía no hay voz: antes, python herramientas/voz.py " + nombre)
    palabras = json.loads(nuevas.read_text(encoding="utf-8"))
    _posiciones(_lineas(v / "guion.txt"), palabras)          # que la voz cuadre con el guion traducido
    m = mapa(org, v)
    hechas = {"ficheros": 0, "referencias": 0}
    for js in (org / "escena").rglob("*.js"):
        rel = js.relative_to(org / "escena")
        texto, n = _recoloca_texto(js.read_text(encoding="utf-8"), m)
        destino = v / "escena" / rel
        destino.parent.mkdir(parents=True, exist_ok=True)
        destino.write_text(texto, encoding="utf-8")
        hechas["ficheros"] += 1
        hechas["referencias"] += n
    # la duración de la escena: el final de la última palabra más 0,1 s (la skill, puerta 5.1)
    dur = round(float(palabras[-1]["fin"]) + 0.1, 2)
    historia = v / "escena" / "historia.js"
    if historia.is_file():
        historia.write_text(re.sub(r"(\bduracion\s*:\s*)[\d.]+", rf"\g<1>{dur}", historia.read_text(encoding="utf-8"), count=1),
                            encoding="utf-8")
    indice = v / "escena" / "index.html"
    if indice.is_file():
        indice.write_text(re.sub(r'data-duration="[\d.]+"', f'data-duration="{dur}"', indice.read_text(encoding="utf-8"), count=1),
                          encoding="utf-8")
    (v / "escena" / "palabras.json").write_text(json.dumps(palabras, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (v / "escena" / "planos.json").unlink(missing_ok=True)   # lo rehace fotos.py --tiempos
    # el sonido: cada efecto, en su palabra nueva; la duración la saca la mezcla de la voz
    if (org / "sonido.json").is_file():
        s = json.loads((org / "sonido.json").read_text(encoding="utf-8"))
        for ef in s.get("efectos") or []:
            if ef.get("palabra") is not None:
                ef["palabra"] = m[int(ef["palabra"])]
                hechas["referencias"] += 1
        s.pop("duracion", None)
        (v / "sonido.json").write_text(json.dumps(s, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    hechas["duracion"] = dur
    return hechas


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if len(a) < 2 or a[0] not in ("crear", "tiempos", "idioma", "horizontal", "base"):
        print(__doc__)
        return 2
    a = [Path(x).name if i == 1 else x for i, x in enumerate(a)]      # «videos/x» o «x»
    try:
        if a[0] == "crear":
            v = crear(a[1], a[a.index("--idioma") + 1] if "--idioma" in a else None)
            print(f"{v.name}: creada la versión ({json.loads((v / 'encargo.json').read_text(encoding='utf-8'))['idioma']})")
        elif a[0] == "horizontal":
            v = crear_horizontal(a[1])
            print(f"{v.name}: creada la copia en 16:9")
        elif a[0] == "base":
            print(base_de(a[1]))
        elif a[0] == "tiempos":
            r = tiempos(a[1])
            print(f"{a[1]}: {r['referencias']} tiempos recolocados en {r['ficheros']} ficheros y el sonido · la escena dura "
                  f"{r['duracion']} s · lo siguiente: python herramientas/fotos.py videos/{a[1]} --tiempos")
        else:
            e = json.loads((VIDEOS / a[1] / "encargo.json").read_text(encoding="utf-8"))
            print(idioma_de_version(e["idioma"]))
    except Falla as x:
        print(f"✗ {x}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
