# La fábrica de shorts

Un sistema que hace shorts animados narrados (personajes 2D en un mundo 3D de dibujos, unos 60 s) a partir de una idea, un
enlace o solo un nicho. El cerebro corre aquí (y cabrá en una VPS sin tarjeta); el render pesado va a máquinas alquiladas.

## El mapa

| Qué | Dónde |
|---|---|
| Lo que hace que el formato funcione: guion, imagen, sonido, y la lista de comprobación | `formato/BIBLIA.md` |
| Si tienes material de estudio propio (ganchos, transcripciones, fotogramas; no viene en el repositorio): se estudia, no se copia | `formato/referencias/` |
| El procedimiento de un vídeo, de la idea al máster, con sus puertas | `.claude/skills/short-animado/SKILL.md` |
| El motor de render (three.js sobre HyperFrames) y todo lo que una historia puede usar | `motor/API.md` |
| Las herramientas: voz (Cartesia), sonido (la biblioteca de la fábrica, `sonidos/`), fotos, manos (vast.ai), mezcla, hoja, el comprobador de guiones (`guion.py`) | `herramientas/*.py`, cada una con su ayuda arriba |
| Los títulos y el SEO de la descripción (puerta 8): las skills `yt-package` y `yt-seo` (de youtube-agent-skill, MIT) | `.claude/skills/yt-package`, `.claude/skills/yt-seo` |
| Los cinco subagentes de la casa: el verificador de hechos, el constructor de platós, el montador de actos, el sonidista y el crítico | `.claude/agents/` |
| Los idiomas y acentos (57, con su narrador nativo de Cartesia y su `locale`) | `herramientas/idiomas.py` |
| Los vídeos, uno por carpeta | `videos/<nombre>/` |
| Lanzar y seguir un vídeo | `python fabrica.py` |
| La librería de la fábrica: los platós y objetos ya hechos, con su foto, para reutilizarlos (va en el repositorio) | `libreria/` (`herramientas/libreria.py buscar/usar/guardar`) |
| Lo listo para subir, numerado: `001 - <título>.mp4` por idioma y su descripción | `publicar/` (`herramientas/publicar.py`) |
| Correrla en local con Docker (render en la NVIDIA de casa: `MANOS_LOCAL=1`, sin vast.ai) | `docker/LEEME.md`, `docker-compose.yml` |
| Correrla nativa en un Mac con Apple Silicon (render en la GPU del Mac con Metal, sin Docker) | `mac/LEEME.md`, `mac/arrancar.sh` |
| Correrla nativa en Windows con cualquier tarjeta, también AMD (render con DirectX, sin Docker ni vast.ai) | `windows/LEEME.md`, `windows/arrancar.cmd` |

## Reglas que valen siempre

- **Un vídeo vive en su carpeta** (`videos/<nombre>/`) y quien lo hace no escribe fuera de ella. El motor de `motor/` no se
  toca desde un vídeo: cada vídeo lleva su copia en `escena/motor/`, y lo que haya que mejorar del motor se apunta en el
  `INFORME.md` del vídeo.
- **Nada de la referencia se copia**: ni frases, ni personajes, ni planos. Y su canal no se nombra en ningún vídeo.
- **Lo que se afirma es verdad** y tiene fuente en `investigacion.md`.
- **Ninguna historia se cuenta dos veces**: ni la misma, ni otra con el mismo hecho central, mecanismo u objeto del chiste.
  `historias.jsonl` (lo mantiene `fabrica.py`, y guarda también las de vídeos borrados) va en la carta de cada vídeo, y la
  puerta 1 de la skill no se pasa con una repetida.
- **Cada historia, en dos idiomas, con su número** (el dueño, 09-12-2026): el inglés para YouTube, el español para TikTok y
  Facebook. La versión en el otro idioma (`fabrica.py version <vídeo>`, el botón del panel; `herramientas/version.py`) es
  el mismo vídeo con otra voz y otros subtítulos, y lleva el número de su original. Al terminar, `herramientas/publicar.py`
  deja la copia en `publicar/` como `001 - <el mejor título>.mp4`, con un `001 - descripcion.txt` de los dos idiomas y las
  etiquetas de YouTube en EN y ES. El número se da al terminar el máster y nunca se repite (`numeros.json`).
- **Fábulas de cuatro tipos, turnándose** (el dueño, 09-12-2026): el mecanismo es real y la historia, inventada y sin
  nombres ni años en la voz (un caso histórico o un mito se cuenta como fábula; el caso real va en la investigación y en
  la descripción). Los tipos (`raro`, `tu`, `engaño`, `porque`, biblia § 3.1 bis) se turnan: nunca el del vídeo
  anterior; la carta dice los últimos. Y al menos dos aprietos antes del giro.
- **Dos esqueletos de guion, el subestimado por defecto** (el dueño, 15-12-2026; la meta, millones de vistas y miles de
  comentarios y me gusta): el **subestimado** (biblia § 3.1 quater, el de «parir en la calle», 83,7 % se quedaron a
  ver): los diez golpes (la paradoja que empieza por la palabra que choca, el número en el mismo formato, dos fracasos con
  burla y apodo, la pista dolorosa, «Espera, ¿cómo…?», la explicación en dos frases y una comparación de casa, la prueba con
  su número y un final injusto que corta en seco y empalma con el principio), **nunca 6 s sin un golpe nuevo**, medido por
  `herramientas/guion.py` antes y después de la voz, y un «Comentario fijado:» en la descripción. El **duelo** (§ 3.1
  ter, el del puente, 992.000 visualizaciones en Facebook) sigue a mano. Va en el `encargo.json` (`"esqueleto"`;
  `fabrica.py nuevo --esqueleto`, el selector del panel; sin él, los vídeos de antes, duelo). En los dos: sin muertos ni
  heridos a la vista, sin moraleja ni preguntas al público en la voz.
