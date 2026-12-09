// Plató «zanja»: dentro de la zanja de Schliemann, en el fondo (y = 3). Planos 7 (dia), 9-10 (atardecer), 12 (noche).
// Las paredes de capas a x = ±3 (de y = 3 a 13,8), la zanja a lo largo de Z de z = 5 a z = -25; el oro en [0, 3.05, -10].
import '../piezas/troya-piezas.js';
import '../piezas/zanja-utiles.js';

const Y = 3;          // suelo de la zanja
const T = 13.8;       // borde de arriba (hierba)

export default {
  luz: { base: 'dia', sol: { az: 62, el: 58 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'tierra', color: '#a8744a' }, y: 2.97 },
  fondos: [
    { tipo: 'montanas', distancia: 320, alto: 90, base: 0, color: '#8d7fae' },
    { tipo: 'colinas', distancia: 170, alto: 30, base: 2, color: '#9a9a52' },
  ],
  marcas: {
    heinrich: [0, Y, -4],
    oro: [0, 3.05, -10],
    pared: [-2.9, 9, -6],
  },
  piezas: [
    ['troya_capas', { en: [0, 0, -10], ancho: 30, fondo: 30, anchoZanja: 6, id: 'tell', semilla: 7 }],

    // escaleras de mano contra las paredes
    ['escalera_mano', { en: [-1.95, Y, -1.6], gira: 90, alto: 6, inclina: 10 }],
    ['escalera_mano', { en: [1.55, Y, -13], gira: -90, alto: 10.6, inclina: 8 }],
    ['escalera_mano', { en: [-2.1, Y, -21], gira: 90, alto: 5, inclina: 10, color: '#a5743f' }],

    // puntales que cruzan la zanja (rompen las paredes y dan profundidad)
    ['zanja-puntal', { en: [0, 9.2, -2.2] }],
    ['zanja-puntal', { en: [0, 7.6, -8.2] }],
    ['zanja-puntal', { en: [0, 10.4, -15] }],
    ['zanja-puntal', { en: [0, 7.2, -21] }],

    // antorchas de pie (las de la noche)
    ['antorcha', { en: [-2.3, Y, -6.6], pie: true, fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [2.35, Y, -2.8], pie: true, fuerza: 2.2, alcance: 7 }],
    ['antorcha', { en: [2.3, Y, -12.2], pie: true, fuerza: 2, alcance: 7 }],

    // herramientas apoyadas en las paredes
    ['zanja-herramienta', { en: [-2.85, Y, -4.9], tipo: 'pico', inclina: 14 }],
    ['zanja-herramienta', { en: [-2.85, Y, -5.4], tipo: 'pala', inclina: 12 }],
    ['zanja-herramienta', { en: [2.85, Y, -6.3], tipo: 'pala', inclina: -13 }],
    ['zanja-herramienta', { en: [2.8, Y, -14.6], tipo: 'pico', inclina: -15 }],
    ['zanja-herramienta', { en: [-2.85, Y, -15.6], tipo: 'pala', inclina: 12 }],

    // cubos, cajas, sacos, tablones
    ['cubo', { en: [1.9, Y + 0.01, -5.1], agua: null, color: '#8f8a7e' }],
    ['cubo', { en: [-2.35, Y + 0.01, -9], agua: '#7a4a30', color: '#9aa4b2' }],
    ['cubo', { en: [2.4, Y + 0.01, -17.4], agua: null, color: '#a9703c' }],
    ['cubo', { en: [-1.6, Y + 0.01, 0.4], agua: '#b0703c', color: '#9aa4b2' }],
    ['caja', { en: [2.2, Y, -7.6], tam: 0.7, gira: 12 }],
    ['caja', { en: [-2.25, Y, -12.4], tam: [0.9, 0.7, 0.8] }],
    ['caja', { en: [-2.2, Y + 0.7, -12.5], tam: 0.5, gira: -18 }],
    ['saco', { en: [-2.35, Y, -3.1] }],
    ['saco', { en: [-2.4, Y, -2.4], tumbado: true, gira: 70 }],
    ['fardo', { en: [2.3, Y, -19.2], n: 3, semilla: 2 }],
    ['barril', { en: [-2.3, Y, -18.4], alto: 0.9 }],
    ['carretilla_oro', { en: [1.1, Y, -22.5], oro: false, gira: -30 }],
    ['zanja-tablas', { en: [0.9, Y + 0.01, 1.6], n: 5, semilla: 3 }],
    ['zanja-tablas', { en: [-1.4, Y + 0.01, -16.2], n: 3, gira: 70, semilla: 6 }],

    // piedras sueltas por el fondo (dejan libres a Heinrich y el oro)
    ['roca', { dispersa: { n: 9, zona: [-2.6, -23, 2.6, 3], semilla: 4, escala: [0.22, 0.45], gira: true, y: Y,
      libre: [[0, -4, 1.4], [0, -10, 1.5]], separa: 1.2 } }],

    // el oro: más brillo alrededor del tesoro de la pieza
    ['monedas', { en: [0.85, 3.06, -10.35], tipo: 'monton', n: 28, semilla: 2 }],
    ['jarra', { en: [-0.95, 3.06, -9.7], tipo: 'copa' }],
    ['monedas', { en: [-0.4, 3.06, -10.75], tipo: 'pilas', n: 14, semilla: 5 }],

    // en el borde de arriba: vallas y un torno de cuerda (se ven desde el plano 9)
    ['valla', { en: [-3.7, T, -5], gira: 90, largo: 8 }],
    ['valla', { en: [3.7, T, -11], gira: 90, largo: 8 }],
    ['barril', { en: [5, T, -3] }],
    ['saco', { en: [-5, T, -12] }],
  ],
  banco: {
    centro: [0, 3, -4], amplitud: 10,
    figurantes: [[-0.8, 3, -4], [0.8, 3, -4]],
    camaras: [
      // 7: bajando por la pared de capas (izquierda)
      { pos: [2.2, 11.2, 0.8], mira: [-3, 9.6, -7], focal: 28 },
      // 9: general desde arriba hacia el fondo
      { pos: [0, 15.6, 3.5], mira: [0, 3, -8], focal: 24 },
      // 10: detalle del oro
      { pos: [1.3, 4.6, -6.6], mira: [0, 3.2, -10.1], focal: 45 },
      // 12: general bajo de noche, lado -12 (más de ±15 mete la cámara en las paredes a esta distancia)
      { a: [0, 4.6, -6], alto: 8, lado: -12, altura: 8, focal: 24 },
    ],
  },
};
