// Plató «hielo»: el mar helado del norte, llano y blanco azulado hasta el horizonte, con los dos barcos atrapados.
// Luces: dia (plano 1), atardecer (3, 11), noche (12, 15-19), amanecer (20-22).
//
// Piezas con id que la historia mueve:
//   sopera, navio            (piezas/barcos.js; flotación y = 0: el hielo opaco tapa lo que baje de y = 0)
//   canal                    agua del plano 1 alrededor de la sopera (los demás planos: visible = false)
//   cresta_s1, cresta_s2     crestas a los lados de la sopera (z = +3,5 / −3,5); cresta_n1, cresta_n2 junto al navío
//                            (z = +3 / −3). Suben con position.y (hasta +2) y se acercan con position.z (ver hielo-crestas.js)
//   agujero                  agua negra bajo el navío, OCULTO en reposo (visible = true en 21-22)
//   borde                    el borde del agujero de medir: partes.pared.scale.y = grosor en m (reposo 0,2; plano 12: 2)
import '../piezas/barcos.js';
import { texturaHielo } from '../piezas/hielo-bloques.js';
import '../piezas/hielo-crestas.js';
import '../piezas/hielo-canal.js';
import '../piezas/hielo-borde.js';

const sueloHielo = texturaHielo();

const M = {
  sopera: [-7, 0, 0], navio: [8, 0, 0],
  chico: [-3.5, 0, 4], maestro: [5, 0, 4], capitan: [0, 0, 6],
  cubierta_sopera: [-6, 1.3, 0.8], cubierta_navio: [8, 2.4, 0.6],
  borde: [-14, 0, 10], chico_borde: [-13, 0, 11],
};

// claros que respeta lo disperso: los barcos, las marcas de los personajes y el agujero de medir
const LIBRE = [[-7, 0, 6.5], [8, 0, 7.5], [-3.5, 4, 2], [5, 4, 2], [0, 6, 2.5], [-14, 10, 5], [0, 0, 4]];

