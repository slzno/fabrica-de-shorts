---
name: short-animado
description: El procedimiento completo de la fábrica de shorts para hacer un short animado narrado (personajes 2D en un mundo 3D de dibujos, unos 60 s, con subtítulos de una palabra) a partir de una idea, un enlace o solo un nicho; investigación, guion, voz de Cartesia, plan de planos, platós y escena con el motor, sonido, render en una máquina alquilada, crítica, máster y control de calidad. Úsala siempre que haya que hacer, continuar, corregir o rehacer un vídeo de `videos/<nombre>/`.
---

# Hacer un short animado

Trabajas desde la raíz de la fábrica. `V` es la carpeta de tu vídeo, `videos/<nombre>/`. Nadie va a contestar una pregunta:
decides tú con lo que dice esta skill, y lo que decidas y por qué lo dejas escrito.

**Antes de nada, lee enteros** `V/encargo.json`, `formato/BIBLIA.md` (el formato: es la vara con la que se mide todo lo que
hagas) y, a partir de la puerta 4, `motor/API.md` (lo que el motor sabe hacer y cómo se le pide; su demo, `motor/demo/`, es
un ejemplo entero que funciona). No sigas sin haberlos leído: lo que viene da por sabido lo que dicen.

## Cómo se trabaja aquí

- **Ocho puertas, en orden.** Cada una deja algo en `V` y no se pasa a la siguiente hasta que lo suyo se cumple. Si una
  puerta no se puede pasar, se vuelve a la anterior y se cambia lo que haga falta (el guion, casi siempre).
- **`V/ESTADO.md` al día**: al pasar cada puerta, apunta en él qué está hecho, qué has decidido y por qué, lo gastado y lo que
  toca ahora. Si la sesión se corta, otra sigue desde ahí. Corto: una lista, no un diario.
- **Tú diriges; lo que se puede repartir, se reparte.** La historia, el guion, el plan de planos y la última mirada son
  tuyos y de nadie más: si los deciden varios, el vídeo pierde el hilo. Lo demás (buscar historias, levantar platós, montar
  actos, poner el sonido, criticar) lo hacen subagentes **a la vez**, lanzados en un solo mensaje. Tienes cinco de la casa
  (`verificador`, `constructor-plato`, `montador-acto`, `sonidista`, `critico`) y los de uso general. A cada uno, su encargo
  completo (no ve lo que tú has leído): qué vídeo, qué fichero, qué tiene que dejar y dónde. Lo que te devuelven lo
  compruebas tú antes de usarlo.
- **Todo en primer plano, y no se acaba el turno «a la espera».** Aquí no hay nadie que te despierte. Los subagentes se
  lanzan con `run_in_background: false`: varios en el mismo mensaje corren a la vez y vuelven todos antes de que sigas. Las
  órdenes largas (un render), en primer plano y con `timeout` de sobra (hasta 50 minutos). Cuando dejas de llamar
  herramientas la sesión se cierra y lo que quedara en marcha se pierde: tu turno acaba cuando tu última puerta está pasada.
- **Mira lo que haces.** Una foto que no has abierto no cuenta, y un vídeo se mira en su hoja de contactos entera. Casi todos
  los fallos de un short se ven en dos segundos y no se ven en el código.
- **Lo que cuesta**: cada llamada a la voz gasta crédito (como mucho cuatro por vídeo: si el guion cambia mucho, se cambia
  antes de locutar) y cada render alquila una máquina unos minutos (céntimos; como mucho dos previas, un render final y uno
  de repuesto). Las fotos no cuestan dinero: úsalas. Pero **sin tarjeta (una VPS) cuestan tiempo**: cada tanda arranca un
  navegador y pinta con el procesador, y las tandas hacen cola de una en una. Pide en **una sola tanda** todo lo que
  quieras mirar (`--at a,b,c,…`, `--planos`), no una tanda por duda; `--entero` y las ráfagas a muchos fps, solo si hace falta.
- **El cupo es lo caro** (medido el 19-11-2026: un vídeo se llevó un tercio del cupo semanal de la cuenta, y casi todo
  se fue en subagentes de 55 turnos con 200.000 tokens a cuestas). Cada turno vuelve a leer todo lo que llevas en el
  contexto, así que: **pocas vueltas y llenas** (varias lecturas, fotos y órdenes en un mismo mensaje, no una por turno);
  **hojas, no fotos sueltas** (`fotos.py --de a --a b --fps 4 --hoja` es una sola imagen con todo el tramo; la foto suelta
  a tamaño completo, solo para una duda concreta); **`motor/API.md` no se lee entero dos veces** (búscalo con Grep); lo que
  acabas de escribir no se relee; y un subagente solo cuando el trabajo es grande y de verdad se puede hacer a la vez: uno
  nuevo empieza de cero y vuelve a leerlo todo.
- **No escribes fuera de `V`.** `V/escena/motor/` es tu copia del motor: si tiene un fallo que te impide seguir, lo arreglas
  ahí y lo apuntas en tu informe con el fichero y el cambio, para que pase al motor de todos.
- Aquí el intérprete es `python`. Lo que necesites de usar y tirar (una página bajada, un cálculo), en `V/tmp/`, no en `/tmp`.
- **Una orden que se queda esperando no vuelve sola**: sigue parada hasta su límite (diez minutos o más) y el vídeo con
  ella. Nunca `cat > fichero` sin su `<<'EOF'` (para crear o vaciar uno, `: > fichero`). Nunca `while pgrep -f …` para
  esperar a algo que lanzaste en esa misma orden (la orden se encuentra a sí misma y no acaba nunca): lo que va por detrás
  con `&` se espera con `wait`, o se lanza en primer plano.

## El modo rápido (`"modo": "rapido"` en `V/encargo.json`)

Lo normal desde el 05-12-2026 (el dueño: «esto debe ser veloz»). Un encargo sin `modo`, o con `"completo"`, sigue la skill
tal cual. En modo rápido **la meta es un vídeo correcto en unos 30 minutos**, no el mejor posible: las ocho puertas y lo que
no se negocia (la verdad con fuentes, la duración del encargo, los subtítulos libres, nada copiado) siguen igual; cambia esto, y
donde choque con el resto de la skill, manda esto:

- **Puerta 1.** Con idea o fuente: una ronda de búsquedas (varias en un mismo mensaje) y a escribir; el hecho central y cada
  cifra, con dos fuentes igual. Con solo un nicho: tres historias pensadas por ti (sin subagentes que las busquen), de
  **tipos distintos** (biblia § 3.1 bis) y ninguna del tipo del último vídeo, la mejor con los cuatro requisitos y a por ella.
- **Puerta 2.** El `verificador`, con este encargo añadido: «modo rápido: solo el hecho central, las cifras, las fechas y los
  nombres; como mucho diez búsquedas». Mientras trabaja, adelanta la puerta 4 (lee `motor/API.md` y esboza el plan).
- **Puerta 4.** **De 12 a 18 planos** (ninguno de más de 5 s), **3 o 4 platós**, **primero de la librería** si los hay
  (`libreria.py buscar`), y **al menos un cambio de luz**. **La
  cámara no se recorta**: con menos planos, más movimientos dentro de cada uno (biblia § 5.3; es barato: son claves de
  cámara, no platós). Los platós
  y lo que sale en ellos, **con piezas del kit**: como mucho **una pieza nueva**, la del objeto del chiste, y la escribes tú
  en 5.1. **Tres actos** (el gancho y la situación; la burla y la escalada; el mecanismo y el remate).
