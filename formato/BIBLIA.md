# La biblia del formato

Lo que hace que estos shorts funcionen, medido sobre 31 shorts de un canal de referencia del formato, estudiado en privado:
de ahí salen reglas y números. Nunca se copia un guion, un personaje, un plano ni una frase suya, y ningún canal se nombra
en ningún vídeo ni en ninguna descripción. Si tienes material de estudio propio, va en `referencias/` (no viene en el
repositorio).

## 1. El formato en cuatro líneas

- Un short vertical de **56 a 59 s** por defecto (o de 61 en adelante si el encargo pide 62 o 65, § 2): una fábula con
  un mecanismo real, en uno de **cuatro tipos de historia que se van turnando** (§ 3.1 bis), con uno de **dos esqueletos**
  (`"esqueleto"` en el encargo): **el subestimado** (§ 3.1 quater, el de por defecto desde el 15-12-2026: el de «parir en
  la calle», 83,7 % se quedaron a ver y la curva plana desde el segundo 3: una paradoja, un número, dos fracasos con
  burla, una pista dolorosa, la explicación en dos frases, la prueba con su número y un final injusto que da la vuelta)
  o **el duelo** (§ 3.1 ter: el del puente, 992.000 visualizaciones: lo perfecto contra lo que parece tonto, y la
  naturaleza destruye lo perfecto).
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
  09-12-2026). Aun así, **la duración por defecto es 58 s** (el dueño, 13-12-2026): es lo que duraron el puente (57,8 s, 210
palabras, 992.000 visualizaciones en Facebook) y la llave (57,1 s, 207 palabras); 62 y 65 s quedan a elegir. Los de 31 a 41 s (explicaciones sin historia) son, con diferencia, los que peor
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
3. **Un mecanismo real** que lo explica: física, química, ingeniería, naturaleza. Tiene que ser verdad y comprobado, pero
   con el duelo (§ 3.1 ter) **en la voz no se explica**: se ve en el golpe, y la explicación va en la descripción, en el
   «Dato real:»; con el subestimado (§ 3.1 quater), en dos frases y una comparación de casa, en el golpe 8 y solo ahí.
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

### 3.1 ter El modo duelo: la fórmula de todos los vídeos

**Todos los vídeos son un duelo, sea cual sea su tipo** (el dueño, 13-12-2026; es la fórmula del puente, afinada). «Él
colgó su puente flojo a propósito: ocho metros de panza» va por **992.000 visualizaciones** en Facebook (1.329
seguidores nuevos); el siguiente, la llave que gotea (el mismo esqueleto), 28.000; los demás, de 100 a 10.000. Ganó en
todo, por poco en cada número, y eso basta para que Facebook lo empuje (el 99 % de las vistas llegan de gente que no te
sigue):

| | Puente | Llave que gotea | Muro de hielo | Árbol |
|---|---|---|---|---|
| % medio visto | **62 %** | 55 % | 57 % | 48 % |
| Llegan al segundo 20 | **51 %** | 47 % | 48 % | 40 % |
| % de me gusta | **2,54 %** | 1,47 % | 1,60 % | 1,60 % |
| Compartido | **51** | 3 | 4 | 0 |

**La historia es un duelo.** Dos rivales hacen lo mismo. **El estrella** (el maestro, el ingeniero, el capitán) lo hace
perfecto, recto, limpio. **El más joven y raro** hace algo que parece tonto, a propósito. **Una autoridad** (el alcalde,
el coronel, el inspector, el rey) juzga y se burla. La historia se inventa alrededor de un mecanismo real y comprobado
(física, química, ingeniería, naturaleza) en el que la opción que parece tonta es la correcta: sin nombres propios, sin
años, sin países.

**El guion, en 58 s** (de 200 a 215 palabras; respeta los tiempos):

| Tramo | s | Qué va |
|---|---|---|
| 1. Gancho | 0–2 | Una frase que se entiende sola y suena absurda: el raro hace la cosa tonta, a propósito, con un número («Él colgó su puente flojo a propósito: ocho metros de panza sobre un barranco.») |
| 2. La apuesta | 2–6 | «Verás,» + solo uno gana y el que pierde paga caro («el alcalde paga un solo puente, y el que pierda se va del pueblo»). Clara antes del segundo 6, que es donde se va la gente |
| 3. Los rivales | 6–15 | Lo perfecto, con un detalle que se ve (seis caballos estirando el cable); lo feo del raro |
| 4. La burla | 15–28 | La autoridad suelta una pregunta de 4 a 7 palabras («¿Esto es un puente o un tendedero?»), el pueblo se ríe y le pone un apodo al raro. Desde ahí, se le llama por el apodo |
| 5. El premio | 28–30 | El estrella gana la medalla o la copa y la deja pegada a su obra |
| 6. Algo raro | 30–44 | «Pero pasan los meses y pasa algo raro.» Tres etapas seguidas, cada una con una señal que crece y se mide (agosto: baja un palmo; enero: zumba como guitarra). Lo del raro sigue igual. Una segunda burla, corta |
| 7. El peor día | 44–58 | Lo del raro cruje y aguanta. Lo perfecto falla en grande y se lleva el premio con él. La última frase termina en ese golpe |

