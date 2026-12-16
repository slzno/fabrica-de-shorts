"""La fábrica de shorts: del encargo al vídeo, con un agente de Claude que lo hace todo.

    python fabrica.py nuevo <nombre> --idioma es-ES|es-MX|en --nicho "<de qué>" [--idea "<la idea>"] [--fuente <url o fichero>]
                                     [--duracion 58|62|65] [--voz <nombre>] [--modelo claude-fable-5-2|claude-opus-5-5]
                                     [--modo rapido|completo]   rapido por defecto (FABRICA_MODO lo cambia)
                                     [--formato vertical|horizontal]   9:16 (por defecto) o 16:9; horizontal con --duracion 180 o 240
                                     [--esqueleto subestimado|duelo]   los diez golpes (por defecto) o el duelo (biblia § 3.1 quater / ter)
        crea videos/<nombre>/ con su encargo y su escena (una copia del motor y la plantilla). El modelo queda en el encargo:
        el vídeo entero (subagentes incluidos) se hace con él, y quien lo retome sigue con el mismo
    python fabrica.py producir <nombre> [--modelo <el del encargo>] [--esfuerzo medium] [--cuenta <carpeta>] [--max-min 300]
                                        [--hasta 3]   para después de esa puerta de la skill (3: con la voz hecha)
                                        [--max-sesiones 5]   cuántas veces se retoma si acaba sin pasar la puerta
                                        [--retomar <id>]     seguir esa conversación del CLI (su session_id, en el evento init
                                                             de sesion-N.jsonl) cuando el proceso murió desde fuera: no se
                                                             vuelve a leer todo, y el agente sabe lo que estaba haciendo
                                        [--tope-cupo 80]     no gastar la cuenta más allá de ese % del cupo que usa el modelo (el
                                                             de Fable para Fable; el semanal general para Opus y los demás): no
                                                             empieza una sesión por encima, y la corta si llega (se mira cada 5 min)
        lanza al agente (el CLI de Claude, con todos los permisos: subagentes, web, consola) y espera a que acabe; si ya había
        trabajo hecho, sigue por donde iba (ESTADO.md). Al acabar destruye las máquinas alquiladas que quedaran
    python fabrica.py version <nombre> [--idioma en]
        crea videos/<nombre>-<idioma>/, la versión en otro idioma de un vídeo terminado (inglés si es español; español
        latino si no): misma imagen y sonido, otra voz y otros subtítulos. Se produce con `producir`/`lanzar` como cualquiera
    python fabrica.py horizontal <nombre>
        crea videos/<nombre>-h/, la copia en 16:9 de un short terminado (misma escena, voz y sonido; el agente repasa los
        encuadres para el ancho). Se produce con `producir`/`lanzar`
    python fabrica.py recopilacion <short1> <short2> <short3> [<short4>] [--idioma en]
        crea una recopilación (un vídeo largo en 16:9 con esas historias, una presentación, intermedios y un cierre) y dice
        qué les falta antes (su versión en ese idioma y su copia en 16:9). Se produce con `producir`/`lanzar` cuando no falta nada
    python fabrica.py estado
        los vídeos y en qué punto está cada uno
    python fabrica.py seguir <nombre>
        lo último que ha hecho su agente
    python fabrica.py producir <nombre> --cambio <fichero>   aplicar a un vídeo terminado el cambio escrito en ese fichero,
                                                             tocando lo mínimo (lo usa el panel: «Feedback»)
    python fabrica.py lanzar <nombre> [lo mismo que producir]
        `producir` suelto, fuera del proceso que lo lanza, con su salida en videos/<nombre>/orquestador.log. Así una
        producción de horas no muere si se cierra la terminal o la sesión desde la que se lanzó (20-11-2026: los tres vídeos
        de la prueba de Opus murieron a la vez al cerrarse la sesión de escritorio que los había lanzado)

El agente trabaja con la skill `.claude/skills/short-animado` (el procedimiento), `formato/BIBLIA.md` (el formato) y
`motor/API.md` (el motor), y con las herramientas de `herramientas/` (voz, sonido, fotos, manos, mezcla, hoja). No pregunta
nada: decide con lo que dice la skill y lo deja todo apuntado en `videos/<nombre>/INFORME.md`.

La cuenta de Claude: la de `--cuenta` (una carpeta de configuración del CLI); si no, las de FABRICA_CUENTAS (varias, separadas
por `;`), y si no, la del CLI tal cual esté (en la VPS, la del usuario) o, en el PC del dueño, la de la rotación
(C:\\Servidor\\cuentas-claude\\activa). Si una se queda sin cupo de ese modelo, se sigue con la siguiente.

**Los límites de Claude no tumban un vídeo** (el dueño, 21-11-2026: «cuando se alcance cualquier límite, horas o semanal, se
queden en standby a la espera que vuelva el uso»). Si la cuenta llega a la ventana de 5 horas, a la semanal, a la de su modelo
o al tope de cupo, y no hay otra cuenta con la que seguir, `producir` no acaba: apaga las máquinas alquiladas del vídeo, deja
`videos/<nombre>/espera.json` (por qué y hasta cuándo; lo enseña el panel) y espera a la hora de reinicio, que dice el propio
CLI en sus avisos de límite. Entonces retoma la misma conversación. Si el proceso muere mientras espera (un reinicio del
servidor), el panel lo vuelve a lanzar a esa hora. Borrar `espera.json` es «inténtalo ya».
"""
from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
from datetime import datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
sys.path.insert(0, str(RAIZ / "herramientas"))
import cupo  # noqa: E402
VIDEOS = RAIZ / "videos"
MOTOR = RAIZ / "motor"
MODELO = "claude-fable-5-2"
# Los dos modelos de la fábrica (el dueño, 20-11-2026): el sistema con Fable no se desecha; quien lo use elige en el panel
# entre Fable 5.2 y Opus 5.5. Fable gasta su propio cupo (la mitad del semanal) y Opus el semanal general (herramientas/cupo.py).
MODELOS = {"claude-fable-5-2": "Fable 5.2", "claude-opus-5-5": "Opus 5.5"}
# solo en el PC del dueño (Windows): fuera, sería una ruta relativa a la carpeta en curso, y mirarla puede dar un error
ROTACION = Path(r"C:\Servidor\cuentas-claude") if os.name == "nt" else Path("/nonexistent/cuentas-claude")
import idiomas  # noqa: E402
IDIOMAS = {k: i["guion"] for k, i in idiomas.IDIOMAS.items()}     # todos los acentos (herramientas/idiomas.py)
# lo que desviaría al CLI fuera de la cuenta elegida (lo que hereda de la app de escritorio o de otra sesión)
FUERA = re.compile(r"^(ANTHROPIC_|CLAUDE_|CLAUDECODE$)")
# Los textos con los que el CLI dice que la cuenta no puede seguir (los de su versión 2.1.322: «usage limit reached»,
# «You've hit your limit», «out of usage credits», «out of extra usage»…) y los de un servicio saturado. «Context limit
# reached» o «Concurrent subagent limit reached» no son límites de uso: no se espera por ellos.
SIN_CUPO = re.compile(r"out of (extra )?usage|usage credit|usage limit|reached your .{0,24}limit|hit your .{0,24}limit|"
                      r"(hour|session|weekly|opus|sonnet|fable|haiku) limit reached|limit will reset|rate limit|quota|overloaded",
                      re.I)
SILENCIO_TRAS_RECHAZO = float(os.environ.get("FABRICA_SILENCIO_RECHAZO", "180"))   # s callado tras un rechazo: está esperando él
ESPERA = "espera.json"                 # el vídeo, en espera de que vuelva el uso de Claude: {desde, hasta, tipo, motivo, …}
MARGEN_ESPERA = float(os.environ.get("FABRICA_ESPERA_MARGEN", "90"))     # segundos de más tras la hora de reinicio
PASO_ESPERA = float(os.environ.get("FABRICA_ESPERA_PASO", "30"))         # cada cuánto se mira si hay que seguir
MAX_ESPERAS = 60                       # por vídeo: de sobra para una semana entera de ventanas de 5 horas
MAX_SIN_HORA = 6                       # esperas seguidas sin saber cuándo vuelve (10, 20, 30 min…) antes de rendirse


def _arg(nombre: str, defecto: str | None = None) -> str | None:
    return sys.argv[sys.argv.index(nombre) + 1] if nombre in sys.argv else defecto