- **Puerta 5.** A cada `constructor-plato` y `montador-acto`, en su encargo: «modo rápido: una tanda de fotos, una
  corrección como mucho; si se reconoce y no hay fallos, está hecho». Cuando vuelvan miras **una hoja por plató y una
  hoja de todos los planos** (`--planos --nombre todos`), no ráfagas ni fotos sueltas salvo una duda concreta, corriges tú lo
  pequeño y pasas `--comprobar`. Un plató o un acto solo vuelve a su subagente si no se entiende.
- **Puerta 6.** El `sonidista` igual, de **12 a 18 efectos**.
- **Puerta 7, sin previa.** Directo al render final (`manos.py render V`, sin `--previa`), `mezcla.py V` y su hoja. **Un solo
  `critico`, sin enfoque** (lo mira todo y deja `V/critica.json`), sobre el máster `renders/<nombre>.mp4`, `vuelta 1`:
  - `sale`: a la puerta 8.
  - `mejorar`: aplicas tú **los cambios baratos, cinco como mucho**, compruebas con una hoja del tramo, y otra vez
    `manos.py render V` y `mezcla.py V`. Sin segunda crítica.
  - `rehacer`: como en el modo completo (lo arreglas y una segunda vuelta de ese crítico), y lo apuntas en el informe.
- **Puerta 8.** Igual (control de calidad, hojas, descripción, `limpiar`), con un `INFORME.md` corto.

**No pasa si** (en lugar de los de cada puerta, donde cambian): menos de 12 planos o alguno de más de 5 s; menos de 3
platós; ningún cambio de luz; menos de 10 efectos.

## Guion propio (encargo con `"guion_propio": true`)

El dueño trae el guion hecho e investigado (el switch «Usar mi guion tal cual» del panel; 13-12-2026). Está en
`V/guion-propio.txt`, y **las puertas 1 y 2 se cambian por esto**: no se investiga, no se reescribe, no se llama al
verificador y no se mira si la historia se repite.

1. `V/guion.txt`: **las mismas palabras, en el mismo orden**, una frase por línea. Solo se quita lo que no se dice en voz
   alta (un título, acotaciones, etiquetas de tramo, «Dato real:», descripción, hashtags) y las cifras pasan a letra.
2. `V/investigacion.md` mínimo: el título, `Tipo: …` (el que mejor encaje) y «Guion del dueño, ya investigado»; si traía
   un «Dato real» o fuentes, ahí, para la descripción.
3. `V/guion.md`: el guion con su tramo al lado y la cuenta de palabras, sin cambiar nada.
4. A la puerta 3. El encargo no tiene mínimo ni tope (`duracion_min` y `duracion_max` a 0): dura lo que dure la voz.
   Lo demás (planos, escena, sonido, máster, portada, descripción), como siempre.

## Puerta 1 · La historia (deja `V/investigacion.md`)

Según lo que traiga el encargo:

- **Una idea**: búscala (búsqueda web) hasta saber qué pasó de verdad.
- **Una fuente** (`fuente_url` o `fuente_fichero`): léela entera. Si la dirección no se deja leer, busca el mismo contenido
  por otro lado. Si es un vídeo, no se descarga: se trabaja con lo que haya escrito sobre él y, si no hay nada, con su tema.
- **Solo un nicho**: propón al menos **cinco** historias distintas (lanza dos o tres subagentes a buscarlas a la vez, cada uno
  por un lado del nicho), puntúa cada una con los cuatro requisitos del § 3.1 de la biblia y quédate con la mejor. Las
  descartadas, en una línea cada una, también se apuntan.

**Ninguna historia se cuenta dos veces.** Antes de elegir, mira las que ya ha hecho la fábrica: la lista que trae tu carta
(sale de `historias.jsonl`, que guarda también las de vídeos ya borrados) y, por si acaso, la primera línea de
`videos/*/investigacion.md` y de `videos/*/guion.txt`. Si tu historia comparte con alguna **el hecho central o el
mecanismo** (el mismo fenómeno, aunque sea con otro objeto: un árbol sacudido y una tomatera cepillada son la misma
historia), **o el objeto del chiste**, no vale: busca otra, aunque el encargo sea el mismo que el de aquellos vídeos. Si
la idea del encargo pide justo una historia ya hecha, cuéntala desde otro hecho real distinto y dilo en el informe.
Apunta en `investigacion.md` con cuáles la has comparado.

**El tipo de historia se turna** (biblia § 3.1 bis: `raro`, `tu`, `engaño`, `porque`): tu carta dice los tipos de los
últimos vídeos. **Nunca el del último**, y si uno ya ocupa la mitad de los recientes, otro. Si la idea pide algo que solo
cabe en un tipo, ese, aunque se repita (y lo dices en el informe). **Todas las historias, de cualquier tipo, llevan el
esqueleto de su encargo** (`"esqueleto"`; sin él, duelo):
- **`subestimado`** (lo normal desde el 15-12-2026; biblia § 3.1 quater): algo malo que se repite y nadie entiende, un
  subestimado que pregunta por qué, una autoridad que se burla, dos arreglos que fallan, una pista dolorosa, un
  mecanismo que cabe en dos frases y una comparación de casa, una prueba con un número de antes y después («de una de
  cada diez a una de cada ochenta») y un final injusto. Es el de «parir en la calle»: 83,7 % se quedaron a ver.
- **`duelo`** (biblia § 3.1 ter): lo «mal hecho» a propósito contra una intuición de todos, frente a lo «perfecto», la
  naturaleza de juez, peligro físico, dos aprietos y lo perfecto destruido a la vista: el del puente, 992.000
  visualizaciones en Facebook.

Si una idea no cabe en el esqueleto, se cambia de idea.

**Es una fábula, no un documental** (biblia § 3.1): el mecanismo es el real; la historia, los personajes y las escenas,
inventados y sin nombres. Un caso histórico o un mito (Troya, una batalla, un invento con nombre y fecha) se cuenta como
fábula inspirada en él, y el caso de verdad, con sus nombres, fechas y fuentes, va aquí y en la descripción.

Con la historia elegida, comprueba el hecho central, el mecanismo y cada cifra en **dos fuentes independientes** y escribe
`V/investigacion.md`: el título en la primera línea y **`Tipo: <raro|tu|engaño|porque>`** en la segunda; la historia en cinco líneas; los cuatro requisitos, uno por uno (el acto absurdo, quién se ríe, el
mecanismo y su comparación cotidiana, el remate); lo comprobado con sus enlaces; y lo que es leyenda o no está claro.

**No pasa si**: la historia, su hecho central o su mecanismo, o el objeto del chiste ya los contó otro vídeo de la fábrica;
no cabe en el esqueleto de su encargo (subestimado: el problema que se repite, los dos arreglos que fallan, la pista,
la explicación en dos frases y el número de antes y después; duelo: lo «mal hecho» contra lo «perfecto», la naturaleza
de juez, peligro físico y lo perfecto destruido a la vista);
es del mismo tipo que el vídeo anterior (salvo que la idea solo quepa en ese); falta la línea `Tipo:`;
falta alguno de los cuatro requisitos (se busca otra historia, aunque la idea viniera dada: se cuenta desde
otro lado o se cambia, y se dice en el informe), o el hecho central tiene una sola fuente.

## Puerta 2 · El guion (deja `V/guion.txt` y `V/guion.md`)

1. Si existe `formato/referencias/` (material de estudio propio; no viene en el repositorio), mira `ganchos.md` y dos o tres
   guiones enteros de `transcripciones.md` para tener el ritmo en el oído. No se copia ninguna frase. Si no existe, la
   tabla de ganchos de la biblia (§ 3.2) basta.
