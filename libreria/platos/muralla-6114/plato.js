// muralla — el pie de una muralla de ciudad antigua, por dentro (los defensores). Muralla de sillares (24 × 7 m) en z = −6
// con su cara interior en z ≈ −5,2, dos torres a los lados, adarve arriba (y = 7,35) con la multitud `guardia`.
// Tres tinajas de escucha enterradas en fila al pie; una suelta junto a un pozo vacío a la izquierda; la boca de la
// contramina con su brasero y su fuelle a la derecha. Luz `noche` (los planos de día la cambian a `dia`).
import '../piezas/tinaja.js';
import '../piezas/muralla-manta.js';

const MARCAS = {
  tinaja1: [-4.5, 0, -3.2],
  tinaja2: [0, 0, -3.2],
  tinaja3: [4.5, 0, -3.2],
  suelta: [-7.5, 0, -1.5],
  contramina: [8.5, 0, 0],
  manta: [0.9, 0.01, -2.4],
  tu: [0.9, 0, -2.6],
  capitan: [-2.8, 0, 0.6],
  sargento: [2.4, 0, -1.2],
  flaco: [-4.2, 0, 0.2],
  gordo: [-5.6, 0, 0.4],
  cavan: [8.5, 0, 1.2],
  adarve: [0, 7.35, -6],
};

const PIEDRA = '#cbbf9f';
const ZM = -5.19; // cara interior de la muralla (lo colgado, 1 cm por delante)

