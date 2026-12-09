// Salón del trono: sala cálida de sillares, alfombra roja hasta el trono, mapa del norte helado en la pared del fondo
// (a la izquierda) y el cofre del premio abierto y lleno de oro a la derecha del rey. Plano 2.
import '../piezas/trono-mapa.js';

const Z = -4; // cara interior de la pared del fondo (sala de 8 de fondo)

export default {
  luz: { base: 'interior_calido', sol: { az: 62, el: 34, fuerza: 0.85 }, grado: { saturacion: 1.18, vineta: 0.28 } },
  sala: {
    ancho: 10, fondo: 8, alto: 5.4,
    pared: { tipo: 'sillares', color: '#dcb683' },
    suelo: { tipo: 'baldosa', color: '#b88a5c' },
    techo: { tipo: 'tablones', color: '#6e4a2c' },
    zocalo: { tipo: 'madera', color: '#7a3a22' }, zocaloAlto: 0.7,
  },
  marcas: {
    rey: [0, 0, -1.2],
    cofre: [1.8, 0, -0.4],
    mapa: [-1.65, 2.45, -3.9],
    trono: [0.3, 0, -3.0],
  },
  piezas: [
    // --- el fondo: trono, mapa, colgaduras ---
    ['trono', { en: [0.3, 0, -3.0], id: 'trono' }],
    ['trono_mapa', { en: [-1.65, 2.45, Z + 0.01], ancho: 2.6, alto: 1.85, id: 'mapa' }],
    ['estandarte', { en: [0.3, 5.1, Z + 0.01], ancho: 1.7, color: '#c0242c', color2: '#f2c230', emblema: 'corona' }],
    ['tapiz', { en: [2.75, 4.3, Z + 0.01], color: '#1f5fbf', color2: '#f2c230', emblema: 'leon' }],
    ['antorcha', { en: [-4.15, 2.0, Z + 0.01], fuerza: 2.4 }],
    ['antorcha', { en: [1.85, 2.0, Z + 0.01], fuerza: 2.0 }],
    ['antorcha', { en: [4.2, 2.0, Z + 0.01], fuerza: 2.2 }],
    ['cortina', { en: [-4.45, 0, Z + 0.02], ancho: 0.9, alto: 4.2, color: '#c0242c' }],

    // --- paredes laterales ---
    ['vidriera', { en: [4.99, 0.9, -1.6], gira: -90, luz: true, semilla: 3 }],
    ['estandarte', { en: [-4.99, 4.4, -1.8], gira: 90, color: '#1f5fbf', emblema: 'leon' }],
    ['estandarte', { en: [-4.99, 4.4, 1.2], gira: 90, color: '#c0242c', emblema: 'corona' }],
    ['antorcha', { en: [-4.99, 2.1, -0.3], gira: 90, fuerza: 2.0 }],
    ['armero', { en: [-4.55, 0, 2.6], gira: 90 }],
    ['estandarte', { en: [4.99, 4.4, 1.6], gira: -90, color: '#2e9e4f', emblema: 'estrella' }],

    // --- columnas que rompen el fondo ---
    ['columna', { en: [-3.6, 0, -2.3], alto: 5.4, color: '#efe4cf' }],
    ['columna', { en: [3.6, 0, -2.3], alto: 5.4, color: '#efe4cf' }],
    ['columna', { en: [-3.6, 0, 1.4], alto: 5.4, color: '#efe4cf' }],
    ['columna', { en: [3.6, 0, 1.4], alto: 5.4, color: '#efe4cf' }],

    // --- suelo: alfombra al trono ---
    ['alfombra', { en: [0, 0.012, 1.05], ancho: 2.0, largo: 5.9, color: '#c0242c', borde: '#f2c230', motivo: '#7b1a2c' }],
    ['alfombra', { en: [-2.4, 0.01, -1.3], redonda: true, ancho: 1.6, largo: 1.6, color: '#1f5fbf', borde: '#f2c230' }],

    // --- junto al trono ---
    ['candelabro', { en: [-0.95, 0, -2.3], luz: true, fuerza: 1.2 }],
    ['candelabro', { en: [1.65, 0, -2.5], luz: false }],
    ['jarron', { en: [-3.0, 0, -2.9], alto: 0.6, color: '#1f5fbf' }],

    // --- el premio: cofre y oro ---
    ['cofre_tesoro', { en: [1.8, 0, -0.4], gira: -18, luz: true, id: 'cofre' }],
    ['monedas', { en: [1.2, 0.01, -0.05], tipo: 'monton', n: 34, semilla: 2 }],
    ['monedas', { en: [2.45, 0.01, 0.05], tipo: 'pilas', n: 22, semilla: 4 }],
    ['monedas', { en: [1.95, 0.01, 0.4], tipo: 'monton', n: 16, semilla: 7 }],
    ['lingotes', { en: [2.65, 0, -0.95], n: 6, tam: 0.34 }],
    ['saco_dinero', { en: [1.05, 0, -0.85], abierto: true, alto: 0.6 }],
    ['jarra', { en: [2.15, 0.01, 0.15], tipo: 'copa' }],

    // --- laterales y primer término ---
    ['mesa', { en: [3.3, 0, -0.6], gira: 90, largo: 1.6, mantel: '#1f5fbf' }],
    ['jarra', { en: [3.3, 0.78, -0.9], tipo: 'jarra' }],
    ['jarra', { en: [3.3, 0.78, -0.3], tipo: 'copa' }],
    ['banco_madera', { en: [-3.0, 0, 0.3], gira: 90 }],
    ['brasero', { en: [-2.6, 0, 2.2], fuerza: 2.2 }],
    ['brasero', { en: [2.8, 0, 2.0], fuerza: 2.0 }],
    ['barril', { en: [-4.3, 0, 0.9], alto: 0.8 }],
    ['jarron', { en: [-1.7, 0, 1.2], alto: 0.55, color: '#2e9e4f', flores: true }],
  ],
  banco: {
    centro: [0, 0, -1.2],
    figurantes: [[0, 0, -1.2], [-3.4, 0, 2.6]],
    camaras: [
      // 1. medio del rey con el mapa a su lado (arriba a la izquierda)
      { pos: [-0.55, 1.55, 1.75], mira: [-0.75, 2.0, -2.6], focal: 24 },
      // 2. medio más cerrado: el rey a la derecha, el mapa arriba a la izquierda
      { pos: [-0.4, 1.7, 0.9], mira: [-0.52, 2.05, -2.6], focal: 24 },
      // 3. detalle del cofre
      { a: 'cofre', plano: 'primer', lado: -14, altura: 22, focal: 40, desplaza: [0, 0.1] },
    ],
  },
};