2. Escribe **tres ganchos** de moldes distintos y elige el que más promete con menos palabras.
3. Escribe el guion **con el esqueleto de su encargo**: **subestimado**, los diez golpes de la biblia § 3.1 quater con
   sus segundos (y lo que lo hace enganchar más: nunca 6 s sin golpe nuevo, el apodo, cada burla más cruel, los dos
   números en el mismo formato, el final injusto que empalma con el principio); **duelo**, los siete tramos del § 3.1
   ter. En el idioma del encargo y con sus reglas (§ 3.6): escrito de primeras en ese idioma, no traducido.
4. `V/guion.txt`: **solo lo que dice la voz, una frase por línea**, sin acotaciones ni títulos. Las cifras, en letra («doce
   metros», «thirty-nine feet»), para que la voz no las lea a su manera.
5. `V/guion.md`: los tres ganchos y por qué ganó uno, el guion con su tramo al lado de cada frase (subestimado: los diez
   golpes; duelo: gancho, apuesta, rivales, burla, premio, algo raro, peor día) y la cuenta de palabras (`wc -w
   V/guion.txt`: se cuenta con la orden, no a ojo).
5 bis. **Subestimado**: `V/golpes.json`, una etiqueta por cada línea de `guion.txt`, en el mismo orden (`paradoja`,
   `numero`, `pregunta`, `burla`, `fracaso`, `siguen`, `pista`, `espera`, `explicacion`, `comparacion`, `prueba`,
   `final`, o `""` si la frase sigue el golpe de la anterior), y **`python herramientas/guion.py V --sin-tiempos` tiene
   que pasar** antes de locutar (no gasta nada). Lo que diga, se arregla en el guion: es el que mide los diez golpes,
   el largo de las frases, los números y el arranque.
6. Llama al **`verificador`** con el nombre del vídeo y aplica sus correcciones (`V/verificacion.md`).

**No pasa si** (subestimado): `guion.py --sin-tiempos` no pasa; tiene menos o más palabras de las que dice tu carta;
la explicación se sale del golpe 8 (la voz explica en otro sitio); falta el apodo; el final se arregla o tiene
moraleja; se ve o se cuenta sangre o una herida; la voz dice un nombre propio, un año o un país; o el verificador dice
«no se sostiene».

**No pasa si** (duelo): tiene menos o más palabras de las que dice tu carta para la duración del encargo (para 58 s, de 200 a
215); no es un duelo (biblia § 3.1 ter: el estrella lo hace perfecto, el más joven y raro hace lo tonto a propósito, una
autoridad juzga y se burla); la primera frase no se entiende sola o no lleva un número; la apuesta («Verás,» + solo uno
gana y el que pierde paga caro) no está dicha antes del segundo 6; falta la burla de 4 a 7 palabras con su apodo, el
premio pegado a la obra, «Pero pasan los meses y pasa algo raro» con tres etapas medidas, o el peor día; hay menos de
dos frases de personajes entre comillas, o frases de más de 12 palabras; **la voz explica la ciencia** («resulta que»,
«la razón es», «en la vida real»), pregunta al público, tiene moraleja o despedida; muere o sale herido alguien; la voz
dice un nombre propio, un año o un país (es una fábula); la última frase no termina en el golpe; o el verificador dice
«no se sostiene».

## Puerta 3 · La voz (deja `V/voz/voz.wav` y `V/voz/palabras.json`)

```bash
python herramientas/voz.py V --idioma <el del encargo>        # la voz de la casa de ese acento (o --voz <nombre>: voz.py voces;
                                                             # fuera de es-ES, es-MX y en: python herramientas/idiomas.py voces <acento>)
```

Dice cuántas palabras, a qué ritmo y cuánto dura. `V/voz/palabras.json` es la marca de tiempo de cada palabra
(`[{i, texto, ini, fin}]`): **todo lo demás se sincroniza con el índice `i` de la palabra**, no con segundos escritos a mano.

- Lee `palabras.json` de arriba abajo: si una cifra o un nombre salió partido o raro, corrige el guion (escríbelo como
  suena) y vuelve a locutar.
- **La duración la manda el encargo**: entre `duracion_min` y `duracion_max` de `V/encargo.json`. Lo normal, de 56 a 59 s
  (el modo duelo: nunca más de 59); un encargo de 62 o 65 s va de 61 en adelante, porque es para TikTok, que
  solo paga los vídeos de más de un minuto, y uno de 59 s ahí no cobra. Si la voz se queda corta, `voz.py` la frena lo
  justo (hasta un 6 %) y, si ni así llega, **sale con error (4), sin `voz.wav` ni `palabras.json`, y dice cuántas
  palabras añadir**: se añaden (una frase en los rivales o en las tres etapas) y se locuta otra vez. Por arriba, si la
  voz se pasa por poco, la acelera lo justo sin cambiar el tono y lo dice; si se pasa más, **sale con error, no escribe
  `voz.wav` ni `palabras.json`**, y dice cuántas palabras quitar: se quitan del guion (una frase de la escalada, casi
  siempre) y se locuta otra vez. No se toca la velocidad a mano.
- Si la herramienta tuvo que apretar más de x1,2 (lo dice), la voz va a sonar atropellada: quita una frase o prueba otra voz
  de la casa.
- Volver a apretar (`--pps`, `--pausa-max`) no gasta crédito y **cambia todos los segundos, pero no los índices**; cambiar
  una letra de `guion.txt` vuelve a llamar a la voz. Por eso nada se ata a segundos escritos a mano.

**Subestimado**: con la voz hecha, **`python herramientas/guion.py V`** (ahora con los tiempos): la voz desde el cuadro 0,
la paradoja dicha antes de 4 s, el número antes de 9 s y **ningún hueco de más de 6 s sin golpe nuevo**. Si marca un
hueco, parte o acorta esas frases (o mete una burla, una pregunta o un número) y locuta otra vez.

**No pasa si**: el vídeo (la voz más 0,35 s) no queda entre `duracion_min` y `duracion_max` del encargo (sin ellos, entre 55 y
67 s), el ritmo queda por debajo de 3,5 palabras por segundo, o (subestimado) `guion.py V` no pasa.

## Puerta 4 · El plan de planos (deja `V/planos.md`)

Con `motor/API.md` leído (sobre todo sus listas del § 14 y el catálogo del kit: lo que ya existe sale gratis). Una tabla,
**una fila por plano**, que cubre todas las palabras del guion sin huecos:

| Plano | Palabras (de `i` a `i`) | Segundos | Lo que dice | Plató y luz | Lo que se ve (literal) | Personajes y su cara | Cámara y transición | Efecto en pantalla | Sonido |

Reglas (biblia § 5):

- **De 15 a 25 planos**, de 1,5 a 4,5 s cada uno; ninguno de más de 5 s. El gancho, de 2 a 4 s, y su primer fotograma ya
  enseña el acto absurdo (no un plano general vacío).
- **De 5 a 8 platós**; se vuelve a un plató cuando la historia vuelve a ese sitio. Al menos **dos cambios de luz** con sentido.
- Cada plano enseña **lo que dice su frase**, con el objeto del chiste en el centro. Si una frase no se puede dibujar, se
  cambia la frase.
