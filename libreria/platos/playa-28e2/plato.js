// Plató «playa»: playa de arena dorada en una isla tropical. El mar al fondo (−Z, la orilla en z = −10) y el pueblo de
// chozas a la derecha (+X). El barco del capitán, podrido y varado en la arena a la izquierda (−X).
// Planos 1-8, 10, 11, 17, 18. Luz por plano (la pone el acto): dia (por defecto), atardecer, noche, noche roja, amanecer.
//
// Marcas: capitan [0,0,2] · jefe [2.4,0,1.6] · isla [4.5,0,-0.5] (centro de la multitud) · marineros [-3,0,1.2]
//         · barco [-7,0,-3] · bote [-5,0,-18] (en el agua) · hoguera [2.5,0,4] · luna [0,10,-140] · comida [-0.9,0,2.2]
// Piezas con id:
//   barco    el barco varado (inclinado, hundido 0,55 m en la arena)
//   bote     barco pequeño (escala 0,5) flotando en la marca bote; para que se aleje: piezas.bote.position.z -= ... en alFotograma
//   hoguera  hoguera con luz (partes.llama)
//   comida   pila de sacos, fardo y cubos en la marca comida (visible en reposo; el acto la esconde con .visible = false)
//   luna     luna_eclipse radio 12 en la marca luna (mira a +Z). Desde un acto:
//              import { faseLuna } from '../piezas/eclipse.js';
//              faseLuna(piezas.luna, mordida 0..1, roja true|false)
// Multitud: islenos (grupo de 14 en la marca isla, zona [7, 4], quieto; ropa ocre/verde/rojo, sombrero cinta).
//
// Luz noche: el cielo de la luz 'noche' pinta su propia luna en la dirección del sol. Para que no salga en el encuadre
// hacia el mar, en los planos de noche usad: luz: { base: 'noche', sol: { az: 20, el: 35 } }  (la luna del cielo queda
// detrás de la cámara y la luz llega de frente). El banco se prueba así (ver `luzNoche` abajo).
import '../piezas/eclipse.js';

export const luzNoche = { base: 'noche', sol: { az: 20, el: 35 } };

// tabla rota: una caja larga y fina de madera oscura
const tabla = (en, gira, largo = 1.6) => ['caja', { en, gira, tam: [largo, 0.07, 0.28], tipo: 'madera', color: '#4a3320' }];

