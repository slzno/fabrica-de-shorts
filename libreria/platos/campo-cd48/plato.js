// Plató «campo»: prado de heno de día. Izquierda: las hileras de heno tendido del Tortuga; derecha: la pila de pacas verdes
// del campeón; camino de tierra delante (a lo largo de X); al fondo otro camino con el carro del pueblo, el molino y el pueblo.
import '../piezas/granero.js';

const HENO = '#e2c25a';

export default {
  luz: { base: 'dia', sol: { az: 62, el: 30 } },
  cielo: { nubes: 10 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 120, base: -8, bruma: 0.4 },
    { tipo: 'colinas', distancia: 260, alto: 46, base: -3, color: '#6cb844' },
    { tipo: 'pueblo', distancia: 150, alto: 18, base: -1, semilla: 4 },
  ],
  marcas: {
    tortuga: [-1.5, 0, 1.5],
    heno_tortuga: [-3, 0, -0.5],
    campeon: [4.2, 0, 1.2],
    pacas: [5.5, 0, 0],
    camino_der: [7, 0, 3.2],
    alcalde: [0.8, 0, 2.6],
    carro: [0, 0, -6],
  },
  piezas: [
    // caminos: el de delante (por donde llega el alcalde) y el del fondo (el del carro)
    ['camino', { en: [0, 0.015, 3.4], gira: 90, largo: 60, ancho: 1.8, textura: 'tierra' }],
    ['camino', { en: [0, 0.012, -6.1], gira: 90, largo: 80, ancho: 2.6, textura: 'tierra' }],

    // las hileras de heno tendido del Tortuga (izquierda)
    ['trigal', { en: [-4.2, 0, -0.9], ancho: 6.5, fondo: 3.4, alto: 0.38, color: HENO, semilla: 3, id: 'hileras_tortuga' }],
    ['trigal', { en: [-11.5, 0, -1.2], ancho: 7, fondo: 3.6, alto: 0.38, color: HENO, semilla: 7 }],
    ['saco', { en: [-0.6, 0, -0.2], alto: 0.6, color: '#c9ab78' }],
    ['cubo', { en: [-0.2, 0, 0.1], color: '#8f9cb0', agua: '#4a9fe0' }],
    ['tocon', { en: [-7.6, 0, 1.6] }],

    // la parcela del campeón (derecha): pacas verdes y su valla
    ['granero', { tipo: 'pacas', color: '#9cc23c', nx: 3, ny: 3, nz: 2, en: [5.5, 0, 0], id: 'pacas_campeon' }],
    ['granero', { tipo: 'pacas', color: '#9cc23c', nx: 2, ny: 1, nz: 1, en: [8.4, 0, 0.6], gira: 12 }],
    ['valla', { en: [6.5, 0, -2.4], largo: 8, tipo: 'madera' }],
    ['valla', { en: [2.4, 0, -0.4], largo: 4, gira: 90, tipo: 'madera' }],
    ['fardo', { en: [10.2, 0, 1.4], n: 2 }],

    // el camino del fondo: el carro del pueblo
    ['carro', { en: [0, 0, -6], carga: 'heno', id: 'carro_pueblo' }],
    ['valla', { fila: { desde: [-14, 0, -8], hasta: [14, 0, -8], n: 6 }, largo: 4.2, tipo: 'madera' }],

    // lo grande al fondo
    ['molino', { en: [-11, 0, -17], alto: 7 }],
    ['casa', { en: [9, 0, -16], semilla: 2, tejado: '#bf4a38' }],
    ['casa', { en: [15.5, 0, -19], semilla: 5, pisos: 2, color: '#f6d9b0' }],
    ['casa', { en: [-20, 0, -22], semilla: 3, tejado: '#3d6fd0' }],
    ['colina', { en: [-26, 0, -30], radio: 14, alto: 4 }],
    ['colina', { en: [24, 0, -32], radio: 16, alto: 5 }],
    ['pozo', { en: [4.5, 0, -11] }],
    ['arbol', { en: [-5.5, 0, -10.5], alto: 6, semilla: 2 }],
    ['arbol', { en: [13, 0, -9.5], alto: 5.5, semilla: 4, frutos: '#e23b3b' }],
    ['arbol', { dispersa: { n: 14, zona: [-45, -40, 45, -12], semilla: 9, libre: [[-11, -17, 5], [9, -16, 5], [15.5, -19, 5]], separa: 6, escala: [0.8, 1.4] } }],
    ['arbol', { en: [-15, 0, 4], alto: 6.5, semilla: 6 }],
    ['arbol', { en: [16, 0, 2], alto: 6, semilla: 8, tipo: 'pino' }],

    // primer término y cosas que rompen las rectas
    ['hierba', { dispersa: { n: 22, zona: [-14, 4.8, 14, 9], semilla: 3, escala: [0.8, 1.4] } }],
    ['hierba', { dispersa: { n: 10, zona: [-14, 0.8, -8, 2.6], semilla: 5 } }],
    ['flores', { en: [-5.2, 0, 5.3], semilla: 2 }],
    ['flores', { en: [6.2, 0, 5.6], semilla: 4, colores: ['#ff5d73', '#ffffff', '#b06cff'] }],
    ['arbusto', { en: [9.8, 0, -3.2], flores: '#ffd23f' }],
    ['arbusto', { en: [-8.5, 0, -4.4], semilla: 3 }],
    ['roca', { en: [-3.4, 0, 5.0], tam: 0.6, semilla: 2, musgo: true }],
    ['roca', { en: [10.5, 0, 4.6], tam: 0.8, semilla: 5 }],
    ['seta', { en: [-2.7, 0, 5.4] }],
  ],
  multitudes: {
    vecinos: { tipo: 'fila', en: [2.2, 0, -5.5], hasta: [3.3, 0, -6.2], n: 2, mira: 'der', accion: 'marcha', semilla: 4,
               base: { ropa: { color: '#3fa7b5', patron: 'peto', color2: '#f2efe2' }, sombrero: 'sombrero',
                       variantes: { colores: ['#3fa7b5', '#d64b6a', '#5c7bd9'] } } },
  },
  banco: {
    centro: [0.5, 0, -1],
    amplitud: 14,
    figurantes: [[-1.5, 0, 1.5], [0.8, 0, 2.6]],
    camaras: [
      { a: [-1, 0, -1.5], plano: 'conjunto', alto: 9, lado: 8, altura: 9, apunta: 0.3 },       // plano 1
      { a: [4.6, 0, 0.8], plano: 'entero', lado: -14, altura: 6 },                              // plano 4
      { a: 'pacas_campeon', plano: 'medio', lado: -10, altura: 10 },                            // plano 4, detalle
      { a: [-1.5, 0, 1.5], plano: 'medio', lado: 12 },                                          // plano 5
      { a: [-0.35, 0, 2.05], plano: 'americano', lado: 6 },                                      // plano 6
    ],
  },
};
