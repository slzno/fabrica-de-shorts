# La biblia del formato

Lo que hace que estos shorts funcionen, medido sobre 31 shorts de un canal de referencia del formato, estudiado en privado:
de ahí salen reglas y números. Nunca se copia un guion, un personaje, un plano ni una frase suya, y ningún canal se nombra
en ningún vídeo ni en ninguna descripción. Si tienes material de estudio propio, va en `referencias/` (no viene en el
repositorio).

## 1. El formato en cuatro líneas

- Un short vertical de **61 a 63,5 s** por defecto (62 s, como los que mejor van de la referencia; o de 55 a 59,5 si el
  encargo pide 58, para publicar en todas las plataformas, § 2) que cuenta **una fábula con un mecanismo real escondido**,
  en uno de **cuatro tipos de historia que se van turnando** (§ 3.1 bis), todos con **el esqueleto del puente** (§ 3.1 ter): casi siempre alguien hace algo que parece una
  tontería, todos se ríen de él, y al final resulta que sabía algo que los demás no.
- Una sola voz de narrador, rápida y sin pausas, desde el primer fotograma. Sin intro, sin logo, sin despedida, sin «sígueme».
- Personajes de dibujo plano (cabeza blanca y redonda, cuerpo de tubo, brazos de palo) dentro de mundos 3D de dibujos con
  mucho color. Cada frase se ve, literalmente, y la imagen cambia casi cada segundo.
- Subtítulos de una palabra, grandes y blancos, en el centro de la pantalla.

## 2. Lo medido

| | mínimo | mediana | máximo |
|---|---|---|---|
| Duración | 31 s | **60 s** | 78 s |
| Palabras | 112 | **220** | 295 |
| Palabras por segundo | 3,36 | **3,69** | 4,14 |
| Pausas de más de 0,25 s, sumadas en todo el vídeo | 0 s | **1,1 s** | 2,8 s |
| Palabras por frase | 9 | **15** | 22 |
| La voz empieza en el segundo | 0,0 | **0,0** | 0,0 |

- Los que mejor van duran de **58 a 67 s**; sus diez más vistos, de **61 a 68 s** con 220-247 palabras (revisado el
  09-12-2026). Por eso **la duración por defecto es 62 s** (el dueño, 09-12-2026), con 58 s a elegir. Los de 31 a 41 s (explicaciones sin historia) son, con diferencia, los que peor
  fueron.
- **Con 58 s, por debajo de 60 siempre**: a 64 s no hay garantía en todas las plataformas (Snapchat Spotlight, y YouTube con
  una reclamación de Content ID de la música). No cuesta nada: la mitad de los de la referencia duran 60 s o menos y van
  igual de bien.
- **Salvo para TikTok** (el dueño, 05-12-2026): su programa de creadores solo paga los vídeos de **más de un minuto**, así
  que un encargo de 62 o 65 s (`duracion_min` y `duracion_max` en `encargo.json`) va de 61 s en adelante, y uno que se
  queda en 59 ahí no cobra. Lo que dice esta biblia de palabras y planos es para 58 s: con más tiempo, más palabras (las
  que dice la carta del vídeo) y algún plano más; lo demás, igual.
- El vídeo **acaba en la última palabra**. La última frase es el remate; después no hay nada.
- Cortes en seco, casi ninguno (0 o 1 por vídeo): la cámara viaja de una cosa a la siguiente.

## 3. El guion

### 3.1 La historia que vale

Tiene que tener las cuatro cosas. Si falta una, se busca otra historia.

1. **Un acto que parece absurdo y se puede dibujar**: serrar huecos en una vía, echar aceite al mar con piratas detrás, pintar
   una celda de rosa, apostar todo al caballo más lento. Un objeto, una acción, una cifra concreta.
2. **Alguien que se ríe o se enfada** (el jefe, el capitán, el rival, la corte entera) y hace lo «sensato», y durante un rato
   parece que gana.
3. **Un mecanismo real** que lo explica: física, psicología, una ley, una trampa matemática, un truco de ingeniería. Tiene que
   ser verdad y poder explicarse con una comparación de andar por casa.
4. **Un remate con ironía**: el mecanismo actúa en el último segundo, casi siempre sobre el que se reía.

