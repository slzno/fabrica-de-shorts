"""Lo terminado, listo para subir: cada vídeo con su número y su mejor título, en `publicar/` (el dueño, 09-12-2026).

    python publicar.py <vídeo>        su número (el de su original, si es una versión) y su copia en publicar/
    python publicar.py todos          todos los vídeos terminados, por orden de terminación (para poner al día)
    python publicar.py lista          los números ya dados

    publicar/
      001 - The Round Ship the Ice Couldn't Crush.mp4          (la versión en inglés: YouTube)
      001 - El barco redondo que el hielo no pudo aplastar.mp4 (el original en español: TikTok y Facebook)
      001 - descripcion.txt                                    (los dos idiomas: títulos, descripción, hashtags,
                                                                etiquetas de YouTube EN y ES, créditos, y el texto
                                                                listo para pegar en YouTube, TikTok y Facebook)

- **El número se da al terminar el máster**, no al crear el vídeo (los fallidos y borrados no dejan huecos), y nunca se
  repite: `numeros.json` (en la raíz, fuera del repositorio) solo crece, aunque se borren vídeos. Una versión en otro
  idioma (encargo con `version_de`) lleva el número de su original, que se le da si aún no tenía.
- **El nombre** es el primer título de «Títulos posibles» de su `renders/descripcion.txt` (el mejor, elegido con
  yt-package en la puerta 8), sin lo que Windows no deja en un nombre de fichero. Si el título cambia (un cambio pedido, un
  nuevo render), la copia vieja se quita.
- Las carpetas de `videos/` no cambian: esto son copias.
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
PUBLICAR = RAIZ / "publicar"
NUMEROS = RAIZ / "numeros.json"
sys.path.insert(0, str(AQUI))
import plataformas                                        # noqa: E402  los textos listos para pegar en cada plataforma

PLATAFORMA = {"en": "YouTube Shorts", "es": "TikTok y Facebook Reels"}


class Falla(Exception):
    pass


def _lee() -> dict:
    try:
        d = json.loads(NUMEROS.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        d = {}
    d.setdefault("siguiente", 1)
    d.setdefault("videos", {})          # nombre → número
    d.setdefault("ficheros", {})        # nombre → el nombre de su copia en publicar/
    return d


def _guarda(d: dict) -> None:
    tmp = NUMEROS.with_suffix(".tmp")
    tmp.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    tmp.replace(NUMEROS)


def _encargo(nombre: str) -> dict:
    return json.loads((VIDEOS / nombre / "encargo.json").read_text(encoding="utf-8"))


def titulo(nombre: str) -> str:
    """El primer título de «Títulos posibles»; si no hay, la primera frase del guion."""
    d = VIDEOS / nombre / "renders" / "descripcion.txt"
    if d.is_file():
        lineas = d.read_text(encoding="utf-8").splitlines()
        i = next((n for n, x in enumerate(lineas) if x.strip().lower().startswith(("títulos posibles", "titulos posibles",
                                                                                  "possible titles"))), None)
        if i is not None:
            for x in lineas[i + 1:]:
                m = re.match(r"^\s*1[.)]\s+(.+?)\s*$", x)
                if m:
                    return re.sub(r"\s*\(.*?\)\s*$", "", m.group(1)).strip()
    g = VIDEOS / nombre / "guion.txt"
    return next((x.strip() for x in g.read_text(encoding="utf-8").splitlines() if x.strip()), nombre) if g.is_file() else nombre


def limpio(t: str) -> str:
    """Un título como nombre de fichero en Windows, macOS y Linux."""
    t = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "", t)
    t = re.sub(r"\s+", " ", t).strip().rstrip(". ")
    return t[:110].rstrip(". ") or "sin titulo"


def numero(nombre: str, d: dict) -> int:
    e = _encargo(nombre)
    if e.get("tipo") == "recopilacion":                  # las recopilaciones, su propia serie: R001, R002…
        d.setdefault("recopilaciones", {})
        if nombre not in d["recopilaciones"]:
            d["recopilaciones"][nombre] = d.setdefault("siguiente_r", 1)
            d["siguiente_r"] += 1
        return d["recopilaciones"][nombre]
    sys.path.insert(0, str(AQUI))
    import version
    base = version.base_de(nombre)                       # una versión, una copia en 16:9 o las dos: el número del original
    if base not in d["videos"]:
        d["videos"][base] = d["siguiente"]
        d["siguiente"] += 1
    if base != nombre:
        d["videos"][nombre] = d["videos"][base]
    return d["videos"][base]


def _descripcion_comun(n: int, d: dict) -> None:
    """NNN - descripcion.txt: la de cada idioma de ese número, con su plataforma delante, y las etiquetas de YouTube de
    los dos idiomas juntas al final (el dueño las quiere en EN y ES aunque YouTube lleve el inglés)."""
    partes, etiquetas = [], []
    for nombre in sorted(k for k, v in d["videos"].items() if v == n and (VIDEOS / k).is_dir()):
        f = VIDEOS / nombre / "renders" / "descripcion.txt"
        if not f.is_file():
            continue
        enc = _encargo(nombre)
        idioma = enc["idioma"]
        base = idioma.split("-")[0]
        plataforma = "YouTube y Facebook (16:9)" if enc.get("formato") == "horizontal" else PLATAFORMA.get(base, "otras plataformas")
        texto = f.read_text(encoding="utf-8").strip()
        partes.append(f"===== {idioma.upper()} · {plataforma} · {d['ficheros'].get(nombre, '')}"
                      f" =====\n\n{texto}\n")
        pegar = plataformas.textos(VIDEOS / nombre)
        if pegar:
            partes.append(f"===== {idioma.upper()} · listo para pegar =====\n\n{plataformas.como_texto(pegar)}")
        lineas = texto.splitlines()
        i = next((k for k, x in enumerate(lineas) if x.strip().lower().startswith(("etiquetas", "tags"))), None)
        if i is not None:
            etq = " ".join(x for x in lineas[i + 1:i + 4] if x.strip() and not re.match(r"^(Music|Sound|Música|Sonido): ", x))
            etiquetas.append(f"Etiquetas de YouTube ({base.upper()}): {etq.strip()}")
    if partes:
        cuerpo = "\n".join(partes) + ("\n===== Etiquetas de YouTube, los dos idiomas =====\n\n" + "\n".join(etiquetas) + "\n"
                                      if etiquetas else "")
        (PUBLICAR / f"{n:03d} - descripcion.txt").write_text(cuerpo, encoding="utf-8")


def publica(nombre: str) -> str:
    v = VIDEOS / nombre
    master = v / "renders" / f"{nombre}.mp4"
    if not master.is_file():
        raise Falla(f"{nombre} no tiene máster")
    PUBLICAR.mkdir(exist_ok=True)
    d = _lee()
    n = numero(nombre, d)
    e = _encargo(nombre)
    if e.get("tipo") == "recopilacion":
        fichero = f"R{n:03d} - {limpio(titulo(nombre))}.mp4"
    else:
        fichero = f"{n:03d} - {limpio(titulo(nombre))}" + (" (16x9)" if e.get("formato") == "horizontal" else "") + ".mp4"
    viejo = d["ficheros"].get(nombre)
    if viejo and viejo != fichero:
        (PUBLICAR / viejo).unlink(missing_ok=True)
    # dos idiomas con el mismo título (un nombre propio): se distinguen por el idioma
    otros = {f for k, f in d["ficheros"].items() if k != nombre}
    if fichero in otros:
        fichero = fichero[:-4] + f" ({_encargo(nombre)['idioma'].split('-')[0].upper()}).mp4"
    shutil.copy2(master, PUBLICAR / fichero)
    d["ficheros"][nombre] = fichero
    _guarda(d)
    serie = f"R{n:03d}" if e.get("tipo") == "recopilacion" else f"{n:03d}"
    for x in "ABC":                                       # las miniaturas de un largo, para «Probar y comparar»
        m = v / "renders" / f"miniatura-{x}.jpg"
        if m.is_file():
            shutil.copy2(m, PUBLICAR / f"{serie} - miniatura {x}.jpg")
    p = next((x for x in (v / "renders" / "portada.png", v / "renders" / "portada.jpg") if x.is_file()), None)
    tk = v / "renders" / f"{nombre}-tiktok.mp4"            # el short con el cierre «Mañana: …» (herramientas/cierre.py)
    if viejo:                                             # el de TikTok con el nombre de antes (otro título)
        (PUBLICAR / (viejo[:-4] + " (TikTok).mp4")).unlink(missing_ok=True)
    if tk.is_file():
        shutil.copy2(tk, PUBLICAR / (fichero[:-4] + " (TikTok).mp4"))
    if p:                                                 # la portada de un short, para TikTok (una por idioma)
        base = f"{serie} - portada ({(e.get('idioma') or 'es').split('-')[0].upper()})"
        shutil.copy2(p, PUBLICAR / f"{base}{p.suffix}")
        for otra in (".jpg", ".png"):                     # la de la plantilla anterior, en el otro formato
            if otra != p.suffix:
                (PUBLICAR / f"{base}{otra}").unlink(missing_ok=True)
    if e.get("tipo") == "recopilacion":
        texto = (v / "renders" / "descripcion.txt").read_text(encoding="utf-8").strip()
        pegar = plataformas.textos(v)
        (PUBLICAR / f"R{n:03d} - descripcion.txt").write_text(
            texto + ("\n\n===== Listo para pegar =====\n\n" + plataformas.como_texto(pegar) if pegar else "\n"), encoding="utf-8")
    else:
        _descripcion_comun(n, d)
    return fichero


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return 2
    if a[0] == "lista":
        d = _lee()
        for nombre, f in sorted(d["ficheros"].items(), key=lambda x: x[1]):
            print(f"{f}   ({nombre})")
        return 0
    if a[0] == "todos":
        hechos = [p.name for p in VIDEOS.iterdir() if (p / "renders" / f"{p.name}.mp4").is_file()] if VIDEOS.is_dir() else []
        # primero los originales, por orden de terminación; después sus versiones y copias (que heredan el número)
        orden = sorted(hechos, key=lambda x: (bool(_encargo(x).get("version_de") or _encargo(x).get("horizontal_de")
                                                   or _encargo(x).get("tipo") == "recopilacion"),
                                              (VIDEOS / x / "renders" / f"{x}.mp4").stat().st_mtime))
        for nombre in orden:
            print(publica(nombre))
        return 0
    try:
        print(publica(Path(a[0]).name))
    except Falla as e:
        print(f"✗ {e}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
