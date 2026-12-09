// Plató «llanura» (plano 16): llanura nevada al amanecer frente al fuerte; el ejército enemigo avanza hacia la cámara (+Z).
import '../piezas/muro-hielo.js';
import '../piezas/llanura-roca-nevada.js';

const NIEVE = '#eef4ff';
const PINO = '#2f6b55';

export default {
  luz: { base: 'amanecer', sol: { az: 145, el: 9 } },
  cielo: { nubes: 7 },
  suelo: NIEVE,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -8, color: '#8a90c8', color2: '#f4f7ff' },
    { tipo: 'colinas', distancia: 300, alto: 40, base: -3, color: '#dfe7fa', color2: '#c9d4f2' },
    { tipo: 'bosque', distancia: 170, alto: 18, base: -2, color: '#2c5a50', semilla: 4 },
  ],
  marcas: { frente: [0, 0, 0], linea: [0, 1.5, 0.6] },
  piezas: [
    // montañas de fondo medio
    ['montana', { en: [-70, 0, -150], radio: 40, alto: 55, color: '#7d86c4', semilla: 2 }],
    ['montana', { en: [10, 0, -190], radio: 50, alto: 70, color: '#8a8fcc', semilla: 5 }],
    ['montana', { en: [85, 0, -160], radio: 38, alto: 48, color: '#7a83bf', semilla: 8 }],
    // lomas de nieve
    ['colina', { en: [-30, 0, -45], radio: 18, alto: 4, color: '#e3ebfb' }],
    ['colina', { en: [28, 0, -55], radio: 22, alto: 5, color: '#dde6fa' }],
    ['colina', { en: [-14, 0, -28], radio: 9, alto: 1.6, color: '#e8effd' }],
    ['colina', { en: [16, 0, -24], radio: 8, alto: 1.4, color: '#e6edfc' }],
    // pinos dispersos (dejan libre el pasillo del ejército y la vista de la cámara)
    ['arbol', { tipo: 'pino', color: PINO, dispersa: { n: 22, zona: [-40, -60, 40, 6], semilla: 7, libre: [[0, -4, 13], [0, 6, 9]], separa: 5, escala: [1.0, 1.8] } }],
    ['arbol', { tipo: 'pino', color: PINO, en: [-9.5, 0, -6], alto: 7 }],
    ['arbol', { tipo: 'pino', color: PINO, en: [10, 0, -9], alto: 8, semilla: 3 }],
    ['arbol', { tipo: 'pino', color: PINO, en: [-8, 0, 4.5], alto: 5.5, semilla: 2 }],
    // nieve pisada por donde viene el ejército
    ['camino', { en: [0, 0.012, -22], largo: 40, ancho: 11, textura: 'tierra', color: '#c9d2ea' }],
    // la retaguardia enemiga: máquinas de asedio y carros
    ['catapulta', { en: [-6.5, 0, -11], gira: 90, color: '#6e4a2c' }],
    ['catapulta', { en: [7, 0, -13], gira: 90, color: '#6e4a2c' }],
    ['carro', { en: [3.5, 0, -16], gira: 90, carga: 'barriles' }],
    ['tienda', { en: [-12, 0, -20], color: '#efe6f6', color2: '#6a3d9a' }],
    ['tienda', { en: [13, 0, -22], color: '#efe6f6', color2: '#6a3d9a' }],
    // estandartes enemigos en la formación
    ['estandarte', { en: [-4.6, 0, -3.6], mastil: true, color: '#6a3d9a', color2: '#f2c230', emblema: 'sol', id: 'estandarte_izq' }],
    ['estandarte', { en: [4.6, 0, -3.6], mastil: true, color: '#6a3d9a', color2: '#f2c230', emblema: 'sol', id: 'estandarte_der' }],
    // rocas nevadas y tocones
    ['llanura_roca_nevada', { en: [-5.6, 0, 8.5], tam: 1.6, semilla: 3 }],
    ['llanura_roca_nevada', { en: [-4.3, 0, 9.6], tam: 0.8, semilla: 6 }],
    ['llanura_roca_nevada', { en: [5.8, 0, 6.5], tam: 1.1, semilla: 9 }],
    ['llanura_roca_nevada', { en: [9, 0, -4], tam: 1.3, semilla: 4 }],
    ['llanura_roca_nevada', { en: [-10, 0, -2], tam: 1.0, semilla: 11 }],
    ['llanura_roca_nevada', { en: [-2.1, 0, 9.6], tam: 1.3, semilla: 5 }],
    ['llanura_roca_nevada', { en: [-1.3, 0, 10.4], tam: 0.55, semilla: 8 }],
    ['llanura_roca_nevada', { en: [2.2, 0, 10.8], tam: 0.7, semilla: 2 }],
    ['hierba', { en: [1.4, 0, 9.8], color: '#c9a95a' }],
    ['hierba', { en: [-0.4, 0, 11.2], color: '#c9a95a' }],
    ['tronco', { en: [2.6, 0, 7.6], gira: 25 }],
    ['tocon', { en: [-7, 0, 6] }],
    ['hierba', { en: [-3.4, 0, 10.4], color: '#c9a95a' }],
    ['hierba', { en: [3.6, 0, 8.6], color: '#c9a95a' }],
    ['hierba', { en: [6.8, 0, 3], color: '#c9a95a' }],
    // la valla rota del fuerte, a un lado del primer término
    ['valla', { en: [-6.2, 0, 2.5], largo: 3, gira: 20 }],
    ['valla', { en: [6.6, 0, 1.2], largo: 2.4, gira: -15 }],
  ],
  multitudes: {
    enemigo: {
      tipo: 'formacion', en: 'frente', filas: 4, columnas: 9, separa: [1.0, 1.15], accion: 'marcha', variantes: 6, semilla: 4, desorden: 0.1,
      base: { ropa: { color: '#6a3d9a', patron: 'escamas' }, sombrero: 'yelmo', variantes: { sombreros: ['casco', 'yelmo'], colores: ['#6a3d9a', '#7a49ad', '#5c3388'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'enfado' },
    },
  },
  banco: {
    centro: [0, 1, -1],
    amplitud: 16,
    figurantes: [[-2.4, 0, 4], [2.6, 0, 4.5]],
    camaras: [
      { pos: [0, 1.3, 14], mira: [0, 1.6, -2], focal: 28 },                 // plano 16: general bajo desde +Z
      { pos: [0, 0.6, 11], mira: [0, 2.0, -1], focal: 32 },                 // más cerca y contrapicado (fin del empuje)
      { a: 'frente', plano: 'general', lado: 22, altura: 6, focal: 30 },     // tres cuartos
    ],
  },
};