export default {
  luz: 'dia',
  cielo: { nubes: 5 },
  suelo: { textura: sueloHielo },
  fondos: [
    { tipo: 'colinas', distancia: 300, alto: 22, base: -3, color: '#d3e5fa', arboles: false, bruma: 0.12, semilla: 9 },
  ],
  marcas: M,
  piezas: [
    // --- lo de la historia ---
    ['hielo_canal', { en: M.sopera, id: 'canal' }],
    ['hielo_agujero', { en: [8, 0, 0], id: 'agujero' }],
    ['sopera', { en: M.sopera, id: 'sopera' }],
    ['navio', { en: M.navio, id: 'navio' }],
    ['hielo_crestas', { en: [-7.6, 0, 3.5], largo: 7, hacia: -1, semilla: 1, id: 'cresta_s1' }],
    ['hielo_crestas', { en: [-7, 0, -3.5], largo: 8.5, hacia: 1, semilla: 2, id: 'cresta_s2' }],
    ['hielo_crestas', { en: [8.6, 0, 3], largo: 8.5, hacia: -1, semilla: 3, id: 'cresta_n1' }],
    ['hielo_crestas', { en: [8.6, 0, -3], largo: 10, hacia: 1, semilla: 4, id: 'cresta_n2' }],
    ['hielo_borde', { en: M.borde, id: 'borde', grosor: 0.2 }],

    // --- crestas lejanas (rompen la línea del horizonte; sin id) ---
    ['hielo_crestas', { en: [-2, 0, -16], largo: 14, hacia: 1, asoma: 0.9, semilla: 7, gira: 8 }],
    ['hielo_crestas', { en: [21, 0, -12], largo: 11, hacia: -1, asoma: 1.1, semilla: 8, gira: -25 }],
    ['hielo_crestas', { en: [-24, 0, -10], largo: 12, hacia: 1, asoma: 1.0, semilla: 9, gira: 30 }],
    ['hielo_crestas', { en: [6, 0, -34], largo: 18, hacia: 1, asoma: 1.6, semilla: 10, gira: -6 }],
    ['hielo_crestas', { en: [-34, 0, -30], largo: 16, hacia: -1, asoma: 1.4, semilla: 11, gira: 18 }],
    ['hielo_crestas', { en: [30, 0, 6], largo: 10, hacia: 1, asoma: 0.8, semilla: 12, gira: 70 }],
    ['hielo_crestas', { en: [-27, 0, 8], largo: 9, hacia: -1, asoma: 0.7, semilla: 13, gira: -60 }],

    // --- montañas nevadas lejos (piezas con tinta: el fondo pintado de montañas salía a franjas) ---
    ['montana', { en: [-110, 0, -190], radio: 45, alto: 60, color: '#8aa2db', nieve: '#f7faff', semilla: 21 }],
    ['montana', { en: [-30, 0, -220], radio: 55, alto: 78, color: '#7f99d6', nieve: '#f7faff', semilla: 22 }],
    ['montana', { en: [60, 0, -200], radio: 50, alto: 66, color: '#8aa2db', nieve: '#f7faff', semilla: 23 }],
    ['montana', { en: [140, 0, -170], radio: 40, alto: 48, color: '#93abe0', nieve: '#f7faff', semilla: 24 }],
    ['montana', { en: [-170, 0, -120], radio: 40, alto: 44, color: '#93abe0', nieve: '#f7faff', semilla: 25 }],
    // --- icebergs cerca del horizonte ---
    ['montana', { en: [-46, 0, -90], radio: 14, alto: 22, color: '#a9cdf2', nieve: '#f7fbff', semilla: 2 }],
    ['montana', { en: [-12, 0, -120], radio: 18, alto: 16, color: '#bcd9f6', nieve: '#ffffff', semilla: 5 }],
    ['montana', { en: [30, 0, -100], radio: 12, alto: 26, color: '#9cc4ee', nieve: '#f7fbff', semilla: 7 }],
    ['montana', { en: [62, 0, -70], radio: 10, alto: 14, color: '#b6d6f5', nieve: '#ffffff', semilla: 3 }],
    ['montana', { en: [-75, 0, -55], radio: 11, alto: 12, color: '#b6d6f5', nieve: '#ffffff', semilla: 8 }],
    ['montana', { en: [8, 0, -70], radio: 7, alto: 9, color: '#c8e1f8', nieve: '#ffffff', semilla: 11 }],
    // icebergs tabulares: los mismos trozos de hielo, en grande
    ['hielo_bloques', { en: [-30, 0, -55], n: 3, radio: 5, tam: 8, tempanos: false, semilla: 21 }],
    ['hielo_bloques', { en: [38, 0, -48], n: 3, radio: 6, tam: 9, tempanos: false, semilla: 22 }],
    ['hielo_bloques', { en: [-6, 0, -62], n: 2, radio: 4, tam: 6, tempanos: false, semilla: 23 }],

    // --- montones de nieve (sin tinta: rompen el llano) ---
    ['colina', { en: [-19, 0, -3], radio: 3.2, alto: 0.9, color: '#f2f7fd' }],
    ['colina', { en: [15, 0, -9], radio: 3.5, alto: 1.0, color: '#eef5fd' }],
    ['colina', { en: [-4, 0, -11], radio: 3, alto: 0.8, color: '#f2f7fd' }],
    ['colina', { en: [22, 0, 12], radio: 3, alto: 0.8, color: '#eef5fd' }],
    ['colina', { en: [-24, 0, 15], radio: 3, alto: 0.9, color: '#f2f7fd' }],

    // --- trozos de hielo y témpanos ---
    ['hielo_bloques', { en: [0.5, 0, -6], n: 5, radio: 1.6, semilla: 1 }],
    ['hielo_bloques', { en: [-15, 0, -5], n: 6, radio: 2, semilla: 2, tam: 1.2 }],
    ['hielo_bloques', { en: [17, 0, 5], n: 5, radio: 1.8, semilla: 3 }],
    ['hielo_bloques', { en: [-1.5, 0, 10.5], n: 3, radio: 1.0, semilla: 4, tam: 0.7 }],
    ['hielo_bloques', { en: [11.5, 0, 8.5], n: 4, radio: 1.3, semilla: 5, tam: 0.8 }],
    ['hielo_bloques', { en: [-19, 0, 4], n: 5, radio: 1.7, semilla: 6 }],
    ['hielo_bloques', { en: [4, 0, -9.5], n: 4, radio: 1.4, semilla: 7 }],
    ['hielo_bloques', { en: [-17.5, 0, 12.5], n: 4, radio: 1.2, semilla: 8, tam: 0.8 }],
    ['hielo_bloques', { en: [-9.5, 0, 12], n: 3, radio: 1.0, semilla: 9, tam: 0.6 }],
    ['hielo_bloques', { en: [-10, 0, 7.5], n: 3, radio: 0.9, semilla: 10, tam: 0.6 }],
    ['hielo_bloques', { en: [19, 0, -3], n: 4, radio: 1.5, semilla: 11 }],
    ['hielo_bloques', { dispersa: { n: 26, zona: [-60, -60, 60, 26], semilla: 4, libre: LIBRE, separa: 6, escala: [0.6, 1.4], gira: true }, n: 3, radio: 1, semilla: 12 }],

    // --- la tripulación en el hielo: provisiones, una hoguera entre los barcos, antorchas ---
    ['hoguera', { en: [0.6, 0, -2.6], tam: 0.9, fuerza: 2.4, alcance: 11 }],
    ['barril', { en: [-1.4, 0, -3.6], color: '#9a6535' }],
    ['barril', { en: [-0.6, 0, -4.4], color: '#9a6535', alto: 0.85 }],
    ['caja', { en: [2.4, 0, -3.9], tam: 0.75, gira: 20 }],
    ['caja', { en: [2.5, 0.75, -3.9], tam: 0.55, gira: -10 }],
    ['fardo', { en: [3.2, 0, -5], n: 3, color: '#c9ab78', semilla: 2 }],
    ['antorcha', { en: [2.6, 0, 2.4], pie: true, fuerza: 2.0, alcance: 7 }],
    ['antorcha', { en: [-11.4, 0, 9.2], pie: true, fuerza: 2.0, alcance: 7 }],
    ['estandarte', { en: [-16.8, 3.9, 9.4], mastil: true, color: '#d6312e', color2: '#f6f3ea', emblema: 'estrella', ancho: 0.8, alto: 1.4 }],
    ['cubo', { en: [-11.8, 0, 10.3], agua: '#123f78' }],
  ],
  banco: {
    centro: [0, 0, 0],
    figurantes: [M.cubierta_sopera, M.chico_borde],
    camaras: [
      // 1 · plano 1: bajo, pegado al casco redondo de la sopera, con el canal y el borde roto a proa
      { pos: [-2.0, 0.55, 6.8], mira: [-4.0, 1.2, 0], focal: 22 },
      // 2 · planos 3 y 18: general alto de los dos barcos (sopera a la izquierda, navío a la derecha)
      { a: [0.5, 2, 0], alto: 40, lado: -40, altura: 30, focal: 28 },
      // 3 · planos 11-12: junto al borde del agujero de medir
      { a: [-13.6, 0.35, 10.5], alto: 2.8, lado: 14, altura: 12, focal: 35 },
      // 4 · planos 15-17 y 19-20: conjunto bajo de la sopera
      { a: [-7, 1.8, 0], alto: 11, lado: 18, altura: -3, focal: 28 },
      // 5 · planos 21-22: conjunto del navío
      { a: [8.5, 5, 0], alto: 17, lado: -16, altura: 9, focal: 30 },
    ],
  },
};