- En cada plano se mueve algo, y la cara de quien sale dice lo que siente. Quién habla cuando hay una frase de personaje.
- **La cámara de cada plano** (biblia § 5.3: nunca quieta, un encuadre nuevo cada 1-2 s): qué técnica lleva (conectar
  sitios, detalle, seguir, cara, primer término, paso del tiempo, transición por objeto, revelar) y **cada cuánto cambia**,
  con sus palabras («p12 general bajo → p14 ráfaga a la cara del juez en contrapicado → p16 detalle de la grieta»). Al
  menos **un movimiento que conecta dos sitios**, **2 o 3 planos detalle** del objeto del chiste y, en el giro, la cámara
  que **revela el mecanismo** y acaba en el desastre.
- Cómo se pasa de un plano al siguiente (corte, seguir un objeto, barrido, fundido, destello, entrar por un hueco) y dónde
  va cada efecto de sonido (en qué palabra).
- **Subestimado, lo que se ve** (biblia § 3.1 quater): **el primer cuadro ya es la paradoja en movimiento** (la mujer
  pariendo en la calle con el hospital detrás), nunca un plano general vacío; **los dos números en pantalla**, grandes,
  en un letrero o una pizarra del plató (el golpe 2 y la prueba: «1 DE CADA 10» → «1 DE CADA 80»); la burla con el
  subestimado y la autoridad en el mismo cuadro; la pista dolorosa contada sin sangre ni heridas (la silla vacía, el
  sombrero en el suelo); y **el último plano empalma con el primero**: el mismo plató y el mismo encuadre que el
  gancho, para que el vídeo dé la vuelta sin que se note el corte. Sin transición ni fundido al final.
- **Duelo, lo que se ve** (biblia § 5.1): lo feo y lo perfecto **en el mismo cuadro** en el gancho, en la burla y en el final;
  **un letrero grande** en pantalla en el gancho o en la apuesta («¡UN SOLO PUENTE!»); y **el último plano, el premio
  cayendo o roto**. Nadie muerto ni herido en pantalla.
- Deja libre la franja de los subtítulos (del 62 al 78 % de la altura): ninguna cara ni objeto clave ahí.
- Lo que pidas al motor, con sus nombres (expresiones, poses, piezas del kit, efectos, encuadres). Lo que no tenga, se
  marca como pieza nueva: cuantas menos, mejor, y solo las que la historia necesita para entenderse.

Al final de `planos.md`:

- **Antes de inventar un plató, búscalo en la librería** (`libreria/`, la de la fábrica: los platós y objetos de los
  vídeos anteriores, con su foto): `python herramientas/libreria.py buscar <palabras del sitio>` y, para un objeto,
  `... buscar <palabras> --objetos`. Mira la foto de lo que salga (`libreria/platos/<id>/foto.jpg`). Si un plató sirve
  con ajustes (otra luz, otras marcas, un objeto más o menos), apúntalo en su ficha del plan como **«de la librería:
  <id>»**: se copia y se ajusta en vez de construirse, que es más rápido y sale más pulido. Un objeto que ya existe
  (un tanque, un submarino, un faro), igual. Reutilizar el sitio no es repetir la historia; sí lo sería copiar los planos
  de otro vídeo: el encuadre, la luz y lo que pasa son de esta historia.
- **Los platós**: cada uno con qué sitio es, su luz, sus piezas (del kit, por su nombre, y las nuevas), **sus marcas con
  nombre** (dónde actúa cada personaje, dónde está cada objeto de la historia), los `id` de lo que la historia mueve, qué
  planos lo usan y desde dónde se mira en cada uno.
- **El reparto**: cada personaje con su nombre de una palabra, su color, su sombrero y lo que lo distingue; el
  protagonista, un color que no lleve nadie más ni domine ningún plató.
- **Los actos**: los planos, repartidos en **cuatro o cinco bloques seguidos** de tamaño parecido (el gancho y la situación;
  la burla; la escalada; el mecanismo; el remate), cada uno con su nombre (`acto1`…) y sus números de plano.

**No pasa si**: hay menos de 15 planos, alguna palabra sin plano, un tramo de más de 5 s sin cambio de imagen, un solo ánimo
de luz en todo el vídeo, o un plano sin su cámara (técnica y cambios) o un vídeo sin movimiento que conecte, sin planos
detalle o con un giro que no revela nada.

## Puerta 5 · La escena (deja `V/escena/` montada, con sus fotos)

La escena es un proyecto del motor (`motor/API.md`, arriba, dice qué es cada fichero). Se monta en cuatro tiempos, y en el
segundo y el tercero trabajan varios subagentes a la vez.

**5.1 · Lo tuyo, antes de repartir** (unos minutos):

- Si el plan se escribió sin `motor/API.md` delante, repásalo ahora con ella: cambia cada cosa que pide por el nombre que
  tiene en el motor (piezas del kit, expresiones, poses, efectos, encuadres), y completa al final lo que le falte (las marcas
  de cada plató, el reparto con sus nombres, los actos).
- En `V/escena/index.html`, `data-duration` = el `fin` de la última palabra más 0,1 s (la duración la manda ese atributo).
- `V/escena/reparto.js`: `export default { protagonista: {…}, … };` con el reparto del plan.
- `V/escena/historia.js`: importa el reparto, los platós (`./platos/<nombre>.js`) y los actos (`./actos/acto1.js`…), y llama
  a `crearCorto({ duracion, palabras: './palabras.json', platos, reparto, planos: [...acto1, ...acto2, …] })`.
- Para que la escena cargue desde ya, deja cada plató y cada acto como un fichero mínimo que funciona (un plató con su luz
  y su suelo; un acto con un solo plano que empieza en su primera palabra) y borra el ejemplo de la plantilla.
  `python herramientas/fotos.py V --at 1` tiene que dar una foto, no una pantalla negra.

**5.2 · Los platós y el sonido, a la vez** (un solo mensaje con todos los subagentes):

- Un **`constructor-plato`** por plató: el vídeo, el nombre del plató, y su ficha entera copiada del plan (el sitio, la
  luz, las piezas, **las marcas con sus nombres**, los `id`, los planos que lo usan y sus cámaras, y qué personajes actúan
  en él). Deja `V/escena/platos/<nombre>.js` y sus piezas en `V/escena/piezas/`.
- **Un plató «de la librería»** lo copias tú antes de lanzar a su constructor:
  `python herramientas/libreria.py usar <id> V --como <nombre>` (deja `V/escena/platos/<nombre>.js`, con la marca
  `// libreria: <id>` en su primera línea, y sus objetos en `V/escena/piezas/`). Su constructor recibe la ficha del plan
  y que **viene de la librería: lo ajusta, no lo rehace**. Si solo hay que cambiar la luz, ni hace falta constructor.
- El **`sonidista`**, con el nombre del vídeo: hace entera la puerta 6 mientras tanto.

**Lo que comparten varios platós lo escribes tú antes de lanzarlos** (una pieza que sale en tres sitios, como la Mona
Lisa de opus-atracos o el bichito de opus-inventos): `V/escena/piezas/<pieza>.js`, con su foto, y cada constructor la
recibe hecha y la usa sin registrarla otra vez. Y a cada constructor, que **ponga el nombre de su plató delante de las
piezas que registre** (`cuartel-techo`, `sorteo-bombo`): dos constructores a la vez que registran el mismo nombre tumban el
kit entero (pantalla roja).

Cuando vuelvan, **mira tú las fotos de cada plató** (`V/escena/fotos-banco/<plató>/`): un plató que no se reconoce de un
vistazo o que se ve vacío vuelve a su constructor con lo que falla, dicho en concreto. Apunta en `planos.md` las marcas y
los `id` que de verdad han quedado (si alguno cambió de nombre).