**Fábula, no documental** (el dueño, 09-12-2026): lo verdadero es **el mecanismo**, y la historia se inventa a su
alrededor, verosímil y sin nombres. «Él», «el emperador», «un pueblo», «una fábrica»; ni nombres propios, ni años, ni
«en la Segunda Guerra Mundial» en la voz, salvo que el nombre sea el chiste. Un caso histórico se cuenta como fábula
inspirada en él (los personajes y las escenas, inventados; el mecanismo, el real) y el caso de verdad, con su nombre, su
fecha y sus fuentes, va en `investigacion.md` y en la descripción. Un guion que empieza como una clase («En 1965…»,
«Heinrich Schliemann cavó…») no vale. Lo mismo con un mito (Troya, Aquiles): se cuenta como fábula o leyenda, nunca como
si hubiera pasado, y el mecanismo real puede ser el de la leyenda (un caballo hueco, un talón sin proteger).

Lo que no funcionó en la referencia: la explicación pura sin personaje ni conflicto (cómo funciona algo, sin nadie que lo
haga), la ficción triste sin mecanismo real, y lo muy corto.

### 3.1 bis Los cuatro tipos de historia, turnándose

La referencia no cuenta siempre la misma historia: alterna estos cuatro. Aquí también: **nunca el mismo tipo dos vídeos
seguidos**, y ninguno más de la mitad de las veces (la carta de cada vídeo dice cuáles se han usado últimamente). El
tipo se apunta en la primera línea de `investigacion.md` después del título: `Tipo: raro | tu | engaño | porque`.

| Tipo | Qué es | Ejemplos propios (no de la referencia) |
|---|---|---|
| **raro** · el raro que tenía razón | Alguien hace algo absurdo, se ríen de él, el rival hace lo sensato y va ganando, y el mecanismo le da la vuelta | Un herrero que mete las espadas en orina; un capitán que pinta el barco a rayas |
| **tu** · tú dentro de un sistema raro | Segunda persona: «Imagina que…», «Ganas un premio y vas a cobrarlo…». Una ley, una costumbre o un truco de un sitio real, que vives paso a paso hasta entender la trampa | El país donde no te pueden despedir y te pasan al cuarto sin trabajo; el hotel donde el piso 4 no existe |
| **engaño** · un engaño o un crimen con giro | Alguien hace algo raro y nadie entiende para qué; el giro revela el plan (una estafa, una venganza, un negocio). Puede no tener ciencia: el mecanismo es el plan, y es de verdad posible | El que vendía relojes parados a propósito; la viuda que no desenterró al que tocaba la campana |
| **porque** · ¿por qué pasa esto? | Algo que pasa una y otra vez sin explicación, la gente prueba arreglos que lo empeoran, y el mecanismo (psicología, física) lo explica al final | Todos chocan contra el único árbol de la carretera; en el ascensor nadie habla |

En los cuatro hay las cuatro cosas del § 3.1 (en **tu** y **porque**, «alguien que se ríe» puede ser quien te dice que es
normal, o la gente que propone el arreglo equivocado), y en los cuatro el narrador es el mismo.

**Al menos dos aprietos antes del giro** (como los diez más vistos de la referencia): la tensión se repite y crece, no
sube una sola vez. La señal llega y no pasa nada, y todos se ríen más; luego llega entera. La policía se ríe; cierran con
llave y aun así sigue pasando; él mismo se pone a vigilar y le pasa a él. Cada aprieto, con su burla o su golpe nuevo.

### 3.1 ter La fórmula del puente: obligatoria en todos los vídeos

**Todos los vídeos llevan este esqueleto, sea cual sea su tipo** (el dueño, 11-12-2026). «Él colgó su puente flojo a
propósito: ocho metros de panza» va por **992.000 visualizaciones** en Facebook (1.329 seguidores nuevos); el siguiente,
la llave que gotea (el mismo esqueleto), 28.000; los demás, de 100 a 10.000. Ganó en todo, por poco en cada número, y
eso basta para que Facebook lo empuje (el 99 % de las vistas llegan de gente que no te sigue):

| | Puente | Llave que gotea | Muro de hielo | Árbol |
|---|---|---|---|---|
| % medio visto | **62 %** | 55 % | 57 % | 48 % |
| Llegan al segundo 20 | **51 %** | 47 % | 48 % | 40 % |
| % de me gusta | **2,54 %** | 1,47 % | 1,60 % | 1,60 % |
| Compartido | **51** | 3 | 4 | 0 |

