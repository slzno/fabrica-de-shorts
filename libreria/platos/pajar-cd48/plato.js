// Plató «pajar»: dentro del granero del campeón. Tablones rojos, muro de pacas verdes al fondo y el termómetro de sonda
// clavado en una pila de pacas delante, con la esfera por encima de las cabezas. Planos 11 (medio campeón → detalle), 12 y 15.
import '../piezas/granero.js';
import '../piezas/pajar-vigas.js';

const PAJA = '#e9c45a';

export default {
  luz: { base: 'interior_calido', sol: { az: 65, el: 38 } },
  cielo: { nubes: 4 },
  sala: {
    ancho: 8, fondo: 7, alto: 4.5,
    pared: { tipo: 'tablones', color: '#c8402f', tablas: 9, vertical: true, metros: 2.2 },
    suelo: { tipo: 'tablones', color: '#b9864e', metros: 2 },
    techo: { tipo: 'tablones', color: '#6a3a26', metros: 2 },
    zocalo: '#7a3a22', zocaloAlto: 0.3,
    huecos: [{ pared: 'der', x: 0.9, y: 1.5, ancho: 1.3, alto: 1.1 }],
  },
  marcas: {
    campeon: [-1.2, 0, 0],
    termo: [0.4, 0, -1.6],
  },
  piezas: [
    // lo grande: el muro de pacas y el armazón
    ['granero', { tipo: 'pacas', color: '#9cc23c', nx: 6, ny: 6, nz: 1, en: [0, 0, -3.2], id: 'pacas' }],
    ['pajar-vigas', { ancho: 8, alto: 4.5 }],
    ['ventana', { en: [4.125, 1.5, 0.9], gira: -90, ancho: 1.3, alto: 1.1, cortinas: null }],
    // la pila del centro y el termómetro clavado en ella
    ['granero', { tipo: 'pacas', color: '#9cc23c', nx: 2, ny: 2, nz: 1, en: [0.4, 0, -1.75], id: 'pila' }],
    ['granero', { tipo: 'termometro', id: 'termo', valor: 55, en: [0.4, 0, -1.6] }],
    // pacas sueltas a los lados
    ['granero', { tipo: 'pacas', color: '#a6c844', nx: 1, ny: 3, nz: 1, en: [-3.3, 0, -2.1], gira: 90 }],
    ['granero', { tipo: 'pacas', color: '#93bb38', nx: 2, ny: 1, nz: 1, en: [2.9, 0, -2.2], gira: -12 }],
    ['granero', { tipo: 'pacas', color: '#9cc23c', nx: 1, ny: 1, nz: 1, en: [3.05, 0.48, -2.25], gira: -4 }],
    ['granero', { tipo: 'pacas', color: '#a6c844', nx: 1, ny: 1, nz: 1, en: [-2.2, 0, 1.6], gira: 25 }],
    // lo mediano
    ['escalera_mano', { en: [-2.4, 0, -2.2], alto: 3.1 }],
    ['barril', { en: [3.3, 0, -0.9] }],
    ['barril', { en: [3.5, 0, 0.1], alto: 0.8, radio: 0.32 }],
    ['saco', { fila: { desde: [-3.55, 0, -0.9], hasta: [-3.55, 0, 0.3], n: 3 }, color: '#d6b97e' }],
    ['saco', { en: [-3.1, 0, 0.9], tumbado: true, gira: 70 }],
    ['fardo', { en: [2.5, 0, -1.0], n: 3, semilla: 4 }],
    ['carretilla_oro', { en: [2.3, 0, 1.2], oro: false, gira: -35 }],
    ['tocon', { en: [1.6, 0, 1.9], hacha: true }],
    ['caja', { en: [-3.4, 0, -1.6], tam: 0.6 }],
    ['estante', { en: [-3.99, 1.7, 1.2], gira: 90, ancho: 1.1, lleno: false }],
    ['cubo', { en: [-0.42, 0.48, -1.75], alto: 0.3, agua: null, color: '#8fa0b4' }],
    // primer término
    ['cubo', { en: [-0.2, 0, 1.0], color: '#a9b4c4', agua: '#4a9fe0', id: 'cubo' }],
    ['cubo', { en: [3.0, 0, 0.9], color: '#8a5a33', agua: null, alto: 0.3 }],
    // las lámparas de techo (charcos de luz)
    ['lampara', { tipo: 'techo', en: [-1.1, 4.5, -0.4], alto: 1.4, color: '#2f7d5b', fuerza: 2.0, alcance: 6.5 }],
    ['lampara', { tipo: 'techo', en: [1.8, 4.5, -1.4], alto: 1.2, color: '#2f7d5b', fuerza: 1.6, alcance: 5.5 }],
    // paja por el suelo
    ['camino', { en: [0.6, 0, -1.2], largo: 2.6, ancho: 3.4, textura: 'paja', color: PAJA }],
    ['camino', { en: [-2.6, 0, -1.2], largo: 2.2, ancho: 1.8, textura: 'paja', color: PAJA, gira: 20 }],
    ['camino', { en: [2.4, 0, 0.6], largo: 1.6, ancho: 2.2, textura: 'paja', color: PAJA, gira: -15 }],
    ['hierba', { dispersa: { n: 22, zona: [-3.8, -3.0, 3.8, 2.6], semilla: 7, libre: [[-1.2, 0, 0.7]], escala: [0.5, 0.9] }, color: PAJA, alto: 0.3 }],
  ],
  banco: {
    centro: [0, 1, -1.5],
    amplitud: 9,
    figurantes: [[-1.2, 0, 0], [2.0, 0, 0.3]],
    camaras: [
      { pos: [0.6, 1.7, 5.2], mira: [0, 1.4, -1.8], focal: 24 },                // general del pajar
      { pos: [-0.3, 1.45, 3.1], mira: [-1.0, 1.25, -0.2], focal: 45 },           // plano 11: medio del campeón con las pacas
      { pos: [0.4, 2.0, 1.45], mira: [0.4, 1.85, -1.6], focal: 50 },             // planos 11, 12, 15: detalle del termómetro
    ],
  },
};