**5.3 · Los actos, a la vez** (un solo mensaje): un **`montador-acto`** por acto, con el vídeo, el nombre del acto y sus
números de plano. Cada uno deja `V/escena/actos/<acto>.js` y las fotos de sus planos. La cámara de cada plano, la del plan
(su agente sabe cómo se pide al motor cada técnica de la biblia § 5.3).

**5.4 · Juntar y mirar** (tú):

```bash
python herramientas/fotos.py V --tiempos                  # cuántos planos hay y cuánto dura cada uno
python herramientas/fotos.py V --planos --nombre todos    # una foto a mitad de cada plano, y su hoja
python herramientas/fotos.py V --de 0 --a 3.5 --fps 8 --nombre gancho     # el gancho, casi fotograma a fotograma
python herramientas/fotos.py V --comprobar                # la puerta del motor: tiene que pasar
```

Mira la hoja de todos los planos y cada plano dudoso a tamaño completo, con la lista de abajo. Y una hoja del vídeo
entero a 2 fps (`fotos.py V --de 0 --a <fin> --fps 2 --nombre camara`): de una foto a la siguiente el encuadre tiene que
cambiar casi siempre; dos fotos seguidas iguales son un tramo de cámara quieta, y se arregla en su acto. Y lo que solo se ve con
todo junto: que el paso de un acto al siguiente no salte (un personaje que cambia de sitio o de ropa, una luz que no
toca), que el protagonista sea el mismo de principio a fin, que la luz cuente la historia. Lo pequeño lo corriges tú en el
fichero del acto; un acto entero que no funciona vuelve a su montador con lo que falla.

**Lo que se mira en una foto**:
- ¿Se entiende en un segundo qué pasa y dónde? ¿Está el objeto del chiste a la vista y se reconoce?
- Los personajes: de pie en el suelo (ni flotando ni hundidos), enteros, de tamaño parecido a lo que tienen al lado, mirando
  a lo que pasa, con la cara que toca; el protagonista se distingue.
- Nada importante en la franja de los subtítulos, ni pegado a un borde, ni tapado por algo en primer término.
- Color y luz: saturado, con contraste, la luz del momento de la historia. Nada gris, nada quemado, nada a oscuras.
- La tinta negra dibuja el mundo; ningún plano de color liso sin nada.
- El subtítulo se lee, dice la palabra que toca y no tapa una cara.

**No pasa si**: `--comprobar` falla, hay menos de 15 planos o alguno de más de 5 s, o queda algún plano que no pasa esa lista.

## Puerta 6 · El sonido (deja `V/sonido.json` y `V/audio/mezcla.wav`)

Lo hace el `sonidista` mientras se levantan los platós (5.2). Cuando vuelva, comprueba que hay música, entre 18 y 25
efectos, cada uno en una palabra en la que pasa algo que se ve, y que `python herramientas/mezcla.py V --solo-audio` no
avisa de nada. Si al montar los actos cambió dónde pasa algo, corrige su `palabra` en `V/sonido.json` y vuelve a mezclar.

**Subestimado**: el vídeo corta en seco y da la vuelta, así que la música **no se apaga al final** (`"salida": 0.05` en
la música de `sonido.json`) y el último efecto cae en la última palabra.

**No pasa si**: no hay música, hay menos de 10 efectos, o la mezcla avisa de algo.

## Puerta 7 · La previa y la crítica (deja `V/renders/previa.mp4` y `V/critica-*.json`)

```bash
python herramientas/manos.py render V --previa       # en una máquina alquilada: de 4 a 12 minutos. En primer plano, timeout 2400000
python herramientas/mezcla.py V --render V/renders/previa.mp4       # deja V/renders/<nombre>.mp4 con su sonido
python herramientas/hoja.py V/renders/<nombre>.mp4 --fps 2 -o V/renders/hojas
```

1. Mira **todas** las hojas de la previa (cada fila, 4 s) con la lista de la puerta 5, y ahora además el ritmo: ¿cambia la
   imagen casi cada segundo?, ¿algún tramo se queda quieto?, ¿la luz acompaña a la historia?
2. **Tres críticos a la vez** (un solo mensaje), cada uno con el nombre del vídeo, el fichero (`renders/<nombre>.mp4`), su
   enfoque y la vuelta (`vuelta 1`): `guion` (gancho, guion y ritmo), `imagen` (personajes, platós, luz, cámara y
   subtítulos) y `tecnico` (fallos, sincronía y sonido). Cada uno deja `V/critica-<enfoque>.json` con su `vuelta`.
3. Junta sus cambios en una sola lista, de lo que más espectadores salva a lo que menos, sin repetidos, y **aplícalos tú**,
   acto por acto: son retoques (un encuadre, un tiempo, una expresión, un efecto de sonido) sobre ficheros que ya existen,
   y un subagente por acto cuesta diez veces más que hacerlos tú. Los de sonido van a `V/sonido.json` y se vuelve a pasar
   `mezcla.py --solo-audio`. Cada acto tocado se comprueba con **una hoja** de su tramo, no foto a foto. Un `montador-acto`
   solo si un acto hay que rehacerlo entero. Si un cambio es un error (pide lo que el motor no hace o va contra la biblia),
   no lo hagas y di por qué en el informe; no discutas lo demás. Las cámaras que propone un crítico son orientativas (no
   las ha fotografiado): el encuadre lo decides tú con la hoja delante.
4. **Otra previa y otra crítica solo si algún veredicto era `rehacer`**, y entonces solo el crítico que lo dio, con
   `vuelta 2`. Antes de lanzarlo, aparta lo de la primera vuelta: `mkdir -p V/renders/previa1 && mv V/critica-*.json
   V/renders/previa.mp4 V/renders/previa1/` (y su hoja), y apúntalo en `ESTADO.md`. Así nadie toma una crítica vieja por
   nueva si la sesión se corta a medias. Con todo en
   `mejorar`, lo corregido lo compruebas tú en las hojas y se va al render final: una segunda vuelta de tres críticos
   costó tanto como montar medio vídeo y devolvió otra lista de retoques. **Dos vueltas como mucho, en cualquier caso.**

**No pasa si**: el render falla (lee el final de `V/renders/manos-previa/manos.log`: si es de la escena, se corrige; si es
de la máquina, se pide otra vez, una vez), o la última crítica de algún enfoque sigue en `rehacer`.

## Puerta 8 · El máster (deja `V/renders/<nombre>.mp4`, `V/renders/descripcion.txt` y `V/INFORME.md`)

```bash
python herramientas/manos.py render V                # el render final (primer plano, timeout 2400000)
python herramientas/mezcla.py V                      # la mezcla y el máster, y los créditos en renders/descripcion.txt
python herramientas/hoja.py qa V/renders/<nombre>.mp4     # el control de calidad: tiene que pasar
python herramientas/hoja.py V/renders/<nombre>.mp4 --fps 2 -o V/renders/hojas
python herramientas/manos.py limpiar                 # ninguna máquina se queda viva
```

Mira las hojas del máster una última vez. En un short vertical, haz también **la portada de TikTok** (la sección «La
portada de un short»: `V/portada.json` y `python herramientas/miniatura.py portada V`, que deja `renders/portada.png`). Completa `V/renders/descripcion.txt` (después de la última `mezcla.py`, que lo
reescribe con los créditos), todo en el idioma del vídeo, con este orden y estos encabezados tal cual:

```
Títulos posibles:
1. … (menos de 60 caracteres, sin cebo falso; tres, con los moldes del modo duelo)

<la descripción: dos frases sin el final>
Dato real: <el mecanismo de verdad, en una o dos frases, y el caso real si lo hay>

YouTube Shorts:
#Shorts #… #…

TikTok:
#… #… #…

Facebook Reels:
#Reels #… #…

Facebook (200):
<el texto de Facebook: gancho y hashtags, 200 caracteres como mucho contando los hashtags>

Etiquetas (YouTube):
…, …, … (hasta 15, separadas por comas)

Comentario fijado:
<subestimado: una pregunta corta que divida a la gente sobre el final injusto («¿Tú lo habrías echado o le habrías hecho
caso?»); se publica como primer comentario y se fija. En un duelo, también vale: «¿Tú habrías apostado por el raro?»>

<los créditos que puso la mezcla, sin tocar>
```

**Los títulos y el SEO, con las skills `yt-package` y `yt-seo`** (`.claude/skills/`, de youtube-agent-skill, MIT). Úsalas
así, que aquí nadie contesta:
- **Los moldes del modo duelo** (el dueño, 13-12-2026): en español, «Todos se rieron de su ___», «Le dijeron el ___ por
  ___» o «Le echó ___ a su ___ y todos se rieron»; en inglés, «Everyone laughed at his ___», «They called him ___ for
  ___» o «He put ___ in his ___ and everyone laughed». De 60 caracteres como mucho, sin contar el final.
- **Con el subestimado**, además: la paradoja tal cual («Parir en la calle era más seguro»), «Lo echaron por tener
  razón sobre ___», «Se rieron de él por preguntar por qué ___»; en inglés, «They fired him for being right about ___».
- **Títulos** (`yt-package`): escribe diez en `V/tmp/titulos.txt` (uno por línea), pásalos por
  `python .claude/skills/yt-package/title.py V/tmp/titulos.txt` (con `python`, no `python3`) y quédate con los tres
  mejores para «Títulos posibles»: menos de 60 caracteres, y lo esencial (el sujeto y lo raro) dentro de los primeros
  40, que es lo que se ve en el móvil. Sus listas de palabras vagas están en inglés: en otro idioma, aplica la idea (un
  número, un nombre o una fecha antes que un adjetivo). **Miniatura de YouTube, no**: los Shorts no la usan (los largos, sí: «La miniatura de un largo»). **Portada, sí**: la de TikTok (la sección «La portada de un short»).
- **Descripción** (`yt-seo`): las dos líneas dicen lo que el vídeo da con las palabras que alguien buscaría. Escribe las
  **tres búsquedas** que este vídeo debería ganar y comprueba que el título elegido y esas dos líneas llevan sus
  palabras; apúntalas en `V/INFORME.md`. Las **etiquetas**, hasta 15: variantes, nombres reales y lo que la gente
  teclea; nada que no sea de esta historia ni ningún canal.
- Lo que esas skills piden de **leer `voice.md` o pedir vídeos al usuario**, y de **acabar preguntando «ship it?»**,
  aquí no vale: la voz es la de la biblia, y lo que se publica lo decide esta puerta.

**Los hashtags**, distintos por plataforma porque cada una los usa a su manera:
- **De 5 a 8 en cada plataforma** (el dueño, 09-12-2026: «al menos 5»).
- **YouTube Shorts**: `#Shorts` y **de 4 a 7** del tema (el fenómeno, el oficio, el lugar). Los tres primeros salen encima
  del título; con más de 15, YouTube los ignora todos.
- **TikTok**: **de 5 a 8**: uno o dos del nicho amplio (`#curiosidades`, `#historia`, `#ciencia`…) y el resto concretos de
  esta historia (que alguien buscaría). Sin cadenas de diez. **En español, los del modo duelo** (el dueño, 13-12-2026):
  `#historia #ciencia #curiosidades #SabiasQue #datoscuriosos #shorts #reels #parati`, tal cual, en TikTok, en
  «Facebook Reels» y en «Facebook (200):».
- **Facebook Reels**: `#Reels` y **de 4 a 7** del tema.
- **«Facebook (200):»**, el texto que se pega en Facebook (el dueño, 09-12-2026): **200 caracteres como mucho, hashtags
  incluidos**, que es lo que se ve sin «Ver más». Una o dos frases con el gancho (la burla y la pista del giro, sin
  destriparlo; mejor si acaba en suspense o en pregunta) y, en otra línea, de 3 a 6 hashtags de los de Facebook (`#Reels`
  primero en un vertical; en horizontal, sin él). Cuéntalo: `len()` del bloque entero. Los créditos no caben: el panel
  los da aparte para el primer comentario.
- Todos de verdad de esta historia, sin tildes ni espacios dentro (`#ingenieria`, no `#ingeniería`), y **nunca el nombre
  ni el usuario del canal de referencia ni de otro canal** (aunque el encargo lo nombre), ni marcas.

Y compruébala: `python herramientas/hoja.py descripcion V` (tiene que pasar). Lo que se pega en cada plataforma sale de ella solo
(`python herramientas/plataformas.py V`; el panel lo enseña en pestañas YouTube, TikTok y Facebook).

**`V/INFORME.md`**, lo único que leerá quien lo encargó, además del vídeo:
- La historia y el gancho elegidos, y por qué. Las fuentes.
- Las medidas: palabras, duración, planos, platós, cambios de luz, efectos de sonido.
- Lo gastado: llamadas a la voz y caracteres; `python herramientas/manos.py gasto --dias 1` (lo de este vídeo); y el tiempo
  que llevó cada puerta.
- Las críticas: sus veredictos, lo que cambiaste y lo que no (y por qué).
- **Lo que falló y cómo lo resolviste**, con el detalle que le ahorre el tropiezo al siguiente: qué pediste al motor que no
  sabía hacer, qué tuviste que arreglar en tu copia (fichero y cambio), qué herramienta dio un error o tardó de más, qué
  subagente volvió con algo que no valía, qué parte de esta skill, de la biblia o de `motor/API.md` no estaba clara o
  estaba equivocada.
- Lo que, mirándolo ahora, sigue sin estar al nivel de la referencia.

## Horizontal y largo (`"formato": "horizontal"`, de 3 o 4 minutos, para YouTube)

Desde el 09-12-2026 un encargo puede ser **horizontal (16:9, 1920×1080) y de 3 o 4 minutos**, para YouTube normal (y
Facebook). La escena ya nace en ese tamaño y el motor encuadra con esa proporción (`motor/API.md`, § 6). Donde choque con
el resto de la skill, manda esto:

- **La historia**: la misma idea (un hecho real, alguien que parece absurdo y acaba teniendo razón), pero en 3-4 minutos
  un solo giro no aguanta. Va en **tramos**: el gancho (los primeros 10 s, igual de seco que en un short), lo que está en
  juego, **dos o tres tramos de escalada** que acaban cada uno en una vuelta de tuerca o una pregunta (**un gancho de
  retención cada 30-45 s**: una cifra rara, la burla que sube, «y entonces llegó…»), la señal rara con sus números y el
  giro final, que acaba en la imagen del desastre. El mecanismo se puede contar algo más (su comparación cotidiana), pero
  la moraleja sigue sin decirse. Hasta **cuatro líneas de diálogo** de la autoridad o de otros personajes.
- **Las palabras**, las de la carta para su duración.
- **El plan**: un plano cada 3-4 s (en 3 minutos, de 45 a 60; en 4, de 60 a 80), **de 6 a 10 platós** (primero de la
  librería), **de 3 a 5 cambios de luz**, y **de 8 a 12 actos** de tamaño parecido (un `montador-acto` por acto, todos a la
  vez). El modo rápido vale igual: un crítico y sin previa.
