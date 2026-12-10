 v1 (python herramientas/libreria.py ver trono-27d4)
// Salón del trono del emperador Han (China, siglo II): paredes de laca roja con zócalo oscuro, columnas rojas, tapiz negro
// con el sol dorado detrás del trono, estandartes amarillos y rojos, farolillos de papel colgando. A la izquierda del
// trono, en la pared del fondo, un mapa de China (`cuadro` tipo mapa, id `mapa`) para que el emperador lo mire. Plano 3.
import '../piezas/salon-farolillo.js';

const Z = -4; // cara interior de la pared del fondo (sala de 8 de fondo)
const T = -3.0; // z del trono
const TECHO = 5.4;

export default {
  luz: { base: 'interior_calido', sol: { az: 62, el: 34, fuerza: 0.8 }, grado: { saturacion: 1.2, contraste: 1.1, exposicion: 0.9, vineta: 0.3 } },
  sala: {
    ancho: 10, fondo: 8, alto: TECHO,
    pared: { tipo: 'enlucido', color: '#a8141c' },
    suelo: { tipo: 'baldosa', color: '#6e4b36' },
    techo: { tipo: 'tablones', color: '#4a2418' },
    zocalo: { tipo: 'madera', color: '#2b1712' }, zocaloAlto: 0.9,
  },
  marcas: {
    emperador: [0, 0.42, -2.45], // de pie sobre la tarima, delante del trono
    trono: [0, 0, T],
    mapa: [-2.15, 2.55, -3.9],
    corte: [0, 0, 1.2],
  },
  piezas: [
    // --- el fondo: trono, tapiz del sol, mapa ---
    ['trono', { en: [0, 0, T], id: 'trono', color: '#7b1a2c', oro: '#c98a1e' }],
    ['tapiz', { en: [0, 5.15, Z + 0.01], ancho: 2.1, alto: 2.3, color: '#1d1418', color2: '#f2c230', emblema: 'sol' }],
    ['cuadro', { en: [-2.15, 2.55, Z + 0.02], ancho: 2.1, alto: 1.45, tipo: 'mapa', marco: '#c9962f', semilla: 3, id: 'mapa' }],
    ['cuadro', { en: [2.15, 2.55, Z + 0.02], ancho: 1.3, alto: 1.45, tipo: 'paisaje', marco: '#c9962f', semilla: 5 }],
    ['estandarte', { en: [-4.0, 5.1, Z + 0.01], ancho: 1.1, color: '#f2c230', color2: '#b3202c', emblema: 'sol' }],
    ['estandarte', { en: [4.0, 5.1, Z + 0.01], ancho: 1.1, color: '#f2c230', color2: '#b3202c', emblema: 'sol' }],
    ['estandarte', { en: [-1.55, 5.25, Z + 0.01], ancho: 0.6, alto: 1.4, color: '#1d1418', color2: '#f2c230', emblema: 'rombo' }],
    ['estandarte', { en: [1.55, 5.25, Z + 0.01], ancho: 0.6, alto: 1.4, color: '#1d1418', color2: '#f2c230', emblema: 'rombo' }],

    // --- paredes laterales ---
    ['estandarte', { en: [-4.99, 4.6, -2.0], gira: 90, color: '#f2c230', color2: '#b3202c', emblema: 'sol' }],
    ['estandarte', { en: [-4.99, 4.6, 1.0], gira: 90, color: '#1d1418', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [4.99, 4.6, -2.0], gira: -90, color: '#f2c230', color2: '#b3202c', emblema: 'sol' }],
    ['estandarte', { en: [4.99, 4.6, 1.0], gira: -90, color: '#1d1418', color2: '#f2c230', emblema: 'estrella' }],
    ['antorcha', { en: [-4.99, 2.1, -0.5], gira: 90, fuerza: 1.8 }],
    ['antorcha', { en: [4.99, 2.1, -0.5], gira: -90, fuerza: 1.8 }],
    ['armero', { en: [-4.55, 0, 2.6], gira: 90 }],

    // --- columnas rojas ---
    ['columna', { en: [-3.4, 0, -2.6], alto: TECHO, color: '#c21f26' }],
    ['columna', { en: [3.4, 0, -2.6], alto: TECHO, color: '#c21f26' }],
    ['columna', { en: [-3.4, 0, 1.2], alto: TECHO, color: '#c21f26' }],
    ['columna', { en: [3.4, 0, 1.2], alto: TECHO, color: '#c21f26' }],

    // --- farolillos colgando del techo ---
    ['salon-farolillo', { en: [-1.9, TECHO, -2.2], alto: 1.3, fuerza: 1.6 }],
    ['salon-farolillo', { en: [1.9, TECHO, -2.2], alto: 1.3, fuerza: 1.6 }],
    ['salon-farolillo', { en: [-2.3, TECHO, 0.6], alto: 1.0, luz: false }],
    ['salon-farolillo', { en: [2.3, TECHO, 0.6], alto: 1.0, luz: false }],
    ['salon-farolillo', { en: [0, TECHO, 2.2], alto: 0.9, luz: false }],

    // --- suelo: alfombra al trono ---
    ['alfombra', { en: [0, 0.012, 0.9], ancho: 2.0, largo: 5.6, color: '#c0242c', borde: '#f2c230', motivo: '#7b1a2c' }],

    // --- junto al trono ---
    ['candelabro', { en: [-1.45, 0, -2.6], luz: true, fuerza: 0.7 }],
    ['candelabro', { en: [1.45, 0, -2.6], luz: false }],
    ['jarron', { en: [-2.7, 0, -3.3], alto: 0.9, color: '#1f6f5f', franja: '#f2c230', flores: false }],
    ['jarron', { en: [2.7, 0, -3.3], alto: 0.9, color: '#1f6f5f', franja: '#f2c230', flores: false }],
    ['brasero', { en: [-2.4, 0, -1.6], fuerza: 1.1 }],
    ['brasero', { en: [2.4, 0, -1.6], fuerza: 1.1 }],

    // --- laterales y primer término ---
    ['mesa', { en: [3.6, 0, -0.2], gira: 90, largo: 1.6, mantel: '#f2c230' }],
    ['jarra', { en: [3.6, 0.78, -0.5], tipo: 'jarra' }],
    ['jarra', { en: [3.6, 0.78, 0.1], tipo: 'copa' }],
    ['banco_madera', { en: [-3.6, 0, -0.2], gira: 90 }],
    ['jarron', { en: [-1.9, 0, 2.4], alto: 0.6, color: '#1d1418', franja: '#f2c230', flores: true }],
    ['planta', { en: [2.3, 0, 2.6], alto: 1.0, maceta: '#1d1418', semilla: 4 }],
    ['brasero', { en: [-2.8, 0, 2.0], fuerza: 1.6 }],
  ],
  banco: {
    centro: [0, 1, -2.4],
    figurantes: [[0, 0.42, -2.45], [-2.6, 0, 1.4]],
    camaras: [
      // P3: medio en contrapicado del emperador en el trono, el mapa a su izquierda (derecha de pantalla no: izquierda)
      { pos: [0.7, 0.75, 0.6], mira: [-0.55, 2.15, -3], focal: 24 },
      // P3 (p31): ráfaga a primer plano
      { a: 'emperador', plano: 'primer', altura: -8, lado: 6, focal: 40 },
      // general de comprobación
      { pos: [0, 1.7, 3.8], mira: [0, 2.0, -3], focal: 22 },
    ],
  },
};
