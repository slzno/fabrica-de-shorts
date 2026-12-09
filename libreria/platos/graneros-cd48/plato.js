// Plató «graneros»: el claro con el granero rojo del campeón (derecha) y el granero viejo del Tortuga (izquierda).
// Portón del campeón en z = -1 (x = 3); portón del viejo en z ≈ -1,1 (x = -6,5).
import '../piezas/granero.js';

export default {
  luz: 'atardecer',
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 150, base: -8 },
    { tipo: 'colinas', distancia: 300, alto: 50, base: -3, color: '#5fae3f' },
    { tipo: 'bosque', distancia: 140, alto: 16, base: -1 },
  ],
  marcas: {
    tortuga: [-5, 0, 0.5],
    pacas_tortuga: [-6.6, 0, -0.35],
    campeon: [3, 0, 0.3],
    alcalde: [-2.5, 0, 1.2],
    carro_ini: [-12, 0, 0.8],
    carro_fin: [-8.6, 0, 1.1],
    porton_campeon: [3, 0, -1],
    porton_tortuga: [-6.5, 0, -1.1],
  },
  piezas: [
    // los dos graneros
    ['granero', { id: 'granero_campeon', en: [3, 0, -5], lleno: '#9cc23c', liston: true }],
    ['granero', { id: 'granero_tortuga', viejo: true, en: [-6.5, 0, -4] }],
    ['granero', { tipo: 'pacas', id: 'pacas_tortuga', flacas: true, color: '#e8cf6a', nx: 2, ny: 2, en: [-6.6, 0, -0.35] }],
    ['carro', { id: 'carro_tortuga', carga: 'heno', en: [-8.6, 0, 1.1] }],

    // patio: camino de tierra delante de los portones
    ['camino', { largo: 34, ancho: 2.6, gira: 90, en: [-2, 0.012, 1.0] }],
    ['camino', { largo: 3, ancho: 2.8, en: [3, 0.014, -0.2] }],

    // junto al granero rojo: luz para la noche, barriles, sacos, escalera
    ['farola', { en: [6.2, 0, -0.4], gira: 180, alto: 4.0, fuerza: 2.8, alcance: 13 }],
    ['barril', { en: [7.3, 0, -1.6] }],
    ['barril', { en: [7.9, 0, -2.4], alto: 0.9 }],
    ['saco', { en: [0.0, 0, -0.5] }],
    ['saco', { en: [-0.6, 0, -0.3], tumbado: true, gira: 30 }],
    ['escalera_mano', { en: [7.0, 0, -5], gira: -90, alto: 3.6 }],
    ['granero', { tipo: 'pacas', color: '#9cc23c', nx: 2, ny: 2, en: [8.6, 0, -4.2], gira: 90 }],

    // junto al viejo: farolillo de pie, cubo, tocón, caja
    ['antorcha', { pie: true, en: [-3.6, 0, -1.2], fuerza: 1.8, alcance: 6 }],
    ['cubo', { en: [-4.2, 0, -0.6] }],
    ['tocon', { en: [-10.0, 0, -0.5] }],
    ['caja', { en: [-9.8, 0, -2.0], tam: 0.7, gira: 20 }],
    ['roca', { en: [-10.6, 0, 1.6], tam: 0.8, musgo: true }],

    // vallas que cierran el claro
    ['valla', { fila: { desde: [-16, 0, -10.5], hasta: [16, 0, -10.5], n: 8 } }],
    ['valla', { en: [-12.5, 0, -3], gira: 90, largo: 5 }],
    ['valla', { en: [10.5, 0, -1], gira: 90, largo: 5 }],
    ['valla', { en: [10, 0, 4.5], largo: 4 }],

    // fondo: pozo, molino, trigal, árboles
    ['pozo', { en: [-1.2, 0, -8] }],
    ['molino', { en: [16, 0, -22], alto: 8 }],
    ['trigal', { en: [-17, 0, -16], ancho: 12, fondo: 7 }],
    ['trigal', { en: [6, 0, -16], ancho: 10, fondo: 5, semilla: 3 }],
    ['arbol', { en: [-13, 0, -7], alto: 6.5, semilla: 2 }],
    ['arbol', { en: [11.5, 0, -8], alto: 7, semilla: 4, frutos: '#e23b3b' }],
    ['arbol', { dispersa: { n: 14, zona: [-40, -40, 40, -14], semilla: 7, separa: 6, escala: [0.8, 1.4] } }],
    ['arbol', { tipo: 'pino', dispersa: { n: 8, zona: [-40, -60, 40, -36], semilla: 3, escala: [1.2, 1.8] } }],
    ['colina', { en: [-26, 0, -28], radio: 12, alto: 4 }],
    ['colina', { en: [24, 0, -30], radio: 14, alto: 5 }],

    // primer término: matas, flores, arbustos
    ['arbusto', { en: [-0.8, 0, 3.2], flores: '#ff5d73' }],
    ['arbusto', { en: [8.5, 0, 2.2], semilla: 3 }],
    ['flores', { en: [-11.2, 0, 3.0] }],
    ['flores', { en: [6.8, 0, 3.6], semilla: 2 }],
    ['hierba', { dispersa: { n: 16, zona: [-14, 2.5, 12, 7], semilla: 4, libre: [[-5, 0.5, 1.5], [3, 0.3, 1.5], [-2.5, 1.2, 1.2]] } }],
    ['seta', { en: [-9.2, 0, 2.6] }],
    // primer término del general (z 5-10)
    ['valla', { tipo: 'estacas', en: [-7.5, 0, 7.5], largo: 4, gira: 8 }],
    ['valla', { tipo: 'estacas', en: [5.5, 0, 8], largo: 4, gira: -6 }],
    ['tronco', { en: [-3.5, 0.02, 7.5], gira: 15 }],
    ['flores', { en: [1.2, 0, 8.5], semilla: 4 }],
    ['flores', { en: [-5.0, 0, 9.5], semilla: 5, colores: ['#ffd23f', '#ffffff'] }],
    ['roca', { en: [3.4, 0, 6.2], tam: 0.6, semilla: 3 }],
    ['cubo', { en: [-1.0, 0, 5.6], agua: null, color: '#a56c3a' }],
    ['charco', { en: [0.8, 0.015, 4.8], ancho: 1.6, fondo: 0.9 }],
    ['hierba', { dispersa: { n: 18, zona: [-10, 6, 8, 12], semilla: 9, escala: [1.2, 1.8] } }],
  ],
  banco: {
    centro: [-1.5, 0, -2],
    amplitud: 16,
    figurantes: [[-5, 0, 0.5], [3, 0, 0.3]],
    camaras: [
      // planos 3/9/10: general con los dos graneros
      { pos: [-1.5, 3.2, 15], mira: [-1.5, 0.6, -3], focal: 24 },
      // planos 3/16: medio del Tortuga ante su granero viejo
      { a: 'tortuga', plano: 'medio', lado: 15 },
      // planos 8/17: entero del campeón ante su portón
      { a: 'campeon', plano: 'entero', lado: -10, altura: 5 },
      // planos 13/18: general contrapicado del granero rojo
      { pos: [3, 0.8, 11], mira: [3, 5.2, -5], focal: 24 },
      // plano 14: americano del alcalde con el granero rojo de fondo
      { a: 'alcalde', plano: 'americano', lado: -25 },
    ],
  },
};