- **El encuadre en 16:9**: aprovecha el ancho (dos personajes enfrentados a los lados, el sitio entero, profundidad); no
  lo centres todo. Los subtítulos van al 85 % de la altura: nada importante entre el 78 y el 92 %. La cámara, igual de viva
  (biblia § 5.3), con un encuadre nuevo cada 2-3 s.
- **El sonido**: la música puede cambiar entre tramos (dos temas como mucho) y van **de 40 a 70 efectos**.
- **La descripción** (puerta 8), con estos apartados en vez de los de un short, y comprobada con `hoja.py descripcion`:

  ```
  Títulos posibles:
  1. … (tres, menos de 60 caracteres)

  <la descripción: dos líneas de gancho y, debajo, un párrafo corto con lo que cuenta el vídeo>

  Capítulos:
  0:00 <el gancho>
  0:42 <el tramo siguiente>
  … (uno por tramo, al menos tres, cada uno de 10 s o más; los segundos, de `voz/palabras.json`)

  YouTube:
  #… (de 5 a 8, sin #Shorts)

  Facebook:
  #… (de 5 a 8)

  Facebook (200):
  <el texto de Facebook: gancho y hashtags, 200 caracteres como mucho contando los hashtags>

  Etiquetas (YouTube):
  …, …, … (hasta 15)

  <los créditos que puso la mezcla, sin tocar>
  ```

- **La miniatura** (puerta 8 de un largo): la sección «La miniatura de un largo».
- **La portada** (puerta 8 de un short vertical, original o versión): la sección «La portada de un short».

## La portada de un short (shorts verticales y sus versiones; las copias en 16:9 y los largos, no)

En TikTok, quien entra al perfil decide si seguir mirando la cuadrícula. Con fotogramas sueltos («propósito.», «medalla.»)
no sabe de qué va cada historia y se va (el dueño, 11-12-2026). Cada short lleva una **portada de 1080×1920 con un título
grande**, que se sube en TikTok con «Editar portada».

**Todas con la misma plantilla** (el dueño, 14-12-2026): misma letra, mismos colores y mismo sitio. **El texto lo pone
`miniatura.py`, con código**: tú eliges el fotograma, el encuadre y el título.

1. **El fotograma**: `python herramientas/miniatura.py elige <nombre>` propone los 5 mejores segundos del máster entre el
   20 y el 85 % (nítidos por la varianza del laplaciano, sin corte ni barrido, y con la zona del título lisa), gratis y
   sin pintar nada. No sabe dónde están los personajes: mira esos segundos y las hojas (`renders/hojas/`) y quédate con
   uno donde se vean
   **juntos el protagonista y el que se burla de él**, los dos enteros y con la cara clara; **el que se burla, riéndose o
   señalando**. Mejor con **cielo o fondo liso arriba**. Sin desenfoque de movimiento ni transición. Saca su foto limpia,
   sin subtítulos (el máster los lleva quemados): `python herramientas/miniatura.py foto <nombre> --at <s>[,<s2>]`, y
   **mírala**: puede salir con otro encuadre que el del máster.
2. **El encuadre, con la cámara y no pegando** (el dueño, 14-12-2026: alejar la foto y rellenar alrededor con ella misma
   desenfocada se ve pegado, no nativo; la plantilla ya no lo hace). Los dos personajes van **del 50 al 80 % de la
   altura**, sin que nadie quede cortado, y arriba entra cielo de verdad: rehaz la foto con la cámara del plano retocada,
   `python herramientas/miniatura.py foto <nombre> --at <s> --abre <1 a 1.4> --baja <0 a 0.3> [--lado <-0.3 a 0.3>]`.
   `--abre` abre el campo de visión (para que quepan enteros; cuanto menos, más grandes se ven en la cuadrícula),
   `--baja` inclina la cámara hacia arriba (lo de la foto baja esa fracción de la altura) y `--lado` la gira (positivo:
   lo de la foto va a la derecha). En el riel: `--abre 1.12 --baja 0.2`. **Mira la foto** y ajusta hasta que las cabezas
   queden hacia el 50 % y los pies hacia el 80 %. Apúntalo en `portada.json` (`"camara": {"t": 19.0, "abre": 1.12, "baja": 0.2}`; sin `fondo`, la portada pinta sola el mejor segundo de `elige` con esa cámara) y deja
   `encuadre` en `{"x": 0.5, "y": 0.5, "zoom": 1, "a": 0.5}` (el `zoom` de 1 a 2.2 solo acerca).
   La zona del título (del 15 al 40 %) queda sobre el cielo, y la plantilla la oscurece con un degradado negro de arriba
   abajo.
3. **El título** (`texto`): **4 palabras como mucho**, 2 líneas como mucho (con «|» eliges el corte), que diga la cosa
   absurda («¿UNA VÍA|CON HOYOS?», «¡UN PUENTE|FLOJO!»), en el idioma del vídeo. **Revisa la ortografía y las tildes**
   (¿VÍA?, ¿AÉREO?, ¿ÉL?) y los signos de apertura (¿ ¡) antes de montar. La cinta roja con «SE BURLARON DE ÉL
   #<número>» (en inglés, «THEY LAUGHED AT HIM #<número>») la pone sola. **El número lo pone el dueño**: el
   que traiga el encargo o la petición va en `portada.json` como `"numero"` (o `portada <nombre> --numero 12`), y no se
   cambia; solo sin él se usa el del vídeo en `publicar/`.
4. `python herramientas/miniatura.py portada <nombre>` (deja `renders/portada.png` y dice entre qué alturas va el texto)
   y **mira `renders/portada-hoja.jpg`**: a la izquierda, cómo sale en la cuadrícula del perfil (el recorte 3:4,
   pequeño); a la derecha, entera. **El texto nunca toca una cabeza**; nada importante en el 15 % de arriba, el 20 % de
   abajo ni el 15 % de la derecha. Si no, cambia el encuadre (o el fotograma) y vuelve a montar.
5. `publicar.py` la deja en `publicar/` con su número e idioma (`001 - portada (ES).png`), y el panel la enseña para
   descargarla.

## La miniatura de un largo (horizontales de 3-4 minutos y recopilaciones; los shorts y sus copias en 16:9, no)

En un vídeo largo la miniatura y el título deciden el clic. Se hacen **tres variantes** (A, B y C) para subirlas a
«Probar y comparar» de YouTube, que se queda con la que más se ve. La meta es un CTR del 6 al 10 %; no se puede asegurar,
pero esto es lo que suele llegar:

1. **El fondo, una foto limpia de la escena** (el máster lleva los subtítulos quemados):
   `python herramientas/miniatura.py foto <nombre> --at 12.4,31.2,40` (en una recopilación, `--de <historia>-h` por cada
   historia de la que saques foto). Busca antes los segundos en la hoja del máster: el momento de más emoción (la cara de
   sorpresa, de miedo, de risa), el objeto del chiste bien a la vista, o el desastre a punto de pasar.
