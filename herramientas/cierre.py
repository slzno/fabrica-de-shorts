"""El cierre de TikTok de un short en español: «Mañana: <título>. Síguenos para verla.» (el dueño, 14-12-2026).

    python herramientas/cierre.py <vídeo> "<título de mañana>"     deja renders/<vídeo>-tiktok.mp4
    python herramientas/cierre.py <vídeo> --quitar                 lo borra

Solo para TikTok: el máster no se toca (YouTube y Facebook siguen con el vídeo que termina en el golpe final, que es lo que
hace que se vea en bucle), y se hace en la versión en español de un short vertical. Va al publicar y no en el guion, porque
el título de mañana se sabe cuando ya está hecho el de mañana.

Para que salga natural:
  - **la voz es la misma**: el mismo narrador de Cartesia (`voz/voz.json`), al mismo ritmo (su `atempo`), con las pausas
    recortadas, y entra justo al acabar la historia (el máster deja 0,35 s de cola), sin pausa larga antes; dura unos 2 s;
  - **la imagen sigue en el mismo sitio**: el último instante de la escena pintado limpio, sin subtítulos
    (`miniatura.py foto`), con un acercamiento lento y un degradado oscuro detrás del texto;
  - **la música sigue** por donde iba (`sonido.json`) y se va apagando hasta el final;
  - **el texto, con la plantilla de la portada** (`miniatura.bloque_texto`: Lilita One, blanco con borde negro, la cinta roja
    con texto amarillo): «MAÑANA: <TÍTULO>» centrado entre el 30 y el 50 % de la altura y debajo «SÍGUENOS»; nada en el 15 %
    de arriba, el 20 % de abajo ni el 15 % de la derecha.

**Nunca pasa de 60 s** en un short de los de 58 s: si con el cierre se pasa, la historia se acelera lo justo (hasta un 6 %,
voz e imagen a la vez, sin cambiar el tono), y el cierre no se toca. En un short encargado a 62 o 65 s (para pasar del minuto
en TikTok) no hay tope: recortarlo a 60 le quitaría lo que paga.

Gasta los caracteres de la frase en Cartesia (unos 45) y se apuntan en `renders/cierre.json`.
"""
from __future__ import annotations

import json
import shutil
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import miniatura  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
VIDEOS = RAIZ / "videos"
TOPE = 60.0            # el anexo del dueño: el vídeo entero, con el cierre, 60 s o menos
ACELERA_MAX = 1.06     # cuánto se puede acelerar la historia para que quepa el cierre
COLA = 0.25            # lo que dura la imagen después de «verla»
FUNDE = 0.25           # el fundido cruzado del sonido entre la historia y el cierre


class Falla(Exception):
    pass


def _nfc(t: str) -> str:
    return unicodedata.normalize("NFC", " ".join(t.split()))


def _dura(f: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                       capture_output=True, text=True)
    return float(r.stdout.strip() or 0)


def _ff(*args: object) -> None:
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", *[str(a) for a in args]], capture_output=True, text=True)
    if r.returncode:
        raise Falla("ffmpeg: " + r.stderr[-500:])


