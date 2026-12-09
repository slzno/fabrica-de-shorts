// Plató «plaza» (planos 2 y 3): la plaza en fiesta de un pueblo de montaña, de día.
// Tarima al centro-fondo (tablero a y = 0,9) con la pancarta «¡UN SOLO PUENTE!» detrás; la gente delante, de espaldas,
// mirando a la tarima; a la derecha, donde acaba el adoquín, el camino de tierra que sale del pueblo con el cartel
// flecha «ADIÓS».
import '../piezas/plaza-pancarta.js';

const T = { x: 0, z: -4, alto: 0.9, ancho: 6, fondo: 3 };   // la tarima
const Y = T.alto;                                             // tablero de la tarima (donde pisan los de arriba)

const marcas = {
  alcalde: [0, Y, -4.3],
  maestro: [-1.2, Y, -4.3],
  aprendiz: [1.2, Y, -4.3],
  salida: [10.3, 0, 0.8],
  tarima: [0, Y, -4],
  camino: [14, 0, -1.2],
  centro: [0, 0, -2],
};

// casas: [x, z, giro, ancho, pisos, pared, tejado, madera, semilla]
const casas = [
  [-12.5, -12.5, 0, 5.4, 2, '#f7d774', '#c2452f', '#5b3a29', 3],
  [-6.6, -13.2, 0, 5, 2, '#a9d8ef', '#b5473a', '#4a3020', 7],
  [-0.8, -12.8, 0, 5.6, 2, '#f6eedb', '#d0602c', '#6e4a2c', 2],
  [5.2, -13.4, 0, 5, 2, '#bfe39a', '#a83a2a', '#5b3a29', 11],
  [10.8, -12.2, 0, 4.6, 1, '#f5b98a', '#3f6fb5', '#4a3020', 5],
  [-13.4, -5.2, 90, 5, 2, '#f4c7a1', '#2f6f8f', '#5b3a29', 9],
  [-13.8, 1.4, 90, 5.2, 2, '#e9f0c9', '#c2452f', '#4a3020', 4],
  [-12.6, 8, 90, 4.6, 1, '#9fd0e8', '#b5473a', '#6e4a2c', 6],
  [15.5, 2.8, -90, 4.4, 2, '#f7e39a', '#2f6f8f', '#5b3a29', 8],
];