export default {
  luz: 'dia',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'tierra', color: '#f2d398' } },
  marcas: {
    capitan: [0, 0, 2], jefe: [2.4, 0, 1.6], isla: [4.5, 0, -0.5], marineros: [-3, 0, 1.2], barco: [-7, 0, -3],
    bote: [-5, 0, -18], hoguera: [2.5, 0, 4], luna: [0, 10, -140], comida: [-0.9, 0, 2.2],
  },
  piezas: [
    ['mar', { en: [0, 0, -160] }],
    ['luna_eclipse', { en: 'luna', radio: 12, id: 'luna' }],

    // el barco varado y podrido
    ['barco', { en: [-7, -0.2, -3], gira: [-6, 8, 12], calado: 0.55, color: '#6b4a2e', vela: '#c9bc9c', color2: '#7a3a2a', id: 'barco' }],
    tabla([-4.4, 0.04, -1.2], [0, 30, 4]),
    tabla([-5.6, 0.05, -0.9], [0, -15, 0], 1.3),
    tabla([-3.9, 0.15, -2.4], [0, 70, 14], 1.9),
    tabla([-8.6, 0.05, -0.7], [0, 50, 0], 1.2),
    ['barril', { en: [-4.6, 0.38, -0.2], gira: [90, 20, 0], color: '#7a5030' }],
    ['barril', { en: [-9.4, 0, -0.6], alto: 0.9, color: '#8a5a33' }],
    ['caja', { en: [-6.3, 0, -0.9], gira: 25, tam: 0.7, color: '#6e4a2c' }],
    ['caja', { en: [-9.8, 0, 0.4], gira: -10, tam: 0.6, color: '#5c3d24' }],

    ['barco', { en: 'bote', escala: 0.5, gira: 15, color: '#8a5a33', id: 'bote' }],

    // el pueblo de chozas
    ['choza', { en: [8.3, 0, -7.5], gira: -20, semilla: 1 }],
    ['choza', { en: [11.8, 0, -4], gira: -40, radio: 2, semilla: 2 }],
    ['choza', { en: [10.8, 0, 0.2], gira: -60, radio: 1.6, semilla: 3, color: '#e4c597' }],
    ['antorcha', { en: [6.4, 0, -6], pie: true, fuerza: 1.6 }],
    ['antorcha', { en: [9, 0, 2.6], pie: true, fuerza: 1.6 }],
    ['fardo', { en: [9.6, 0, -6.8], n: 3, semilla: 4 }],
    ['valla', { en: [13.5, 0, -1], gira: 80, largo: 4, tipo: 'estacas', color: '#b98a55' }],

    // la hoguera y la comida
    ['hoguera', { en: 'hoguera', id: 'hoguera' }],
    ['tronco', { en: [3.9, 0, 4.9], gira: -30, largo: 1.8 }],
    ['saco', { en: [-0.9, 0, 2.2], color: '#c9ab78', id: 'comida' }],

    // palmeras
    ['arbol', { tipo: 'palmera', dispersa: { n: 18, zona: [-20, -9, 18, 12], semilla: 7, escala: [0.9, 1.5], separa: 3.5, gira: true,
      libre: [[1, -3, 5.5], [0, 2, 3], [2.5, 4, 2.5], [-7, -3, 5], [4.5, -0.5, 4.8], [-3, 1.2, 2.2], [1, 8, 3.5], [-4.5, 1, 4], [9.5, -3.5, 4.5], [-3.5, -6, 2.5]] } }],
    ['arbol', { tipo: 'palmera', en: [-3.6, 0, 4.3], alto: 6.5, semilla: 3, frutos: '#7a4a1c' }],
    ['arbol', { tipo: 'palmera', en: [6.2, 0, -9], alto: 7, semilla: 5, frutos: '#7a4a1c' }],

    // rocas y matas en primer término y en la orilla
    ['roca', { en: [-12, 0, -9.3], tam: 1.6, color: '#7f7c8c', semilla: 5 }],
    ['roca', { en: [7, -0.3, -13], tam: 2.2, color: '#7f7c8c', semilla: 6 }],
    ['roca', { en: [-1.8, 0, -9.4], tam: 0.7, color: '#8f8a9a', semilla: 8 }],
    ['hierba', { en: [-2.4, 0.01, 5.8], ancho: 1, semilla: 1 }],
    ['hierba', { en: [3.4, 0.01, 6.5], ancho: 0.9, semilla: 2 }],
    ['hierba', { en: [5.6, 0.01, 5.2], semilla: 3 }],
    ['hierba', { en: [-6, 0.01, 2.5], ancho: 1.2, semilla: 4 }],
    ['arbusto', { en: [14, 0, -7.5], flores: '#ff5d73', semilla: 2 }],
    ['arbusto', { en: [-14, 0, -2], flores: '#ffd23f', semilla: 3 }],
  ],
  montar(plato) {
    // la pila de comida alrededor del saco con id (se esconde entera con piezas.comida, así que cuelga de él)
    const base = plato.piezas.comida;
    if (!base) return;
    for (const [n, o] of [
      ['saco', { en: [0.55, 0, 0.1], color: '#d6b47a', alto: 0.7 }],
      ['saco', { en: [0.25, 0, 0.55], color: '#b8955f', tumbado: true }],
      ['fardo', { en: [-0.55, 0, 0.1], n: 3, semilla: 6 }],
      ['cubo', { en: [0.2, 0, -0.45], agua: '#e8a23a' }],
      ['cubo', { en: [-0.2, 0, 0.6], color: '#a9703c', agua: '#c0392b' }],
      ['saco', { en: [0.3, 0.62, 0.2], alto: 0.55, color: '#e0c58e' }],
    ]) {
      const g = plato.pon([n, o]);
      if (g) { g.parent?.remove(g); base.add(g); }
    }
  },
  multitudes: {
    islenos: {
      tipo: 'grupo', en: 'isla', n: 14, zona: [7, 4], accion: 'quieto', variantes: 6, semilla: 4, mira: 'mezcla',
      base: { ropa: { color: '#d9822b' }, sombrero: 'cinta', variantes: { colores: ['#d9822b', '#4faa3c', '#c0392b'] } },
    },
  },
  banco: {
    centro: [0, 0, -2], amplitud: 16,
    figurantes: [[0, 0, 2], [-3, 0, 1.2]],
    camaras: [
      // plano 1/17: contrapicado del capitán con la luna detrás, sobre el mar
      { pos: [0.5, 0.45, 4.6], mira: [0, 2.2, -6], focal: 26 },
      // plano 2: barrido bajo a lo largo del casco varado
      { pos: [-4.4, 0.6, 1.9], mira: [-9, 1.2, -3.2], focal: 26 },
      // plano 8: general bajo de la hoguera con la multitud
      { pos: [1.2, 1.3, 9.5], mira: [4, 1.2, -0.5], focal: 26 },
      // plano 6: el bote en el mar
      { pos: [-1.5, 1.8, 4], mira: [-5, 0.3, -18], focal: 45 },
      // plano 10: bajo sobre la arena mirando al mar (la luna asoma)
      { pos: [0, 0.4, 7], mira: [0, 5, -60], focal: 30 },
    ],
  },
};