def _lufs(f: Path) -> float:
    """La sonoridad integrada (EBU R128) de un audio corto; loudnorm no sirve con menos de 3 s (se queda muy por debajo)."""
    r = subprocess.run(["ffmpeg", "-v", "info", "-i", str(f), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True)
    vals = [ln.split("I:")[1].split("LUFS")[0] for ln in r.stderr.splitlines() if ln.strip().startswith("I:")]
    try:
        return float(vals[-1])
    except (IndexError, ValueError):
        return -23.0


def _a_nivel(f: Path, objetivo: float, tmp: Path, nombre: str) -> Path:
    """El audio llevado a `objetivo` LUFS con una ganancia fija (sin comprimir: suena igual, solo más o menos fuerte)."""
    out = tmp / nombre
    _ff("-i", f, "-af", f"volume={objetivo - _lufs(f):.2f}dB,aresample=48000", "-ac", 2, out)
    return out


def salida(v: Path) -> Path:
    return v / "renders" / f"{v.name}-tiktok.mp4"


def vale(e: dict) -> bool:
    """Un short vertical terminado en español (original o versión); ni copias en 16:9, ni largos, ni recopilaciones."""
    return (e.get("tipo") != "recopilacion" and (e.get("formato") or "vertical") == "vertical"
            and (e.get("idioma") or "es").startswith("es"))


def _voz(v: Path, frase: str, tmp: Path) -> tuple[Path, float, int]:
    """La frase con el mismo narrador y ritmo del vídeo; devuelve el wav, lo que dura y los caracteres gastados."""
    import voz as V
    vj = json.loads((v / "voz" / "voz.json").read_text(encoding="utf-8"))
    pcm, palabras = V.locuta(frase, vj["voz_id"], vj["idioma"])
    cruda = tmp / "cierre-cruda.wav"
    V._wav(cruda, pcm)
    final = tmp / "cierre-voz.wav"
    pal = V.aprieta(cruda, palabras, final, float(vj.get("atempo") or 1.0), float(vj.get("pausa_max") or 0.18))
    fin = pal[-1]["fin"] + 0.05
    recortada = tmp / "cierre-voz-recortada.wav"
    _ff("-i", final, "-af", f"atrim=0:{fin:.3f},afade=t=out:st={max(0.0, fin - 0.04):.3f}:d=0.04", recortada)
    return _a_nivel(recortada, -14.5, tmp, "cierre-voz-nivel.wav"), fin, len(frase)


def _musica(v: Path, desde_video: float, dura: float, tmp: Path) -> Path | None:
    """La música de la historia, siguiendo por donde iba, que se apaga hasta el final del cierre."""
    try:
        son = json.loads((v / "sonido.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    m = son.get("musica") or {}
    f = v / str(m.get("archivo") or "")
    if not m.get("archivo") or not f.is_file():
        return None
    ini = float(m.get("desde") or 0) + desde_video
    largo = _dura(f)
    if largo > 1:
        ini %= largo                                    # si la música era más corta que el vídeo, vuelve a empezar
    out = tmp / "cierre-musica.wav"
    cruda = tmp / "cierre-musica-cruda.wav"
    _ff("-stream_loop", "-1", "-ss", f"{ini:.3f}", "-i", f, "-t", f"{dura:.3f}", "-af", "aresample=48000", "-ac", 2, cruda)
    nivel = _a_nivel(cruda, -26.0, tmp, "cierre-musica-nivel.wav")      # unos 11 dB por debajo de la voz, como en la mezcla
    _ff("-i", nivel, "-af", f"afade=t=out:st={max(0.0, dura - 0.9):.3f}:d=0.9", out)
    return out


def cierre(nombre: str, titulo: str) -> Path:
    v = VIDEOS / nombre
    e = json.loads((v / "encargo.json").read_text(encoding="utf-8"))
    if not vale(e):
        raise Falla("el cierre de TikTok va en la versión en español de un short vertical")
    master = v / "renders" / f"{nombre}.mp4"
    if not master.is_file():
        raise Falla(f"{nombre} no tiene máster")
    if not (v / "voz" / "voz.json").is_file():
        raise Falla("falta voz/voz.json (el narrador del vídeo)")
    titulo = _nfc(titulo).strip(" .")
    if not titulo:
        raise Falla("falta el título de mañana")
    if len(titulo.split()) > 6:
        raise Falla(f"«{titulo}»: el título de mañana, 6 palabras como mucho (se tiene que leer de un vistazo)")
    frase = f"Mañana: {titulo}. Síguenos para verla."
    lineas = _lineas(f"MAÑANA: {titulo.upper()}")
    miniatura._comprueba_letras("".join(lineas) + "SÍGUENOS")
    d_master = _dura(master)
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        voz, d_voz, caracteres = _voz(v, frase, tmp)
        d_cierre = d_voz + COLA
        # el tope: solo en los shorts de 58 s (los de 62 y 65 s se encargan para pasar del minuto)
        tope = TOPE if float(e.get("duracion_objetivo") or 58) <= 59.5 else None
        factor = 1.0
        if tope and d_master + d_cierre > tope:
            factor = d_master / (tope - d_cierre - 0.02)
            if factor > ACELERA_MAX:
                raise Falla(f"con el cierre dura {d_master + d_cierre:.1f} s y para caber en {tope:.0f} s habría que acelerar "
                            f"la historia un {100 * (factor - 1):.0f} % (como mucho, un {100 * (ACELERA_MAX - 1):.0f} %)")
        d_hist = d_master / factor
        # el fondo: el último instante de la escena, limpio (sin el subtítulo quemado de la última palabra)
        fotos = miniatura.foto(nombre, f"{max(0.0, d_master - 0.1):.2f}", carpeta="cierre")
        fondo = fotos[-1]
        musica = _musica(v, d_master, d_cierre, tmp)
        # la imagen del cierre: acercamiento lento, degradado oscuro arriba y el texto que entra con la voz
        dib, y0, y1 = miniatura.bloque_texto(lineas, "SÍGUENOS", 0.40, aparece=0.0)
        fps = 30
        n = int(round(d_cierre * fps))
        imagen = (f"[1:v]scale=1188:2112,zoompan=z='1+0.035*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
                  f":d={n}:s=1080x1920:fps={fps},format=yuv420p,setsar=1[fz];"
                  f"color=black:s=1080x1340:d={d_cierre:.3f}:r={fps},format=rgba,"
                  f"geq=r=0:g=0:b=0:a='175*pow(1-abs(Y-H*0.5)/(H*0.5)\\,0.7)'[deg];"
                  f"[fz][deg]overlay=0:{int(0.40 * 1920 - 670)}:shortest=1[fd];"
                  f"[fd]{','.join(dib)},trim=duration={d_cierre:.3f},setpts=PTS-STARTPTS[vc]")
        hist_v = (f"[0:v]setpts=PTS/{factor:.5f},fps={fps},scale=1080:1920,setsar=1,format=yuv420p[vh]"
                  if factor != 1.0 else f"[0:v]fps={fps},scale=1080:1920,setsar=1,format=yuv420p[vh]")
        hist_a = (f"[0:a]atempo={factor:.5f},aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[ah]" if factor != 1.0 else "[0:a]aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[ah]")
        # la voz del cierre al nivel de la de la historia (el máster va a -14 LUFS) y la música debajo
        voz_a = f"[2:a]aresample=48000,apad=whole_dur={d_cierre:.3f},aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[vz]"
        partes = [imagen, hist_v, hist_a, voz_a]
        entradas = ["-i", master, "-loop", "1", "-t", f"{d_cierre:.3f}", "-i", fondo, "-i", voz]
        if musica:
            entradas += ["-i", musica]
            partes.append("[vz][3:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[ac]")
        else:
            partes.append("[vz]anull[ac]")
        # la imagen, con corte; el sonido, con un fundido cruzado de 0,25 s (la voz del cierre entra un pelo antes del corte y
        # la música no se apaga y vuelve a entrar); al final se rellena lo que el fundido acortó
        partes.append("[vh][vc]concat=n=2:v=1:a=0[v]")
        partes.append(f"[ah][ac]acrossfade=d={FUNDE}:c1=tri:c2=tri,apad=pad_dur={FUNDE}[a]")
        destino = salida(v)
        tmpd = tmp / "tiktok.mp4"
        _ff(*entradas, "-filter_complex", ";".join(partes), "-map", "[v]", "-map", "[a]", "-c:v", "libx264",
            "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
            "-movflags", "+faststart", tmpd)
        shutil.move(str(tmpd), destino)
    total = _dura(destino)
    try:
        antes = int(json.loads((v / "renders" / "cierre.json").read_text(encoding="utf-8")).get("caracteres_total") or 0)
    except (OSError, ValueError):
        antes = 0
    (v / "renders" / "cierre.json").write_text(json.dumps({
        "caracteres_total": antes + caracteres,       # todos los cierres que se han hecho de este vídeo (costes.py lo suma)
        "titulo_manana": titulo, "frase": frase, "caracteres": caracteres, "voz_s": round(d_voz, 2),
        "cierre_s": round(d_cierre, 2), "historia_acelerada": round(factor, 4), "duracion": round(total, 2),
        "texto_alturas": [round(y0 / 1920, 3), round(y1 / 1920, 3)], "fichero": destino.name,
    }, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return destino


def _lineas(t: str) -> list[str]:
    """«MAÑANA:» sola arriba y el título debajo, en una línea o en dos parejas si es largo."""
    p = t.split()
    cab, tit = p[0], p[1:]
    if len(" ".join(tit)) <= 16 or len(tit) == 1:
        return [cab, " ".join(tit)]
    mejor = min(range(1, len(tit)), key=lambda i: abs(len(" ".join(tit[:i])) - len(" ".join(tit[i:]))))
    return [cab, " ".join(tit[:mejor]), " ".join(tit[mejor:])]


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print(__doc__)
        return 2
    v = VIDEOS / argv[0]
    if argv[1] == "--quitar":
        salida(v).unlink(missing_ok=True)
        print("✓ quitado (cierre.json se queda: apunta los caracteres gastados)")
        return 0
    try:
        d = cierre(argv[0], " ".join(argv[1:]))
    except (Falla, miniatura.Falla) as e:
        print(f"✗ {e}")
        return 1
    c = json.loads((v / "renders" / "cierre.json").read_text(encoding="utf-8"))
    print(f"✓ {d.relative_to(RAIZ)}  ({c['duracion']} s; el cierre, {c['cierre_s']} s"
          + (f"; la historia, acelerada un {100 * (c['historia_acelerada'] - 1):.1f} %" if c["historia_acelerada"] != 1 else "")
          + f"; {c['caracteres']} caracteres de Cartesia)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
