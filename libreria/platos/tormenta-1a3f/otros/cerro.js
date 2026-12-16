// Plató `cerro`: las afueras de un pueblo de montaña al pie de un cerro. Dos muros de contención en fila (el liso del
// maestro a la izquierda, el colador del joven a la derecha) sostienen un terraplén de lodo que sube hasta el cerro;
// delante (+Z) el camino de tierra y las casas del pueblo. La franja x −8..0, z 0,5..10 queda libre (por ahí salen los
// trozos del liso cuando truena), salvo el montón de lodo de la marca `lodo`.
import '../piezas/cerro-muro.js';
import { alturaTerraplen } from '../piezas/cerro-terraplen.js';

const Y = (x, z, baja = 0) => [x, alturaTerraplen(x, z) - baja, z];   // apoyado en el terreno

// árboles del cerro: [x, z, alto, tipo, semilla]
const ARBOLES = [
  [-9, -15, 6.5, 'pino', 1], [-4.5, -19, 7, 'redondo', 2], [3, -17.5, 6, 'pino', 3], [8.5, -14.5, 6.5, 'redondo', 4],
  [-14, -21, 8, 'pino', 5], [13, -20, 7.5, 'pino', 6], [-6, -27, 8, 'redondo', 7], [5.5, -27, 8.5, 'pino', 8],
  [0, -31, 9, 'pino', 9], [-12.5, -4, 5.5, 'redondo', 10], [12.5, -5, 5, 'redondo', 11], [17, -10, 6.5, 'pino', 12],
  [-18, -9, 6.5, 'pino', 13],
];
// rocas medio enterradas en el lodo: [x, z, tam, semilla]
const ROCAS = [[-5.5, -6, 1.3, 2], [2.5, -7.5, 1.6, 3], [6, -4.5, 1.1, 4], [-1.5, -11, 1.4, 5], [10, -9, 1.5, 6], [-10.5, -11, 1.8, 7]];