- **Lo que se construye se guarda y se reutiliza** (el dueño, 09-12-2026): al terminar cada vídeo, `fabrica.py` guarda sus
  platós y objetos en `libreria/` (con su foto y su ficha), y al planear se busca ahí antes de construir uno nuevo. Un
  plató usado y mejorado vuelve como versión nueva de su ficha. La librería va en el repositorio: se sube a GitHub.
- **Copias en 16:9 y recopilaciones** (el dueño, 09-12-2026): un short terminado se pasa a horizontal sin rehacerlo
  (`fabrica.py horizontal`, el botón «Pasar a 16:9»: misma escena y voz, con repaso de encuadres), y con 3 o 4 se hace una
  recopilación larga para YouTube (`fabrica.py recopilacion`, «Nueva recopilación» en el panel: `herramientas/recopilar.py`
  monta la presentación, los intermedios y el cierre, y los capítulos). El panel avisa cada 4 shorts sin recopilar y encarga
  solo lo que les falte. En `publicar/`, la copia lleva el número de su original con « (16x9)» y las recopilaciones su serie
  (`R001 - …`). Ni las copias ni las recopilaciones cuentan como historias nuevas.
- **Miniatura, solo en los largos** (el dueño, 09-12-2026): los horizontales de 3-4 minutos y las recopilaciones llevan tres
  variantes (A, B, C) de 1280×720 para «Probar y comparar» de YouTube (`herramientas/miniatura.py`, la sección «La miniatura
  de un largo» de la skill); los shorts y sus copias en 16:9, no. A un largo terminado sin ella, el botón «Crear miniatura».
- **Portada de TikTok, en cada short** (el dueño, 11-12-2026; plantilla del 14-12-2026): los shorts verticales (y sus
  versiones) llevan una portada PNG de 1080×1920, siempre con la misma plantilla: el protagonista y el que se burla de él
  (riéndose o señalando), enteros, del 50 al 80 % de la altura; la zona del título (15-40 %) sobre cielo con un degradado
  negro; el título en Lilita One, mayúsculas (4 palabras como mucho, blanco con borde negro, tildes en NFC) y justo debajo una
  cinta roja con texto amarillo «SE BURLARON DE ÉL #<número>», con el número que pone el dueño (el campo del botón, o
  `--numero`). El texto lo pone el código (`herramientas/miniatura.py
  portada`, la sección «La portada de un short» de la skill). A un short terminado sin ella, el botón «Crear portada»;
  `publicar.py` la deja como `001 - portada (ES).png`.
- **Las claves no se leen ni se enseñan**: las herramientas las cogen solas (`herramientas/claves.py`).
- **Lo que cuesta dinero se apunta**: la voz (caracteres) y las máquinas (`python herramientas/manos.py gasto`).
  Ninguna máquina alquilada se queda viva: `python herramientas/manos.py limpiar` al acabar (y el panel corre `manos.py
  repaso` cada 5 minutos, que destruye lo que se ha quedado sin dueño).
- **Aquí el intérprete es `python`** (en Windows `python3` no ejecuta nada), y las órdenes se lanzan desde la raíz de la fábrica.
- La música y los efectos piden atribución: va en la descripción (`renders/descripcion.txt`), nunca en el vídeo.
- **La duración la elige quien encarga** (`fabrica.py nuevo --duracion`, y el selector del panel): **58 s** por defecto
  (de 56 a 59 y de 200 a 215 palabras, lo que duró el puente; el dueño, 13-12-2026), **62 s** (de 61 a 63,5: más de un
  minuto, lo que paga TikTok) o **65 s**. El mínimo y el tope van en el `encargo.json` (`duracion_min`, `duracion_max`) y los
  hacen cumplir la voz (`voz.py`), la mezcla y el control de calidad; las palabras del guion salen de ahí (la carta).
- **Dos formatos, a elegir al crear** (el panel, `fabrica.py nuevo --formato`): **vertical 9:16** (1080×1920, los shorts de
  siempre) u **horizontal 16:9** (1920×1080, de 3 o 4 minutos, para YouTube normal: la historia en tramos, capítulos en la
  descripción y sin #Shorts; la sección «Horizontal y largo» de la skill). El formato va en el `encargo.json`.
- **Dos velocidades** (`"modo"` en el `encargo.json`, `fabrica.py nuevo --modo`): `rapido` por defecto (unos 30 min: 3-4
  platós con piezas del kit, 12-18 planos, un crítico y sin previa; la sección «El modo rápido» de la skill) y `completo`
  (el procedimiento entero). `FABRICA_MODO` cambia el de por defecto. El esfuerzo del agente, `medium` (`--esfuerzo`).
- **Dos modelos, a elegir por vídeo** en el panel: Opus 5.5 (por defecto: rinde más con el mismo plan) y Fable 5.2 (la
  mejor calidad medida). El modelo va en el `encargo.json` (`fabrica.py nuevo --modelo`) y el vídeo entero se
  hace con él, subagentes incluidos; nunca con modelos más pequeños. Fable gasta su propio cupo (la mitad del semanal); Opus,
  el semanal general (`herramientas/cupo.py`).
