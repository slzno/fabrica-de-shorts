// cubierta: la cubierta de proa del barco del capitán (planos 1, 4, 7, 9, 16; luces dia, atardecer, noche, amanecer).
// Cubierta de tablones a y = 0; la proa a +X (punta en x = 18); la borda por el fondo en z = -2,6; el agua en y = -2,4;
// el puente a la izquierda (su cara de proa en x = -3,6). El erizo en el centro, apuntando a +X.
import '../piezas/flota.js';
import '../piezas/cubierta-casco.js';
import '../piezas/cubierta-puente.js';
import '../piezas/cubierta-atrezo.js';

const AGUA = -2.4;

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: false,
  marcas: {
    capitan: [-1.4, 0, 0.6],
    erizo: [0.4, 0, -0.4],
    marinero1: [2.0, 0, 0.4],
    marinero2: [3.0, 0, -0.3],
    mar_delante: [32, AGUA, -10],
  },
  piezas: [
    // el mar y los barcos del convoy, lejos
    ['mar', { en: [0, AGUA, -60], color: '#2a7fd0', velocidad: 0.5 }],
    ['corbeta', { en: [55, AGUA, -120], escala: 1.6, numero: 'K-31' }],
    ['corbeta', { en: [-70, AGUA, -160], escala: 1.6, numero: 'K-17', gira: 8 }],
    ['corbeta', { en: [140, AGUA, -200], escala: 1.6, numero: 'K-40' }],
    // el barco
    ['cubierta_casco', { en: [0, 0, 0], id: 'casco' }],
    ['cubierta_puente', { en: [-3.6, 0, 0], franja: '#d8342c', id: 'puente' }],
    ['cubierta_canon', { en: [8.8, 0, 1.6] }],
    ['cubierta_molinete', { en: [13.2, 0, 2.7], hasta: 3.6 }],
    // el objeto del chiste y su munición
    ['erizo', { en: [0.4, 0.01, -0.4], id: 'erizo' }],
    ['cubierta_municion', { en: [1.5, 0.01, -1.85] }],
    ['bombita', { en: [1.35, 0.63, -1.75], gira: 12 }],
    ['bombita', { en: [1.6, 0.63, -1.95], gira: -8 }],
    ['cubierta_municion', { en: [-2.75, 0.01, -1.1], gira: 90 }],
    ['cubierta_municion', { en: [-2.75, 0.51, -1.1], gira: 84, tam: [0.8, 0.45, 0.45] }],
    ['cubierta_municion', { en: [6.6, 0.01, -1.8], gira: -10 }],
    // atrezo de cubierta
    ['cubierta_salvavidas', { en: [-3.58, 1.55, 2.55], gira: 90 }],
    ['cubierta_salvavidas', { en: [4.6, 0.55, -2.47] }],
    ['cubierta_cabo', { en: [-2.5, 0.01, 1.4] }],
    ['cubierta_cabo', { en: [4.0, 0.01, -1.9], radio: 0.34, color: '#d6b878' }],
    ['cubierta_cabo', { en: [-2.4, 0.01, 4.0], radio: 0.45 }],
    ['cubierta_bita', { en: [3.2, 0.01, -2.2] }],
    ['cubierta_bita', { en: [9.6, 0.01, -1.0], gira: -18 }],
    ['cubierta_bita', { en: [-1.4, 0.01, -2.2] }],
    ['cubierta_manguerote', { en: [-2.8, 0.01, 5.6], gira: 30 }],
    ['cubierta_manguerote', { en: [5.8, 0.01, 4.6], alto: 1.0, gira: -40 }],
    ['caja', { en: [-2.7, 0.01, 2.6], tam: [0.7, 0.6, 0.6], gira: 12 }],
    ['caja', { en: [7.6, 0.01, -1.3], tam: 0.6, gira: -20 }],
    ['cubierta_cabo', { en: [1.3, 0.01, 3.0], radio: 0.38, color: '#d6b878' }],
    ['cubo', { en: [2.9, 0.01, 2.6], agua: '#4a9fe0' }],
    ['barril', { en: [5.4, 0.01, -1.9], alto: 0.9, radio: 0.32, color: '#4b5568', aros: '#2b2d38' }],
    ['cartel', { en: [1.5, 0.62, -2.47], tipo: 'pared', texto: 'MUNICIÓN', ancho: 1.0, altoCartel: 0.3, fondo: '#d8342c' }],
    ['cartel', { en: [-1.2, 0.62, -2.47], tipo: 'pared', texto: 'K-24', ancho: 0.7, altoCartel: 0.3, fondo: '#2b2d38' }],
    ['saco', { en: [-2.0, 0.01, -2.1], tumbado: true, color: '#c9ab78' }],
  ],
  banco: {
    centro: [0.4, 0, -0.4],
    amplitud: 9,
    figurantes: [[-1.4, 0, 0.6], [2.0, 0, 0.4]],
    camaras: [
      // 1: detalle del erizo (planos 1 y 4)
      { pos: [-0.3, 1.35, 2.6], mira: [0.45, 0.5, -0.4], focal: 40 },
      // 2: medio de capitán + erizo (planos 1, 4, 7)
      { pos: [1.6, 1.4, 4.2], mira: [-0.6, 1.0, -0.4], focal: 32 },
      // 3: conjunto de los tres (planos 7, 16)
      { pos: [3.2, 1.8, 7.2], mira: [0.2, 1.1, -0.5], focal: 24 },
      // 4: ráfaga hacia la proa y el mar (plano 7, marca mar_delante)
      { pos: [-1.2, 1.7, 2.4], mira: [32, -1.5, -10], focal: 30 },
    ],
  },
};
