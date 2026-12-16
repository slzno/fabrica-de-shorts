// Longxi: pueblo de chozas de adobe en un valle de la frontera oeste (China Han, s. II), entre dos cerros que se derrumban.
import '../piezas/longxi-grieta.js';

// Cerros: montana facetada de radio R y alto H; la ladera hacia el pueblo baja casi en línea recta.
const CI = [-13, -9], CD = [14, -11];
// altura aproximada de la ladera de un cerro (radio, alto) a (x, z), contando las caras del heptágono
const ladera = (c, R, H, x, z) => Math.max(0, H * (1 - Math.hypot(x - c[0], z - c[1]) / (R * 0.72)));

const CHOZAS = [
  [-4.2, -3.2, 1.8, 1], [3.8, -4.4, 1.7, 2], [-6.8, 1.2, 1.6, 3], [6.4, -0.2, 1.7, 4],
  [-1.6, -7.4, 1.9, 5], [2.6, -9.2, 1.6, 6], [7.6, -6.6, 1.5, 7], [-7.8, -5.6, 1.6, 8], [-3.6, -10.8, 1.5, 9],
];

export default {
  luz: { base: 'dia', sol: { az: 58, el: 32 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'tierra', color: '#c99a62' } },
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 150, base: -6, color: '#7f86c4', bruma: 0.35, semilla: 3 },
    { tipo: 'colinas', distancia: 220, alto: 46, base: -3, color: '#6f9a4a', semilla: 5 },
  ],
  marcas: {
    pueblo: [0, 0, 0],
    aldeanos: [1, 0, 3],
    pozo: [-2, 0, 0.4],
    carro: [4.4, 0, 3.4],
    cerro_izq: [CI[0], 0, CI[1]],
    cerro_der: [CD[0], 0, CD[1]],
    rocas: [-9.6, 5, -6.6],
    grieta: [0, 0, -1.4],
    cielo: [0, 40, -20],
  },
  piezas: [
    // los dos cerros que se vienen abajo
    ['montana', { en: [CI[0], 0, CI[1]], radio: 8, alto: 17, color: '#b2784a', nieve: null, semilla: 4, id: 'cerro_izq' }],
    ['montana', { en: [CD[0], 0, CD[1]], radio: 9, alto: 20, color: '#a86f48', nieve: null, semilla: 7, id: 'cerro_der' }],
    // rocas grandes en la ladera del cerro izquierdo y una en el derecho
    ['roca', { en: [-9.6, ladera(CI, 8, 17, -9.6, -6.6) - 0.9, -6.6], tam: 3.2, color: '#8d7f8f', semilla: 2, id: 'roca1' }],
    ['roca', { en: [-11.8, ladera(CI, 8, 17, -11.8, -5.4) - 0.9, -5.4], tam: 2.6, color: '#9a8a92', semilla: 5, musgo: true, id: 'roca2' }],
    ['roca', { en: [-10.4, ladera(CI, 8, 17, -10.4, -9.6) - 1.2, -9.6] , tam: 3.8, color: '#857888', semilla: 9, id: 'roca3' }],
    ['roca', { en: [10.4, ladera(CD, 9, 20, 10.4, -7.8) - 1.0, -7.8], tam: 3.4, color: '#8d7f8f', semilla: 3, id: 'roca4' }],
    // pie de los cerros, verde, y lomas detrás
    ['colina', { en: [-14, 0, -6], radio: 7, alto: 2.2, color: '#7da544' }],
    ['colina', { en: [15, 0, -7], radio: 8, alto: 2.4, color: '#7da544' }],
    ['colina', { en: [0, 0, -30], radio: 22, alto: 9, color: '#6c9c3e' }],
    ['montana', { en: [-30, 0, -70], radio: 26, alto: 40, color: '#8a82b8', semilla: 2 }],
    ['montana', { en: [28, 0, -85], radio: 30, alto: 48, color: '#7d8fc0', semilla: 5 }],
    ['montana', { en: [2, 0, -120], radio: 34, alto: 56, color: '#8790c6', semilla: 8 }],

    // el pueblo
    ...CHOZAS.map(([x, z, r, s]) => ['choza', { en: [x, 0, z], radio: r, semilla: s, gira: -x * 4, color: s % 2 ? '#dcbd8c' : '#cfa874' }]),
    ['casa', { en: [0.6, 0, -13.6], ancho: 5, fondo: 4, color: '#e6cfa2', madera: '#6e3b2a', tejado: '#3d3f52', semilla: 2, chimenea: false }],
    ['casa', { en: [-9.4, 0, -12], ancho: 4.4, fondo: 4, color: '#dfc394', madera: '#6e3b2a', tejado: '#3d3f52', semilla: 4, chimenea: false, gira: 18 }],
    ['pozo', { en: [-2, 0, 0.4], tejado: '#a5402f', id: 'pozo' }],
    ['carro', { en: [4.4, 0, 3.4], carga: 'sacos', gira: -24, id: 'carro' }],
    ['camino', { en: [0.4, 0.012, 2], largo: 30, ancho: 2.6, textura: 'tierra', color: '#e0bf8a', gira: 6 }],
    ['hoguera', { en: [1.8, 0, -2.6], tam: 0.8, fuerza: 2.2, alcance: 8 }],
    ['fardo', { en: [-5.2, 0, -0.6], n: 4, semilla: 2 }],
    ['fardo', { en: [5.6, 0, -2.6], n: 3, semilla: 4 }],
    ['saco', { en: [-3.3, 0, 1.4], alto: 0.7 }],
    ['saco', { en: [6.4, 0, 2.6], tumbado: true, gira: 30 }],
    ['barril', { en: [2.4, 0, -5.8], alto: 0.9 }],
    ['barril', { en: [-8.8, 0, -2.6], alto: 0.9, color: '#9a6535' }],
    ['valla', { en: [-9, 0, 4.6], largo: 6, gira: 4 }],
    ['valla', { en: [9.4, 0, 4], largo: 6, gira: -6 }],

    // campos
    ['trigal', { en: [-10, 0, 8.4], ancho: 9, fondo: 5, semilla: 2 }],
    ['trigal', { en: [10.4, 0, 8], ancho: 9, fondo: 5, semilla: 3 }],
    ['trigal', { en: [-15, 0, 1.6], ancho: 6, fondo: 4, semilla: 4, gira: 8 }],
    ['trigal', { en: [-8, 0, 15.5], ancho: 10, fondo: 5, semilla: 5, color: '#d9a83a' }],
    ['trigal', { en: [9, 0, 16], ancho: 10, fondo: 5, semilla: 6 }],
    ['trigal', { en: [-4, 0, 23], ancho: 12, fondo: 5, semilla: 7, color: '#c9b24a' }],
    ['trigal', { en: [12, 0, 23.5], ancho: 9, fondo: 5, semilla: 8, color: '#d9a83a' }],
    ['valla', { en: [-8, 0, 12.6], largo: 8 }],
    ['valla', { en: [9, 0, 13], largo: 8, gira: 3 }],
    ['colina', { en: [-28, 0, -42], radio: 26, alto: 12, color: '#64963a' }],
    ['colina', { en: [30, 0, -48], radio: 28, alto: 14, color: '#5e8f38' }],

    // árboles y verde
    ['arbol', { en: [-11.2, 0, -1.4], alto: 5.4, semilla: 2, color: '#4f9e3a' }],
    ['arbol', { en: [9.8, 0, -3.2], alto: 6, semilla: 3, color: '#5aaa3e' }],
    ['arbol', { en: [5.6, 0, -12.4], alto: 5, tipo: 'pino', semilla: 4, color: '#3f8f4a' }],
    ['arbol', { en: [-5.4, 0, -14], alto: 5.6, tipo: 'pino', semilla: 6, color: '#3f8f4a' }],
    ['arbol', { dispersa: { n: 22, zona: [-34, -40, 34, 28], semilla: 11, libre: [[0, -2, 13], [0, 19, 9], [CI[0], CI[1], 9], [CD[0], CD[1], 10]], separa: 5, escala: [0.8, 1.3] } }],
    ['arbusto', { dispersa: { n: 12, zona: [-14, -12, 14, 12], semilla: 7, libre: [[0, 0, 9]], separa: 2.5, escala: [0.7, 1.1] } }],
    ['hierba', { dispersa: { n: 18, zona: [-10, 4, 10, 14], semilla: 3, libre: [[1, 3.5, 3.6], [-10, 8.4, 4.8], [10.4, 8, 4.8]], separa: 1.2, escala: [0.9, 1.4] } }],
    ['roca', { dispersa: { n: 8, zona: [-18, -4, 18, 12], semilla: 9, libre: [[0, 0, 9]], separa: 3, escala: [0.4, 0.9] }, color: '#9a8a92' }],

    // la grieta (oculta en reposo)
    ['longxi_grieta', { en: [0, 0, -1.4], gira: 4, largo: 26, id: 'grieta' }],
  ],
  multitudes: {
    aldeanos: {
      tipo: 'grupo', en: 'aldeanos', n: 10, zona: [5, 2.6], variantes: 6, semilla: 4, mira: 'mezcla',
      base: {
        cuerpo: 'tubo', ropa: { color: '#c98a3a', patron: 'remiendos' }, sombrero: 'sombrero',
        variantes: { sombreros: ['sombrero'], colores: ['#c98a3a', '#3a6fc4', '#d9a441', '#2f5fa8', '#3f7fd0', '#b8743a'] },
      },
    },
  },
  banco: {
    centro: [0, 0, -2],
    amplitud: 18,
    figurantes: [[-0.6, 0, 1.6], [2.8, 0, 1.2]],
    camaras: [
      // P2: general alto del pueblo con los dos cerros
      { pos: [0, 11, 19], mira: [0, 4.5, -9], focal: 22 },
      // P18 al empezar: gran general desde el cielo
      { pos: [0, 44, 30], mira: [0, 0, -14], focal: 24 },
      // P18 al acabar: general bajo, los cerros encima del pueblo
      { pos: [0.5, 2.4, 19], mira: [0, 6, -8], focal: 22 },
      // conjunto de los aldeanos
      { a: 'aldeanos', plano: 'conjunto', altura: 10, lado: 8 },
    ],
  },
};
