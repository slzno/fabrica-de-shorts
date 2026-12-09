// campo · frontera y campo de batalla, 1941 (planos 8-13, 15, 17, 18). Luz por plano: amanecer, dia, noche, atardecer.
// El T-34 en el origen con el morro a +X; el cañón antitanque en x = 11 apuntando a −X. Eje del disparo despejado
// (x 0..11, z −1..3). La frontera queda a 30 m hacia −X, con la columna alemana en el camino (z = −6).
import '../piezas/tanque.js';
import '../piezas/campo-caseta.js';

const LIBRE = [[5.5, 1, 4], [12, 1.4, 3], [14.5, 5, 3.5], [-32, -6, 12], [0, 0, 4]];

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 120, base: -8, bruma: 0.5 },
    { tipo: 'colinas', distancia: 300, alto: 50, base: -3 },
    { tipo: 'bosque', distancia: 140, alto: 22, base: -1, semilla: 4 },
  ],
  marcas: {
    t34: [0, 0, 0],
    pak: [11, 0, 1],
    sacos: [9.6, 0, 1.6],
    artillero: [12.2, 0, 2.0],
    cargador: [12.8, 0, 0.6],
    frente_t34: [3.5, 0, 1.2],
    frontera: [-30, 0, -6],
  },
  piezas: [
    // --- el duelo ---
    ['tanque', { en: [0, 0, 0], frente: 'inclinado', id: 't34' }],
    ['canon', { en: [11, 0, 1], gira: 180, color: '#6f7680', madera: '#5a5f66', balas: false, id: 'pak' }],
    ['fardo', { en: [9.6, 0, 1.6], n: 5, semilla: 2 }],
    ['fardo', { en: [9.8, 0, 0.2], n: 4, semilla: 5 }],
    ['saco', { en: [9.9, 0, 2.7], tumbado: true, gira: 70 }],
    ['caja', { en: [13.6, 0, 1.6], tam: [0.8, 0.45, 0.5], color: '#6b6b4a' }],
    ['caja', { en: [13.7, 0.45, 1.5], tam: [0.8, 0.45, 0.5], color: '#5f6043', gira: 8 }],
    ['caja', { en: [13.4, 0, 0.0], tam: [0.8, 0.45, 0.5], color: '#6b6b4a', gira: -12 }],
    ['hierba', { fila: { desde: [9.2, 0, 3.6], hasta: [14.5, 0, 3.8], n: 5 }, alto: 0.6 }],
    ['roca', { en: [14.6, 0, 3.0], tam: 0.7, semilla: 3, musgo: true }],
    ['tronco', { en: [15.5, 0, -1.6], gira: 30 }],
    // cráteres y tierra removida (fuera del eje del disparo)
    ['charco', { en: [6, 0.015, -3.6], ancho: 2.6, fondo: 1.6, color: '#4a3a2a', borde: '#7a5a3a' }],
    ['charco', { en: [-4.5, 0.015, 4.5], ancho: 2.0, fondo: 1.3, color: '#4a3a2a', borde: '#7a5a3a' }],
    ['charco', { en: [14, 0.015, -4], ancho: 1.8, fondo: 1.1, color: '#4a3a2a', borde: '#7a5a3a' }],
    ['camino', { en: [-6, 0.012, 1.0], largo: 10, ancho: 3.2, gira: 90, textura: 'tierra' }],
    // --- la frontera ---
    ['camino', { en: [-20, 0.014, -6], largo: 90, ancho: 4, gira: 90, textura: 'tierra' }],
    ['valla', { en: [-30, 0, -6], gira: 90, largo: 4.5, alto: 1.2, tipo: 'obra', id: 'barrera' }],
    ['valla', { fila: { desde: [-30, 0, -12], hasta: [-30, 0, -24], n: 4 }, gira: 90, largo: 4, tipo: 'madera' }],
    ['valla', { fila: { desde: [-30, 0, 0], hasta: [-30, 0, 12], n: 4 }, gira: 90, largo: 4, tipo: 'madera' }],
    ['campo_caseta', { en: [-31.2, 0, -10.2], gira: 90, id: 'caseta' }],
    ['cartel', { en: [-28.6, 0, -2.8], texto: 'GRENZE', fondo: '#f4f1e8', colorTexto: '#1d1d24', ancho: 1.4, gira: 90, id: 'cartel' }],
    ['tanque', { en: [-24, 0, -6], frente: 'derecho', color: '#7d8590', insignia: 'cruz', id: 'aleman1' }],
    ['tanque', { en: [-34, 0, -6], frente: 'derecho', color: '#7d8590', insignia: 'cruz', id: 'aleman2' }],
    ['tanque', { en: [-42, 0, -6], frente: 'derecho', color: '#7d8590', insignia: 'cruz', id: 'aleman3' }],
    // --- campo: colinas, árboles, matas ---
    ['colina', { en: [-10, 0, -34], radio: 16, alto: 4 }],
    ['colina', { en: [22, 0, -30], radio: 14, alto: 3.5, color: '#6aa840' }],
    ['colina', { en: [-55, 0, -22], radio: 13, alto: 3 }],
    ['colina', { en: [40, 0, 10], radio: 12, alto: 3 }],
    ['arbol', { dispersa: { n: 26, zona: [-70, -50, 50, -16], semilla: 7, escala: [0.9, 1.5], separa: 5, libre: LIBRE } }],
    ['arbol', { dispersa: { n: 10, zona: [-70, -50, 50, -16], semilla: 11, escala: [1, 1.6], separa: 6 }, tipo: 'pino', color: '#3d8a3c' }],
    ['arbol', { en: [-8, 0, -11], alto: 6, semilla: 3 }],
    ['arbol', { en: [17, 0, -8], alto: 5.5, semilla: 4 }],
    ['arbol', { en: [24, 0, 6], alto: 6, semilla: 6 }],
    ['arbol', { en: [-18, 0, 9], alto: 5, semilla: 8 }],
    ['arbusto', { dispersa: { n: 14, zona: [-40, -20, 30, 16], semilla: 3, separa: 4, libre: LIBRE } }],
    ['hierba', { dispersa: { n: 30, zona: [-40, -14, 30, 18], semilla: 9, separa: 1.5, libre: [[5.5, 1, 6.5], [-32, -6, 4]] } }],
    ['roca', { dispersa: { n: 10, zona: [-40, -16, 30, 16], semilla: 5, escala: [0.5, 1.2], separa: 4, libre: LIBRE } }],
    ['tronco', { en: [-12, 0, -9.5], gira: -20 }],
    // primer término de la cámara lateral (fuera del eje)
    ['hierba', { fila: { desde: [1.5, 0, 9.5], hasta: [9.5, 0, 10.2], n: 6 }, alto: 0.7 }],
    ['roca', { en: [0.8, 0, 8.6], tam: 0.9, semilla: 8, musgo: true }],
    ['charco', { en: [7.5, 0.015, 7], ancho: 2.2, fondo: 1.2, color: '#4a3a2a', borde: '#7a5a3a' }],
    ['tronco', { en: [10.5, 0, 8.4], gira: -15 }],
    ['flores', { en: [17, 0, 6], colores: ['#ffd23f', '#ffffff', '#e23b3b'] }],
  ],
  multitudes: {
    soldados: { tipo: 'formacion', en: [-40, 0, -2.2], filas: 3, columnas: 12, separa: [1.0, 1.0], accion: 'marcha', mira: 'der',
      variantes: 5, semilla: 4,
      base: { ropa: { color: '#7d858e', patron: 'botones' }, sombrero: 'casco', variantes: { colores: ['#7d858e', '#8a9099', '#6f7780'] } },
      estado: { expresion: 'serio' } },
  },
  banco: {
    centro: [5.5, 0, 0.5],
    amplitud: 18,
    figurantes: [[12.2, 0, 2.0], [3.5, 0, 1.2]],
    camaras: [
      { pos: [-20, 4.5, 9], mira: [-31, 1.2, -6.5], focal: 28 },          // 8: la frontera y la columna
      { pos: [13.2, 2.1, 2.4], mira: [0, 1.0, 0], focal: 35 },            // 9: por encima de los sacos hacia el T-34
      { pos: [5.5, 1.4, 13], mira: [5.5, 1.3, 0.5], focal: 24 },          // 10: lateral sobre el eje del disparo
      { pos: [7.5, 1.5, 0.3], mira: [2.2, 1.0, 0], focal: 35 },           // 11-13: la placa de frente
      { pos: [2.3, 1.1, 5.5], mira: [2.3, 1.0, 0.5], focal: 35 },         // 13, 15: la placa de costado
      { pos: [15, 1.5, 7], mira: [12.2, 1.0, 1.2], focal: 30 },           // 17: los artilleros junto al cañón
    ],
  },
};
