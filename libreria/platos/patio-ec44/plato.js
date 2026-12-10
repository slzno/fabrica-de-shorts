// Patio del palacio imperial Han (China, siglo II): el plató principal (planos 4 a 17).
// Losas claras; al fondo el pabellón de columnas rojas y tejado de tejas oscuras sobre su terraza con escalinata; muros
// rojos con albardilla de tejas; a la izquierda el portón del muro (marca `puerta`); a la derecha la tarima del ministro
// con su sillón, la mesita y la copa (`taza`). La jarra de los dragones en el centro (y su gemela en corte, oculta).
import '../piezas/jarra-dragones.js';
import '../piezas/patio-pabellon.js';

const ROJO = '#c8302a', TEJA = '#33395a';

export default {
  luz: { base: 'dia', sol: { az: 48, el: 32, fuerza: 1.05 }, grado: { saturacion: 1.15, contraste: 1.06, vineta: 0.18 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#ddd0b6' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 140, base: -8, color: '#8fa0c8' },
    { tipo: 'colinas', distancia: 260, alto: 45, base: -3 },
    { tipo: 'bosque', distancia: 90, alto: 14, base: -1 },
  ],
  marcas: {
    jarra: [0, 0, 0],
    astronomo: [-2, 0, 1],
    puerta: [-8, 0, -2],          // dentro del patio, delante del portón (el muro de la izquierda está en x = -9,5)
    fuera: [-12, 0, -2],          // al otro lado del portón: de donde llega el mensajero
    ministro: [3.4, 0.5, -1],     // de pie en la tarima, delante de su sillón
    sillon: [3.4, 0.5, -1.55],
    taza: [4.45, 1.12, -1.0],     // la copa sobre la mesita
    sabios: [2.4, 0, -3.2],
    corte_izq: [-5, 0, -5],
    corte_der: [6.6, 0, -4.4],
    escalinata: [0, 0, -6],
  },
  piezas: [
    // --- el fondo: pabellón, muros rojos con albardilla, portón ---
    ['patio-pabellon', { en: [0, 0, -12], id: 'pabellon' }],
    ['muralla', { en: [0, 0, -17], largo: 21, alto: 5, almenas: false, adornos: false, color: ROJO }],
    ['muralla', { en: [-9.5, 0, -2], gira: 90, largo: 26, alto: 5, almenas: false, adornos: false, color: ROJO, puerta: true, anchoPuerta: 3.4, altoPuerta: 4.2, id: 'muro_izq' }],
    ['muralla', { en: [10, 0, -2], gira: -90, largo: 26, alto: 5, almenas: false, adornos: false, color: ROJO }],
    ['patio-pabellon', { en: [-9.5, 5, -2], gira: 90, cuerpo: false, ancho: 26.5, fondo: 1.0, vuelo: 0.45, altoTejado: 0.55, tejado: TEJA }],
    ['patio-pabellon', { en: [10, 5, -2], gira: -90, cuerpo: false, ancho: 26.5, fondo: 1.0, vuelo: 0.45, altoTejado: 0.55, tejado: TEJA }],
    ['patio-pabellon', { en: [0, 5, -17], cuerpo: false, ancho: 21, fondo: 1.0, vuelo: 0.45, altoTejado: 0.55, tejado: TEJA }],
    ['patio-pabellon', { en: [-9.5, 5.55, -2], gira: 90, cuerpo: false, ancho: 5, fondo: 2.4, vuelo: 0.7, altoTejado: 1.3, tejado: TEJA }],
    ['puerta', { en: [-9.5, 0, -2], gira: 90, ancho: 3.4, alto: 4.2, color: '#b0281f', herraje: '#f2b632', id: 'porton' }],

    // --- delante del pabellón: estandartes, braseros, ánforas ---
    ['estandarte', { en: [-6.2, 0, -6.6], mastil: true, color: ROJO, color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [6.4, 0, -6.6], mastil: true, color: '#f2c230', color2: ROJO, emblema: 'sol' }],
    ['estandarte', { en: [-3.4, 0, -7.4], mastil: true, color: '#f2c230', color2: ROJO, emblema: 'rombo' }],
    ['estandarte', { en: [3.4, 0, -7.4], mastil: true, color: ROJO, color2: '#f2c230', emblema: 'rombo' }],
    ['brasero', { en: [-2.7, 0, -5.2], fuerza: 2.2 }],
    ['brasero', { en: [2.7, 0, -5.2], fuerza: 2.2 }],
    ['jarra', { en: [-2.9, 1.0, -8.7], tipo: 'anfora', escala: 1.4, color: '#2f9e8a' }],
    ['jarra', { en: [2.9, 1.0, -8.7], tipo: 'anfora', escala: 1.4, color: '#2f9e8a' }],
    ['camino', { en: [0, 0.012, -2], largo: 8.4, ancho: 3.6, textura: 'baldosa', color: '#e0b878' }],

    // --- la jarra (y su gemela en corte, oculta en reposo: ver montar) ---
    ['jarra_dragones', { en: [0, 0, 0], id: 'jarra' }],
    ['jarra_dragones', { en: [0, 0, 0], corte: true, id: 'jarra_corte' }],

    // --- la tarima del ministro ---
    ['tarima', { en: [3.6, 0, -1.2], ancho: 3.2, fondo: 2.4, alto: 0.5, color: '#9a6535', faldon: '#e0a91f' }],
    ['trono', { en: [3.4, 0.5, -1.65], escala: 0.62, tarima: false, color: ROJO, oro: '#f2c230', id: 'sillon' }],
    ['mesa_simple', { en: [4.45, 0.5, -1.0], redonda: true, ancho: 0.62, fondo: 0.62, alto: 0.6, color: '#7a3a22', mantel: '#e0a91f' }],
    ['jarra', { en: [4.45, 1.11, -1.0], tipo: 'copa', id: 'taza' }],
    ['jarra', { en: [4.62, 1.11, -1.12], tipo: 'jarra', color: '#2f9e8a', escala: 0.7 }],
    ['estandarte', { en: [2.05, 0, -2.25], mastil: true, ancho: 0.8, alto: 1.8, color: '#f2c230', color2: ROJO, emblema: 'sol' }],
    ['estandarte', { en: [5.35, 0, -2.25], mastil: true, ancho: 0.8, alto: 1.8, color: '#f2c230', color2: ROJO, emblema: 'sol' }],

    // --- el portón: antorchas a los lados ---
    ['antorcha', { en: [-8.6, 0, 0.4], pie: true, fuerza: 2.2 }],
    ['antorcha', { en: [-8.6, 0, -4.4], pie: true, fuerza: 2.2 }],

    // --- árboles, rocas y arbustos en las esquinas ---
    ['arbol', { en: [-7.4, 0, -9.6], tipo: 'pino', alto: 7, color: '#2f8a4a', semilla: 3 }],
    ['arbol', { en: [8.0, 0, -9.0], tipo: 'redondo', alto: 6.5, color: '#3f9e45', frutos: '#ff7fa8', semilla: 5 }],
    ['arbol', { dispersa: { n: 9, zona: [-30, -34, 30, -19], semilla: 7, separa: 5, escala: [0.9, 1.4] }, tipo: 'pino', alto: 9, color: '#2f7a44' }],
    ['arbol', { dispersa: { n: 10, zona: [-40, -20, -14, 14], semilla: 11, separa: 5, escala: [0.9, 1.4] }, tipo: 'redondo', alto: 7, color: '#3f9e45' }],
    ['roca', { en: [-6.6, 0, -8.6], tam: 1.3, color: '#a8a4b4', semilla: 2 }],
    ['roca', { en: [7.0, 0, -7.6], tam: 0.9, color: '#a8a4b4', semilla: 4, musgo: true }],
    ['arbusto', { en: [-8.2, 0, -7.0], flores: '#ff5d73', semilla: 2 }],
    ['arbusto', { en: [8.9, 0, -5.6], flores: '#ffd23f', semilla: 3 }],
    ['arbusto', { en: [8.9, 0, 1.8], semilla: 6 }],

    // --- primer término ---
    ['jarron', { en: [-5.2, 0, 3.6], alto: 0.9, color: '#2456c8', franja: '#f6c32c', flores: true }],
    ['jarron', { en: [5.6, 0, 3.2], alto: 0.9, color: '#2456c8', franja: '#f6c32c', flores: true }],
    ['flores', { en: [-6.6, 0, 4.4], colores: ['#ff5d73', '#ffd23f', '#ffffff'], semilla: 2 }],
    ['roca', { en: [7.2, 0, 4.6], tam: 0.8, color: '#a8a4b4', semilla: 6 }],
  ],
  multitudes: {
    corte_izq: { tipo: 'grupo', en: [-5, 0, -5], n: 8, zona: [3.4, 2.2], separa: 0.75, mira: 'der', variantes: 6, semilla: 4,
      base: { cuerpo: 'tunica', ropa: { color: '#c0392b' }, sombrero: 'bonete', variantes: { colores: ['#c0392b', '#d88a2a', '#2f8f5a', '#a8452a'], sombreros: ['bonete'] } } },
    corte_der: { tipo: 'grupo', en: [6.6, 0, -4.4], n: 7, zona: [2.2, 2.8], separa: 0.75, mira: 'izq', variantes: 6, semilla: 9,
      base: { cuerpo: 'tunica', ropa: { color: '#d88a2a' }, sombrero: 'bonete', variantes: { colores: ['#c0392b', '#d88a2a', '#2f8f5a', '#7b4ab0'], sombreros: ['bonete'] } } },
  },
  montar(pl) {
    // la jarra en corte solo la sacan los planos 15-16
    if (pl.piezas.jarra_corte) pl.piezas.jarra_corte.visible = false;
  },
  banco: {
    centro: [0, 0, -3], amplitud: 18,
    figurantes: [[-2, 0, 1], [3.4, 0.5, -1]],
    camaras: [
      { pos: [0, 4.2, 15], mira: [0, 2.6, -5], focal: 22 },                          // general
      { a: 'jarra', plano: 'conjunto', lado: -28, altura: 8, focal: 30 },              // P5: la jarra entra de izq. a der.
      { pos: [1.9, 0.35, 1.6], mira: [2.6, 5, -6], focal: 22 },                        // P4: contrapicado de los sabios y el cielo
      { pos: [2.5, 0.9, 2.4], mira: [3.4, 1.9, -1], focal: 32 },                       // P7/12/13: el ministro en contrapicado
      { pos: [0, 1.9, 4.3], mira: [0, 1.3, 1.3], focal: 40 },                         // P6/11: dragón 0 y sapo 0
      { pos: [-0.6, 7.5, 6.5], mira: [-1.6, 0.4, -0.5], focal: 26 },                   // P8: picado del astrónomo y la corte
      { pos: [-7.2, 1.7, 3.5], mira: [1, 1.6, -3], focal: 26 },                        // P17: desde la puerta
      { pos: [-6, 9, 1], mira: [-40, 4, -6], focal: 26 },                              // P17: sube por encima del muro al oeste
    ],
  },
};