**La fórmula, en una frase:** alguien hace algo «mal hecho» a propósito, contra lo que cree todo el mundo, frente a
alguien que lo hace «perfecto»; la naturaleza decide quién tenía razón, y lo perfecto acaba destruido a la vista de todos.

**El guion, en 62 s:**

| Tramo | s | Qué va |
|---|---|---|
| Gancho | 0–3 | Quién hizo lo absurdo, a propósito, con una cifra que se ve («ocho metros de panza sobre un barranco») |
| Lo que se juega, ya con conflicto | 3–8 | El peligro físico o la pérdida total, y el rival. Nada de «Verás, en su pueblo…»: en el segundo 6 se va la gente |
| Lo perfecto contra lo mal hecho | 8–20 | El experto hace lo lógico; el raro (el joven, el nuevo, el de fuera), justo lo contrario |
| La burla | 20–25 | Una frase de quien manda y un apodo («¿Esto es un puente o un tendedero?») |
| Dos aprietos de la naturaleza | 25–48 | Calor, frío, viento, agua, peso: a lo perfecto le pasa algo raro y lo raro sigue igual, con fechas y cifras que suben (agosto, enero, treinta bajo cero) |
| La última burla | 48–52 | El burlón remacha justo antes del golpe |
| El golpe | 52–62 | Lo perfecto se destruye a la vista y lo raro aguanta, con un detalle irónico (la medalla clavada en la entrada mientras el puente se va al río) |

**En cada tipo** (§ 3.1 bis), el mismo esqueleto: en `raro`, tal cual; en `tu`, lo «mal hecho» lo haces tú («Tú cuelgas
tu puente flojo y todo el pueblo se ríe…»); en `engaño`, lo «mal hecho» es la trampa, y lo que destruye a lo perfecto es
el plan (con la naturaleza o el mundo físico de su lado); en `porque`, la pregunta es por qué aguantó lo absurdo y cayó
lo perfecto, y los arreglos equivocados son de quien hace lo «perfecto». Si una idea no cabe en el esqueleto, se cambia
de idea, no de esqueleto.

Lo que tiene que tener cada historia (sin repetir el mecanismo ni el objeto de otra):

1. **Va contra una intuición que tiene todo el mundo** («un cable tenso es más fuerte»): lo absurdo se entiende sin saber
   nada del tema. Si para ver que es raro hace falta contexto (qué es el aserrín en el hielo, por qué sacudir árboles), peor.
2. **Una estructura o una cosa grande, «mal hecha» a propósito, frente a la «perfecta»**, y **la naturaleza de juez**: el
   frío, el viento, el agua, el peso, el tiempo. Nadie tiene que tener razón: lo decide el mundo.
3. **Peligro que se siente**: si falla, alguien se cae, se ahoga, se queda sin casa. Con lo que está en juego un premio o
   un encargo (el árbol), mucho menos.
4. **Se ve en un segundo y lleva una cifra**: un puente que cuelga sobre un barranco, «ocho metros de panza».
5. **Dos aprietos con el clima** (el verano lo afloja, el invierno lo tensa y «zumba») antes del golpe.
6. **El final es destrucción a la vista**, con un detalle irónico (la medalla clavada en la entrada mientras el puente se
   va al río tabla por tabla).

La historia vale si se entiende sin saber nada del tema, se ve en un segundo, su mecanismo es real y comprobado (aunque
la historia sea inventada) y, si falla, alguien se cae, se ahoga o se queda sin casa: un premio en juego no basta.

Ideas con ese esqueleto (cada una con su mecanismo propio, comprobado): la valla llena de agujeros frente al muro macizo
en un huracán; la presa curvada hacia el agua frente a la recta; el tejado empinado frente al plano en la gran nevada; la
chapa ondulada frente a la plancha gruesa; la casa sobre pilotes frente a la de cimientos hondos en la riada; el
barco de casco flexible frente al rígido en la tormenta.

**Los primeros 6 segundos.** En los cuatro reels, la mayor parte de la gente se va en el **segundo 6**: es la segunda
frase, la del contexto («Verás, el alcalde paga…»). El peligro y lo que se juega tienen que estar **en la primera frase o
pegados a ella**, y la segunda ya tiene que traer conflicto (el rival, la burla), no explicación. El contexto, en media
frase y después.

### 3.2 El gancho: la primera frase