const piezas = [
  // suelo de la plaza (adoquín) y el camino de tierra que sale hacia la derecha
  ['camino', { en: [-1.5, 0, -3], largo: 28, ancho: 22, textura: 'adoquin', color: '#cdb995' }],
  ['camino', { en: [11.2, 0.006, -1.4], gira: 90, largo: 3.4, ancho: 3.4, textura: 'tierra', color: '#c99a5e' }],
  ['camino', { en: [21.4, 0.008, -10.6], gira: -45, largo: 28, ancho: 3.4, textura: 'tierra', color: '#c99a5e' }],

  // la tarima, la pancarta y lo que las adorna
  ['tarima', { id: 'tarima', en: [T.x, 0, T.z], ancho: T.ancho, fondo: T.fondo, alto: T.alto, color: '#c08a52', faldon: '#c0392b' }],
  ['plaza_pancarta', { id: 'pancarta', en: [-0.45, 0, -5.75], ancho: 3.1, altoTela: 1.5, alto: 5.3 }],
  ['banderines', { en: [0, Y + 0.05, -2.49], largo: 6, n: 14, caida: 0.25 }],
  ['estandarte', { en: [-3.4, 3.4, -5.6], mastil: true, color: '#2f8f5a', color2: '#f6c32c', emblema: 'sol' }],
  ['estandarte', { en: [3.4, 3.4, -5.6], mastil: true, color: '#2f8f5a', color2: '#f6c32c', emblema: 'sol' }],
  ['flores', { en: [-3.4, 0.01, -2.2], ancho: 1.1, colores: ['#ffd23f', '#ff7b39', '#ffffff', '#e23b3b'], semilla: 2 }],
  ['flores', { en: [3.6, 0.01, -2.0], ancho: 1.0, colores: ['#ffd23f', '#ff7b39', '#ffffff', '#3d7fd9'], semilla: 5 }],
  ['barril', { en: [-3.7, 0, -3.6], color: '#a9703c' }],
  ['barril', { en: [-3.9, 0, -4.6], color: '#9a6535', alto: 0.9 }],
  ['barril', { en: [3.9, 0, -4.9], color: '#a9703c' }],

  // banderines cruzando la plaza de casa a casa
  ['banderines', { en: [0, 5.4, -8.5], largo: 24, n: 34, caida: 1.0 }],
  ['banderines', { en: [-7.5, 5.6, -3], gira: 90, largo: 14, n: 20, caida: 1.0, colores: ['#f6c32c', '#2f8fd8', '#e23b3b', '#ffffff', '#4faa3c'] }],
  ['banderines', { en: [7.5, 5.6, -5], gira: 90, largo: 12, n: 18, caida: 0.9 }],

  // puestos, sacos, cajas y barriles a los lados
  ['puesto', { en: [-8.4, 0, -7.6], gira: 20, color: '#2f8fd8', genero: 'fruta', semilla: 2 }],
  ['puesto', { en: [6.8, 0, -8.4], gira: -18, color: '#e8a21c', genero: 'pan', semilla: 4 }],
  ['puesto', { en: [-9.4, 0, -2.2], gira: 70, color: '#2f9e5a', genero: 'jarras', semilla: 3 }],
  ['fardo', { en: [-7.2, 0, -6.3], n: 3, semilla: 2 }],
  ['caja', { en: [8.6, 0, -7.4], tam: 0.7, gira: 20 }],
  ['caja', { en: [8.9, 0.7, -7.3], tam: 0.5, gira: -10 }],
  ['barril', { en: [9.6, 0, -8.8], color: '#9a6535' }],
  ['barril', { en: [-10.6, 0, -9.2] }],
  ['carro', { en: [-9.6, 0, 5.6], gira: 25, carga: 'heno', color: '#a9703c' }],
  ['pozo', { en: [-7.4, 0, 3.2], tejado: '#c2452f' }],
  ['arbol', { en: [7.4, 0, 3.6], alto: 5.5, tipo: 'redondo', color: '#4faa3c', semilla: 4 }],
  ['arbol', { en: [-10.2, 0, -10.4], alto: 6, semilla: 7, color: '#58b043' }],
  ['flores', { en: [-11, 0.01, -2.6], ancho: 1.2, semilla: 8, colores: ['#ffd23f', '#ff7b39', '#ffffff'] }],
  ['flores', { en: [-11.2, 0.01, 4.2], ancho: 1.2, semilla: 9, colores: ['#ffd23f', '#e23b3b', '#ffffff'] }],

  // la salida del pueblo: el cartel «ADIÓS» apuntando hacia fuera, una valla y matas junto al camino
  ['cartel', { id: 'cartel_salida', en: marcas.salida, gira: -22, tipo: 'flecha', texto: 'ADIÓS', ancho: 2.1, altoCartel: 0.72, alto: 2.35, fondo: '#d42a2a', colorTexto: '#fff6dc' }],
  ['valla', { en: [15.6, 0, -2.6], gira: -45, largo: 5, tipo: 'madera' }],
  ['valla', { en: [18.6, 0, -8.4], gira: -45, largo: 5, tipo: 'madera' }],
  ['fardo', { en: [12.6, 0, 3.6], n: 3, semilla: 5 }],
  ['barril', { en: [12.5, 0, 1.4], color: '#9a6535' }],
  ['barril', { en: [13.0, 0, 2.2], color: '#a9703c', alto: 0.85 }],
  ['flores', { en: [6.5, 0.01, -0.4], ancho: 1.2, semilla: 13, colores: ['#ffd23f', '#e23b3b', '#ffffff', '#3d7fd9'] }],
  ['saco', { en: [8.4, 0, 0.5], gira: 30, tumbado: true }],
  ['roca', { en: [9.2, 0, 0.2], tam: 0.8, semilla: 3, musgo: true }],
  ['hierba', { en: [8.6, 0, -0.1], semilla: 2 }],
  ['hierba', { en: [10.2, 0, -3.3], semilla: 4 }],
  ['hierba', { en: [10.9, 0, 2.0], semilla: 6 }],
  ['hierba', { en: [9.2, 0, 1.7], semilla: 7, ancho: 0.5 }],
  ['flores', { en: [11.4, 0.01, 1.3], ancho: 0.8, n: 7, semilla: 14, colores: ['#ffd23f', '#ffffff', '#3d7fd9'] }],
  ['arbusto', { en: [12.6, 0, -4.9], flores: '#ffd23f', semilla: 2 }],
  ['arbol', { fila: { desde: [19, 0, -5.5], hasta: [31, 0, -6.5], n: 4 }, tipo: 'pino', alto: 7, color: '#3f8f45', semilla: 3 }],
  ['arbol', { fila: { desde: [20, 0, 3], hasta: [30, 0, 4], n: 3 }, tipo: 'pino', alto: 6, color: '#3f8f45', semilla: 6 }],

  // primer término y bosque de alrededor
  ['barril', { en: [-4.4, 0, 6.5], color: '#a9703c' }],
  ['flores', { en: [4.6, 0.01, 6.6], ancho: 1.3, semilla: 11, colores: ['#ffd23f', '#ff7b39', '#ffffff', '#3d7fd9'] }],
  ['arbol', { dispersa: { n: 22, zona: [-40, -40, 40, -18], semilla: 5, separa: 5, libre: [[26, -15, 4], [31, -20, 4], [36, -25, 4]], escala: [0.9, 1.4] }, tipo: 'pino', alto: 8, color: '#3f8f45' }],
  ['montana', { en: [-60, 0, -150], radio: 45, alto: 70, color: '#7d8fc0', semilla: 2 }],
  ['montana', { en: [55, 0, -170], radio: 55, alto: 85, color: '#6f82b8', semilla: 5 }],
];
for (const [x, z, g, ancho, pisos, color, tejado, madera, semilla] of casas) {
  piezas.push(['casa', { en: [x, 0, z], gira: g, ancho, pisos, color, tejado, madera, semilla }]);
}