**La voz y el ritmo**: frases de 4 a 12 palabras, en presente, con tono de chisme del pueblo. Al menos dos frases de
personajes entre comillas, con chiste. Onomatopeyas cuando ayuden («plic, plic», «crac»).

**Prohibido**:
- **Explicar la ciencia en la voz**: nada de «resulta que», «la razón es», «en la vida real». El mecanismo se ve en el
  golpe y se explica en la descripción («Dato real:»).
- Moraleja, preguntas al público, «sígueme», despedidas.
- Pasar de 59 s.
- **Enseñar muertos o heridos**: el peligro se siente (alguien podría caer), pero lo que cae es la obra, el premio y el
  orgullo.
- Copiar historias, frases o nombres de otros canales; repetir o volver a subir una historia ya publicada.

**En cada tipo** (§ 3.1 bis), el mismo duelo: en `raro`, tal cual; en `tu`, el raro eres tú («Tú cuelgas tu puente flojo
y todo el pueblo se ríe…»); en `engaño`, lo tonto es la trampa, y lo que destruye a lo perfecto es el plan (con la
naturaleza o el mundo físico de su lado); en `porque`, la pregunta es por qué aguantó lo tonto y cayó lo perfecto. Si una
idea no cabe en el duelo, se cambia de idea, no de esqueleto.

Lo que tiene que tener cada historia (sin repetir el mecanismo ni el objeto de otra):

1. **Va contra una intuición que tiene todo el mundo** («un cable tenso es más fuerte»): lo absurdo se entiende sin saber
   nada del tema. Si para ver que es raro hace falta contexto (qué es el aserrín en el hielo, por qué sacudir árboles), peor.
2. **Una estructura o una cosa grande, «mal hecha» a propósito, frente a la «perfecta»**, y **la naturaleza de juez**: el
   frío, el viento, el agua, el peso, el tiempo. Nadie tiene que tener razón: lo decide el mundo.
3. **Peligro que se siente**: si falla, alguien podría caerse, ahogarse o quedarse sin casa (se siente, no se enseña:
   lo que cae es la obra, el premio y el orgullo). Con lo que está en juego un premio o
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

**Los primeros 6 segundos.** En los reels, la mayor parte de la gente se va en el **segundo 6**. Por eso la apuesta
(«Verás,» + solo uno gana y el que pierde paga caro) tiene que estar dicha antes: nada de contexto suelto («Verás, en su
pueblo…») sin lo que se juega.

### 3.1 quater El subestimado: los diez golpes (el esqueleto de por defecto)

**El esqueleto de «parir en la calle»** (el dueño, 15-12-2026): de todos los shorts de la fábrica, el que más gente
retuvo al principio (**83,7 % se quedaron a ver**, la curva plana desde el segundo 3). La meta es **millones de vistas y
miles de comentarios y me gusta**, y esto es lo que la persigue: la gente no se va porque **cada 4-6 s pasa algo nuevo**
(una burla, un fracaso, una pista, una pregunta, un número), y comenta porque el final es **injusto**. Lo eliges con
`"esqueleto": "subestimado"` en el encargo (lo normal); el duelo (§ 3.1 ter) sigue a mano (`--esqueleto duelo`).

**La historia.** Algo malo pasa una y otra vez y nadie sabe por qué (o todos creen saberlo). **Un subestimado** (el más
joven, el nuevo, la ayudante, el aprendiz) pregunta por qué. **Una autoridad** (el jefe, el director, el capitán) se ríe
de él, **le pone un apodo** y lo usa desde ahí (lo que hizo funcionar el puente: «el Tendedero»). Él prueba arreglos que
fallan, le pasa algo a alguien cercano que es a la vez tragedia y pista, lo entiende, lo prueba con un número, y **lo
castigan por tener razón**. El mecanismo es real y comprobado (ciencia, psicología, una ley o un truco); la historia, una
fábula sin nombres ni años en la voz.

**Los diez golpes, en 58 s** (de 200 a 215 palabras; con 62 o 65 s, más palabras en los fracasos):

