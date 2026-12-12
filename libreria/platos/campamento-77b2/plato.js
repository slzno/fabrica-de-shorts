// campamento — el hospital de campaña de una guerra antigua (exterior). Planos 2, 6, 11 y 17.
// Viejo a la izquierda (x −4,5), elegante a la derecha (x 4,6), camino de tierra entre las dos a lo largo de Z.
import '../piezas/medicina.js';
import '../piezas/campamento-piezas.js';

const RV = 1.7, RE = 2.5;                  // radios de las dos tiendas
const TV = [-4.5, 0, -2.2], TE = [4.6, 0, -3.2];

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'tierra', color: '#c99a62' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 140, base: -8, color: '#8e86c4', semilla: 3 },
    { tipo: 'colinas', distancia: 260, alto: 48, base: -3, color: '#7fae4a', semilla: 5 },
    { tipo: 'colinas', distancia: 130, alto: 20, base: -2, color: '#a7b14e', semilla: 8 },
  ],
  marcas: {
    entrada_viejo: [TV[0], 0, TV[2] + RV + 0.9],          // [-4.5, 0, 0.4]
    entrada_elegante: [TE[0], 0, TE[2] + RE + 0.9],       // [4.6, 0, 0.2]
    camino: [0, 0, 1.2],
    tiradores: [-1.0, 0, 2.8],
    general: [0.3, 0, -13],
    sentado: [-2.9, 0, 0.9],                               // tocón junto a la tienda del viejo (soldado con taza)
    hoguera: [-1.6, 0, -4.2],
  },
  piezas: [
    // el camino entre las dos tiendas
    ['camino', { en: [0, 0.012, -7], largo: 34, ancho: 2.6, color: '#b07a48' }],

    // las dos tiendas protagonistas
    ['tienda', { en: TV, radio: RV, alto: 3.3, color: '#d9a441', color2: '#6b7a2a', id: 'tienda_viejo' }],
    ['tienda', { en: TE, radio: RE, alto: 4.6, color: '#f7f5ee', color2: '#2b5fd6', id: 'tienda_elegante' }],
    ['campamento_puerta_luz', { en: [TE[0], 0, TE[2] + RE + 0.09], id: 'luz_elegante' }],
    ['campamento_puerta_luz', { en: [TV[0], 0, TV[2] + RV + 0.09], color: '#ffb54d', fuerza: 1.2, potencia: 1.4, alcance: 5, id: 'luz_viejo' }],

    // junto al viejo: hoguera, tocón, cazo, leña
    ['hoguera', { en: [-1.6, 0, -4.2], alcance: 11 }],
    ['tocon', { en: [-2.9, 0, 0.5] }],
    ['cubo', { en: [-6.4, 0, 0.3], agua: '#6a4a2a', color: '#8a8f9c' }],
    ['tronco', { en: [-2.6, 0, -5.4], gira: 25, largo: 1.8 }],
    ['saco', { en: [-6.6, 0, -1.0], color: '#b9935e' }],
    ['antorcha', { en: [-6.4, 0, 0.9], pie: true, fuerza: 1.6, alcance: 6 }],

    // junto al elegante: el barril del serrucho, mesa de instrumentos, camilla
    ['barril', { en: [7.1, 0, 0.1], alto: 0.95, id: 'barril_serrucho' }],
    ['med-serrucho', { en: [7.05, 1.0, 0.12], gira: [0, 0, -38], largo: 0.75, id: 'serrucho' }],
    ['barril', { en: [7.9, 0, -0.9] }],
    ['barril', { en: [8.6, 0, 0.2], alto: 0.8 }],
    ['mesa_simple', { en: [8.3, 0, -2.6], gira: -15, ancho: 1.3, mantel: '#ffffff' }],
    ['jarra', { en: [8.0, 0.76, -2.5] }],
    ['cubo', { en: [8.6, 0.76, -2.7], agua: '#9b1f2a' }],
    ['campamento_camilla', { en: [2.5, 0, 1.4], gira: 90 }],
    ['antorcha', { en: [3.4, 0, 0.0], pie: true, fuerza: 1.8 }],
    ['antorcha', { en: [5.9, 0, 0.0], pie: true, fuerza: 1.8 }],
    ['estandarte', { en: [7.3, 4.2, -4.6], mastil: true, color: '#2b5fd6', color2: '#ffffff', emblema: 'cruz' }],

    // primer término
    ['fardo', { en: [-7.6, 0, 2.6], n: 4, semilla: 2 }],
    ['caja', { en: [5.6, 0, 3.6], gira: 20, tam: 0.7 }],
    ['roca', { en: [-5.6, 0, 4.4], tam: 0.6, semilla: 3 }],
    ['hierba', { en: [9.5, 0, 3.0], ancho: 1.2 }],
    ['campamento_camilla', { en: [-6.8, 0, 5.6], gira: 15, mancha: '#8a1f2a' }],
    ['barril', { en: [6.4, 0, 6.8], alto: 0.9 }],
    ['saco', { en: [7.3, 0, 7.4], tumbado: true }],
    ['caja', { en: [-9.5, 0, 7.5], gira: -15, tam: 0.8 }],
    ['fardo', { en: [9.0, 0, 9.5], n: 3, semilla: 7 }],
    ['roca', { en: [3.2, 0, 10.5], tam: 0.7, semilla: 9 }],
    ['hierba', { en: [-9.0, 0, 4.0], ancho: 1.0, semilla: 4 }],

    // medio y fondo del campamento
    ['carro', { en: [-8.6, 0, -5.5], gira: 25, carga: 'sacos' }],
    ['fardo', { en: [-6.8, 0, -6.6], n: 3, semilla: 5 }],
    ['valla', { en: [-6.5, 0, -8.6], largo: 9 }],
    ['valla', { en: [6.8, 0, -8.6], largo: 9.5 }],
    ['tienda', { en: [-4.2, 0, -12], radio: 1.3, alto: 2.7, color: '#e8dcbc', color2: '#8a6a45' }],
    ['tienda', { en: [3.6, 0, -13], radio: 1.4, alto: 2.8, color: '#d9cba7', color2: '#a33a2c' }],
    ['tienda', { en: [-8.8, 0, -15], radio: 1.5, alto: 2.9, color: '#c8b48a', color2: '#5f6f2b' }],
    ['tienda', { en: [8.8, 0, -16], radio: 1.3, alto: 2.7, color: '#eee2c4', color2: '#3a5aa8' }],
    ['tienda', { en: [-2.4, 0, -20], radio: 1.2, alto: 2.5, color: '#d6c69e', color2: '#8a6a45' }],
    ['tienda', { en: [5.5, 0, -22], radio: 1.2, alto: 2.5, color: '#e2d4b0', color2: '#a33a2c' }],
    ['canon', { en: [-12, 0, -10], gira: 30 }],
    ['barril', { fila: { desde: [11, 0, -6], hasta: [11, 0, -9], n: 3 } }],
    ['hoguera', { en: [6.8, 0, -18], tam: 0.8, fuerza: 2, alcance: 7 }],
    ['estandarte', { en: [-0.3, 5.5, -26], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],
    ['roca', { en: [12, 0, -4], tam: 1.3, semilla: 7, musgo: true }],
    ['arbol', { dispersa: { n: 14, zona: [-45, -60, 45, -28], semilla: 4, escala: [0.8, 1.4], separa: 6 }, tipo: 'pino', color: '#3f8a3a' }],
    ['arbusto', { dispersa: { n: 8, zona: [-22, -26, 22, -10], semilla: 6, libre: [[0, -18, 4]], separa: 4, escala: [0.7, 1.1] }, color: '#6f9a3e' }],
    ['colina', { en: [-26, 0, -40], radio: 16, alto: 5, color: '#8fae4e' }],
    ['colina', { en: [24, 0, -46], radio: 18, alto: 6, color: '#7fa046' }],

    // las tres botas (las lanza la historia)
    ['med-bota', { en: [-1.6, 0.01, 2.2], gira: 30, id: 'bota1' }],
    ['med-bota', { en: [-0.7, 0.01, 2.6], gira: -70, id: 'bota2' }],
    ['med-bota', { en: [-1.9, 0.01, 3.3], gira: 150, id: 'bota3' }],
  ],
  multitudes: {
    soldados: {
      tipo: 'grupo', en: [0.4, 0, 3.6], n: 8, zona: [2.6, 1.8], mira: 'izq', semilla: 4, variantes: 4,
      base: { cuerpo: 'tubo', ropa: { color: '#7d8fa6', patron: 'botones' }, sombrero: 'gorra',
              variantes: { colores: ['#7d8fa6', '#8a9ab0', '#6f8199'], sombreros: ['gorra', 'boina'] } },
      estado: { expresion: 'enfado' },
    },
  },
  banco: {
    centro: [0, 0, -3], amplitud: 18,
    figurantes: [[-4.5, 0, 0.4], [0.3, 0, -11]],
    camaras: [
      { pos: [2.5, 8.5, 15], mira: [2.5, 1.2, -3], focal: 22 },                    // p2: el campamento desde arriba
      { a: 'serrucho', plano: 'detalle', lado: -10, altura: 8 },                     // p2: detalle del serrucho
      { pos: [-3.6, 1.8, 7.8], mira: [-3.2, 1.1, 0], focal: 26 },                 // p6: tiradores → entrada del viejo
      { pos: [0, 2.4, 10], mira: [0, 1.4, -2], focal: 22 },                         // p11: las dos tiendas
      { pos: [1.6, 1.5, -3], mira: [0.3, 1.0, -12], focal: 32 },                    // p17: el general por el camino
    ],
  },
};
