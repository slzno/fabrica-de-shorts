"""
El texto listo para pegar en cada plataforma, sacado de `renders/descripcion.txt` (la puerta 8 de la skill).

    python herramientas/plataformas.py <vídeo>            # los textos de YouTube, TikTok y Facebook
    python herramientas/plataformas.py <vídeo> --json

- **YouTube**: el título (el primero de «Títulos posibles»), la descripción con los capítulos si los hay, sus hashtags y
  los créditos; las etiquetas aparte, para su casilla.
- **TikTok** (solo los verticales): la descripción, sus hashtags y los créditos.
- **El comentario fijado** (si la descripción trae «Comentario fijado:»): la pregunta que divide a la gente, para
  publicarla y fijarla arriba de los comentarios en las tres.
- **Facebook**: **200 caracteres como mucho, hashtags incluidos** (el dueño, 09-12-2026): lo que se ve sin «Ver más». Si
  la descripción trae un apartado «Facebook (200):» escrito a mano, se usa ese; si no, se arma con el gancho y tantos
  hashtags como quepan. Los créditos, que no caben, van aparte para el primer comentario.

El panel lo enseña en pestañas (la pestaña «Descripción» del vídeo) y `publicar.py` lo deja en `publicar/`.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
VIDEOS = RAIZ / "videos"
FB_MAX = 200

# los encabezados de descripcion.txt (la puerta 8, «Horizontal y largo» y las recopilaciones)
CABECERAS = {
    "titulos": r"t[ií]tulos posibles|possible titles|titles",
    "capitulos": r"cap[ií]tulos|chapters",
    "youtube": r"youtube( shorts)?",
    "tiktok": r"tiktok",
    "facebook": r"facebook( reels)?",
    "facebook_corto": r"facebook \(200\)|facebook \(m[aá]x\.? ?200\)|texto de facebook.*",
    "etiquetas": r"etiquetas.*|tags.*",
    # la pregunta que se fija como primer comentario en las tres (biblia § 3.1 quater: divide a la gente y hace comentar)
    "comentario": r"comentario fijado|pinned comment",
}
CREDITO = re.compile(r"^(Music|Sound|Música|Sonido|Musique|Son|Musik)\s*:", re.I)


def _cabecera(linea: str) -> str | None:
    s = linea.strip().rstrip(":").strip().lower()
    if not linea.strip().endswith(":"):
        return None
    for k in ("facebook_corto",) + tuple(c for c in CABECERAS if c != "facebook_corto"):
        if re.fullmatch(CABECERAS[k], s):
            return k
    return None


def lee(texto: str) -> dict:
    """Parte descripcion.txt en sus apartados: titulos, descripcion, capitulos, youtube, tiktok, facebook,
    facebook_corto, etiquetas, creditos."""
    r = {"titulos": [], "descripcion": "", "creditos": []}
    actual, trozos = None, {}
    for linea in texto.splitlines():
        if CREDITO.match(linea.strip()):
            r["creditos"].append(linea.strip())
            continue
        c = _cabecera(linea)
        if c:
            actual = c
            trozos.setdefault(c, [])
            continue
        if actual == "titulos" and linea.strip() and not re.match(r"^\s*\d+[.)]\s", linea):
            actual = "descripcion"                       # tras los títulos viene la descripción, sin encabezado
        if actual == "titulos" and not linea.strip() and trozos.get("titulos"):
            actual = "descripcion"
        trozos.setdefault(actual or "descripcion", []).append(linea)
    for k, ls in trozos.items():
        t = "\n".join(ls).strip()
        if k == "titulos":
            r["titulos"] = [re.sub(r"^\s*\d+[.)]\s*", "", x).strip() for x in ls if x.strip()]
        else:
            r[k] = re.sub(r"\n{3,}", "\n\n", t)
    return r


def _hashtags(t: str) -> list[str]:
    return re.findall(r"#[^\s#]+", t or "")


def _frases(t: str) -> list[str]:
    """Las frases de un texto, con su puntuación (… ? ! .)."""
    t = " ".join(t.split())
    return [f.strip() for f in re.findall(r".+?(?:[.!?…]+[»\"”')]*(?=\s|$)|$)", t) if f.strip()]


def facebook_corto(gancho: str, etiquetas: list[str], tope: int = FB_MAX) -> str:
    """Lo más que quepa en `tope` caracteres: la descripción entera si con ella entran 5 hashtags o más; si no, su primera
    línea (o sus primeras frases) y los hashtags que quepan, nunca menos de 3. Sin cortar palabras."""
    lineas = [x.strip() for x in gancho.splitlines() if x.strip()]
    candidatos = []
    if lineas:
        candidatos.append(" ".join(lineas[:2]))
        candidatos.append(lineas[0])
        fr = _frases(lineas[0])
        for i in range(len(fr) - 1, 0, -1):
            candidatos.append(" ".join(fr[:i]))

    def arma(txt: str, minimo: int) -> str | None:
        tags = []
        for h in etiquetas:
            prueba = txt + "\n\n" + " ".join(tags + [h])
            if len(prueba) <= tope:
                tags.append(h)
        if len(tags) < minimo:
            return None
        return (txt + "\n\n" + " ".join(tags)).strip()

    for minimo in (5, 3):
        for c in candidatos:
            r = arma(c, min(minimo, len(etiquetas)))
            if r:
                return r
    # ni la frase más corta cabe con tres hashtags: se recorta por palabras
    tags = " ".join(etiquetas[:3])
    hueco = tope - len(tags) - 3
    base = lineas[0] if lineas else ""
    corto = base[:hueco].rsplit(" ", 1)[0].rstrip(",;:") + "…" if len(base) > hueco else base
    return (corto + "\n\n" + tags).strip()[:tope]


def _creditos(r: dict) -> str:
    return "\n".join(r["creditos"])


def textos(video: Path) -> dict | None:
    """{"titulo", "titulos", "plataformas": [{"clave", "nombre", "texto", "extra": [{"nombre", "texto"}]}]} o None."""
    f = video / "renders" / "descripcion.txt"
    if not f.is_file():
        return None
    r = lee(f.read_text(encoding="utf-8"))
    try:
        e = json.loads((video / "encargo.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        e = {}
    horizontal = e.get("formato") == "horizontal" or e.get("tipo") == "recopilacion" or "tiktok" not in r
    desc, cred = r.get("descripcion", ""), _creditos(r)
    titulo = r["titulos"][0] if r["titulos"] else ""
    pegar = lambda *ps: "\n\n".join(p.strip() for p in ps if p and p.strip())

    yt_extra = []
    if r.get("etiquetas"):
        yt_extra.append({"nombre": "Etiquetas", "texto": " ".join(r["etiquetas"].split())})
    if len(r["titulos"]) > 1:
        yt_extra.append({"nombre": "Otros títulos (para «Probar y comparar»)", "texto": "\n".join(r["titulos"][1:])})
    caps = ("Capítulos:\n" + r["capitulos"]) if r.get("capitulos") else ""
    plats = [{"clave": "youtube", "nombre": "YouTube", "titulo": titulo,
              "texto": pegar(desc, caps, r.get("youtube", ""), cred), "extra": yt_extra}]
    if not horizontal:
        plats.append({"clave": "tiktok", "nombre": "TikTok", "texto": pegar(desc, r.get("tiktok", ""), cred), "extra": []})
    fb = r.get("facebook_corto", "").strip()
    if not fb or len(fb) > FB_MAX:
        fb = facebook_corto(desc, _hashtags(r.get("facebook", "")) or _hashtags(r.get("youtube", "")))
    plats.append({"clave": "facebook", "nombre": "Facebook", "texto": fb, "tope": FB_MAX,
                  "extra": [{"nombre": "Primer comentario: los créditos", "texto": cred}] if cred else []})
    fijado = r.get("comentario", "").strip()
    if fijado:                         # la pregunta para fijar arriba de los comentarios, en cada plataforma
        for pl in plats:
            pl["extra"].insert(0, {"nombre": "Comentario fijado (publícalo tú y fíjalo)", "texto": fijado})
    return {"titulo": titulo, "titulos": r["titulos"], "plataformas": plats}


def como_texto(t: dict) -> str:
    """Los textos de un vídeo en un fichero para pegar: una sección por plataforma."""
    out = []
    for p in t["plataformas"]:
        out.append(f"----- {p['nombre']}" + (f" ({len(p['texto'])}/{p['tope']} caracteres)" if p.get("tope") else "") + " -----")
        if p.get("titulo"):
            out.append(f"Título: {p['titulo']}\n")
        out.append(p["texto"] + "\n")
        for x in p["extra"]:
            out.append(f"{x['nombre']}:\n{x['texto']}\n")
    return "\n".join(out)


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    v = Path(sys.argv[1])
    v = v if v.is_dir() else VIDEOS / sys.argv[1]
    t = textos(v)
    if not t:
        print(f"✗ {v.name} no tiene renders/descripcion.txt")
        return 1
    print(json.dumps(t, ensure_ascii=False, indent=1) if "--json" in sys.argv else como_texto(t))
    return 0


if __name__ == "__main__":
    sys.exit(main())