2. **`V/miniatura.json`** (la forma, en `herramientas/miniatura.py`), una variante por idea distinta, no tres casi iguales:
   - **Una cara grande**: `encuadre` con `zoom` de 1.4 a 2 sobre el personaje; que ocupe un tercio del alto como poco.
   - **El sujeto en el tercio contrario al texto** (texto a la derecha → el personaje entre el 25 y el 40 % del ancho).
   - **De 1 a 3 palabras** que no repitan el título y abran la pregunta («¿Y ESE RUIDO?», «NADIE LE CREYÓ», una cifra).
     Con «|» eliges el corte de línea. La última línea va en `color`: amarillo `#FFE600`, rojo `#FF3B3B` o verde
     `#7CFF4F`, el que más contraste con el fondo.
   - **Nunca abajo a la derecha** (ahí YouTube pone la duración) ni texto sobre la cara.
   - En una recopilación: el personaje más fuerte de las historias, o dos de historias distintas, y una promesa común
     («4 LOCOS GENIALES»).
   - Que encaje con el primero de los títulos (la skill `yt-package`: título y miniatura, una sola idea, distintas palabras).
3. `python herramientas/miniatura.py montar <nombre>` y **mira `renders/miniaturas-hoja.jpg`**: cada variante a 360 px y a
   168 px (como sale en el móvil). Si a 168 px no se lee el texto o no se entiende la cara, cambia el encuadre o el texto
   y vuelve a montar.
4. En la descripción no hace falta nada: `publicar.py` deja las tres en `publicar/` con su número (`R001 - miniatura A.jpg`).

## Una copia en 16:9 (encargo con `horizontal_de`)

Un short terminado pasado a horizontal (el panel: «Pasar a 16:9»): la misma escena, la misma voz y el mismo sonido,
renderizados a 1920×1080. No es un vídeo largo: dura lo que el short, sirve para YouTube normal y Facebook, y es la pieza
con la que se hacen las recopilaciones. Tu trabajo es **el repaso de los encuadres para el ancho** (la carta trae los
pasos):

- En vertical, lo de los lados no se veía; en 16:9 se ve casi el triple de ancho. Busca en la hoja de todos los planos los
  lados vacíos o sin terminar, el sujeto pequeño o descentrado, alguien cortado, algo importante en la franja de los
  subtítulos (del 78 al 92 % de la altura). Arréglalo en la cámara de su acto (`lado`, `plano`, `desplaza`, `focal`: dos
  personajes enfrentados a los lados funcionan mejor que uno en el centro).
- Si a un plató le faltan los lados, complétalo (piezas del kit o de la librería): al acabar, ese plató vuelve a la
  librería como versión mejorada de su ficha, más completo para todos.
- No toques el guion, la voz, los tiempos ni el sonido.
- **La descripción**: la del original (`original/descripcion.txt`) para YouTube normal y Facebook: los mismos títulos, la
  misma descripción, «YouTube:» con 5 a 8 hashtags **sin #Shorts**, «Facebook:» con 5 a 8, «Facebook (200):» (sin
  `#Reels`), las etiquetas y los créditos
  (los pone la mezcla). Sin capítulos (es corto).

## Una recopilación (encargo con `"tipo": "recopilacion"`)

Tres o cuatro shorts ya terminados, en 16:9 y en el idioma de la recopilación, encadenados en un vídeo largo para YouTube
(el panel: «Nueva recopilación»; el dueño, 09-12-2026). Las historias no se rehacen: el panel ya ha encargado lo que les
faltaba (su versión en el idioma, su copia en 16:9). Lo tuyo es **lo que las une**: escribir `V/recopilacion.json` y
montarla con `python herramientas/recopilar.py montar <nombre>`, que graba las voces, monta y escribe la descripción.

```json
{"tema": "lo que tienen en común",
 "titulos": ["tres títulos de menos de 60 caracteres, que prometen lo que une a las historias"],
 "descripcion": "dos líneas de gancho\n\ny un párrafo corto con lo que cuenta el vídeo, sin destripar los giros",
 "presentacion": "1 o 2 frases (6-10 s): el gancho que une las historias, sin destripar ninguna",
 "puentes": ["una frase (3-5 s) antes de la historia 2", "antes de la 3", "antes de la 4, si la hay"],
 "cierre": "1 o 2 frases: el remate común y una pregunta para los comentarios (sin pedir suscripciones a gritos)",
 "hashtags_youtube": "#… (de 5 a 8, sin #Shorts)", "hashtags_facebook": "#… (de 5 a 8)",
 "etiquetas": "…, …, … (hasta 15)"}
```

- Todo en el idioma de la recopilación, con el mismo tono del narrador de las historias.
- **Los puentes no destripan** la historia que viene: la anuncian («Pero lo de este ingeniero fue todavía más raro»).
- `montar` pone **los capítulos solo** (uno por historia, con su segundo) y los créditos de música y efectos de todas.
- Mírala en su hoja (los intermedios van **sin letras encima**: solo la imagen y la voz; nada en negro) y pasa `hoja.py qa` y `hoja.py descripcion`.
- Y **su miniatura**: la sección «La miniatura de un largo».

## Una versión en otro idioma (encargo con `version_de`)

El dueño publica cada historia en dos idiomas: **el inglés en YouTube, el español en TikTok y Facebook** (09-12-2026). La
versión es **el mismo vídeo** con otra voz y otros subtítulos: la imagen, la cámara, la música y los efectos no cambian, y
no cuenta como historia nueva (no pasa por la puerta 1 ni por `historias.jsonl`). Su carta trae los pasos; lo que importa:

- **Una línea de `guion.txt` por cada línea de `original/guion.txt`, en el mismo orden.** Todo lo que va atado a una
  palabra (los planos, la cámara, las acciones, la boca de quien habla, los efectos de sonido, los subtítulos) se
  recoloca solo (`herramientas/version.py tiempos`) en la misma frase y en la misma posición dentro de ella. Si cambias
  el número de líneas, no se puede.
- **Adaptada, no literal**: como la diría un narrador nativo, pero diciendo lo mismo, con el mismo objeto del chiste, las
  mismas cifras (en letra), las dos líneas de la autoridad entre comillas y nada que no esté en `investigacion.md`. Las
  palabras, las de la carta para la duración del encargo; si la voz no cabe, se cambian palabras dentro de las líneas.
- `tiempos` parte siempre del original guardado en `original/`: se puede repetir tras cada toma de voz. Lo que
  corrijas después a mano en un acto, hazlo después de la última vez que lo pases.
- Mírala en una hoja de todos los planos: cada plano tiene que seguir enseñando lo que dice su frase.
- Su descripción es la de la puerta 8, en su idioma. Al acabar, `fabrica.py` le da **el número de su original** y la
  copia en `publicar/` (`herramientas/publicar.py`).

## Si algo falla

- **Una herramienta da un error**: léelo entero, casi siempre dice qué hacer. Si es de la red o de la máquina alquilada,
  una vez más enseguida; si falla igual, se apunta y se sigue por otro lado. Nunca una espera larga a que se arregle solo.
- **La pantalla sale negra**: un fichero de la escena no carga; `fotos.py` dice cuál. **Roja**: el motor dice qué le falta.
- **El motor no sabe hacer algo**: primero, otra forma de enseñar lo mismo con lo que hay; si no, una pieza nueva escrita
  con las ayudas del kit (`motor/API.md` § 12); en último caso, se cambia el plano.
- **No llegas al final** (el cupo, el tiempo): deja `ESTADO.md` exacto y `INFORME.md` con lo hecho y lo que falta.
- **Retomas una sesión que se cortó desde fuera**: lo primero, `python herramientas/manos.py limpiar`. Una máquina que
  alquiló la sesión cortada puede seguir viva y cobrando (pasó en opus-deportes), y `limpiar` deja en paz las que otro
  vídeo esté usando. Luego, `ESTADO.md` contra los ficheros: puede ir por detrás (mira la `vuelta` de cada
  `critica-*.json` y las fechas de los renders).
