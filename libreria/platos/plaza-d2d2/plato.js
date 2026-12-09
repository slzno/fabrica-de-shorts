// Plató «plaza»: plaza de pueblo de montaña nevada, de día, con el concurso de ahorro de agua.
// Podio (kit) en [0,0,-2]: puesto 1 centro (0,9 m), 2 a la izquierda (x -0,9; 0,6 m), 3 a la derecha (x +0,9; 0,4 m).
import '../piezas/tuberia.js';
import '../piezas/plaza-muneco.js';

const NIEVE = '#f4f8ff';
const pino = (en, alto, semilla, nevado = false) => ['arbol', { en, tipo: 'pino', alto, semilla, color: nevado ? '#dde8f6' : '#2e6f6a', tronco: '#6e4a2c' }];
const casa = (en, gira, color, semilla, extra = {}) => ['casa', { en, gira, color, tejado: NIEVE, madera: '#5b3a29', semilla, ...extra }];

export default {
  luz: { base: 'dia', sol: { az: 55, el: 26 }, cielo: { arriba: '#3f8ef0', medio: '#8cc4ff', horizonte: '#e4f1ff' } },
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'adoquin', color: '#e8eef8' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 170, base: -6, color: '#7d95d0', color2: NIEVE },
    { tipo: 'bosque', distancia: 140, alto: 22, base: -2, color: '#3b6f80', bruma: 0.35 },
    { tipo: 'pueblo', distancia: 70, alto: 14, base: -1, bruma: 0.25 },
  ],
  marcas: {
    podio: [0, 0, -2],
    podio1: [0, 0.9, -1.85],
    podio2: [-0.9, 0.6, -1.85],
    podio3: [0.9, 0.4, -1.85],
    lloron: [0, 0, 2.6],
    inspector: [-2, 0, -1.5],
  },
  piezas: [
    // el centro: podio y copa
    ['podio', { en: [0, 0, -2], id: 'podio', color: '#f3ecd8', colorNumero: '#2b3558' }],
    ['tuberia', { tipo: 'copa', id: 'copa_plaza', escala: 1.4, en: [0, 0.9, -2.18] }],
    ['alfombra', { en: [0, 0.015, 0.2], ancho: 1.6, largo: 3.6, color: '#b8233a', borde: '#f2c230', motivo: '#7b1a2c' }],
    // la pancarta y los banderines
    ['pancarta', { en: [0, 0, -7.6], ancho: 5, alto: 3.9, texto: 'CONCURSO DE AHORRO DE AGUA', fondo: '#1f5fd0', colorTexto: '#fff6dc', id: 'pancarta' }],
    ['banderines', { en: [0, 4.6, -3.5], largo: 11, n: 19, caida: 0.9 }],
    ['banderines', { en: [-2.5, 4.2, -0.5], largo: 9, n: 15, caida: 0.7, gira: 70 }],
    ['banderines', { en: [2.5, 4.2, -0.5], largo: 9, n: 15, caida: 0.7, gira: -70 }],
    // casas alrededor (tejados de nieve)
    casa([-7.5, 0, -12], 0, '#f2b36b', 2, { pisos: 2 }),
    casa([-1.8, 0, -13.5], 0, '#e8796a', 3, { pisos: 2 }),
    casa([4, 0, -13], 0, '#9cc8ec', 4, { pisos: 3, ancho: 5.5 }),
    casa([9.5, 0, -11.5], -10, '#d9a3e0', 5, { pisos: 2 }),
    casa([-11.5, 0, -5], 70, '#f6d36a', 6, { pisos: 2 }),
    casa([11.5, 0, -4.5], -70, '#ef8f5f', 7, { pisos: 2 }),
    casa([-12, 0, 3], 85, '#a7b8f2', 8),
    casa([12, 0, 3.5], -85, '#f2b36b', 9),
    // farolas, pinos y montones de nieve
    ['farola', { en: [-4.8, 0, -3.5], fuerza: 2 }],
    ['farola', { en: [4.8, 0, -3.5], gira: 180, fuerza: 2 }],
    pino([-6.5, 0, -7.5], 6, 1), pino([-8.3, 0, -8.5], 4.5, 2, true), pino([6.8, 0, -7.5], 5.5, 3),
    pino([8.4, 0, -8.8], 4.2, 4, true), pino([-8.5, 0, 1], 5, 5), pino([8.6, 0, 0.5], 5.2, 6, true),
    pino([-14, 0, -9], 7, 7), pino([14, 0, -9], 7, 8, true),
    ['roca', { en: [-3.2, 0, 1.8], tam: 0.9, color: NIEVE, semilla: 2 }],
    ['roca', { en: [3.4, 0, 2.2], tam: 1.1, color: NIEVE, semilla: 3 }],
    ['roca', { en: [-5.8, 0, -1.2], tam: 1.3, color: NIEVE, semilla: 4 }],
    ['roca', { en: [6, 0, -1.8], tam: 1.2, color: NIEVE, semilla: 5 }],
    ['roca', { en: [-4.2, 0, -7.2], tam: 1.0, color: NIEVE, semilla: 6 }],
    ['roca', { en: [4.4, 0, -7.4], tam: 1.0, color: NIEVE, semilla: 7 }],
    // vida de la plaza
    ['plaza_muneco', { en: [2.7, 0, 3.6], gira: -15 }],
    ['pozo', { en: [-6.5, 0, 3.2], tejado: NIEVE }],
    ['puesto', { en: [7, 0, -6], gira: -30, genero: 'jarras', color: '#c0392b', semilla: 2 }],
    ['barril', { en: [-3.4, 0, -4.2] }],
    ['barril', { en: [-2.8, 0, -4.6], alto: 0.8 }],
    ['fardo', { en: [3.3, 0, -4.4], n: 3, semilla: 2 }],
    ['banco_calle', { en: [-4.6, 0, 4.2], gira: 30 }],
    ['cubo', { en: [-2.6, 0, 3.4], agua: '#4a9fe0' }],
    ['estandarte', { en: [-3.0, 0, -7.2], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [3.0, 0, -7.2], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],
  ],
  multitudes: {
    publico: {
      tipo: 'formacion', en: [0, 0, -5.3], filas: 3, columnas: 8, separa: [0.95, 0.85], accion: 'vitorea', variantes: 8, semilla: 4,
      desorden: 0.25, mira: 'mezcla',
      base: { ropa: { color: '#d84a3a' }, sombrero: 'gorro', variantes: { colores: ['#d84a3a', '#3d6fd9', '#f2a33a', '#8e4fc9', '#e86aa0', '#2fb0c9'], sombreros: ['gorro', 'boina', 'gorra', null] } },
    },
    publico_izq: {
      tipo: 'formacion', en: [-4.3, 0, -1.2], filas: 3, columnas: 3, separa: [0.9, 0.9], accion: 'vitorea', variantes: 6, semilla: 7,
      desorden: 0.3, mira: 'der',
      base: { ropa: { color: '#3d6fd9' }, sombrero: 'boina', variantes: { colores: ['#3d6fd9', '#d84a3a', '#f2a33a', '#8e4fc9'], sombreros: ['gorro', 'boina', null] } },
    },
    publico_der: {
      tipo: 'formacion', en: [4.3, 0, -1.2], filas: 3, columnas: 3, separa: [0.9, 0.9], accion: 'vitorea', variantes: 6, semilla: 9,
      desorden: 0.3, mira: 'izq',
      base: { ropa: { color: '#e86aa0' }, sombrero: 'gorro', variantes: { colores: ['#e86aa0', '#2fb0c9', '#d84a3a', '#f2a33a'], sombreros: ['gorro', 'gorra', null] } },
    },
  },
  banco: {
    centro: [0, 0, -2],
    amplitud: 14,
    figurantes: [[0, 0, 2.6], [0.9, 0.4, -1.85]],
    camaras: [
      { pos: [4.5, 5.5, 13], mira: [0, 1.6, -3], focal: 24 },          // pl 2: general de la plaza
      { a: 'copa_plaza', plano: 'detalle', altura: 5 },                    // pl 2: detalle de la copa
      { a: 'lloron', plano: 'conjunto', altura: 8, apunta: 0.6 },          // pl 7: el Llorón con el público detrás
      { a: [0, 0.9, -1.85], plano: 'entero', altura: 4 },                  // pl 7: el vecino en el podio
      { a: [0.9, 1.5, -1.85], plano: 'medio', altura: 3 },                 // pl 8: el Llorón en el puesto 3
    ],
  },
};