Una sola frase, de 8 a 16 palabras, que es un **hecho paradójico dicho sin preparación**. Empieza en el fotograma 1 y ya se
está viendo. Los moldes, con ejemplos propios (no de la referencia):

| Molde | En la referencia | Cómo es | Ejemplo |
|---|---|---|---|
| **Él hizo** | 11 de 31 · los dos mejores de todos | «Él» sin nombre + verbo de acción en pasado + objeto + detalle que lo vuelve absurdo | «Le vendió la Torre Eiffel a un chatarrero, y no era suya.» |
| **Si tú** | 7 de 31 · en la media | «Si haces X, pasa Y», con Y inesperado | «Si silbas la nota exacta en un teléfono, la centralita te obedece.» |
| **Un oficio hizo** | 5 de 31 · en la media | «Un herrero», «un científico», «un ladrón» + acto con consecuencias | «Un contable descubrió el fraude contando cuántos números empezaban por uno.» |
| **Hicieron** | 2 de 31 · por encima | Un grupo hace algo raro a alguien o a algo | «Enterraron el tesoro del banco en mitad de la plaza, a la vista de todos.» |
| **Es ilegal, pero** | 2 de 31 · muy por encima | Una prohibición y su contradicción a la vista | «Apostar es ilegal en ese país, y hay una sala de juego en casi cada calle.» |
| **Mira** | 2 de 31 · por debajo | Señala algo que se ve y promete un truco | «Mira estos dos billetes: uno es falso y se nota sin tocarlo.» |
| **Una pregunta** | 1 de 31 · el peor | «¿Cómo sabe…?» | No se usa. |

Si tienes tu propio estudio de ganchos, va en `referencias/ganchos.md`.

Reglas del gancho: nada de preguntas («¿Sabías que…?», «¿Cómo…?»), nada de «Hoy te cuento», ningún nombre propio que haya
que conocer, ninguna fecha delante. Y lo que promete se cumple antes de que acabe el vídeo.

### 3.3 La estructura, frase a frase (para unos 58 s y 210 palabras; con 62 s, unas 228, y la escalada un poco más larga)

| Tramo | Segundos | Qué pasa | Marcas habituales |
|---|---|---|---|
| Gancho | 0 a 4 | El acto absurdo | — |
| Situación | 4 a 12 | Quién, dónde, qué se juega; presente, detalles concretos. **Corta**: en el segundo 6 se va la mayoría (§ 3.1 ter); que ya haya conflicto | **«Verás,»** («You see,») abre aquí en 14 de 31 |
| La burla | 12 a 20 | Alguien se ríe o le grita, **con una frase dicha en personaje** | Una pregunta con chiste: «¿Estamos luchando o rallando queso?» |
| Escalada | 20 a 40 | De 3 a 5 golpes, cada uno un poco más grande, con **al menos dos aprietos** (§ 3.1 bis); el rival hace lo sensato y va ganando; pasa el tiempo | «Pero se pone más raro», «Entonces», «Mientras tanto» |
| La pregunta | 38 a 44 | Un hueco abierto, una sola vez | «Espera, ¿qué?», «¿Y qué hay ahí dentro?», «¿Cómo es posible?» |
| El mecanismo | 44 a 56 | La explicación real, con una comparación cotidiana | «Verás,» o «Pues» + «¿Alguna vez has soplado un plato de sopa?» |
| Remate | 56 a 60 | La consecuencia irónica, corta, y fin | Acaba en la palabra que la remata |

Dos modos: **historia** (tercera persona, «él», presente; el de casi todos los mejores) e **imagina** («Imagina que estás…»,
segunda persona; va bien para leyes raras y experimentos mentales).

Variantes que también aparecen: abrir el mecanismo pronto y dejar la ironía para el final; una lista que escala («niveles
de…»); un final que deja la consecuencia a punto de pasar en vez de enseñarla («…justo cuando un tren entra en ella»).

### 3.4 Cómo se escribe

- **Hablado, no escrito.** Frases que se dicen de un tirón, contracciones y coloquialismos del idioma, ninguna subordinada
  que obligue a volver atrás. Una idea por frase.
- **Presente** para contar (el gancho va en pasado; lo demás, casi todo en presente). En español, pretérito simple, no
  compuesto.
- **Concreto**: 82 agujeros, 39 pies, 15 minutos, «un traje blanco», «una silla de playa». Una cifra exacta hace creíble lo
  absurdo. De una a tres cifras por vídeo, no más.