// el banco: los tres de la tarima con su ropa (para ver escala y contraste) y las cámaras de los planos 2 y 3
const reparto = {
  alcalde: { ancho: 1.25, ropa: { color: '#3a3550', patron: 'banda', color2: '#e23b3b' }, sombrero: 'chistera', bigote: 'grande' },
  maestro: { altura: 1.85, ancho: 1.2, ropa: { color: '#2456c8', patron: 'chaleco', color2: '#f2c230' }, sombrero: 'sombrero', barba: 'larga', bigote: 'grande', colorBarba: '#bfbfc8' },
  aprendiz: { altura: 1.45, ropa: { color: '#e8409a', patron: 'peto', color2: '#ffd23f' }, pelo: 'pincho', colorPelo: '#1d1a22', gafas: 'redondas' },
};
const actores = {
  alcalde: { en: 'alcalde', pose: 'arriba', expresion: 'serio' },
  maestro: { en: 'maestro', mira: 'der', pose: 'jarras', expresion: 'orgulloso' },
  aprendiz: { en: 'aprendiz', mira: 'izq', pose: 'saludar', expresion: 'contento' },
};
const camaras = [
  { a: 'alcalde', plano: 'medio', lado: 10, altura: -16, focal: 28 },             // plano 2: medio del alcalde bajo la pancarta
  { a: 'cartel_salida', plano: 'entero', lado: -18, altura: 2, apunta: 0.62, focal: 24 },      // plano 2 (p24): el cartel «ADIÓS» y el camino
  { a: ['maestro', 'aprendiz'], plano: 'americano', focal: 35 },                  // plano 3: los dos en la tarima
  { a: 'aprendiz', plano: 'primer', lado: 12 },                                   // plano 3 (p36): primer del aprendiz
  { a: [0, 2.5, -3], alto: 13, lado: -8, altura: 10, focal: 28 },                 // general de la plaza
];

export default {
  luz: { base: 'dia', sol: { az: 48, el: 34 } },
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 170, base: -10, semilla: 3 },
    { tipo: 'colinas', distancia: 240, alto: 48, base: -4, semilla: 5 },
    { tipo: 'bosque', distancia: 120, alto: 16, base: -1, semilla: 2 },
  ],
  marcas,
  piezas,
  multitudes: {
    publico: {
      tipo: 'grupo', en: [0, 0, 0.6], n: 26, zona: [12, 4.4], separa: 0.75, espaldas: true, accion: 'quieto', variantes: 8, semilla: 4,
      base: {
        ropa: { color: '#7a8f3c' }, sombrero: 'boina',
        variantes: {
          sombreros: ['boina', 'gorro', 'sombrero', 'gorra', null],
          pelos: ['corto', 'rizado', 'coleta', 'calvo', 'largo'],
          colores: ['#7a8f3c', '#b5793a', '#3d6fb0', '#c99a3e', '#5f8f6a', '#8a5a33', '#2f7d8f', '#a8743a'],
        },
      },
    },
  },
  banco: {
    centro: [0, Y, -4],
    amplitud: 14,
    figurantes: [marcas.maestro, marcas.aprendiz],
    camaras,
    corto: {
      reparto,
      planos: camaras.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores, desenfoque: 0 })),
    },
  },
};