def _slug(texto: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", texto.lower()).strip("-")[:48]


# --- nuevo ---

def nuevo() -> int:
    nombre = _slug(sys.argv[2])
    idioma = _arg("--idioma")
    if idioma not in IDIOMAS:
        sys.exit("falta --idioma: uno de los de `python herramientas/idiomas.py` (es-ES, es-MX, en, de-DE…)")
    video = VIDEOS / nombre
    if (video / "encargo.json").exists():
        sys.exit(f"{video} ya existe")
    fuente = _arg("--fuente")
    texto_fuente = None
    if fuente and not re.match(r"https?://", fuente):
        ruta = Path(fuente)
        if not ruta.is_file():
            sys.exit(f"--fuente no es una dirección ni un fichero que exista: {fuente}")
        video.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ruta, video / f"fuente{ruta.suffix or '.txt'}")
        texto_fuente = f"fuente{ruta.suffix or '.txt'}"
    objetivo = float(_arg("--duracion", "58") or 58)
    d_min, d_max = duraciones(objetivo)
    encargo = {"nombre": nombre, "idioma": idioma, "idioma_nombre": IDIOMAS[idioma], "nicho": _arg("--nicho") or "",
               "idea": _arg("--idea") or "", "fuente_url": fuente if fuente and not texto_fuente else "",
               "fuente_fichero": texto_fuente or "", "duracion_objetivo": int(objetivo) if objetivo == int(objetivo) else objetivo,
               # el mínimo y el tope (duraciones()): con 58, de 56 a 59, corto en todas partes; con más de 59, de 61 en
               # adelante, para TikTok. Los hacen cumplir voz.py (acelera, o manda recortar o alargar), mezcla.py y el
               # control de calidad. --duracion-min y --duracion-max los cambian a mano (0: sin tope)
               "duracion_min": float(_arg("--duracion-min", str(d_min)) or d_min),
               "duracion_max": float(_arg("--duracion-max", str(d_max)) or d_max),
               "voz": _arg("--voz") or "", "modelo": _arg("--modelo", MODELO) or MODELO,
               # rapido (por defecto, el dueño, 05-12-2026: «esto debe ser veloz»): menos platós y planos, piezas del kit, un
               # crítico y sin previa; completo: el procedimiento entero. Lo lee la skill (su sección «El modo rápido»)
               "modo": _arg("--modo", os.environ.get("FABRICA_MODO", "rapido")) or "rapido",
               # vertical (9:16, 1080x1920: Shorts, TikTok, Reels) u horizontal (16:9, 1920x1080: YouTube normal, de 3-4 min)
               "formato": _arg("--formato", "vertical") or "vertical",
               # el esqueleto del guion (el dueño, 15-12-2026): subestimado (los diez golpes de «parir en la calle», biblia
               # § 3.1 quater; por defecto, FABRICA_ESQUELETO lo cambia) o duelo (el del puente, § 3.1 ter)
               "esqueleto": _arg("--esqueleto", os.environ.get("FABRICA_ESQUELETO", "subestimado")) or "subestimado",
               # el guion lo trae hecho e investigado quien encarga (el dueño, 13-12-2026: el switch «Usar mi guion tal
               # cual» del panel): está en guion-propio.txt y no se investiga ni se reescribe; la duración, la de la voz
               "guion_propio": "--guion-propio" in sys.argv,
               "creado": datetime.now().strftime("%Y-%m-%d %H:%M")}
    if encargo["modelo"] not in MODELOS:
        sys.exit(f"--modelo: {', '.join(MODELOS)}")
    if encargo["modo"] not in ("rapido", "completo"):
        sys.exit("--modo: rapido o completo")
    if encargo["esqueleto"] not in ESQUELETOS:
        sys.exit(f"--esqueleto: {' o '.join(ESQUELETOS)}")
    if encargo["formato"] not in FORMATOS:
        sys.exit(f"--formato: {' o '.join(FORMATOS)}")
    if encargo["duracion_max"] and not 30 <= encargo["duracion_min"] < encargo["duracion_max"] <= 300:
        sys.exit(f"--duracion: el mínimo ({encargo['duracion_min']:g} s) tiene que quedar por debajo del tope "
                 f"({encargo['duracion_max']:g} s), y los dos entre 30 y 300 s")
    if encargo["guion_propio"]:
        if not encargo["idea"].strip():
            sys.exit("--guion-propio: el guion va en --idea")
        encargo["duracion_min"], encargo["duracion_max"] = 0.0, 0.0       # sin mínimo ni tope: lo que dure tu guion
    video.mkdir(parents=True, exist_ok=True)
    if encargo["guion_propio"]:
        (video / "guion-propio.txt").write_text(encargo["idea"].strip() + "\n", encoding="utf-8")
    (video / "encargo.json").write_text(json.dumps(encargo, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    if not _monta_escena(video):
        print("  (el motor no tiene plantilla todavía: la escena se montará al producir)")
    print(f"{video}\n  lo siguiente: python fabrica.py producir {nombre}")
    return 0


def _monta_escena(video: Path) -> bool:
    """La escena del vídeo: la plantilla del motor y una copia del motor dentro (lo que viaja a la máquina alquilada). El
    motor se copia, no se enlaza: el vídeo se puede volver a renderizar aunque el motor cambie después."""
    escena = video / "escena"
    plantilla = MOTOR / "plantilla"
    if not (plantilla / "index.html").is_file():
        return False
    shutil.copytree(plantilla, escena, dirs_exist_ok=True)
    manifiesto = MOTOR / "COPIAR.txt"            # qué carpetas del motor viajan con cada vídeo, una por línea
    carpetas = [x.strip() for x in manifiesto.read_text(encoding="utf-8").splitlines() if x.strip() and not x.startswith("#")] \
        if manifiesto.exists() else ["src", "kit", "vendor", "fuentes"]
    for c in carpetas:
        if (MOTOR / c).is_dir():
            shutil.copytree(MOTOR / c, escena / "motor" / c, dirs_exist_ok=True)
    if (video / "voz" / "palabras.json").is_file():
        shutil.copyfile(video / "voz" / "palabras.json", escena / "palabras.json")
    # el tamaño del cuadro, el del formato del encargo (la plantilla es vertical)
    try:
        formato = json.loads((video / "encargo.json").read_text(encoding="utf-8")).get("formato") or "vertical"
    except (OSError, ValueError):
        formato = "vertical"
    w, h = FORMATOS.get(formato, FORMATOS["vertical"])
    indice = escena / "index.html"
    html = indice.read_text(encoding="utf-8")
    html = re.sub(r'data-width="\d+"', f'data-width="{w}"', html)
    html = re.sub(r'data-height="\d+"', f'data-height="{h}"', html)
    html = re.sub(r'(<meta name="viewport" content=")[^"]*(")', rf"\g<1>width={w}, height={h}\g<2>", html)
    indice.write_text(html, encoding="utf-8")
    return True


# --- producir ---

def _hito(video: Path, puerta: int) -> bool:
    """Si lo que deja esa puerta de la skill está en la carpeta del vídeo."""
    n = video.name
    que = {1: ["investigacion.md"], 2: ["guion.txt", "guion.md"], 3: ["voz/voz.wav", "voz/palabras.json"], 4: ["planos.md"],
           5: ["escena/historia.js", "escena/reparto.js"], 6: ["sonido.json", "audio/mezcla.wav"], 7: ["renders/previa.mp4"],
           8: [f"renders/{n}.mp4", "INFORME.md"]}[puerta]
    if puerta == 5 and not list((video / "escena" / "actos").glob("*.js")):
        return False
    if puerta == 7 and not list(video.glob("critica*.json")):
        return False
    return all((video / f).is_file() for f in que)


def _claude() -> list[str]:
    ruta = os.environ.get("FABRICA_CLAUDE_BIN") or shutil.which("claude")
    if not ruta:
        sys.exit("no encuentro el CLI `claude` (FABRICA_CLAUDE_BIN o en el PATH)")
    if os.name == "nt" and ruta.lower().endswith((".cmd", ".ps1")):
        # el .exe de npm y no su .cmd: por `cmd /c` un argumento se corta en su primer salto de línea
        exe = Path(ruta).parent / "node_modules" / "@anthropic-ai" / "claude-code" / "bin" / "claude.exe"
        if exe.is_file():
            return [str(exe)]
    return [ruta]


def _cuentas() -> list[Path | None]:
    if _arg("--cuenta"):
        return [Path(_arg("--cuenta") or "")]
    if os.environ.get("FABRICA_CUENTAS"):
        return [Path(c) for c in os.environ["FABRICA_CUENTAS"].split(";") if c.strip()]
    if (ROTACION / "activa" / ".credentials.json").exists():
        lista: list[Path | None] = [ROTACION / "activa"]
        activa = (ROTACION / "activa").resolve()
        for c in sorted((ROTACION / "cuentas").iterdir()) if (ROTACION / "cuentas").is_dir() else []:
            if (c / ".credentials.json").exists() and c.resolve() != activa:
                lista.append(c)
        return lista
    return [None]                       # la del CLI tal cual esté (la VPS de un usuario: su propia sesión)


def _entorno(cuenta: Path | None, modelo: str = MODELO) -> dict:
    env = {k: v for k, v in os.environ.items() if not FUERA.match(k)}
    if cuenta is not None:
        env["CLAUDE_CONFIG_DIR"] = str(cuenta)
    env["PYTHONIOENCODING"] = "utf-8"
    env["PYTHONUTF8"] = "1"
    env["FABRICA_RAIZ"] = str(RAIZ)
    # sin nadie delante, lo que se lanza en segundo plano no despierta al agente a tiempo: el CLI espera 10 minutos a las
    # tareas de fondo y las mata (19-11-2026: una sesión acabó «bien» con sus dos subagentes de investigación a medias y sin
    # haber escrito nada). Todo en primer plano, y las órdenes largas (un render) con tiempo de sobra
    env["CLAUDE_CODE_DISABLE_BACKGROUND_TASKS"] = "1"
    # Todo con el modelo del encargo, también los subagentes y el lector de páginas (el dueño, 19-11-2026: «tiene que ser con
    # Fable, que es quien da los mejores resultados»). Sin esto, el 5 % del trabajo (leer páginas web) se iba a Haiku
    env["CLAUDE_CODE_SUBAGENT_MODEL"] = modelo
    env["ANTHROPIC_DEFAULT_HAIKU_MODEL"] = modelo
    env["ANTHROPIC_SMALL_FAST_MODEL"] = modelo
    env["BASH_DEFAULT_TIMEOUT_MS"] = "600000"
    env["BASH_MAX_TIMEOUT_MS"] = "3000000"
    return env


HISTORIAS = RAIZ / "historias.jsonl"     # las historias ya contadas en esta fábrica: no se repite ninguna


ESQUELETOS = ("subestimado", "duelo")      # el guion: los diez golpes (biblia § 3.1 quater) o el duelo (§ 3.1 ter)
FORMATOS = {"vertical": (1080, 1920), "horizontal": (1920, 1080)}     # 9:16 (Shorts, TikTok, Reels) y 16:9 (YouTube)


def duraciones(objetivo: float) -> tuple[float, float]:
    """(mínimo, tope) de un vídeo según la duración pedida. Hasta 59 s, de 56 a 59: el modo duelo, lo que duró el puente
    (el dueño, 13-12-2026), corto en todas las plataformas. Más de 59, para monetizar en TikTok (su programa de creadores solo paga los vídeos de más de un
    minuto; el dueño, 05-12-2026): de 61 s (un segundo de margen sobre el minuto) a la duración pedida más 1,5."""
    if objetivo <= 59:
        return 56.0, 59.0
    if objetivo >= 120:                  # un vídeo largo (horizontal, para YouTube): diez segundos arriba o abajo
        return float(objetivo - 10), float(objetivo + 10)
    return 61.0, round(max(objetivo, 61.5) + 1.5, 1)


def palabras_para(e: dict) -> tuple[int, int, int]:
    """(mínimo, máximo, objetivo) de palabras del guion para la duración de su encargo, al ritmo de la casa: de 3,45 a 3,7
    palabras por segundo (55-59,5 s dan las 190-220 de siempre); el español de Latinoamérica va un 3,5 % más despacio."""
    lento = 0.965 if e.get("idioma") == "es-MX" else 1.0
    dmin = float(e.get("duracion_min") or 55)
    dmax = float(e.get("duracion_max") or 59.5)
    obj = float(e.get("duracion_objetivo") or (dmin + dmax) / 2)
    if dmin > 60:          # de más de un minuto (TikTok): el mínimo es lo que importa, y la voz va a unas 3,7 palabras/s
        return round(dmin * 3.65 * lento), round(dmax * 3.75 * lento), round(min(max(obj, dmin + 0.6), dmax - 0.5) * 3.7 * lento)
    # hasta 59 s, el modo duelo: de 200 a 215 palabras (el puente, es-MX: 210 en 57,8 s), sin frenar el español latino
    return round(dmin * 3.57), round(dmax * 3.645), round(min(obj, dmax - 0.5) * 3.6)


def _creado_de(v: Path) -> str:
    try:
        return json.loads((v / "encargo.json").read_text(encoding="utf-8")).get("creado") or ""
    except (OSError, ValueError):
        return ""


def _historias(excepto: str = "") -> list[dict]:
    """Las historias de todos los vídeos de la fábrica, los de `videos/` y los que ya no están (se borraron del panel): de
    cada uno, el título de su investigación y su primera frase. Se guardan en historias.jsonl, que solo crece, para que
    borrar un vídeo no permita contar otra vez su historia (el dueño, 05-12-2026: «no se deben repetir las historias»; dos
    vídeos seguidos salieron con el mismo árbol sacudido)."""
    vistas: dict[str, dict] = {}
    if HISTORIAS.is_file():
        for linea in HISTORIAS.read_text(encoding="utf-8").splitlines():
            try:
                h = json.loads(linea)
                vistas[h["nombre"]] = h
            except (ValueError, KeyError):
                continue
    cambio = False
    for v in sorted(VIDEOS.iterdir()) if VIDEOS.is_dir() else []:
        try:                                   # una versión en otro idioma es la misma historia que su original
            enc = json.loads((v / "encargo.json").read_text(encoding="utf-8"))
            if enc.get("version_de") or enc.get("horizontal_de") or enc.get("tipo") == "recopilacion":
                continue                       # (ni las copias en 16:9 ni las recopilaciones son historias nuevas)
        except (OSError, ValueError):
            pass
        inv, guion = v / "investigacion.md", v / "guion.txt"
        titulo = ""
        if inv.is_file():
            primera = next((x for x in inv.read_text(encoding="utf-8", errors="replace").splitlines() if x.strip()), "")
            titulo = re.sub(r"^#+\s*(Investigaci[oó]n\s*[·:\-—]\s*)?", "", primera).strip()
        gancho = ""
        if guion.is_file():
            gancho = next((x.strip() for x in guion.read_text(encoding="utf-8", errors="replace").splitlines() if x.strip()), "")
        if not (titulo or gancho):
            continue
        tipo = ""                              # el tipo de historia (biblia § 3.1 bis), en la línea «Tipo:» de la investigación
        if inv.is_file():
            m = re.search(r"(?im)^\W*tipo\W*:\W*(raro|tu|tú|engaño|engano|porque)\b", inv.read_text(encoding="utf-8", errors="replace")[:3000])
            tipo = {"tú": "tu", "engano": "engaño"}.get(m.group(1).lower(), m.group(1).lower()) if m else ""
        h = {"nombre": v.name, "titulo": titulo[:160], "gancho": gancho[:200], "tipo": tipo,
             "creado": (vistas.get(v.name) or {}).get("creado") or _creado_de(v)}
        if vistas.get(v.name) != h:
            vistas[v.name], cambio = h, True
    if cambio:
        HISTORIAS.write_text("".join(json.dumps(h, ensure_ascii=False) + "\n" for h in vistas.values()), encoding="utf-8")
    return [h for n, h in vistas.items() if n != excepto]


def _linea_esqueleto(e: dict) -> str:
    """Lo que la carta dice del esqueleto del guion (`"esqueleto"` del encargo; los de antes del 15-12-2026, duelo)."""
    if (e.get("esqueleto") or "duelo") == "duelo":
        return ("**Y es un duelo, sea cual sea el tipo** (el modo duelo, biblia § 3.1 ter: el estrella lo hace "
                "perfecto, el más joven y raro hace lo tonto a propósito, una autoridad se burla; la apuesta antes "
                "del segundo 6, el premio pegado a la obra, tres etapas medidas y lo perfecto falla en grande y se "
                "lleva el premio; la ciencia no se explica en la voz, va en el «Dato real:» de la descripción).")
    return ("**Y lleva el esqueleto del subestimado, sea cual sea el tipo** (los diez golpes de la biblia § 3.1 quater, el de "
            "«parir en la calle», 83,7 % se quedaron a ver: la paradoja que empieza por la palabra que choca, el número en el "
            "mismo formato, la pregunta y la burla con apodo, dos fracasos con su «Y siguen…», la pista dolorosa, «Espera, "
            "¿cómo…?», la explicación en dos frases con una comparación de casa, la prueba con su número y el final injusto "
            "que corta en seco y empalma con el principio). **Nunca más de 6 s sin un golpe nuevo**: con el guion, "
            "`golpes.json`, y `python herramientas/guion.py <vídeo>` tiene que pasar antes y después de locutar.")


def _carta(video: Path, continuar: bool, hasta: int = 8) -> str:
    e = json.loads((video / "encargo.json").read_text(encoding="utf-8"))
    rel = video.relative_to(RAIZ).as_posix()
    lineas = [
        "Eres la fábrica de shorts animados. Nadie va a contestarte: decides tú, con lo que dicen tu skill y la biblia del formato.",
        "",
        f"Tu encargo es el vídeo `{rel}/` (su `encargo.json`): un short de unos {e['duracion_objetivo']} s en {e['idioma_nombre']}"
        f" (`{e['idioma']}`), del nicho «{e['nicho'] or 'libre'}»."
        + ((lambda p: f" **Dura entre {float(e.get('duracion_min') or 55):g} y {e['duracion_max']:g} s**"
                     + (" (más de un minuto: es para monetizar en TikTok, y un segundo menos lo deja fuera)"
                        if 60 < float(e.get("duracion_min") or 55) < 120 else "")
                     + f": el guion, **de {p[0]} a {p[1]} palabras** (apunta a unas {p[2]}; esto manda sobre las cifras "
                     "de la skill y la biblia, que son para 58 s), y `voz.py` lo comprueba.")(palabras_para(e))
           if e.get("duracion_max") else "")
        + (" **Es horizontal (16:9, 1920×1080) y largo, para YouTube**: sigue la sección «Horizontal y largo» de la skill, que"
           " manda sobre lo demás donde no coincidan." if e.get("formato") == "horizontal" else "")
        + ((" **El guion lo trae hecho e investigado el dueño** (`guion-propio.txt`): no investigas ni lo reescribes; la "
            "sección «Guion propio» de la skill manda sobre las puertas 1 y 2.") if e.get("guion_propio") else
           (f" La idea: «{e['idea']}»." if e["idea"] else " No hay idea dada: la historia la eliges tú dentro del nicho."))
        + (f" La fuente de partida: {e['fuente_url']}." if e["fuente_url"] else "")
        + (f" La fuente de partida está en `{rel}/{e['fuente_fichero']}`." if e["fuente_fichero"] else ""),
        "",
        "Carga la skill `short-animado` (`.claude/skills/short-animado/SKILL.md`), léela entera y síguela de principio a fin: "
        "investigar, guion, voz, plan de planos, platós, historia, fotos, sonido, previa, crítica, render final, mezcla y control "
        f"de calidad, hasta dejar el máster en `{rel}/renders/{e['nombre']}.mp4` y tu `{rel}/INFORME.md`."
        + (" **Este vídeo va en modo rápido** (`\"modo\": \"rapido\"` en su encargo): donde la skill y su sección «El modo "
           "rápido» no coincidan, manda esa sección. La velocidad es parte del encargo." if e.get("modo") == "rapido" else ""),
        "",
        "Tienes todos los permisos: lanza los subagentes que te hagan falta (y a la vez cuando no dependan uno de otro), busca y "
        "lee en internet, ejecuta lo que necesites. Lo que cuesta dinero (la voz, las máquinas alquiladas) úsalo con cabeza y "
        "apunta lo gastado. No toques nada fuera de la carpeta de tu vídeo, salvo leer.",
        "",
        "**Todo en primer plano.** Aquí no hay nadie que te despierte: los subagentes se lanzan con `run_in_background: false` "
        "(varios en el mismo mensaje corren a la vez y vuelven todos antes de que sigas) y las órdenes largas, en primer plano con "
        "su `timeout` (hasta 50 minutos). **No termines tu turno «a la espera» de nada**: cuando dejas de llamar herramientas la "
        "sesión se cierra, y lo que quedara en marcha se pierde. Tu turno acaba cuando la puerta que te toca está pasada.",
    ]
    if hasta < 8:
        lineas[4] = ("Carga la skill `short-animado` (`.claude/skills/short-animado/SKILL.md`), léela entera y síguela "
                     f"**solo hasta la puerta {hasta} incluida**. Ahí paras: deja `{rel}/ESTADO.md` al día (lo hecho, lo decidido y que "
                     f"lo siguiente es la puerta {hasta + 1}) y termina. Otra sesión seguirá desde ahí."
                     + ("" if hasta >= 5 or (MOTOR / "API.md").is_file() else
                        " `motor/API.md` todavía no existe (el motor se está terminando): para saber qué podrá hacer, lee "
                        "`motor/ENCARGO.md` (§ «Lo que tiene que saber hacer»: platós, kit de piezas, personajes, cámara, "
                        "efectos, subtítulos) y la cabecera de `motor/src/personaje.js` (expresiones, poses, sombreros y objetos "
                        "de los personajes, por su nombre)."))
    hechas = _historias(excepto=video.name)
    if e.get("guion_propio"):
        lineas += ["", "**Guion propio** (el switch «Usar mi guion tal cual» del panel; el dueño, 13-12-2026). Está en "
                       f"`{rel}/guion-propio.txt` y ya viene investigado. **Puertas 1 y 2: no investigues, no lo reescribas, "
                       "no llames al verificador ni compruebes si la historia se repite.** Haz solo esto:",
                       f"1. `{rel}/guion.txt`: **las mismas palabras, en el mismo orden**, una frase por línea. Quita solo lo que "
                       "no se dice en voz alta: un título, acotaciones (entre corchetes o paréntesis), etiquetas de tramo "
                       "(«GANCHO:»), «Dato real:», la descripción y los hashtags. Las cifras, en letra si vienen en número "
                       "(«8» → «ocho»), para que la voz no las lea a su manera. Nada más.",
                       f"2. `{rel}/investigacion.md` mínimo: `# Investigación · <título corto>`, la línea `Tipo: <raro | tu | "
                       "engaño | porque, el que mejor encaje>`, y «Guion del dueño, ya investigado». Si el texto traía un "
                       "«Dato real» o fuentes, cópialos ahí: van en la descripción.",
                       "3. `guion.md`: el guion con su tramo al lado de cada frase y la cuenta de palabras, sin cambiar nada.",
                       "4. Sigue en la puerta 3. **Sin mínimo ni tope de duración**: dura lo que dure la voz; si `voz.py` "
                       "acelera o frena por su cuenta, déjalo. Las demás puertas (planos, escena, sonido, máster, portada, "
                       "descripción), como siempre, con la imagen del modo duelo si el guion es un duelo."]
    elif hechas and not (video / "investigacion.md").is_file():
        lineas += ["", "**Historias que esta fábrica ya ha contado. No se repite ninguna**: ni la historia, ni su hecho "
                       "central o su mecanismo, ni el objeto del chiste, tampoco contada desde otro lado, con otros personajes o "
                       "en otro idioma. Elige una que no se parezca a ninguna de estas (la puerta 1 lo comprueba):"]
        lineas += [f"- {h['titulo'] or h['nombre']}" + (f" — «{h['gancho']}»" if h.get("gancho") else "") for h in hechas]
        recientes = sorted(hechas, key=lambda h: h.get("creado") or "")[-6:]
        tipos = [h.get("tipo") or "raro" for h in recientes]       # los de antes de la línea «Tipo:» eran todos «raro»
        lineas += ["", "**El tipo de historia se turna** (biblia § 3.1 bis: `raro`, `tu`, `engaño`, `porque`). Los de los "
                       f"últimos vídeos, del más viejo al más nuevo: {', '.join(tipos)}. **Este no puede ser `{tipos[-1]}`**"
                       + (f", y mejor ninguno de los que ya ocupan la mitad ({', '.join(sorted({t for t in tipos if tipos.count(t) * 2 >= len(tipos)}))})"
                          if any(tipos.count(t) * 2 >= len(tipos) for t in tipos) else "")
                       + ". Y es una fábula: el mecanismo real, la historia inventada, sin nombres ni años en la voz "
                         "(biblia § 3.1); si la idea trae su propia estructura, vale como guía, pero el tipo y la fábula mandan."]
    if not e.get("guion_propio"):
        lineas += ["", _linea_esqueleto(e)]
    if continuar:
        lineas += ["", f"Este vídeo ya estaba empezado: lee `{rel}/ESTADO.md` y lo que hay en su carpeta, comprueba qué está hecho "
                       "de verdad y sigue por donde iba. No rehagas lo que ya está bien."]
    return "\n".join(lineas)


def _carta_horizontal(video: Path) -> str:
    """La carta de la copia en 16:9 de un short terminado (herramientas/version.py horizontal; el panel, «Pasar a 16:9»):
    la misma escena, voz y sonido; solo se repasan los encuadres para el ancho."""
    e = json.loads((video / "encargo.json").read_text(encoding="utf-8"))
    rel = video.relative_to(RAIZ).as_posix()
    return "\n".join([
        "Eres la fábrica de shorts animados. Nadie va a contestarte: decides tú.",
        "",
        f"Tu encargo es la **copia en 16:9 (1920×1080)** del vídeo terminado `videos/{e['horizontal_de']}/`, en `{rel}/`: la "
        "misma escena, la misma voz y el mismo sonido, ya copiados y con la escena ya en 1920×1080. El motor reencuadra solo "
        "los encuadres automáticos; tú **repasas los planos para el ancho**. No toques la historia, la voz ni el sonido. "
        "Carga la skill `short-animado` y lee su sección «Una copia en 16:9».",
        "",
        f"1. `python herramientas/fotos.py {rel} --tiempos` y `python herramientas/fotos.py {rel} --planos --nombre todos`: "
        "mira la hoja plano a plano. Busca **lados vacíos o sin terminar** (en vertical no se veían), el sujeto **pequeño o "
        "descentrado**, alguien **cortado**, algo importante en la franja de los subtítulos (del 78 al 92 % de la altura).",
        "2. Arréglalo en su acto (la cámara: `lado`, `plano`, `desplaza`, `focal`, dos personajes enfrentados a los lados) y, "
        "si a un plató le faltan los lados, **complétalo** con piezas del kit o de la librería (`python herramientas/libreria.py "
        "buscar ... --objetos`): ese plató vuelve mejorado a la librería. Comprueba lo tocado con una hoja de su tramo.",
        f"3. `python herramientas/fotos.py {rel} --comprobar`, `python herramientas/manos.py render {rel}`, "
        f"`python herramientas/mezcla.py {rel}` y `python herramientas/hoja.py qa {rel}/renders/{e['nombre']}.mp4` (tiene que pasar).",
        f"4. **La descripción**, la de `original/descripcion.txt` para YouTube normal y Facebook (sección «Una copia en 16:9» "
        f"de la skill), y `python herramientas/hoja.py descripcion {rel}`.",
        "5. Un `INFORME.md` corto: qué planos y platós tocaste y por qué.",
        "",
        "**Todo en primer plano** (`run_in_background: false`). Acabas cuando el máster pasa el control de calidad y la "
        "descripción está comprobada.",
    ])


def _carta_recopilacion(video: Path) -> str:
    """La carta de una recopilación (herramientas/recopilar.py; el panel, «Recopilación»): varios shorts ya hechos, en 16:9,
    encadenados en un vídeo largo con presentación, intermedios y cierre."""
    e = json.loads((video / "encargo.json").read_text(encoding="utf-8"))
    rel = video.relative_to(RAIZ).as_posix()
    sys.path.insert(0, str(RAIZ / "herramientas"))
    import recopilar
    piezas = recopilar.piezas(e)
    lista = []
    for n, (p, pieza) in enumerate(zip(e["partes"], piezas), 1):
        g = VIDEOS / pieza / "guion.txt"
        gancho = next((x.strip() for x in g.read_text(encoding="utf-8").splitlines() if x.strip()), "") if g.is_file() else ""
        lista.append(f"  {n}. `videos/{pieza}/` — «{gancho}»")
    return "\n".join([
        "Eres la fábrica de shorts animados. Nadie va a contestarte: decides tú.",
        "",
        f"Tu encargo es una **recopilación en {e['idioma_nombre']}** (`{e['idioma']}`), en `{rel}/`: estas {len(piezas)} "
        "historias ya terminadas, en 16:9 y en este orden, encadenadas en un vídeo largo para YouTube, con una presentación, "
        "un intermedio antes de cada historia y un cierre:",
        *lista,
        "",
        "No rehagas ninguna historia. Carga la skill `short-animado` y lee su sección «Una recopilación».",
        "",
        "1. Lee de cada una su `guion.txt` y su `renders/descripcion.txt`.",
        f"2. Escribe `{rel}/recopilacion.json` (en {e['idioma_nombre']}; la forma, en la skill): lo que las une, tres títulos, "
        "la descripción, la presentación, los intermedios, el cierre, los hashtags de YouTube y de Facebook y las etiquetas.",
        f"3. `python herramientas/recopilar.py montar {e['nombre']}`: graba las voces de la presentación, los intermedios y el "
        "cierre, los monta con las historias y deja el máster y la descripción (con los capítulos y los créditos).",
        f"4. Mírala: `python herramientas/hoja.py {rel}/renders/{e['nombre']}.mp4 --fps 0.5 -o {rel}/renders/hojas` (los "
        f"intermedios van sin letras encima, nada en negro), `python herramientas/hoja.py qa {rel}/renders/{e['nombre']}.mp4` y "
        f"`python herramientas/hoja.py descripcion {rel}` (tienen que pasar). Si cambias un texto, vuelve a `montar`.",
        "5. **La miniatura**, tres variantes (la sección «La miniatura de un largo» de la skill): fotos limpias de las "
        f"historias con `python herramientas/miniatura.py foto {e['nombre']} --de <historia> --at …`, `{rel}/miniatura.json` y "
        f"`python herramientas/miniatura.py montar {e['nombre']}`; mira `renders/miniaturas-hoja.jpg` (a 168 px se tiene que leer).",
        "6. Un `INFORME.md` corto.",
        "",
        "**Todo en primer plano** (`run_in_background: false`). Acabas cuando el máster y la descripción pasan sus "
        "comprobaciones y están las tres miniaturas.",
    ])


def _carta_version(video: Path) -> str:
    """La carta de una versión en otro idioma (herramientas/version.py, el panel: «Versión en inglés/español»): traducir el
    guion frase por frase, la voz, recolocar los tiempos y renderizar. Nada de investigar, ni platós, ni cámaras nuevas."""
    e = json.loads((video / "encargo.json").read_text(encoding="utf-8"))
    rel = video.relative_to(RAIZ).as_posix()
    o = e["version_de"]
    p = palabras_para(e)
    n_lineas = len([x for x in (video / "original" / "guion.txt").read_text(encoding="utf-8").splitlines() if x.strip()])
    return "\n".join([
        "Eres la fábrica de shorts animados. Nadie va a contestarte: decides tú.",
        "",
        f"Tu encargo es la **versión en {e['idioma_nombre']}** (`{e['idioma']}`) del vídeo terminado `videos/{o}/`, en "
        f"`{rel}/`: la misma imagen, la misma cámara, la misma música y los mismos efectos, con otra voz y otros subtítulos. "
        "Ya están copiados la escena, el sonido, la investigación y el plan de planos; en `original/` tienes el guion, las "
        "palabras de la voz y la descripción del original. No investigues, no cambies la historia y no rehagas platós, "
        "cámaras ni sonido: solo lo que hace falta para el otro idioma. Carga la skill `short-animado` y lee su sección "
        "«Una versión en otro idioma».",
        "",
        "1. **El guion** (`" + rel + "/guion.txt`): la traducción adaptada de `original/guion.txt` a " + e["idioma_nombre"] + ", "
        f"**con exactamente {n_lineas} líneas, una por cada línea del original y en el mismo orden**: cada línea es la frase de "
        "sus planos, y los tiempos se recolocan por línea. Adaptada, no literal (escrita como la diría un narrador nativo), "
        "pero diciendo lo mismo, con el mismo objeto del chiste, las mismas cifras (en letra) y las dos líneas de la "
        f"autoridad entre comillas. Entre **{p[0]} y {p[1]} palabras** (apunta a unas {p[2]}); el vídeo dura entre "
        f"{float(e.get('duracion_min') or 55):g} y {float(e.get('duracion_max') or 59.5):g} s. Nada que no esté en "
        "`investigacion.md`.",
        f"2. **La voz**: `python herramientas/voz.py {rel} --idioma {e['idioma']}`. Si sale con 3 (sobran palabras) o con 4 "
        "(faltan), cambia palabras dentro de las líneas, nunca el número de líneas, y otra vez.",
        f"3. **Los tiempos**: `python herramientas/version.py tiempos {e['nombre']}` y "
        f"`python herramientas/fotos.py {rel} --tiempos`.",
        f"4. **Mirarla**: `python herramientas/fotos.py {rel} --planos --nombre todos` y su hoja: cada plano tiene que seguir "
        "enseñando lo que dice su frase. Si uno se ha quedado corto o una acción cae en mal sitio, lo corriges tú en su acto, "
        f"con un `'pN'` de la voz nueva. Después `python herramientas/fotos.py {rel} --comprobar`.",
        f"5. **Render, mezcla y control de calidad**: `python herramientas/manos.py render {rel}`, "
        f"`python herramientas/mezcla.py {rel}` y `python herramientas/hoja.py qa {rel}/renders/{e['nombre']}.mp4` (tiene que "
        "pasar). Sin crítico.",
        "6. **La descripción**, como en la puerta 8 de la skill, en " + e["idioma_nombre"] + " (títulos con `yt-package`, "
        "SEO y etiquetas con `yt-seo`, hashtags de cada plataforma), y `python herramientas/hoja.py descripcion " + rel + "`.",
        "7. Un `INFORME.md` corto: cuántas tomas de voz, qué tuviste que reajustar y por qué.",
        "",
        "**Todo en primer plano** (`run_in_background: false`, las órdenes largas con su `timeout`). No termines tu turno «a "
        "la espera» de nada: acabas cuando el máster pasa el control de calidad y la descripción está comprobada.",
    ])


def _carta_cambio(video: Path, cambio: str) -> str:
    """La carta de una sesión que aplica a un vídeo ya terminado un cambio que pide quien lo encargó (el panel, «Feedback»).
    Lo que manda: tocar lo mínimo y reutilizar todo lo demás, para que salga rápido y barato."""
    e = json.loads((video / "encargo.json").read_text(encoding="utf-8"))
    rel = video.relative_to(RAIZ).as_posix()
    return "\n".join([
        "Eres la fábrica de shorts animados. Nadie va a contestarte: decides tú.",
        "",
        f"El vídeo `{rel}/` ya está TERMINADO (su máster es `{rel}/renders/{e['nombre']}.mp4`). Quien lo encargó lo ha visto y pide "
        "este cambio:",
        "",
        "<cambio>",
        cambio.strip(),
        "</cambio>",
        "",
        "Tu trabajo es aplicar ese cambio, y solo ese, tocando lo mínimo y aprovechando todo lo que ya está hecho. Carga la skill "
        f"`short-animado` (para saber cómo se toca cada cosa), lee `{rel}/ESTADO.md`, `{rel}/INFORME.md` y `{rel}/planos.md`, y elige "
        "el arreglo más pequeño que lo cumple:",
        "",
        "- **De imagen** (un plano, un personaje, un cartel, un color, la cámara): toca solo el acto, el plató o la pieza que "
        "cambia; compruébalo con una tanda de fotos de ese tramo (`herramientas/fotos.py`); pasa la puerta (`--comprobar`) y "
        "renderiza el vídeo final (`herramientas/manos.py render`). Sin previa y sin críticos.",
        "- **De sonido** (la música, un efecto, los volúmenes): toca `sonido.json` y vuelve a mezclar (`herramientas/mezcla.py`). "
        "Si la imagen no cambia no hay que renderizar: la mezcla se hace sobre el `renders/render.mp4` que ya existe.",
        "- **De guion o de voz**: cambia del guion lo justo, vuelve a locutar (`herramientas/voz.py`) y ajusta solo los planos "
        "cuyas palabras se hayan movido; después, render y mezcla.",
        "- Si pide algo que obliga a rehacer una parte grande, hazlo, pero reutiliza todo lo que siga valiendo (platós, reparto, "
        "sonido, planos que no cambian).",
        "",
        "No rehagas nada que no haga falta: ni la investigación, ni los platós que no cambian, ni previas, ni las tres críticas. "
        f"Lo que el vídeo afirma tiene que seguir siendo verdad (`{rel}/investigacion.md`), y el vídeo sigue durando entre "
        f"{float(e.get('duracion_min') or 55):g} y {e.get('duracion_max') or 59.5:g} s. Si el cambio que piden no se puede hacer o estropearía el vídeo, haz lo más "
        "parecido que sí funcione y dilo en el informe.",
        "",
        f"Al acabar: el control de calidad (`herramientas/hoja.py qa`) sobre el máster nuevo, que queda en el mismo sitio "
        f"(`{rel}/renders/{e['nombre']}.mp4`); `renders/descripcion.txt` al día si el cambio lo pide; en `{rel}/INFORME.md`, una "
        "sección «Cambio pedido» con lo que se pidió y lo que has tocado; y `python herramientas/manos.py limpiar`.",
        "",
        "Tienes todos los permisos. **Todo en primer plano**: los subagentes, con `run_in_background: false`; las órdenes "
        "largas, con su `timeout`. No termines tu turno «a la espera» de nada: cuando dejas de llamar herramientas la sesión se "
        "cierra. Tu turno acaba cuando el máster nuevo está hecho.",
    ])


def _mata(p: subprocess.Popen) -> None:
    """El CLI y todo lo que tenga lanzado (en Windows, kill() solo mata al padre y sus órdenes se quedan vivas)."""
    if os.name == "nt":
        subprocess.run(["taskkill", "/PID", str(p.pid), "/T", "/F"], capture_output=True)
    else:
        p.kill()


def _corta(texto: str, n: int) -> str:
    """Corta por una palabra entera y lo marca con «…», para que no se lea como una frase acabada."""
    if len(texto) <= n:
        return texto
    return texto[:n].rsplit(" ", 1)[0].rstrip(" ,;:·-") + "…"


def _resume(evento: dict) -> str | None:
    """Una línea legible de un evento del CLI, para progreso.log."""
    t = evento.get("type")
    if t == "assistant":
        trozos = []
        for c in (evento.get("message") or {}).get("content") or []:
            if c.get("type") == "text" and c.get("text", "").strip():
                trozos.append(_corta(c["text"].strip().replace("\n", " "), 260))
            elif c.get("type") == "tool_use":
                i = c.get("input") or {}
                detalle = i.get("command") or i.get("file_path") or i.get("description") or i.get("query") or i.get("url") or i.get("skill") or ""
                trozos.append(f"[{c.get('name')}] {str(detalle).replace(chr(10), ' ')[:200]}")
        quien = "  └ " if evento.get("parent_tool_use_id") else ""
        return quien + " · ".join(trozos) if trozos else None
    if t == "result":
        return (f"== fin: {evento.get('subtype')} · {evento.get('num_turns')} turnos · {round((evento.get('duration_ms') or 0) / 60000, 1)} min "
                f"(lo que cuesta de cupo: python herramientas/cupo.py coste) ==")
    return None


class _Limites:
    """Lo que el CLI va diciendo de los límites de la cuenta mientras trabaja (sus `rate_limit_event`): cuánto lleva gastado
    de cada ventana (`five_hour`, `seven_day`, la de un modelo), a qué hora se reinicia y si ya ha rechazado una petición."""

    def __init__(self) -> None:
        self.ventanas: dict[str, dict] = {}
        self.rechazo: dict | None = None

    def mira(self, info: dict) -> None:
        for tipo, v in (info.get("unifiedWindows") or {}).items():
            if isinstance(v, dict):
                self.ventanas[str(tipo)] = {"uso": v.get("utilization"), "reinicio": cupo._instante(v.get("resetsAt")),
                                            "estado": str(v.get("status") or "")}
        tipo, estado = str(info.get("rateLimitType") or ""), str(info.get("status") or "")
        if tipo:
            v = self.ventanas.setdefault(tipo, {})
            if info.get("utilization") is not None:
                v["uso"] = info.get("utilization")
            if info.get("resetsAt"):
                v["reinicio"] = cupo._instante(info.get("resetsAt"))
            v["estado"] = estado or v.get("estado") or ""
        # un rechazo de verdad: si la cuenta sigue con uso extra de pago, no está parada
        if estado and not estado.startswith("allowed") and not info.get("isUsingOverage") and info.get("overageStatus") != "allowed":
            self.rechazo = {"tipo": tipo, "reinicio": cupo._instante(info.get("resetsAt")), "visto": time.time()}

    def llena(self) -> dict | None:
        """La ventana que el CLI da por agotada (ha rechazado una petición, o va al 100 %); si son varias, la que más
        tarda en volver."""
        paradas = [{"tipo": t, "reinicio": v.get("reinicio")} for t, v in self.ventanas.items()
                   if (v.get("estado") and not str(v["estado"]).startswith("allowed"))
                   or (isinstance(v.get("uso"), (int, float)) and v["uso"] >= 0.995)]
        if self.rechazo:
            paradas.append(self.rechazo)
        return max(paradas, key=lambda x: x.get("reinicio") or 0) if paradas else None


def _nombre_limite(tipo: str, modelo: str = "") -> str:
    if tipo in ("five_hour", "session"):
        return "el límite de 5 horas"
    if tipo in ("seven_day", "weekly_all"):
        return "el límite semanal"
    if tipo == "tope":
        return "tu tope de cupo"
    quien = modelo or (tipo[len("seven_day_"):] if tipo.startswith("seven_day_") else "")
    if quien in ("opus", "sonnet", "fable", "haiku"):
        return f"el límite semanal de {quien.capitalize()}"
    return "el límite semanal" if tipo.startswith("seven_day") or tipo == "weekly_scoped" else "un límite de uso"


def _ha_llegado(tipo: str, modelo: str = "") -> str:
    """«La cuenta ha llegado al límite de 5 horas de Claude» (con «al», no «a el»: así salió la primera espera de verdad)."""
    que = _nombre_limite(tipo, modelo)
    return ("La cuenta ha llegado " + ("al " + que[3:] if que.startswith("el ") else "a " + que)
            + (" de Claude" if que in ("el límite de 5 horas", "el límite semanal", "un límite de uso") else ""))


def _corte(resultado: str, hubo_final: bool, con_error: bool, limites: _Limites, cuenta: Path | None, modelo: str,
           tope: float) -> dict | None:
    """Si la sesión paró porque la cuenta no puede seguir (un límite de Claude, o el tope de cupo del dueño): qué límite y
    cuándo vuelve, {tipo, hasta, motivo}; `hasta` es None si no se sabe la hora. None si paró por otra cosa.

    Tres señales, de más a menos fiable: el CLI rechazó una petición por un límite (y dice a qué hora se reinicia); el
    texto con el que acabó es el de un límite (una línea corta, o un error: el resumen largo de un trabajo que nombra un
    «límite» no cuenta); o murió sin decir nada. En las dos últimas la hora sale de la ventana que va al 100 %, o de
    preguntar el uso de la cuenta."""
    por_tope = "tope de cupo" in resultado
    dicho = bool(SIN_CUPO.search(resultado)) and (con_error or len(resultado) < 200)
    if not (limites.rechazo or dicho or por_tope or not hubo_final):
        return None
    parada = None if por_tope else limites.llena()
    if not parada:
        d = cupo.leer(cuenta)
        b = cupo.bloqueo(d, modelo, tope) if d.get("disponible") else None
        if b:
            parada = {"tipo": "tope" if b["por"] == "tope" else str(b.get("tipo") or ""), "reinicio": b.get("reinicio"),
                      "modelo": b.get("modelo") or ""}
    if not parada:
        # lo dice el texto, o el CLI murió sin decir nada, pero ninguna ventana aparece llena: el servicio saturado, la red…
        dijo = _corta(resultado.replace("\n", " ").strip(), 90) or "sin respuesta"
        return {"tipo": "", "hasta": None, "motivo": f"Claude no responde ahora ({dijo})"}
    return {"tipo": parada["tipo"], "hasta": parada.get("reinicio"),
            "motivo": _ha_llegado(parada["tipo"], parada.get("modelo") or "")}


def _apunta_progreso(video: Path, linea: str) -> None:
    print(f"[{datetime.now():%H:%M:%S}] {video.name}: {linea}", flush=True)
    try:
        with (video / "progreso.log").open("a", encoding="utf-8") as f:
            f.write(f"{datetime.now():%H:%M:%S} {linea}\n")
    except OSError:
        pass


def _apaga_maquinas(nombre: str) -> None:
    """Ninguna máquina alquilada se queda viva detrás de una sesión: la de guardia de este vídeo (la que pinta sus fotos) y
    las guardadas."""
    if os.environ.get("FABRICA_SIN_MAQUINAS") == "1":            # las pruebas: nada que apagar, y no se toca la cuenta
        return
    subprocess.run([sys.executable, str(RAIZ / "herramientas" / "manos.py"), "guardia-fin", nombre], cwd=RAIZ)
    subprocess.run([sys.executable, str(RAIZ / "herramientas" / "manos.py"), "limpiar"], cwd=RAIZ)


def _espera(video: Path, corte: dict, cuenta: Path | None, modelo: str, tope: float, conversacion: str | None,
            sin_hora: int) -> None:
    """El vídeo, en espera hasta que vuelva el uso de Claude. Antes apaga sus máquinas alquiladas (no se paga una tarjeta
    para esperar horas); deja `espera.json` en su carpeta (lo lee el panel: por qué y hasta cuándo) y duerme. Sigue antes
    de hora si alguien borra ese fichero («Reintentar ahora», en el panel) o si el uso de la cuenta ya se ha reiniciado.
    Sin hora sabida (el servicio saturado, la red caída) prueba a los 10 minutos, luego a los 20, y así hasta 30."""
    _apaga_maquinas(video.name)
    ahora = time.time()
    hasta = corte.get("hasta")
    sabida = bool(isinstance(hasta, (int, float)) and hasta > ahora - 300)
    hasta = (max(float(hasta), ahora) + MARGEN_ESPERA) if sabida else ahora + min(1800.0, float(os.environ.get("FABRICA_ESPERA_SIN_HORA", "600")) * max(1, sin_hora))
    ficha = {"desde": ahora, "hasta": hasta, "tipo": corte.get("tipo") or "", "motivo": corte.get("motivo") or "",
             "hora_sabida": sabida, "conversacion": conversacion, "modelo": modelo, "pid": os.getpid()}
    f = video / ESPERA
    f.write_text(json.dumps(ficha, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    cuando = datetime.fromtimestamp(hasta).strftime("%H:%M" if hasta - ahora < 20 * 3600 else "%d-%m a las %H:%M")
    _apunta_progreso(video, f"⏸ en espera: {ficha['motivo']}. Sigue solo a las {cuando}"
                            + ("" if sabida else " (no se sabe cuándo vuelve: entonces se prueba otra vez)"))
    mirado = ahora
    while time.time() < hasta:
        time.sleep(max(0.2, min(PASO_ESPERA, hasta - time.time())))
        if not f.exists():                               # lo ha borrado el panel: «Reintentar ahora»
            break
        if sabida and time.time() - mirado > 900:        # cada cuarto de hora: ¿ha vuelto ya el uso? (otro plan, un reinicio)
            mirado = time.time()
            d = cupo.leer(cuenta)
            if d.get("disponible") and not cupo.bloqueo(d, modelo, tope, lleno=90):
                break
    f.unlink(missing_ok=True)
    _apunta_progreso(video, "▶ vuelve de la espera")


def producir() -> int:
    nombre = _slug(sys.argv[2])
    video = VIDEOS / nombre
    if not (video / "encargo.json").exists():
        sys.exit(f"no existe {video}: antes, `python fabrica.py nuevo {nombre} ...`")
    e_modelo = json.loads((video / "encargo.json").read_text(encoding="utf-8")).get("modelo")
    modelo = _arg("--modelo", e_modelo or MODELO) or MODELO
    if e_modelo and modelo != e_modelo:
        print(f"    ojo: el encargo es de {e_modelo} y esta sesión va con {modelo}", flush=True)
    esfuerzo = _arg("--esfuerzo", os.environ.get("FABRICA_ESFUERZO", "medium"))   # medium (el dueño, 05-12-2026: más rápido)
    max_s = int(float(_arg("--max-min", "300") or 300) * 60)
    hasta = int(_arg("--hasta", "8") or 8)
    if hasta >= 5 and not (video / "escena" / "index.html").is_file() and not _monta_escena(video):
        sys.exit(f"falta la plantilla del motor ({MOTOR / 'plantilla'}): sin ella solo se puede producir --hasta 4")
    master = video / "renders" / f"{nombre}.mp4"
    libro = video / "sesiones.jsonl"
    rc = 1
    cuentas = _cuentas()
    # --cambio <fichero>: aplicar a un vídeo terminado el cambio que pide el dueño (una sola sesión, con su carta)
    cambio = ""
    if _arg("--cambio"):
        try:
            cambio = Path(_arg("--cambio") or "").read_text(encoding="utf-8").strip()
        except OSError:
            cambio = ""
    i_cuenta, retomar, intento = 0, _arg("--retomar"), 0
    cortada_fuera = bool(retomar)
    max_sesiones = int(_arg("--max-sesiones", "5") or 5)
    tope = float(_arg("--tope-cupo", _arg("--tope-fable", "0")) or 0)
    # Las cuentas que han llegado a un límite: qué límite, cuándo vuelve y la conversación que dejó a medias. Cuando no queda
    # ninguna con la que seguir, el vídeo no se da por fallado: espera a la que vuelve antes y sigue con ella.
    paradas: dict[int, dict] = {}
    esperas = sin_hora = 0
    tras_espera = False
    (video / ESPERA).unlink(missing_ok=True)             # una espera vieja (quien esperaba murió): ya estamos aquí
    while intento < max_sesiones:
        if i_cuenta >= len(cuentas):
            if not paradas or esperas >= MAX_ESPERAS or sin_hora >= MAX_SIN_HORA:
                break
            i_cuenta = min(paradas, key=lambda i: paradas[i]["corte"].get("hasta") or 0)
            parada = paradas[i_cuenta]
            paradas.clear()
            esperas += 1
            sin_hora = 0 if parada["corte"].get("hasta") else sin_hora + 1
            _espera(video, parada["corte"], cuentas[i_cuenta], modelo, tope, parada["conversacion"], sin_hora)
            retomar, tras_espera = parada["conversacion"], True
            continue
        cuenta = cuentas[i_cuenta]
        if not tras_espera:
            # antes de lanzar: ¿puede trabajar esta cuenta ahora? (una ventana llena, o el tope del dueño). Al volver de una
            # espera no se pregunta: se prueba, y si el límite sigue ahí lo dirá el CLI con su hora
            lectura = cupo.leer(cuenta)
            b = cupo.bloqueo(lectura, modelo, tope) if lectura.get("disponible") else None
            if b:
                quien = cuenta.name if cuenta else "del CLI"
                tipo = "tope" if b["por"] == "tope" else str(b.get("tipo") or "")
                que = _nombre_limite(tipo, b.get("modelo") or "")
                if tipo == "tope":
                    print(f"    la cuenta {quien} va por el {b['pct']:g} % de su cupo y el tope es {tope:g} %: no se lanza con ella",
                          flush=True)
                else:
                    print(f"    la cuenta {quien} tiene lleno {que} de Claude: no se lanza con ella", flush=True)
                paradas[i_cuenta] = {"conversacion": retomar, "corte": {
                    "tipo": tipo, "hasta": b.get("reinicio"), "motivo": _ha_llegado(tipo, b.get("modelo") or "")}}
                i_cuenta, retomar = i_cuenta + 1, None
                continue
        intento += 1
        retomada = bool(retomar)
        continuar = bool(list(video.glob("sesion-*.jsonl"))) or (video / "ESTADO.md").exists()
        n = len(list(video.glob("sesion-*.jsonl"))) + 1
        registro = video / f"sesion-{n}.jsonl"
        cmd = _claude() + ["-p", "--model", modelo, "--dangerously-skip-permissions", "--output-format", "stream-json", "--verbose"]
        if esfuerzo:
            cmd += ["--effort", esfuerzo]
        if retomar:
            cmd += ["--resume", retomar]        # la misma conversación: no se vuelve a leer todo
        print(f"[{datetime.now():%H:%M:%S}] {nombre}: sesión {n} con {modelo}"
              f" · cuenta {cuenta.name if cuenta else 'la del CLI'}{' · retoma la anterior' if retomar else ' · continúa' if continuar else ''}", flush=True)
        t0 = time.time()
        antes = cupo.apunta(cuenta, f"{nombre} · sesión {n} · empieza")
        final: dict = {}
        limites = _Limites()
        with registro.open("w", encoding="utf-8") as crudo, (video / "progreso.log").open("a", encoding="utf-8") as progreso:
            progreso.write(f"\n===== sesión {n} · {datetime.now():%Y-%m-%d %H:%M:%S} · {modelo} =====\n")
            p = subprocess.Popen(cmd, cwd=RAIZ, env=_entorno(cuenta, modelo), stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                 stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
            assert p.stdin and p.stdout
            if retomar and tras_espera:
                p.stdin.write("Tu sesión se paró porque la cuenta llegó a un límite de uso de Claude, y ya ha vuelto. Lo que "
                              "estuviera en marcha en ese momento (una orden, un subagente, un render) se perdió sin terminar, y la "
                              "máquina alquilada del vídeo se apagó mientras tanto (la próxima foto pide otra sola). Mira en la "
                              "carpeta del vídeo qué quedó hecho de verdad, pon `ESTADO.md` al día y sigue hasta pasar la puerta "
                              f"{hasta}, todo en primer plano (`run_in_background: false`). No rehagas lo que ya está bien.")
            elif retomar and cortada_fuera:
                cortada_fuera = False
                p.stdin.write(f"Tu sesión se cortó desde fuera (se cerró el proceso que la lanzó) a mitad de lo que hacías: lo que "
                              "estuviera en marcha (una orden, un subagente, un render) se perdió sin terminar. Lo primero, "
                              "`python herramientas/manos.py limpiar` (una máquina que alquilaste puede seguir viva y cobrando). "
                              "Luego mira en la carpeta del vídeo qué quedó hecho de verdad, pon `ESTADO.md` al día y sigue hasta pasar la puerta "
                              f"{hasta}, todo en primer plano (`run_in_background: false`). No rehagas lo que ya está bien.")
            elif retomar:
                p.stdin.write(f"No has terminado: la puerta {hasta} de tu encargo no está pasada (falta lo que deja en la carpeta del "
                              "vídeo). Lo que tuvieras en segundo plano se perdió al cerrar tu turno. Sigue desde donde lo dejaste, todo "
                              "en primer plano (`run_in_background: false`), y no termines hasta pasarla.")
            elif cambio:
                p.stdin.write(_carta_cambio(video, cambio))
            elif (enc := json.loads((video / "encargo.json").read_text(encoding="utf-8"))).get("tipo") == "recopilacion" \
                    and not (video / "renders" / f"{nombre}.mp4").exists():
                p.stdin.write(_carta_recopilacion(video))
            elif enc.get("horizontal_de") and not (video / "renders" / f"{nombre}.mp4").exists():
                p.stdin.write(_carta_horizontal(video))
            elif enc.get("version_de") and not (video / "renders" / f"{nombre}.mp4").exists():
                p.stdin.write(_carta_version(video))
            else:
                p.stdin.write(_carta(video, continuar, hasta))
            p.stdin.close()
            tras_espera = False
            sesion_id = None
            ultima_linea = [time.time()]
            callado = [False]

            def vigila_el_silencio(p=p, limites=limites, ultima_linea=ultima_linea, callado=callado) -> None:
                # Rechazado por un límite, el CLI puede no acabar y quedarse esperando él solo: el vídeo parecería atascado,
                # con su máquina alquilada encendida. Si lleva un rato callado desde el rechazo, se corta: la espera la
                # lleva la fábrica (y si sigue trabajando, con uso extra por ejemplo, no se toca)
                while p.poll() is None:
                    time.sleep(min(5.0, max(0.2, SILENCIO_TRAS_RECHAZO / 4)))
                    r = limites.rechazo
                    if r and time.time() - max(float(r.get("visto") or 0), ultima_linea[0]) > SILENCIO_TRAS_RECHAZO:
                        callado[0] = True
                        _mata(p)
                        return

            threading.Thread(target=vigila_el_silencio, daemon=True).start()
            mirado = ultima_buena = time.time()
            for linea in p.stdout:
                ultima_linea[0] = time.time()
                crudo.write(linea)
                crudo.flush()
                try:
                    ev = json.loads(linea)
                except ValueError:
                    continue
                r = _resume(ev)
                if r:
                    progreso.write(f"{datetime.now():%H:%M:%S} {r}\n")
                    progreso.flush()
                if ev.get("type") == "system" and ev.get("subtype") == "init":
                    sesion_id = ev.get("session_id")
                if ev.get("type") == "result":
                    final = ev
                if ev.get("type") == "rate_limit_event":
                    limites.mira(ev.get("rate_limit_info") or {})
                if time.time() - t0 > max_s:
                    _mata(p)
                    final = {"subtype": "cortado", "is_error": True, "result": f"cortado a los {max_s // 60} min"}
                    break
                # cada 5 min (con varios vídeos a la vez, cada 2 min el endpoint de uso contestaba 429); una lectura que
                # falla no corta nada, pero si se pasa 20 min sin ninguna buena se apunta, porque el tope está ciego
                if tope and time.time() - mirado > 300:
                    mirado = time.time()
                    va, _, cual = cupo.del_modelo(cupo.leer(cuenta), modelo)
                    if isinstance(va, (int, float)):
                        ultima_buena = time.time()
                        if va >= tope:
                            _mata(p)
                            final = {"subtype": "cortado", "is_error": True,
                                     "result": f"cortado por el tope de cupo: la cuenta llegó al {va:g} % de su cupo ({cual}; tope {tope:g} %)"}
                            break
                    elif time.time() - ultima_buena > 1200:
                        progreso.write(f"{datetime.now():%H:%M:%S} ⚠ el tope de cupo no puede leer la cuenta desde hace "
                                       f"{(time.time() - ultima_buena) / 60:.0f} min\n")
                        progreso.flush()
            p.wait()
            if callado[0] and not final:
                final = {"subtype": "cortado", "is_error": True,
                         "result": "cortado: usage limit de Claude (rechazó una petición y se quedó esperando)"}
        despues = cupo.apunta(cuenta, f"{nombre} · sesión {n} · acaba")
        c_antes, _, cual = cupo.del_modelo(antes, modelo)
        c_despues = cupo.del_modelo(despues, modelo)[0]
        # Lo que gastó ESTA sesión. Una que retoma la conversación de otra (`--resume`) dice al cerrar lo acumulado en toda
        # la conversación: se le quita lo que ya llevaban las anteriores (si no, un vídeo reanudado sale por el doble)
        acumulado = final.get("total_cost_usd")
        propio = acumulado
        if retomada and acumulado and sesion_id and libro.exists():
            llevaba = 0.0          # (se llamaba `antes`, como la lectura del cupo: una sesión retomada moría aquí abajo)
            for linea in libro.read_text(encoding="utf-8").splitlines():
                try:
                    x = json.loads(linea)
                except ValueError:
                    continue
                if x.get("conversacion") == sesion_id:
                    llevaba = max(llevaba, float(x.get("coste_api_acumulado") or x.get("coste_api_usd") or 0))
            if 0 < llevaba <= acumulado * 1.02:
                propio = max(0.0, acumulado - llevaba)
        fila = {"sesion": n, "cuenta": (cuenta.resolve().name if cuenta else cupo._carpeta(None).resolve().name), "modelo": modelo,
                "esfuerzo": esfuerzo, "minutos": round((time.time() - t0) / 60, 1), "cupo": cual, "cupo_antes": c_antes,
                "cupo_despues": c_despues, "fable_antes": antes.get("fable"), "fable_despues": despues.get("fable"),
                "turnos": final.get("num_turns"), "coste_api_usd": propio, "coste_api_acumulado": acumulado,
                "conversacion": sesion_id, "fin": final.get("subtype"),
                "error": bool(final.get("is_error")), "resultado": str(final.get("result") or "")[:400]}
        with libro.open("a", encoding="utf-8") as f:
            f.write(json.dumps(fila, ensure_ascii=False) + "\n")
        print(f"[{datetime.now():%H:%M:%S}] {nombre}: sesión {n} acabó ({fila['fin']}) en {fila['minutos']} min, {fila['turnos']} turnos"
              f" · máster {'sí' if master.exists() else 'NO'}", flush=True)
        if _hito(video, hasta):
            rc = 0
            break
        corte = _corte(str(final.get("result") or ""), bool(final), bool(final.get("is_error")), limites, cuenta, modelo, tope)
        if corte:
            # (la siguiente cuenta, si la hay, es otra carpeta de la rotación; con --cuenta no hay siguiente: el vídeo espera)
            print(f"    esta cuenta no puede seguir ({corte['motivo']}): "
                  + ("pruebo la siguiente" if i_cuenta + 1 < len(cuentas) else "el vídeo se queda en espera"), flush=True)
            paradas[i_cuenta] = {"corte": corte, "conversacion": sesion_id}
            i_cuenta, retomar = i_cuenta + 1, None
            intento -= 1                                 # parar por un límite no gasta un intento: no ha fallado el vídeo
            continue
        # acabó su turno sin pasar la puerta (casi siempre, «a la espera» de algo): se le dice y sigue en la misma conversación
        print(f"    acabó sin pasar la puerta {hasta}: «{fila['resultado'][:140]}». Se retoma", flush=True)
        retomar = sesion_id if not fila["error"] else None
    (video / ESPERA).unlink(missing_ok=True)
    _apaga_maquinas(nombre)
    if rc == 0 and master.exists():
        # el número y la copia en publicar/ (herramientas/publicar.py), y sus platós y objetos a la librería de la fábrica
        # (herramientas/libreria.py: los nuevos, y los que vinieron de ella y se mejoraron, como versión nueva)
        for herramienta in ("publicar.py", "libreria.py"):
            args = [sys.executable, str(RAIZ / "herramientas" / herramienta)] + (["guardar"] if herramienta == "libreria.py" else []) + [nombre]
            r = subprocess.run(args, cwd=RAIZ, capture_output=True, text=True, encoding="utf-8", errors="replace")
            print(f"    {herramienta[:-3]}: {(r.stdout or r.stderr).strip()[-300:]}", flush=True)
    return rc


# --- estado y seguir ---

def estado() -> int:
    if not VIDEOS.is_dir():
        print("no hay vídeos todavía")
        return 0
    costes = cupo.coste()
    for video in sorted(p for p in VIDEOS.iterdir() if (p / "encargo.json").exists()):
        e = json.loads((video / "encargo.json").read_text(encoding="utf-8"))
        hitos = [("investigación", "investigacion.md"), ("guion", "guion.txt"), ("voz", "voz/voz.wav"), ("planos", "planos.md"),
                 ("escena", "escena/reparto.js"), ("sonido", "audio/mezcla.wav"), ("previa", "renders/previa.mp4"),
                 ("render", "renders/render.mp4"),
                 ("máster", f"renders/{video.name}.mp4"), ("informe", "INFORME.md")]
        hechos = [n for n, f in hitos if (video / f).exists()]
        minutos = 0.0
        if (video / "sesiones.jsonl").exists():
            for linea in (video / "sesiones.jsonl").read_text(encoding="utf-8").splitlines():
                minutos += float(json.loads(linea).get("minutos") or 0)
        c = costes["videos"].get(video.name)
        print(f"{video.name:34} {e['idioma']:6} {MODELOS.get(e.get('modelo') or MODELO, e.get('modelo')):9} "
              f"{e['nicho'][:18]:18} llega a: {hechos[-1] if hechos else 'nada':13} "
              f"· {minutos:.0f} min de agente"
              + (f" · {cupo.texto_puntos(c)} = {c['usd']:.2f} $" if c else " · cupo sin medir"))
    return 0


def seguir() -> int:
    f = VIDEOS / _slug(sys.argv[2]) / "progreso.log"
    if not f.exists():
        sys.exit(f"no hay {f}")
    print("\n".join(f.read_text(encoding="utf-8", errors="replace").splitlines()[-int(_arg("-n", "40") or 40):]))
    return 0


def lanzar() -> int:
    nombre = _slug(sys.argv[2])
    video = VIDEOS / nombre
    if not (video / "encargo.json").exists():
        sys.exit(f"no existe {video}")
    log = video / "orquestador.log"
    args = [sys.executable, str(RAIZ / "fabrica.py"), "producir", nombre, *sys.argv[3:]]
    if os.name == "nt":
        # Por WMI: el proceso nace de su servicio, fuera del árbol y del «job» de quien lo lanza, que al cerrarse mata a sus
        # hijos (también a los lanzados con DETACHED_PROCESS). Hereda el entorno del usuario del registro, no el de aquí.
        # Por eso lo que pone windows/arrancar.ps1 (el render en esta máquina, la GPU de Chrome, el bash de Git, el Python del
        # entorno) viaja escrito en la propia línea: sin ello la producción renderizaría por software o pediría vast.ai.
        propias = "".join(f'set "{k}={v}"&& ' for k, v in sorted(os.environ.items())
                          if k.startswith(("MANOS_", "PRODUCER_", "FABRICA_", "NOCTURNO_", "HYPERFRAMES_"))
                          or k == "CLAUDE_CODE_GIT_BASH_PATH")
        if os.environ.get("FABRICA_PATH_EXTRA"):
            propias += f'set "PATH={os.environ["FABRICA_PATH_EXTRA"]};%PATH%"&& '
        linea = f'cmd.exe /c "set PYTHONUTF8=1&& {propias}{subprocess.list2cmdline(args)} >> "{log}" 2>&1"'
        env = {**os.environ, "FABRICA_LINEA": linea, "FABRICA_DIR": str(RAIZ)}
        r = subprocess.run(["powershell", "-NoProfile", "-Command",
                            "$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments "
                            "@{CommandLine=$env:FABRICA_LINEA; CurrentDirectory=$env:FABRICA_DIR}; "
                            "Write-Output \"$($r.ReturnValue) $($r.ProcessId)\""],
                           env=env, capture_output=True, text=True)
        rc, _, pid = (r.stdout.strip() + "  ").partition(" ")
        if rc.strip() != "0":
            sys.exit(f"no se pudo lanzar: {r.stdout.strip()} {r.stderr.strip()[-300:]}")
    else:
        with log.open("a", encoding="utf-8") as salida:
            pid = str(subprocess.Popen(args, stdin=subprocess.DEVNULL, stdout=salida, stderr=subprocess.STDOUT, cwd=RAIZ,
                                       env={**os.environ, "PYTHONUTF8": "1"}, start_new_session=True).pid)
    print(f"{nombre}: lanzado suelto (proceso {pid.strip()}); su salida, en {log}")
    return 0


def horizontal() -> int:
    """Crea la copia en 16:9 de un short terminado (herramientas/version.py horizontal); se produce con producir/lanzar."""
    sys.path.insert(0, str(RAIZ / "herramientas"))
    import version as ver
    try:
        v = ver.crear_horizontal(_slug(sys.argv[2]))
    except ver.Falla as e:
        sys.exit(f"✗ {e}")
    print(f"{v.name}\n  lo siguiente: python fabrica.py producir {v.name}")
    return 0


def recopilacion() -> int:
    """Crea una recopilación con 3 o 4 shorts terminados (herramientas/recopilar.py crear) y dice qué les falta (su versión
    en el idioma y su copia en 16:9), que se hacen antes; después se produce con producir/lanzar."""
    sys.path.insert(0, str(RAIZ / "herramientas"))
    import recopilar
    partes = [_slug(x) for x in sys.argv[2:] if not x.startswith("--") and x != _arg("--idioma")]
    try:
        v = recopilar.crear(partes, _arg("--idioma") or "en")
    except recopilar.Falla as e:
        sys.exit(f"✗ {e}")
    print(v.name)
    for x in recopilar.faltan(json.loads((v / "encargo.json").read_text(encoding="utf-8"))):
        print(f"  falta: {x['falta']} ({x['orden']})")
    return 0


def version() -> int:
    """Crea la versión en otro idioma de un vídeo terminado (herramientas/version.py crear); se produce con
    `fabrica.py producir <nombre>-<idioma>` (o lanzar), que le da su carta de versión."""
    sys.path.insert(0, str(RAIZ / "herramientas"))
    import version as ver
    try:
        v = ver.crear(_slug(sys.argv[2]), _arg("--idioma"))
    except ver.Falla as e:
        sys.exit(f"✗ {e}")
    print(f"{v.name}\n  lo siguiente: python fabrica.py producir {v.name}")
    return 0


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ordenes = {"nuevo": nuevo, "producir": producir, "estado": estado, "seguir": seguir, "lanzar": lanzar, "version": version,
               "horizontal": horizontal, "recopilacion": recopilacion}
    if len(sys.argv) < 2 or sys.argv[1] not in ordenes or (sys.argv[1] in ("nuevo", "producir", "seguir", "lanzar", "version", "horizontal", "recopilacion") and len(sys.argv) < 3):
        print(__doc__)
        return 2
    return ordenes[sys.argv[1]]()


if __name__ == "__main__":
    sys.exit(main())