- **Sin nombres ni fechas**: «él», «su jefe», «el capitán», «el tipo rico», «su colega». Un nombre solo si es un chiste
  (un pistolero al que llaman «el Lento»). Ni años ni guerras con nombre en la voz: «hace siglos», «en una guerra», «en
  un país donde…» (§ 3.1, «Fábula, no documental»).
- **No siempre el aprendiz**: «el aprendiz del que se ríe el pueblo y gana al famoso» ya se ha contado muchas veces. El
  que hace lo raro puede ser un viejo, una niña, un ladrón, un cocinero, un soldado, tú mismo; y quien se ríe, un rey, un
  vecino, un jefe, la policía.
- **Diálogo en personaje**: dos o tres frases cortas dichas por alguien de la historia, sin «dijo» delante cuando se entiende.
  Son donde van los chistes, y dan aire a la voz.
- **Uno o dos chistes de exageración**: «ese caballo perdió una carrera contra el carro de la leche, y el carro lo llevaba él».
- **Nunca se describe lo que ya se ve**, y nunca se explica el remate.
- **Verdad**: el mecanismo es real y se ha comprobado en dos fuentes. La historia que lo envuelve es una fábula
  (personajes sin nombre, escenas inventadas), y no afirma como hecho histórico lo que no lo es: nada de «así se
  inventó…» si no fue así. Las cifras que salgan, comprobadas; el caso real, con nombres y fechas, en la investigación.

### 3.5 El ritmo de la voz

3,7 palabras por segundo, en inglés y en español. Las voces de la casa dan de 3,1 a 3,5 al natural en un guion entero; la
herramienta de voz recorta las pausas y las aprieta lo que falte (menos de x1,1, no se nota) hasta 3,7.
Para 57-59 s: **de 200 a 215 palabras** (contadas con una orden, `wc -w`, nunca a ojo). Menos de 185 se queda en un vídeo
corto; con más de 220 la voz se pasa de 59,5 s. Ninguna pausa de más de 0,2 s. En español de Latinoamérica la voz va más
despacio (2,6 a 2,9 al natural) y hay que apretarla más (hasta x1,2): mejor quedarse en **195 a 210 palabras** y evitar las
frases cargadas de cifras largas.

**El tope (59,5 s, o el del encargo) y el mínimo del encargo los hace cumplir la herramienta de voz.** Si la voz se pasa por poco, la acelera lo justo (hasta un
12 % más, sin cambiar el tono: unos 4,1 palabras por segundo, lo más rápido de la referencia); si se pasa más, no escribe la
voz y dice cuántas palabras quitar. La aceleración es la red, no el plan: el guion se escribe para que quepa.

### 3.6 El idioma

- **Inglés**: americano, coloquial. «You see,» para abrir la situación o el mecanismo.
- **Español de España**: «Verás,», «vosotros», «ordenador», «móvil», «coche», «tío», «vale». Pretérito simple.
- **Español de Latinoamérica** (neutro, con voz mexicana): «Verás,» o «Resulta que», «ustedes», «computadora», «celular»,
  «auto», «el tipo», «¿en serio?». Sin modismos de un solo país.
- **Los demás idiomas y acentos** (desde el 20-11-2026, todos los de `herramientas/idiomas.py`): se escribe como lo diría un
  narrador nativo de ese país, en su registro coloquial y con sus palabras de todos los días, nunca traducido. Las reglas de
  arriba (el gancho, la estructura, el ritmo) valen igual; lo que no vale es el número de palabras, porque cada idioma cabe
  distinto en 58 s: manda el tiempo de la voz (`voz.py` dice si sobra), no las 210 palabras.
- No se traduce un guion de un idioma a otro: se vuelve a escribir, con sus chistes y sus comparaciones (los pies son metros,
  los dólares son lo que toque).

## 4. De la fuente al guion

Entra una de tres cosas: una **idea suelta**, un **enlace** (Wikipedia, un artículo) o solo un **nicho**.

1. **Investigar** (búsqueda web, y la fuente si la hay): qué pasó de verdad, con dos fuentes para el hecho central y las
   cifras. Se apunta en `investigacion.md` con sus enlaces, separando lo comprobado de lo que es leyenda.
2. **Buscar el acto absurdo**: en toda buena historia hay un momento que, contado solo, parece una estupidez. Ese es el gancho.
   Si la fuente no lo tiene, se busca otra historia del mismo tema que sí.
