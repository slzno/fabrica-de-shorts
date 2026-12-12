 v1 (python herramientas/libreria.py ver longxi-ec44)
// Aldea de chozas de adobe y paja en un valle, entre dos cerros: la choza de la abuela y, enfrente, la de la vecina,
// con un patio entre las dos, el pozo, el camino de entrada con el carro y, a lo lejos en el valle, el pueblo de al lado.

// Cerros: montana facetada de radio R y alto H; la ladera hacia el pueblo baja casi en línea recta.
const CI = [-13, -9], CD = [14, -11];
// altura aproximada de la ladera de un cerro (radio, alto) a (x, z), contando las caras del heptágono
// eslint-disable-next-line no-unused-vars
const ladera = (c, R, H, x, z) => Math.max(0, H * (1 - Math.hypot(x - c[0], z - c[1]) / (R * 0.72)));

// las chozas de fondo (la de la abuela, la de la vecina y la que arde van aparte, con su id)
const CHOZAS = [
  [-7.4, 1.6, 1.6, 3], [8.2, 1.4, 1.7, 4],
  [-1.6, -7.4, 1.9, 5], [7.6, -6.6, 1.5, 7], [-7.8, -5.6, 1.6, 8], [-3.6, -10.8, 1.5, 9], [-2.4, 9.6, 1.6, 10],
];
// el pueblo de al lado, lejos en el valle (marca `vecino`)
const VE = [6, -66];
const VECINO = [[-4, -2, 2], [3, 1, 3], [0, -6, 4], [-6, 4, 5], [5, -5, 6], [9, 3, 7]];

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
    choza_abuela: [-3, 0, -2],
    puerta_abuela: [-3, 0, 0.5],
    choza_vecina: [3.6, 0, 0.4],
    puerta_vecina: [1.3, 0, 0.4],
    patio: [-0.8, 0, 1.6],
    pozo: [-3.6, 0, 5.6],
    camino: [1.2, 0, 9],
    carro: [2.6, 0, 11.5],
    hoguerita: [-0.6, 0, -0.6],
    choza_fuego: [3.4, 0, -5.4],
    enfermos: [-6.2, 0, 3.8],
    vecino: [VE[0], 0, VE[1]],
    aldeanos: [5.6, 0, 7.4],
    cerro_izq: [CI[0], 0, CI[1]],
    cerro_der: [CD[0], 0, CD[1]],
    cielo: [0, 40, -20],
  },
  piezas: [
    // los dos cerros que se vienen abajo
    ['montana', { en: [CI[0], 0, CI[1]], radio: 8, alto: 17, color: '#b2784a', nieve: null, semilla: 4, id: 'cerro_izq' }],
    ['montana', { en: [CD[0], 0, CD[1]], radio: 9, alto: 20, color: '#a86f48', nieve: null, semilla: 7, id: 'cerro_der' }],
    // pie de los cerros, verde, y lomas detrás
    ['colina', { en: [-14, 0, -6], radio: 7, alto: 2.2, color: '#7da544' }],
    ['colina', { en: [15, 0, -7], radio: 8, alto: 2.4, color: '#7da544' }],
    ['colina', { en: [-24, 0, -30], radio: 16, alto: 6, color: '#6c9c3e' }],
    ['montana', { en: [-30, 0, -70], radio: 26, alto: 40, color: '#8a82b8', semilla: 2 }],
    ['montana', { en: [36, 0, -94], radio: 30, alto: 48, color: '#7d8fc0', semilla: 5 }],
    ['montana', { en: [2, 0, -120], radio: 34, alto: 56, color: '#8790c6', semilla: 8 }],

    // el pueblo
    ['choza', { en: [-3, 0, -2], radio: 1.8, semilla: 1, color: '#dcbd8c', id: 'choza_abuela' }],
    ['choza', { en: [3.6, 0, 0.4], radio: 1.7, semilla: 2, gira: -90, color: '#c99a6a', id: 'choza_vecina' }],
    ['choza', { en: [3.4, 0, -5.4], radio: 1.7, semilla: 6, gira: -14, color: '#d4b07c', id: 'choza_fuego' }],
    ...CHOZAS.map(([x, z, r, s]) => ['choza', { en: [x, 0, z], radio: r, semilla: s, gira: -x * 4, color: s % 2 ? '#dcbd8c' : '#cfa874' }]),
    // el pueblo de al lado: chozas pequeñas a lo lejos
    ...VECINO.map(([dx, dz, s]) => ['choza', { en: [VE[0] + dx, 0, VE[1] + dz], radio: 1.6, semilla: s, gira: dx * 9, color: '#d8b884' }]),
    ['arbol', { en: [VE[0] - 11, 0, VE[1] - 3], alto: 6, semilla: 12, color: '#4f9e3a' }],
    ['arbol', { en: [VE[0] + 14, 0, VE[1] - 1], alto: 5.5, tipo: 'pino', semilla: 13, color: '#3f8f4a' }],
    ['casa', { en: [0.6, 0, -13.6], ancho: 5, fondo: 4, color: '#e6cfa2', madera: '#6e3b2a', tejado: '#3d3f52', semilla: 2, chimenea: false }],
    ['casa', { en: [-9.4, 0, -12], ancho: 4.4, fondo: 4, color: '#dfc394', madera: '#6e3b2a', tejado: '#3d3f52', semilla: 4, chimenea: false, gira: 18 }],
    ['pozo', { en: [-3.6, 0, 5.6], tejado: '#a5402f', id: 'pozo' }],
    ['carro', { en: [2.6, 0, 11.5], carga: 'sacos', gira: -8, id: 'carro' }],
    ['camino', { en: [1, 0.012, 12], largo: 26, ancho: 2.6, textura: 'tierra', color: '#e0bf8a', gira: 4 }],
    ['hoguera', { en: [-0.6, 0, -0.6], tam: 0.4, fuerza: 1.4, alcance: 5, id: 'hoguerita' }],
    ['antorcha', { en: [-1.4, 0, -0.4], pie: true, fuerza: 1.6, alcance: 6 }],
    ['fardo', { en: [-6.2, 0, -1.6], n: 4, semilla: 2 }],
    ['fardo', { en: [6.4, 0, -2.8], n: 3, semilla: 4 }],
    ['saco', { en: [-5.0, 0, 0.4], alto: 0.7 }],
    ['saco', { en: [6.6, 0, 4.2], tumbado: true, gira: 30 }],
    ['barril', { en: [5.8, 0, -4.6], alto: 0.9 }],
    ['barril', { en: [-8.8, 0, -2.6], alto: 0.9, color: '#9a6535' }],
    ['cubo', { en: [-2.8, 0.01, 6.6], color: '#8a5a33' }],
    ['tronco', { en: [-1.0, 0, -3.6], largo: 1.6, gira: 20 }],
    // valla de estacas en primer término, junto a la choza de la vecina
    ['valla', { en: [4.8, 0, 3.4], largo: 4, tipo: 'estacas', color: '#9a6a3c', gira: -6 }],
    ['valla', { en: [-9, 0, 5.6], largo: 6, gira: 4 }],
    ['valla', { en: [9.4, 0, 5.4], largo: 6, gira: -6 }],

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
    ['arbol', { dispersa: { n: 22, zona: [-34, -40, 34, 28], semilla: 11, libre: [[0, -2, 13], [0, 19, 9], [VE[0], VE[1], 16], [CI[0], CI[1], 9], [CD[0], CD[1], 10]], separa: 5, escala: [0.8, 1.3] } }],
    ['arbusto', { dispersa: { n: 12, zona: [-14, -12, 14, 12], semilla: 7, libre: [[0, 0, 9], [1, 11, 3]], separa: 2.5, escala: [0.7, 1.1] } }],
    ['hierba', { dispersa: { n: 18, zona: [-10, 4, 10, 14], semilla: 3, libre: [[-0.8, 1.6, 3], [-3.6, 5.6, 1.6], [1.2, 9, 2.2], [-10, 8.4, 4.8], [10.4, 8, 4.8]], separa: 1.2, escala: [0.9, 1.4] } }],
    ['roca', { dispersa: { n: 8, zona: [-18, -4, 18, 12], semilla: 9, libre: [[0, 0, 9]], separa: 3, escala: [0.4, 0.9] }, color: '#9a8a92' }],
  ],
  multitudes: {
    aldeanos: {
      tipo: 'grupo', en: 'aldeanos', n: 5, zona: [3, 2], variantes: 6, semilla: 4, mira: 'mezcla',
      base: {
        cuerpo: 'tubo', ropa: { color: '#c98a3a', patron: 'remiendos' }, sombrero: 'sombrero',
        variantes: { sombreros: ['sombrero'], colores: ['#c98a3a', '#3a6fc4', '#d9a441', '#2f5fa8', '#3f7fd0', '#b8743a'] },
      },
    },
  },
  banco: {
    centro: [0, 0, 0],
    amplitud: 18,
    figurantes: [[-3, 0, 0.6], [1.3, 0, 0.4]],
    camaras: [
      // P2: general bajo desde detrás de la vecina, hacia la choza de la abuela
      { pos: [5.6, 1.6, 4.6], mira: [-3, 1.2, -1.4], focal: 26 },
      // P4: desde lo alto de la aldea, al valle y el pueblo de al lado
      { pos: [0, 20, 8], mira: [VE[0], 0, VE[1]], focal: 34 },
      // P11: gran general desde lo alto hacia el camino de entrada
      { pos: [-6, 18, -4], mira: [1.2, 0, 8], focal: 24 },
      // P13: el niño entre enfermos, brocal del pozo en primer término
      { pos: [-2.2, 1.5, 9.2], mira: [-5.6, 0.8, 3], focal: 30 },
      // P16-17: hoguerita en medio y la choza que arde al fondo
      { pos: [1.2, 1.4, 5.4], mira: [0.6, 1.4, -4], focal: 26 },
      // P18-19: la puerta de la abuela
      { pos: [-1.6, 1.5, 6], mira: [-3, 1.2, -1], focal: 32 },
    ],
  },
};