export default {
  luz: { base: 'dia', sol: { az: 38, el: 34 } },
  cielo: { nubes: 10 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 460, alto: 150, base: -8, semilla: 3 },
    { tipo: 'colinas', distancia: 260, alto: 50, base: -3, semilla: 5 },
    { tipo: 'pueblo', distancia: 120, alto: 16, base: -1, semilla: 2 },
  ],
  marcas: {
    liso: [-3.9, 0, 0], colador: [3.9, 0, 0],
    maestro: [-3.9, 0, 1.7], joven: [3.9, 0, 1.7], alcalde: [0, 0, 2.2], lodo: [0, 0, 4.5],
    cumbre: Y(0, -12),
  },
  piezas: [
    // ---- el objeto del chiste ----
    ['cerro_muro', { id: 'liso', en: [-3.9, 0, 0], hoyos: false }],
    ['cerro_muro', { id: 'colador', en: [3.9, 0, 0], hoyos: true }],
    // ---- la tierra del cerro ----
    ['cerro_terraplen', { id: 'terraplen' }],
    ['roca', { en: [0, 0, -0.05], tam: 1.15, color: '#8e8496', semilla: 9 }],          // entre los dos muros
    ...ROCAS.map(([x, z, tam, semilla]) => ['roca', { en: Y(x, z, tam * 0.3), tam, semilla, color: '#9a8f8a', musgo: semilla % 2 === 0 }]),
    ...ARBOLES.map(([x, z, alto, tipo, semilla]) => ['arbol', { en: Y(x, z, 0.1), alto, tipo, semilla, color: tipo === 'pino' ? '#2f8f4a' : '#4faa3c' }]),
    ['arbusto', { en: Y(-8.2, -12.5, 0.1), semilla: 2 }],
    ['arbusto', { en: Y(4.5, -12.8, 0.1), semilla: 3, flores: '#ffd23f' }],
    ['arbusto', { en: Y(-2.5, -14, 0.1), semilla: 4 }],
    ['montana', { en: [-70, 0, -150], radio: 45, alto: 62, semilla: 2 }],
    ['montana', { en: [60, 0, -170], radio: 50, alto: 70, semilla: 3, color: '#8a7fc0' }],
    // ---- el lodo de la apuesta ----
    ['colina', { id: 'monton', en: [0, 0, 4.5], radio: 1.35, alto: 0.95, color: '#7a4f2c' }],
    ['roca', { en: [-0.55, 0.35, 4.3], tam: 0.45, color: '#6e4a2c', semilla: 11 }],
    ['carretilla_oro', { id: 'carretilla', en: [1.5, 0, 5.4], gira: -25, oro: false }],
    // ---- el pueblo, delante ----
    ['camino', { en: [0, 0.012, 17], largo: 33, ancho: 3.2, textura: 'tierra' }],
    ['casa', { en: [-12.5, 0, 12], gira: 90, color: '#8fd0ff', tejado: '#c0392b', semilla: 1 }],
    ['casa', { en: [-12, 0, 19.5], gira: 90, pisos: 2, color: '#ffc8e0', tejado: '#bf4a38', semilla: 2 }],
    ['casa', { en: [10.5, 0, 11], gira: -90, color: '#ffe27a', tejado: '#2f6fbf', semilla: 3 }],
    ['casa', { en: [11, 0, 18.5], gira: -90, pisos: 2, color: '#b6f0a0', tejado: '#bf4a38', semilla: 4 }],
    ['casa', { en: [-4.5, 0, 26], gira: 180, color: '#e8c8ff', tejado: '#c0392b', semilla: 5 }],
    ['casa', { en: [5.5, 0, 27], gira: 180, pisos: 2, color: '#a8e6ff', tejado: '#8a3a8a', semilla: 6 }],
    ['casa', { en: [-15.5, 0, 4], gira: 90, color: '#fff1b8', tejado: '#2f6fbf', semilla: 7 }],
    ['casa', { en: [15, 0, 4.5], gira: -90, color: '#ffb8b8', tejado: '#3f8f5a', semilla: 8 }],
    ['pozo', { en: [-7.5, 0, 15] }],
    ['farola', { id: 'farola', en: [8.4, 0, 1.7], gira: 180 }],
    ['flores', { en: [-10.3, 0.01, 13], gira: 90, semilla: 2 }],
    ['flores', { en: [8.3, 0.01, 11.5], gira: -90, semilla: 3 }],
    // ---- primer término y bordes ----
    ['valla', { en: [-10.5, 0, 7.5], largo: 4 }],
    ['valla', { en: [9.5, 0, 7.5], largo: 4 }],
    ['arbusto', { en: [-9, 0, 2.2], semilla: 5, flores: '#ff5d73' }],
    ['arbusto', { en: [8.6, 0, 2.4], semilla: 6 }],
    ['roca', { en: [-8.8, 0, 5], tam: 0.9, semilla: 12, musgo: true }],
    ['roca', { en: [7.8, 0, 4.2], tam: 0.8, semilla: 13 }],
    ['tocon', { en: [6.4, 0, 3.4] }],
    ['cubo', { id: 'cubo', en: [-8.5, 0, 0.9], color: '#9aa4b2', agua: '#ffffff' }],
    ['escalera_mano', { en: [6.6, 0, 1.08], alto: 2.6 }],
    ['saco', { en: [5.6, 0, 3.6], tumbado: true }],
    ['hierba', { dispersa: { n: 22, zona: [-22, 0.6, -8.6, 14], semilla: 3, escala: [0.9, 1.6] } }],
    ['hierba', { dispersa: { n: 22, zona: [1.6, 0.6, 22, 14], semilla: 4, escala: [0.9, 1.6], libre: [[3.9, 1.7, 1.3], [1.5, 5.4, 1.4], [0, 4.5, 1.8]] } }],
  ],
  banco: {
    centro: [0, 1, 0],
    amplitud: 16,
    figurantes: [[3.9, 0, 1.7], [-3.9, 0, 1.7]],
    camaras: [
      // P1 / P10: general de los dos muros con el cerro detrás
      { a: [0, 1.4, 0.5], alto: 24, apunta: 0.35, lado: 10, altura: 8, focal: 24 },
      // P2: desde lo alto del cerro, mirando al pueblo
      { pos: [0, 13.5, -14], mira: [0, 0, 9], focal: 24 },
      // P12: rasante a lo largo del liso
      { pos: [0.2, 1.4, 2.3], mira: [-6.5, 1.1, 0.3], focal: 30 },
      // medio de un figurante delante del colador
      { a: 'figurante1', plano: 'medio', lado: 12, altura: 3, focal: 40 },
    ],
  },
};