3. **Elegir el mecanismo y su comparación cotidiana** (la sopa, el columpio, el móvil que se cae de la mesa, el ascensor).
4. **Decidir qué se dramatiza**: quién se ríe, qué hace el rival, cuál es el remate. Lo inventado tiene que ser verosímil y no
   contradecir lo comprobado.
5. **Escribir tres ganchos** de moldes distintos y quedarse con el que más promete con menos palabras.
6. **Escribir el guion** con la tabla del 3.3, contar las palabras y leerlo en voz alta (mentalmente) buscando dónde se traba.

Por nicho, dónde suele estar la historia:
- **Hackers y tecnología**: un truco ridículamente simple que tumba algo enorme (un silbato, una errata, una contraseña en un
  pósit), y la gran empresa que no se lo cree. El mecanismo es cómo funcionaba el sistema por dentro.
- **Historia**: un invento o una jugada que parecía de loco y decidió una batalla, un asedio o un negocio. El mecanismo es
  física, ingeniería o psicología.
- **Dinero y finanzas**: un timo, una burbuja o una trampa legal. El mecanismo es matemático o de incentivos, y el remate
  suele ser quién acabó pagando. Sin consejos de inversión y sin prometer dinero.

## 5. La imagen

### 5.1 Lo que se ve

- **Cada frase, su imagen**, literal: si el guion dice «82 agujeros», se ven los agujeros. Los objetos cargan con el chiste.
- **Cambia casi cada segundo**: en 60 s hay de 15 a 25 planos en 5 a 8 sitios distintos. Ninguna imagen aguanta quieta más
  de 3 s, y dentro de un plano siempre se mueve algo (la cámara empuja, un personaje reacciona, un objeto cae).
- **La luz cuenta el tiempo y el ánimo**: mediodía al empezar, atardecer cuando la cosa se tuerce, noche azul para el
  peligro o la explicación, amanecer para el remate. Cambia de dos a cuatro veces por vídeo.
- **Color**: muy saturado y con contraste; luz cálida, sombras azules o violetas. Nada de pasteles ni de grises.

### 5.2 Los personajes

- Cabeza blanca y casi redonda, grande (un tercio del personaje), contorno grueso ciruela oscuro. Cara de cuatro trazos: ojos
  (punto, círculo con punto cuando se asustan, arcos cuando ríen), cejas, boca. Toda la actuación está en la cara y en los brazos.
- Cuerpo de tubo con su ropa (un color, una franja, un cinturón) que dice quién es; brazos de palo con un punto por mano.
- **El oficio se lee por el sombrero y el color**: corona, casco, capucha, visera, chistera. El protagonista, un color que no
  lleve nadie más, y el mismo en todo el vídeo.
- Reaccionan a todo: gota de sudor, signo de exclamación, zetas, carcajada con colorete. Un personaje quieto y serio en
  pantalla es un fallo.
- El narrador nunca sale. Cuando un personaje dice su frase, se le mueve la boca.

### 5.3 La cámara

**Nunca quieta, y un encuadre nuevo cada 1 o 2 segundos** (el dueño, 05-12-2026: la cámara es lo que más hace que un short
de este formato se sienta vivo). Hasta esa fecha esta biblia pedía lo contrario («quieta el 80 % del tiempo, con ráfagas»),
y los vídeos salían correctos pero planos. Las ocho técnicas, que se aplican a lo que tenga cada historia (no a un sitio
ni a un objeto concreto):

1. **Conectar, no cortar.** Entre dos sitios de la historia, un solo movimiento continuo en vez de un corte: subir hasta el
   cielo y bajar en el sitio siguiente, sobrevolar, bajar por una ladera, atravesar algo. Al menos una vez por vídeo.
2. **Planos detalle del objeto del chiste**: de 2 a 3 por vídeo, muy cerca (su textura, su grieta, su mecanismo), con el
   fondo desenfocado.
3. **Seguir lo que se mueve**: si en la historia algo viaja (cae, vuela, rueda, navega, avanza), la cámara va con ello.
4. **Caras**: acercamiento lento en cada frase de personaje; la autoridad, en contrapicado; el protagonista humillado, en
   picado; primeros planos para las reacciones.
5. **Profundidad**: cuando la cámara se mueve, algo del propio sitio pasa en primer término (una valla, una rama, una
   piedra, una cuerda).
