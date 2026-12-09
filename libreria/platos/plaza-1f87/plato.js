// plaza — el concurso de viveros en la plaza del pueblo (planos 3, 9, 10 y 11).
// Tarima con atril y pancarta al fondo-centro; exposición (dos arbolitos y la vara) a la izquierda; podio y puesto
// de vivero (con el cartel CERRADO) a la derecha; público a los dos lados; casas alrededor y banderines cruzados.
import '../piezas/arbolito.js';
import '../piezas/plaza-vara.js';
import '../piezas/plaza-cerrado.js';
import '../piezas/plaza-puesto.js';

const TARIMA_ALTO = 0.5;            // tarima del kit: tablero arriba en y = 0,5
const PODIO_1 = 0.94;               // podio del kit: el 1 mide 0,9 + remate (tapa a 0,94)

export default {
  luz: { base: 'dia', sol: { az: 58, el: 34 } },          // sol algo bajo: sombras largas hacia la izquierda-fondo
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'adoquin', color: '#d6b48c' } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 130, base: -8 },
    { tipo: 'colinas', distancia: 260, alto: 40, base: -3, color: '#6fb04e' },
    { tipo: 'pueblo', distancia: 70, alto: 22, base: -1, semilla: 4 },
  ],
  marcas: {
    alcalde: [0, TARIMA_ALTO, -2.6],
    juez: [-2.4, 0, 0.2],
    famoso: [-3.8, 0, 0.2],
    terremoto: [-1.1, 0, 0.3],
    podio1: [4.5, PODIO_1, -2],
    pie_podio: [3.3, 0, -1],
    exposicion: [-2.4, 0, -1],
  },
  piezas: [
    // ── el fondo: casas alrededor de la plaza, ayuntamiento y campanario ──
    ['edificio', { en: [0, 0, -15], ancho: 10, fondo: 6, pisos: 3, altoPiso: 3.1, color: '#f2c879', ventana: '#5d8fd6', azotea: false, semilla: 3, id: 'ayuntamiento' }],
    ['reloj_pared', { en: [0, 8.2, -11.95], radio: 0.7, hora: 11.9, anda: false }],
    ['estandarte', { en: [-3.2, 7.4, -11.95], ancho: 1, alto: 2.2, color: '#c0392b', color2: '#f6c32c', emblema: 'torre' }],
    ['estandarte', { en: [3.2, 7.4, -11.95], ancho: 1, alto: 2.2, color: '#c0392b', color2: '#f6c32c', emblema: 'torre' }],
    ['torre', { en: [-8.6, 0, -15], radio: 1.9, alto: 13, cuadrada: true, color: '#e8d6b4', tejado: '#c8573a', ventanas: 2 }],
    ['casa', { en: [-13.5, 0, -12], pisos: 2, color: '#ffd9e0', tejado: '#c8443a', semilla: 2 }],
    ['casa', { en: [7.2, 0, -12.5], pisos: 2, color: '#cfe9ff', tejado: '#bf4a38', semilla: 5 }],
    ['casa', { en: [12.6, 0, -11.5], pisos: 2, color: '#fff1b8', tejado: '#a63d34', semilla: 7 }],
    ['casa', { en: [-15.5, 0, -3], gira: 90, pisos: 2, color: '#d9f2c4', tejado: '#bf4a38', semilla: 3 }],
    ['casa', { en: [-15.5, 0, 3.5], gira: 90, pisos: 1, color: '#f7e0c0', tejado: '#c8573a', semilla: 9 }],
    ['casa', { en: [16, 0, -3.5], gira: -90, pisos: 2, color: '#ffe1c9', tejado: '#a63d34', semilla: 4 }],
    ['casa', { en: [16, 0, 3], gira: -90, pisos: 1, color: '#e6dcff', tejado: '#bf4a38', semilla: 6 }],
    ['arbol', { en: [-11, 0, -7.5], alto: 5.5, semilla: 3 }],
    ['arbol', { en: [11.5, 0, -7], alto: 5, semilla: 8, frutos: '#ff5d73' }],
    ['arbol', { en: [-12, 0, 5], alto: 4.6, semilla: 5 }],
    ['kiosco', { en: [-7.5, 0, -8.5], gira: 20, color: '#2a8f6f', toldo: '#3d7fd9', texto: 'PRENSA' }],
    ['buzon', { en: [4.6, 0, -8.2] }],
    ['banco_calle', { en: [-4.2, 0, -7.6], largo: 1.8 }],
    ['banco_calle', { en: [9.6, 0, -7.6], gira: -15 }],
    ['farola', { en: [-5.5, 0, -6], brazo: 0.9, luz: false }],
    ['farola', { en: [5.4, 0, -6.4], gira: 180, brazo: 0.9, luz: false }],
    ['farola', { en: [-9.5, 0, 0.5], luz: false }],
    ['farola', { en: [11, 0, 0.5], gira: 180, luz: false }],
    ['flores', { en: [-9.4, 0.01, -6.4], ancho: 1.6, semilla: 2 }],
    ['flores', { en: [4.2, 0.01, -9.2], ancho: 1.4, semilla: 6, colores: ['#ff5d73', '#ffd23f', '#ffffff'] }],

    // ── banderines cruzados sobre la plaza ──
    ['banderines', { en: [0, 6.4, -4.5], largo: 17, n: 30, caida: 0.9, gira: 22 }],
    ['banderines', { en: [0, 6.4, -4.5], largo: 17, n: 30, caida: 0.9, gira: -22 }],
    ['banderines', { en: [0, 6.6, 2.2], largo: 16, n: 28, caida: 0.8 }],
    ['banderines', { en: [0, 6.2, -9], largo: 14, n: 24, caida: 0.7 }],

    // ── la tarima del concurso ──
    ['pancarta', { en: [0, 0, -4.75], ancho: 5.4, alto: 3.7, texto: 'CONCURSO DE VIVEROS', fondo: '#fff3d6', colorTexto: '#2a6fd0', id: 'pancarta' }],
    ['tarima', { en: [0, 0, -3], ancho: 5, fondo: 3, faldon: '#c0392b', id: 'tarima' }],
    ['atril', { en: [1.0, TARIMA_ALTO, -2.25], gira: -14, texto: '★', color: '#a56c3a', id: 'atril' }],
    ['maceta', { en: [-2.1, TARIMA_ALTO, -3.9], alto: 1.1, semilla: 4 }],
    ['maceta', { en: [2.1, TARIMA_ALTO, -3.9], alto: 1.1, semilla: 7 }],
    ['jarron', { en: [-1.5, TARIMA_ALTO, -2.3], alto: 0.5, color: '#f6c32c', franja: '#2a6fd0' }],

    // ── la exposición: los dos arbolitos y la vara ──
    ['arbolito', { en: [-3.0, 0, -1], alto: 3.4, grosor: 0.035, copa: 0.45, maceta: '#c9683f', semilla: 2, id: 'alto_famoso' }],
    ['arbolito', { en: [-1.8, 0, -1], alto: 0.7, grosor: 0.05, copa: 0.22, maceta: '#c9683f', semilla: 5, id: 'bajito' }],
    ['plaza_vara', { en: [-2.4, 0, -1.3], id: 'vara' }],

    // ── el podio ──
    ['podio', { en: [4.5, 0, -2], color: '#f3ecd8', colorNumero: '#2b3558', id: 'podio' }],
    ['cartel_precio', { en: [5.9, 0, -2.2], texto: '1º', color: '#e83f3f', colorTexto: '#fff6a8', alto: 1.5 }],

    // ── el puesto del vivero que cierra ──
    ['plaza_puesto', { en: [7, 0, -4], id: 'puesto' }],
    ['plaza_cerrado', { en: [7, 1.25, -3.24], id: 'cerrado' }],
    ['maceta', { en: [5.5, 0, -3.3], alto: 0.9, semilla: 2 }],
    ['maceta', { en: [8.6, 0, -3.4], alto: 1.2, tipo: 'cactus', tiesto: '#d97a4a' }],
    ['flores', { en: [8.1, 0.01, -2.6], ancho: 0.9, n: 8, semilla: 4 }],
    ['caja', { en: [5.6, 0, -4.6], tam: 0.6 }],
    ['saco', { en: [8.7, 0, -4.7], alto: 0.7 }],

    // ── primer término ──
    ['cubo', { en: [-4.8, 0, 1.4], color: '#3d7fd9', agua: '#4a9fe0' }],
    ['saco', { en: [-5.3, 0, 1.0], alto: 0.6, tumbado: true }],
    ['flores', { en: [1.6, 0.01, 2.6], ancho: 1.2, n: 10, semilla: 9 }],
  ],
  multitudes: {
    publico: {
      tipo: 'grupo', en: [-7.6, 0, 1], n: 11, zona: [3.2, 4], separa: 0.75, accion: 'vitorea', mira: 'der', variantes: 6, semilla: 4,
      base: { ropa: { color: '#2e9e6b' }, variantes: { colores: ['#2e9e6b', '#d62f4f', '#e8c22f', '#3aa7c9', '#f07fb0', '#8fb83a', '#c94f4f'] } },
    },
    publico_der: {
      tipo: 'grupo', en: [9.2, 0, 1.2], n: 9, zona: [2.2, 3.6], separa: 0.75, accion: 'vitorea', mira: 'izq', variantes: 6, semilla: 9,
      base: { ropa: { color: '#3aa7c9' }, variantes: { colores: ['#3aa7c9', '#d62f4f', '#e8c22f', '#2e9e6b', '#f07fb0', '#8fb83a'] } },
    },
  },
  banco: {
    centro: [0, 0, -2],
    amplitud: 16,
    figurantes: [[0, TARIMA_ALTO, -2.6], [-3.8, 0, 0.2]],
    camaras: [
      // 0.5 · plano 3 (1): medio del alcalde en la tarima, contrapicado
      { a: 'figurante1', plano: 'medio', altura: -8, focal: 35 },
      // 1.5 · plano 3 (2): el puesto con el cartel CERRADO
      { a: 'cerrado', plano: 'conjunto', focal: 35 },
      // 2.5 · plano 9: conjunto de los dos arbolitos y la vara (lado 10)
      { a: [-2.4, 2.0, -1], alto: 5.2, apunta: 0, lado: 10, altura: 4, focal: 35 },
      // 3.5 · plano 10 (1): detalle a la base de los dos
      { a: [-2.4, 0.45, -1], alto: 1.9, apunta: 0, lado: 10, altura: 4, focal: 40 },
      // 4.5 · plano 10 (2): arriba, la copa alta junto a la vara
      { a: [-2.75, 3.1, -1.1], alto: 2.4, apunta: 0, lado: 10, altura: 0, focal: 40 },
      // 5.5 · general de la plaza
      { a: [0, 2.2, -3], alto: 15, apunta: 0, altura: 12, focal: 30 },
    ],
  },
};
