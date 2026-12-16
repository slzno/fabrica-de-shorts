"""El comprobador del guion del subestimado (biblia § 3.1 quater): mide en vez de fiarse.

    python herramientas/guion.py videos/<v>              revisa el guion; con la voz hecha, también sus tiempos
    python herramientas/guion.py videos/<v> --sin-tiempos  solo el texto (antes de locutar: no gasta nada)

Lee `V/guion.txt` (lo que dice la voz, una frase por línea) y `V/golpes.json`: una etiqueta por cada línea del guion, en
el mismo orden, que dice qué golpe es esa frase:

    paradoja · numero · pregunta · burla · fracaso · siguen · pista · espera · explicacion · comparacion · prueba · final
    ""  (la frase sigue el golpe de la anterior: no cuenta como algo nuevo)

Lo que comprueba, en el texto: los diez golpes en su orden (dos fracasos, cada uno con su frase corta de 2 a 6 palabras
y su burla; la pista; «Espera, ¿cómo…?»; la explicación en dos frases como mucho y su comparación de casa; la prueba;
el final en la última frase); la primera frase de 14 palabras como mucho, sin pregunta y sin arrancar por el sitio o el
tiempo («En esa ciudad», «Hace años»…); ninguna frase de más de 15 palabras; los números en el mismo formato («una de
cada diez» contra «una de cada ochenta») y nunca porcentajes ni «veces menos»; ninguna cifra en número; dos frases de
personajes entre comillas como mínimo; nada de «sígueme» ni preguntas al público.

Y con la voz (`V/voz/palabras.json`): la voz arranca en el cuadro 0, la paradoja está dicha antes de 4 s, el número
antes de 9 s, y **nunca pasan más de 6 s sin un golpe nuevo** (una burla, un fracaso, una pista, una pregunta, un número).

Sale con 0 si pasa y con 1 si no, diciendo qué arreglar. Los nombres propios (una mayúscula en medio de la frase) solo
se avisan: el apodo también la lleva.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ETIQUETAS = ["paradoja", "numero", "pregunta", "burla", "fracaso", "siguen", "pista", "espera", "explicacion",
             "comparacion", "prueba", "final"]
ORDEN = ["paradoja", "numero", "pregunta", "fracaso", "pista", "espera", "explicacion", "prueba", "final"]
HUECO_MAX = 6.0          # s: nunca más sin algo nuevo
PARADOJA_HASTA = 4.0     # s: la paradoja, dicha entera
NUMERO_HASTA = 9.0       # s: el número que la confirma, empezado
ARRANQUE_MAX = 0.15      # s: la voz, desde el cuadro 0

POR_IDIOMA = {
    "es": {
        "arranques": r"^(en (esa|ese|este|esta|aquel|aquella|un|una|el|la)\b|hace (años|mucho|siglos|tiempo)|hab[ií]a una vez|"
                     r"[ée]rase|un d[ií]a\b|una vez\b|hoy\b|cuentan que|dicen que)",
        "proporcion": r"\b\w+ de cada \w+",
        "prohibido_num": r"%|por ?ciento|veces (m[aá]s|menos)|el doble|la mitad de",
        "espera": r"^(y )?espera\b",
        "comparacion": r"\bcomo\b",
        "publico": r"s[ií]gue(me|nos)|suscr[ií]be|comenta\b|dale (like|me gusta)|y t[uú],? ¿|moraleja",
    },
    "en": {
        "arranques": r"^(in (that|this|a|an|the)\b|years ago|long ago|once upon|one day\b|today\b|they say)",
        "proporcion": r"\b\w+ (in|out of) (every )?\w+",
        "prohibido_num": r"%|percent|times (more|less|fewer)|twice as|half as",
        "espera": r"^(and )?wait\b",
        "comparacion": r"\b(like|as if|as though)\b",
        "publico": r"follow (me|us)|subscribe|comment below|like this|moral of",
    },
}


def _palabras(frase: str) -> list[str]:
    return [w for w in frase.split() if re.search(r"\w", w)]


def _lee(v: Path) -> tuple[list[str], list[str], dict]:
    guion = v / "guion.txt"
    if not guion.is_file():
        sys.exit(f"falta {guion}")
    frases = [x.strip() for x in guion.read_text(encoding="utf-8").splitlines() if x.strip()]
    g = v / "golpes.json"
    if not g.is_file():
        sys.exit(f"falta {g}: una etiqueta por cada línea de guion.txt ({', '.join(ETIQUETAS)}, o \"\")")
    golpes = json.loads(g.read_text(encoding="utf-8"))
    if isinstance(golpes, dict):
        golpes = golpes.get("golpes", [])
    try:
        encargo = json.loads((v / "encargo.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        encargo = {}
    return frases, [str(x or "").strip().lower() for x in golpes], encargo


def revisa_texto(frases: list[str], golpes: list[str], idioma: str) -> tuple[list[str], list[str]]:
    mal, avisos = [], []
    R = POR_IDIOMA.get(idioma.split("-")[0])
    if len(golpes) != len(frases):
        return [f"golpes.json tiene {len(golpes)} etiquetas y guion.txt {len(frases)} frases: una por frase"], avisos
    raras = sorted({x for x in golpes if x and x not in ETIQUETAS})
    if raras:
        mal.append(f"etiquetas que no existen: {', '.join(raras)} (valen: {', '.join(ETIQUETAS)}, o \"\")")
    # el orden de los golpes
    if golpes[0] != "paradoja":
        mal.append("la primera frase tiene que ser la paradoja")
    pos = {k: [i for i, x in enumerate(golpes) if x == k] for k in ETIQUETAS}
    ultimo = -1
    for k in ORDEN:
        if not pos[k]:
            mal.append(f"falta el golpe «{k}»")
            continue
        if pos[k][0] < ultimo:
            mal.append(f"«{k}» va antes de lo que le toca (orden: {' → '.join(ORDEN)})")
        ultimo = max(ultimo, pos[k][0])
    if len(pos["fracaso"]) < 2:
        mal.append(f"hacen falta dos fracasos como mínimo (hay {len(pos['fracaso'])})")
    if len(pos["siguen"]) < 2:
        mal.append("después de cada fracaso, una frase de 2 a 6 palabras que lo cierra («Y siguen muriendo.»): hay "
                   f"{len(pos['siguen'])}")
    if len(pos["burla"]) < 3:
        mal.append(f"hacen falta tres burlas (la primera, y una tras cada fracaso, cada una más cruel): hay {len(pos['burla'])}")
    for f in pos["fracaso"][:2]:
        siguientes = golpes[f + 1:f + 4]
        if "siguen" not in siguientes:
            mal.append(f"el fracaso de la frase {f + 1} no tiene cerca su frase corta («Y siguen…»)")
    for i in pos["siguen"]:
        n = len(_palabras(frases[i]))
        if not 2 <= n <= 6:
            mal.append(f"frase {i + 1} («{frases[i]}»): la de después del fracaso va de 2 a 6 palabras, tiene {n}")
    if len(pos["explicacion"]) > 2:
        mal.append(f"la explicación, en dos frases como mucho (tiene {len(pos['explicacion'])})")
    if not pos["comparacion"]:
        mal.append("falta la comparación de cocina o de casa («como cortar pollo crudo y luego la ensalada…»)")
    ultima = max(i for i, x in enumerate(golpes) if x) if any(golpes) else -1
    if pos["final"] and ultima != pos["final"][-1]:
        mal.append("el final irónico va en la última frase, y ahí se corta")
    # la primera frase
    p0 = frases[0]
    if len(_palabras(p0)) > 14:
        mal.append(f"la paradoja tiene {len(_palabras(p0))} palabras: 14 como mucho")
    if "?" in p0:
        mal.append("la paradoja no es una pregunta")
    if R and re.search(R["arranques"], p0.lower().lstrip("¡¿«\"' ")):
        mal.append(f"la paradoja empieza por el sitio o el tiempo («{' '.join(p0.split()[:3])}…»): empieza por la palabra "
                   "que choca")
    # cada frase
    vistos: set[str] = set()
    for i, f in enumerate(frases):
        n = len(_palabras(f))
        if n > 15:
            mal.append(f"frase {i + 1}: {n} palabras (15 como mucho): «{f}»")
        if re.search(r"\d", f):
            mal.append(f"frase {i + 1}: las cifras van en letra: «{f}»")
        if R and re.search(R["prohibido_num"], f.lower()):
            mal.append(f"frase {i + 1}: nada de porcentajes ni «veces más/menos»; compara en el mismo formato («una de "
                       f"cada diez» contra «una de cada treinta»): «{f}»")
        if R and re.search(R["publico"], f.lower()):
            mal.append(f"frase {i + 1}: nada de pedir que sigan, comenten o moraleja en la voz: «{f}»")
        # una mayúscula en medio de la frase que no abre comillas ni pregunta: ¿un nombre propio?
        for m in re.finditer(r"(?<=[\w,;:] )([A-ZÁÉÍÓÚÑ][a-záéíóúñü]+)", f):
            if m.group(1) not in vistos:
                vistos.add(m.group(1))
                avisos.append(f"frase {i + 1}: «{m.group(1)}» ¿es un nombre propio? (solo vale el apodo)")
    if R:
        prop = [i for i, f in enumerate(frases) if re.search(R["proporcion"], f.lower())]
        if len(prop) < 2:
            mal.append("los números, en el mismo formato y dos veces como mínimo (el golpe 2 y la prueba): «una de cada "
                       f"diez» … «de una de cada diez a una de cada ochenta» (hay {len(prop)})")
        for k in ("numero", "prueba"):
            if pos[k] and not any(re.search(R["proporcion"], frases[i].lower()) for i in pos[k] + [pos[k][0] + 1]
                                  if i < len(frases)):
                avisos.append(f"el golpe «{k}» no dice su número en el formato «una de cada…»")
        for i in pos["espera"][:1]:
            if not re.search(R["espera"], frases[i].lower().lstrip("¡¿«\"' ")):
                mal.append(f"frase {i + 1}: la pregunta del que mira empieza por «Espera, ¿cómo…?»")
        for i in pos["comparacion"][:1]:
            if not re.search(R["comparacion"], frases[i].lower()):
                avisos.append(f"frase {i + 1}: la comparación suele llevar «como…»")
    else:
        avisos.append(f"idioma {idioma}: solo se revisa la estructura y el largo (los moldes de frase son de es y en)")
    comillas = [f for f in frases if re.search(r"[«\"“].+[»\"”]", f)]
    if len(comillas) < 2:
        mal.append(f"al menos dos frases de personajes entre comillas (las burlas): hay {len(comillas)}")
    return mal, avisos


def _tiempos(v: Path, frases: list[str]) -> list[tuple[float, float]] | None:
    """(inicio, fin) de cada frase, de las marcas de la voz."""
    for f in (v / "voz" / "palabras.json", v / "escena" / "palabras.json"):
        if f.is_file():
            p = json.loads(f.read_text(encoding="utf-8"))
            p = p.get("palabras", p) if isinstance(p, dict) else p
            break
    else:
        return None
    norm = lambda w: re.sub(r"\W", "", w.lower())
    out, k = [], 0
    for f in frases:
        ws = [norm(w) for w in f.split() if norm(w)]
        if not ws:
            out.append(out[-1] if out else (0.0, 0.0))
            continue
        # la primera palabra de la frase en la voz, desde donde iba (por si la voz parte o junta alguna)
        j = k
        while j < len(p) and norm(p[j]["texto"]) != ws[0] and j < k + 4:
            j += 1
        if j >= len(p) or norm(p[j]["texto"]) != ws[0]:
            j = k
        fin = min(len(p) - 1, j + len(ws) - 1)
        out.append((float(p[j]["ini"]), float(p[fin]["fin"])))
        k = fin + 1
    if k < len(p) - 3 or k > len(p):
        return None
    return out


def revisa_tiempos(v: Path, frases: list[str], golpes: list[str]) -> tuple[list[str], list[str], list[str]]:
    mal, avisos, tabla = [], [], []
    t = _tiempos(v, frases)
    if t is None:
        return mal, ["sin voz todavía (o no casa con guion.txt): los tiempos se miden después de locutar"], tabla
    if t[0][0] > ARRANQUE_MAX:
        mal.append(f"la voz arranca en {t[0][0]:.2f} s: tiene que sonar desde el cuadro 0")
    if t[0][1] > PARADOJA_HASTA:
        mal.append(f"la paradoja acaba en {t[0][1]:.1f} s: dicha entera antes de {PARADOJA_HASTA:g} s (quita palabras)")
    if "numero" in golpes and t[golpes.index("numero")][0] > NUMERO_HASTA:
        mal.append(f"el número empieza en {t[golpes.index('numero')][0]:.1f} s: antes de {NUMERO_HASTA:g} s")
    nuevos = [(t[i][0], golpes[i], i) for i in range(len(frases)) if golpes[i]]
    fin = t[-1][1]
    for (a, ga, ia), (b, gb, ib) in zip(nuevos, nuevos[1:] + [(fin, "fin", len(frases))]):
        marca = ""
        if b - a > HUECO_MAX and ga != "final":
            marca = "  ← hueco"
            mal.append(f"de {a:.1f} a {b:.1f} s ({b - a:.1f} s) sin nada nuevo, desde «{ga}» (frase {ia + 1}): parte o "
                       f"acorta esas frases, o mete un golpe (una burla, una pregunta, un número)")
        tabla.append(f"  {a:5.1f} s  {ga:<12} {frases[ia][:70]}{marca}")
    return mal, avisos, tabla


def main() -> int:
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        return 0
    v = Path(sys.argv[1])
    frases, golpes, encargo = _lee(v)
    if (encargo.get("esqueleto") or "duelo") != "subestimado":         # (los de antes del 15-12-2026 eran duelos)
        print(f"{v.name}: el esqueleto es «{encargo.get('esqueleto')}»; este comprobador es del subestimado (biblia § 3.1 quater)")
        return 0
    idioma = encargo.get("idioma") or "es"
    mal, avisos = revisa_texto(frases, golpes, idioma)
    tabla = []
    if "--sin-tiempos" not in sys.argv and len(golpes) == len(frases):
        m2, a2, tabla = revisa_tiempos(v, frases, golpes)
        mal += m2
        avisos += a2
    n = sum(len(_palabras(f)) for f in frases)
    print(f"{v.name}: {len(frases)} frases, {n} palabras")
    if tabla:
        print("Los golpes, con los tiempos de la voz:")
        print("\n".join(tabla))
    for a in avisos:
        print(f"  · {a}")
    if mal:
        print("✗ el guion NO pasa:")
        for m in mal:
            print(f"  - {m}")
        return 1
    print("✓ el guion pasa (los diez golpes, sus formatos y, si hay voz, sus tiempos)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