6. **El paso del tiempo**: el mismo encuadre que cambia (la luz, la estación, el tamaño de algo), o un giro alrededor del
   objeto.
7. **Transiciones por un objeto de la escena**: entrar por un hueco, una ventana, un visor o un reflejo y salir en la
   siguiente; un barrido o un fundido corto donde no lo hay. Sacudida en los golpes, destello blanco de 4 fotogramas como
   golpe tras el gancho.
8. **El giro**: la cámara revela el mecanismo (se acerca, rodea o entra en el objeto) y acaba en la imagen del desastre.

Y siempre: baja, a la altura de los personajes; inclinada cuando algo se cae o se tuerce; planos muy abiertos para enseñar
el tamaño de algo. Fondo desenfocado en los planos cortos y medios; los generales, nítidos. Un movimiento rápido
(«ráfaga») arranca a toda velocidad y frena en 8 a 10 fotogramas; uno que conecta sitios va suave, de 1,5 a 3 s.

### 5.4 Los subtítulos

Una palabra cada vez (dos o tres si son muy cortas), blanca, sans redonda muy gruesa, contorno negro y sombra, centrada
hacia el 70 % de la altura. Cambia en seco con la voz. Se respeta la puntuación de la palabra («noche,», «¿otra vez?»).
Ningún otro texto en pantalla, salvo carteles que sean parte del mundo.

## 6. El sonido

- **Voz**: un narrador, tono firme y constante, rápido. Es lo que más alto suena.
- **Música**: un fondo ligero y juguetón (o del ambiente de la historia), unos 11 dB por debajo de la voz. Una sola pieza.
- **Efectos**: uno por cada cosa que pasa (un golpe, un silbido en cada barrido, una caída, un «pop» cuando aparece algo).
  De 12 a 25 por vídeo. Van en su palabra, o hasta tres fotogramas antes.
- **Nivel**: −14 LUFS, muy comprimido.
- La música y los efectos son Creative Commons con atribución: los créditos van **en la descripción**, nunca en el vídeo.

## 6 bis. El formato horizontal y largo (YouTube, 3-4 minutos)

Lo de esta biblia está medido para shorts verticales. Un vídeo horizontal de 3 o 4 minutos (el dueño, 09-12-2026) guarda
lo que hace funcionar el formato (el gancho seco, alguien que parece absurdo, la burla, la señal rara con números, el giro
en imagen, la cámara viva, los subtítulos de una palabra), pero cuenta la historia en tramos, con un gancho de retención
cada 30-45 s para que nadie se vaya a mitad, y usa el ancho del cuadro: dos personajes enfrentados, el sitio entero, más
cosas en primer término. Los detalles, en la skill (sección «Horizontal y largo»).

## 7. Antes de dar un vídeo por bueno

- [ ] El gancho es una frase, se entiende sin contexto y se ve en el primer fotograma.
- [ ] El hecho central y cada cifra tienen fuente en `investigacion.md`.
- [ ] Las palabras que dice la carta (con 58 s, de 200 a 215; 195 a 210 en Latinoamérica); el vídeo dura lo que dice su
  encargo (de 61 a 63,5 s por defecto, o de 55 a 59,5 con 58) y acaba en la última palabra.
- [ ] Hay burla, hay pregunta, hay mecanismo con comparación cotidiana y hay remate, y al menos dos aprietos antes del giro.
- [ ] Lleva el esqueleto del puente (§ 3.1 ter): lo «mal hecho» a propósito contra lo «perfecto», la naturaleza de juez,
  peligro físico, dos aprietos y lo perfecto destruido a la vista.
- [ ] Su tipo (§ 3.1 bis) no es el del vídeo anterior; ni nombres propios ni años en la voz (es una fábula).
- [ ] De 15 a 25 planos; ninguno quieto más de 3 s; al menos dos cambios de luz.
- [ ] La cámara nunca quieta y con un encuadre nuevo cada 1-2 s: al menos un movimiento que conecta dos sitios,
  2 o 3 planos detalle del objeto del chiste, y un giro que revela el mecanismo (§ 5.3).
- [ ] Cada frase tiene su imagen, y cada cosa que pasa, su efecto de sonido.
- [ ] Los subtítulos dicen lo que dice la voz, palabra por palabra.
- [ ] Nada copiado de la referencia, y los créditos de música y efectos, en la descripción.