export default {
  luz: 'noche',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'tierra', color: '#b88d5c' } },
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -8, color: '#7f8fc2' },
    { tipo: 'colinas', distancia: 220, alto: 30, base: -3, color: '#6f8f58', semilla: 3 },
  ],
  marcas: MARCAS,
  piezas: [
    // --- la muralla, las torres y el adarve ---
    ['muralla', { en: [0, 0, -6], largo: 24, alto: 7, grosor: 1.6, color: PIEDRA, escudo: '#1f8a70', id: 'muralla' }],
    ['torre', { en: [-13.6, 0, -6], radio: 2.8, alto: 11.5, color: PIEDRA, tejado: '#b5473a', bandera: '#1f8a70' }],
    ['torre', { en: [13.6, 0, -6], radio: 2.8, alto: 11.5, color: PIEDRA, tejado: '#b5473a', bandera: '#1f8a70' }],
    ['estandarte', { en: [-8.6, 6.4, ZM], ancho: 1.1, alto: 2.3, color: '#1f8a70', color2: '#f2c230', emblema: 'torre' }],
    ['estandarte', { en: [0, 6.4, ZM], ancho: 1.2, alto: 2.4, color: '#7b1a2c', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [8.6, 6.4, ZM], ancho: 1.1, alto: 2.3, color: '#1f8a70', color2: '#f2c230', emblema: 'torre' }],
    ['escala_asalto', { en: [10.6, 0, -5.2], alto: 7.3, color: '#a9703c' }],

    // --- antorchas de la muralla (6) + una de pie (1) + el brasero (1) = 8 luces ---
    ['antorcha', { en: [-10.6, 2.7, ZM] }],
    ['antorcha', { en: [-6.4, 2.7, ZM] }],
    ['antorcha', { en: [-2.2, 2.7, ZM] }],
    ['antorcha', { en: [2.2, 2.7, ZM] }],
    ['antorcha', { en: [6.4, 2.7, ZM] }],
    ['antorcha', { en: [10.6, 2.7, ZM], luz: false }],
    ['antorcha', { en: [-9.6, 0, 0.4], pie: true, fuerza: 2 }],

    // --- las tinajas de escucha (el objeto de la historia) ---
    ['tinaja_escucha', { en: MARCAS.tinaja1, id: 'tinaja1' }],
    ['tinaja_escucha', { en: MARCAS.tinaja2, id: 'tinaja2' }],
    ['tinaja_escucha', { en: MARCAS.tinaja3, id: 'tinaja3' }],
    ['tinaja_escucha', { en: MARCAS.suelta, hundida: 0, id: 'tinaja_suelta' }],
    ['muralla_hoyo', { en: [-8.3, 0, -3.4], radio: 0.9, id: 'pozo' }],
    ['muralla_manta', { en: MARCAS.manta, gira: -10, id: 'manta' }],

    // --- la boca de la contramina ---
    ['muralla_hoyo', { en: [8.5, 0, -0.6], radio: 1.05, piedras: false, monton: true, id: 'boca' }],
    ['brasero', { en: [7.0, 0, -0.9], fuerza: 2.4, alcance: 8 }],
    ['tinaja_fuelle', { en: [6.6, 0, 0.6], gira: -15, id: 'fuelle' }],
    ['carretilla_oro', { en: [11.2, 0, 1.0], gira: 160, oro: false, color: '#8a5a32' }],
    ['saco', { en: [11.4, 0, -1.6], color: '#d2b38a' }],
    ['cubo', { en: [10.1, 0, 1.9], agua: null }],
    ['fardo', { en: [11.8, 0, -3.4], n: 3 }],

    // --- barriles, cajas y armas al pie de la muralla ---
    ['armero', { en: [-2.25, 0, -4.85], color2: '#c0392b', color3: '#1f8a70' }],
    ['armero', { en: [7.2, 0, -4.85], color2: '#1f8a70', color3: '#c0392b' }],
    ['barril', { en: [-10.6, 0, -4.4] }],
    ['barril', { en: [-11.4, 0, -3.6], alto: 0.9 }],
    ['barril', { en: [-11.0, 0, -2.6], alto: 1.1 }],
    ['caja', { en: [-10.0, 0, -1.2], tam: 0.9, gira: 12 }],
    ['caja', { en: [-10.0, 0.9, -1.2], tam: 0.6, gira: -10 }],
    ['caja', { en: [-11.3, 0, -0.6], tam: 0.8, gira: 30 }],
    // primer término del seguimiento (plano 10)
    ['barril', { en: [3.4, 0, 1.6] }],
    ['barril', { en: [4.3, 0, 2.3], alto: 0.9, color: '#9a6535' }],
    ['caja', { en: [5.1, 0, 1.4], tam: 0.75, gira: 20 }],
    ['saco', { en: [2.7, 0, 2.4], tumbado: true }],
    // cosas sueltas que rompen las rectas
    ['carro', { en: [-9.4, 0, 3.6], gira: 10, carga: 'heno' }],
    ['roca', { en: [-6.4, 0, 2.6], tam: 0.6, semilla: 2 }],
    ['roca', { en: [5.9, 0, 3.4], tam: 0.5, semilla: 4 }],
    ['jarra', { en: [-6.6, 0, -1.1], tipo: 'anfora' }],
    ['jarra', { en: [1.9, 0.01, -2.0] }],
    ['cubo', { en: [-0.9, 0, -1.6], agua: '#4a9fe0' }],
    ['hierba', { dispersa: { n: 14, zona: [-12, -5, 12, -4.4], semilla: 7, separa: 1.2 } }],
    ['hierba', { en: [-1.6, 0, 3.4], ancho: 1 }],
    // el patio, entre la cámara y la muralla: lo que llena el suelo de los planos generales
    ['hoguera', { en: [-3.8, 0.01, 4.6], tam: 0.8, fuerza: 2.2, alcance: 8 }],
    ['tronco', { en: [-3.9, 0, 5.9], largo: 1.8 }],
    ['tocon', { en: [-2.2, 0, 4.2] }],
    ['banco_madera', { en: [1.9, 0, 4.4], gira: -8 }],
    ['jarra', { en: [1.5, 0.45, 4.4] }],
    ['fardo', { en: [6.4, 0, 4.6], n: 2, semilla: 3 }],
    ['saco', { en: [-6.8, 0, 5.2], tumbado: true }],
    ['roca', { dispersa: { n: 12, zona: [-12, -1, 12, 8], semilla: 11, escala: [0.25, 0.5], gira: true,
      libre: [[0.9, -2.6, 1.6], [-2.8, 0.6, 1.2], [2.4, -1.2, 1.1], [-4.2, 0.2, 1.1], [-5.6, 0.4, 1.1], [8.5, 0.6, 2.4], [-7.5, -1.5, 1.4], [-3.8, 4.6, 1.6], [1.9, 4.4, 1.3], [0, 4, 1.6]] } }],
  ],
  multitudes: {
    guardia: {
      tipo: 'fila', en: [-8.4, 7.35, -6], hasta: [8.4, 7.35, -6], n: 8, accion: 'vitorea', mira: 'mezcla', semilla: 4, variantes: 4,
      base: { ropa: { color: '#8f9aa8', patron: 'escamas' }, sombrero: 'casco', variantes: { colores: ['#8f9aa8', '#a3adba'] } },
      estado: { objeto: 'lanza', expresion: 'risa' },
    },
  },
  banco: {
    centro: [0, 0, -3],
    amplitud: 16,
    figurantes: [[0.9, 0, -2.6], [-2.8, 0, 0.6]],
    camaras: [
      // p1: general bajo, contrapicado de la muralla con Tu al pie
      { a: 'figurante1', plano: 'general', altura: -8, apunta: 0.55, focal: 24 },
      // p1 / p6: primer de Tu con la oreja en la tinaja2 (lado 20)
      { a: 'figurante1', plano: 'primer', lado: 20, focal: 50 },
      // p3: la fila de tinajas enterradas, de lado y bajo
      { pos: [-8.6, 1.3, 1.8], mira: [1.5, 0.2, -3.2], focal: 30 },
      // p3 / p8 / p14: detalle del cuero de la tinaja2
      { pos: [0.6, 1.4, -1.6], mira: [0, 0.3, -3.2], focal: 40 },
      // p9: general de la muralla con la guardia en el adarve
      { pos: [0, 1.5, 10], mira: [0, 4.6, -6], focal: 22 },
      // p10: seguimiento de tinaja2 a tinaja3 con barriles en primer término
      { pos: [4.8, 1.3, 5.2], mira: [2.4, 1.0, -2.8], focal: 32 },
      // p3 / p16: contrapicado del capitán (izquierda)
      { a: 'figurante2', plano: 'americano', altura: -12, lado: -15, focal: 35 },
      // p16: la boca de la contramina con el brasero y el fuelle
      { pos: [5.2, 1.7, 6.2], mira: [8.2, 0.5, -0.4], focal: 28 },
    ],
  },
};