| # | Golpe | s | Qué va |
|---|---|---|---|
| 1 | **La paradoja** | 0–3,5 | Una frase que se entiende sola y no tiene sentido. **Empieza por la palabra que choca** (no por el sitio ni el tiempo: nada de «En esa ciudad», «Hace años», «Había una vez», «Un día»). Hasta **14 palabras**, sin pregunta. «Preferían parir en la calle antes que con los mejores doctores.» |
| 2 | **El número** | 3,5–8 | La confirma con un número **en el mismo formato** que se compara: «una de cada diez» contra «una de cada treinta». **Nunca porcentajes ni «veces menos»**. Desde aquí hay algo en juego |
| 3 | **La pregunta y la burla** | 8–15 | El subestimado pregunta por qué. La autoridad se ríe con una frase con chiste, entre comillas, y le pone el apodo |
| 4 | **Fracaso 1** | 15–24 | Prueba una teoría absurda pero creíble, en **una o dos frases**. Una frase de **2 a 6 palabras** que lo cierra: «Y siguen muriendo.» La autoridad se burla (con el apodo) |
| 5 | **Fracaso 2** | 24–33 | Prueba otra cosa. Otra vez la frase corta: «Siguen muriendo.» Una burla **más graciosa y más cruel** que la primera |
| 6 | **La pista dolorosa** | 33–39 | Le pasa algo a alguien cercano: tragedia y pista a la vez. Se cuenta, no se enseña: nada de sangre ni de heridas a la vista (la silla vacía, el sombrero en el suelo) |
| 7 | **«Espera, ¿cómo…?»** | 39–41 | La voz dice en alto la pregunta que se está haciendo quien mira: «Espera, ¿cómo enferma un muerto a una madre sana?» |
| 8 | **La explicación** | 41–48 | **Dos frases como mucho** y **una comparación de cocina o de casa** («como cortar pollo crudo y luego la ensalada con el mismo cuchillo»). Es el único sitio donde la voz explica |
| 9 | **La prueba** | 48–53 | Una acción sencilla y el número de antes y después, en el mismo formato que el golpe 2: «de una de cada diez a una de cada ochenta» |
| 10 | **El golpe final** | 53–58 | Irónico e injusto: lo castigan, se burlan de él o pasa lo contrario de lo justo. **Corta en seco** en la última palabra, sin moraleja. Y la última imagen **empalma con la primera** (el mismo sitio y el mismo encuadre que el gancho), para que el vídeo dé la vuelta y se vea dos veces |

**Lo que lo hace enganchar más** (sobre la versión de «parir», que tenía dos huecos de 9 y 10 s sin nada nuevo):

- **Nunca más de 6 s sin un golpe nuevo.** Cada fracaso cabe en dos frases (la campanita tardó 9 s en contarse y ahí no
  pasaba nada) y la explicación, en dos frases y la comparación (allí fueron tres y 10 s). Lo mide `guion.py` con los
  tiempos de la voz.
- **El apodo** en la primera burla, y la autoridad lo usa en las siguientes: quien mira se pone de su lado.
- **Cada burla, más cruel y más graciosa que la anterior**: la tensión crece, no se repite.
- **Los dos números, en pantalla**: el golpe 2 y el 9 llevan la cifra grande en un letrero o una pizarra del plató (lo
  que hace que se entienda sin sonido, y lo que más se comparte).
- **El final injusto hace comentar**: la gente escribe para defender al subestimado. Por eso nunca se arregla en la voz
  («años después le dieron la razón» va en la descripción, en el «Dato real:», no en el vídeo).
- **La vuelta**: la última imagen es la primera, y la última frase no cierra nada. Quien no se ha ido lo ve otra vez:
  el porcentaje visto pasa del 100 %.
- **El comentario fijado**: con el vídeo va una pregunta que divide a la gente («¿Tú lo habrías echado o le habrías
  hecho caso?»), en el apartado «Comentario fijado:» de la descripción (puerta 8). Se publica como primer comentario y se
  fija arriba: va en los comentarios, **nunca en la voz**.

**Cómo se escribe**: frases de **15 palabras como mucho**, en presente narrativo, una idea por frase; en español, el de
México neutro si el idioma es `es-MX`. Cada «lo», «la», «le» deja claro a quién se refiere: nada que obligue a pensar
medio segundo. De dos a cuatro frases de personajes entre comillas (las burlas). Las cifras, en letra.

**El primer cuadro**: la paradoja ya dibujada y en movimiento (una mujer pariendo en la calle con el hospital detrás),
sin negro ni logo, y la voz desde el cuadro 0.

**Prohibido**: preguntas al público en la voz, moraleja, «sígueme», despedidas; porcentajes y «veces más/menos»; nombres
propios, años o países en la voz (salvo el apodo, que es el chiste); enseñar sangre, heridas o muertos; pasar de 59 s;
copiar historias, frases o nombres de otros canales.

**En cada tipo** (§ 3.1 bis): en `porque`, tal cual (es su forma natural); en `raro`, lo que todos creen que es la causa
y el raro que busca otra; en `tu`, el subestimado eres tú («Preguntas por qué y tu jefe se ríe…»); en `engaño`, el
misterio es el plan de otro y el subestimado lo descubre.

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

### 3.3 La estructura, frase a frase

**Con el subestimado** (lo normal), los diez golpes del § 3.1 quater con sus segundos; la explicación va en el golpe 8,
dos frases y la comparación de casa, y en ningún otro sitio. **Con el duelo**, la del § 3.1 ter, con sus tiempos: gancho (0–2), la apuesta con «Verás,» (2–6), los rivales (6–15), la
burla y el apodo (15–28), el premio pegado a la obra (28–30), «Pero pasan los meses y pasa algo raro» con tres etapas
medidas y una segunda burla (30–44) y el peor día (44–58). Sin pregunta al público y sin tramo de explicación: el
mecanismo se ve en el golpe. Con 62 o 65 s, la misma estructura, con más palabras en los rivales y en las tres etapas.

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
- **El raro es el más joven y raro, pero no siempre el mismo**: el aprendiz, la hija del herrero, el soldado nuevo, el
  grumete, el hijo del carpintero; y el oficio, el sitio y la autoridad cambian en cada vídeo (un rey, un coronel, un
  inspector, un capitán de puerto).
- **Frases cortas**: con el subestimado, de 15 palabras como mucho (las de después de cada fracaso, de 2 a 6); con el
  duelo, de 4 a 12, en presente y con tono de chisme del pueblo (§ 3.1 ter).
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
despacio (2,6 a 2,9 al natural) y hay que apretarla más (hasta x1,2): pero el puente (es-MX, 210 palabras, 57,8 s) cupo
bien: también **de 200 a 215 palabras**, y evitar las frases cargadas de cifras largas.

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
3. **Elegir el mecanismo y su comparación cotidiana** (para el «Dato real:» de la descripción; en la voz no se explica) (la sopa, el columpio, el móvil que se cae de la mesa, el ascensor).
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
- **El duelo se ve** (§ 3.1 ter): personajes 2D sencillos en escenarios 3D de pueblo con colores vivos; **lo feo y lo
  perfecto en el mismo cuadro** en el gancho, en la burla y en el final; **un letrero grande** en pantalla en el gancho o
  en la apuesta («¡UN SOLO PUENTE!»); y **el último plano, el premio cayendo o roto**.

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
- [ ] Las palabras que dice la carta (con 58 s, de 200 a 215); el vídeo dura lo que dice su encargo (de 56 a 59 s por
  defecto, de 61 en adelante con 62 o 65) y acaba en la última palabra: el golpe.
- [ ] **Subestimado** (§ 3.1 quater): los diez golpes en orden y `python herramientas/guion.py V` pasa (la paradoja
  dicha antes de 4 s, ningún hueco de más de 6 s sin golpe nuevo, dos fracasos con su frase corta, «Espera, ¿cómo…?»,
  la explicación en dos frases con su comparación, los números en el mismo formato y sin porcentajes); el apodo; los
  dos números en pantalla; el final injusto cortado en seco; **el último plano empalma con el primero**; nada de sangre
  ni heridas a la vista; el «Comentario fijado:» en la descripción.
- [ ] **Duelo** (§ 3.1 ter): sus tiempos: la apuesta antes del segundo 6, la burla con apodo, el premio pegado a la
  obra, tres etapas medidas, y lo perfecto falla en grande y se lleva el premio. La voz no explica la ciencia; nadie
  muere ni sale herido. Lo feo y lo perfecto en el mismo cuadro en el gancho, la burla y el final; un letrero grande en
  el gancho o la apuesta; el último plano, el premio cayendo o roto.
- [ ] En los dos: la voz no pregunta al público ni tiene moraleja; al menos dos frases de personajes entre comillas.
- [ ] Su tipo (§ 3.1 bis) no es el del vídeo anterior; ni nombres propios ni años en la voz (es una fábula).
- [ ] De 15 a 25 planos; ninguno quieto más de 3 s; al menos dos cambios de luz.
- [ ] La cámara nunca quieta y con un encuadre nuevo cada 1-2 s: al menos un movimiento que conecta dos sitios,
  2 o 3 planos detalle del objeto del chiste, y un giro que revela el mecanismo (§ 5.3).
- [ ] Cada frase tiene su imagen, y cada cosa que pasa, su efecto de sonido.
- [ ] Los subtítulos dicen lo que dice la voz, palabra por palabra.
- [ ] Nada copiado de la referencia, y los créditos de música y efectos, en la descripción.
