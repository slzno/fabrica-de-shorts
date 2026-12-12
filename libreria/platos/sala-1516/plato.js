// La sala de partos de los doctores (interior_frio) con la morgue pegada a la izquierda (x de -17 a -9).
// Sala de 18 x 8 m sin techo; seis camas a lo largo de la pared del fondo (z = -2,5), cada una con su biombo de cortina
// (id cortinaN: partes.pano.scale.x de 0,15 abierta a 1 cerrada). Puerta al pasillo en el fondo a la derecha (x = 6,6),
// palangana en la esquina derecha. La morgue se ve por un hueco en la pared izquierda (z = 1,5).
import '../piezas/sala-cortina.js';
import '../piezas/sala-mesa_morgue.js';
import '../piezas/sala-cadaver.js';
import '../piezas/sala-morgue.js';
import '../piezas/sala-palangana.js';
import '../piezas/campana.js';

const C = [-7.2, -4.9, -2.6, -0.3, 2.0, 4.3];   // centros de las camas (x)
const ZC = -2.5;                                // centro de las camas (z)
const ZF = -4.125;                              // eje del muro del fondo

const marcas = {
  centro: [-1, 0, -1],
  jefe: [1.5, 0, 1.5], joven: [0, 0, 1.8],
  cura_entra: [6.6, 0, -3.6], cura_sale: [-7.8, 0, 0.2], puerta: [6.6, 0, -2.8],
  palangana: [7.9, 0, -3.4], fila1: [7.6, 0, -2.6], fila2: [7.2, 0, -1.8], fila3: [6.8, 0, -1.0],
  mesa_morgue: [-13.1, 0, -0.6], amigo: [-14.6, 0, -0.3], alumno: [-11.6, 0, -0.3],
  doctores_morgue1: [-13.7, 0, -1.6], doctores_morgue2: [-12.4, 0, -1.6], doctores_morgue3: [-14.5, 0, 0.5],
  cruce_morgue: [-9.1, 0, 1.5],
};
C.forEach((x, i) => { marcas['cama' + (i + 1)] = [x + 0.05, 0, -3.45]; marcas['pie_cama' + (i + 1)] = [x + 0.35, 0, -1.05]; });

const piezas = [
  // --- la sala ---
  ...C.map((x, i) => ['cama', { en: [x, 0, ZC], largo: 1.9, color: '#d8c590', madera: '#4a5266', sabana: '#f6f3ea', id: 'cama' + (i + 1) }]),
  ...C.map((x, i) => ['sala_cortina', { en: [x, 0, -1.55], id: 'cortina' + (i + 1) }]),
  ...C.map((x) => ['ventana', { en: [x, 2.5, ZF], ancho: 1.1, alto: 1.4, marco: '#e9e2cf' }]),
  ['puerta_interior', { en: [6.6, 0, ZF], ancho: 1.0, color: '#7a4f30', marco: '#e9e2cf', id: 'puerta_pasillo' }],
  ['sala_marco', { en: [-9.125, 0, 1.5], gira: 90, ancho: 1.4, alto: 2.4, id: 'puerta_morgue' }],
  ['sala_viga', { en: [0, 4.5, -1.0], largo: 18.5 }],
  ['sala_viga', { en: [0, 4.5, 2.2], largo: 18.5 }],
  ['lampara', { en: [-5.0, 4.2, -1.0], alto: 1.4, color: '#3d4352', colorLuz: '#ffe2b0', fuerza: 1.8, alcance: 7 }],
  ['lampara', { en: [0.2, 4.2, -1.0], alto: 1.4, color: '#3d4352', colorLuz: '#ffe2b0', fuerza: 1.8, alcance: 7 }],
  ['lampara', { en: [5.4, 4.2, -1.0], alto: 1.4, color: '#3d4352', colorLuz: '#ffe2b0', fuerza: 1.8, alcance: 7 }],
  ['taburete', { fila: { desde: [C[0] + 1.15, 0, -3.55], hasta: [C[4] + 1.15, 0, -3.55], n: 5 }, escala: 0.8, color: '#8a5a33' }],
  ['jarra', { fila: { desde: [C[0] + 1.15, 0.37, -3.55], hasta: [C[4] + 1.15, 0.37, -3.55], n: 5 }, color: '#d7dde6' }],
  ['cubo', { fila: { desde: [C[0] + 1.15, 0, -1.95], hasta: [C[4] + 1.15, 0, -1.95], n: 3 }, color: '#8a8f9c', agua: '#7a5a3a' }],
  ['reloj_pared', { en: [5.45, 3.1, -3.99], color: '#fff9ea', marco: '#3f4254' }],
  ['cuadro', { en: [8.0, 2.45, -3.99], tipo: 'retrato', ancho: 0.8, alto: 1.0, semilla: 3 }],
  // la palangana (el montador la esconde hasta el plano 16) en su taburete, junto a la puerta
  ['taburete', { en: [7.9, 0, -3.4], color: '#8a5a33', id: 'palangana_soporte' }],
  ['sala_palangana', { en: [7.9, 0.46, -3.4], id: 'palangana' }],
  ['barril', { en: [8.45, 0, 0.6], alto: 0.9, color: '#8a5a33' }],
  // la mesa de la izquierda (junto al hueco de la morgue)
  ['mesa_simple', { en: [-8.45, 0, -0.5], gira: 90, ancho: 1.4, fondo: 0.7, color: '#7a4f30' }],
  ['jarra', { en: [-8.5, 0.75, -1.0], color: '#c9683f' }],
  ['libros', { en: [-8.45, 0.75, -0.45], n: 4, semilla: 2 }],
  ['vela', { en: [-8.45, 0.75, 0.0], luz: false }],
  // primer término
  ['banco_madera', { en: [-4.6, 0, 2.9], largo: 1.8, color: '#8a5a33' }],
  ['saco', { en: [-2.7, 0, 3.3], alto: 0.6, color: '#ece6d8', tumbado: true }],
  ['mesa_simple', { en: [3.9, 0, 2.7], ancho: 0.9, fondo: 0.6, color: '#7a4f30' }],
  ['cubo', { en: [3.7, 0.75, 2.7], color: '#9aa4b2', agua: '#c43b3b' }],
  ['jarra', { en: [4.1, 0.75, 2.65], tipo: 'jarra', color: '#3d7fd9' }],

  // --- la morgue ---
  ['sala_morgue', { en: [-13.125, 0, 0] }],
  ['sala_viga', { en: [-13.1, 4.5, -0.6], largo: 7.8 }],
  ['sala_mesa_morgue', { en: [-13.1, 0, -0.6], id: 'mesa_morgue' }],
  ['sala_cadaver', { en: [-13.1, 0.87, -0.6], sabana: '#dedbd0', id: 'cadaver' }],
  ['lampara', { en: [-13.1, 4.2, -0.6], alto: 1.8, color: '#3d4352', colorLuz: '#ffd28a', fuerza: 1.5, alcance: 7 }],
  ['estante', { en: [-15.0, 1.5, -3.99], ancho: 1.8, lleno: false, color: '#6e4a2c' }],
  ['jarra', { fila: { desde: [-15.7, 1.53, -3.85], hasta: [-14.3, 1.53, -3.85], n: 4 }, color: '#7ec4a0' }],
  ['estante', { en: [-15.0, 2.2, -3.99], ancho: 1.8, lleno: true, semilla: 4, color: '#6e4a2c' }],
  ['estante', { en: [-11.2, 1.7, -3.99], ancho: 1.4, lleno: false, color: '#6e4a2c' }],
  ['jarra', { fila: { desde: [-11.7, 1.73, -3.85], hasta: [-10.7, 1.73, -3.85], n: 3 }, tipo: 'anfora', escala: 0.4, color: '#b98a5a' }],
  ['cubo', { en: [-12.2, 0, 0.05], color: '#8a8f9c', agua: '#7a3030' }],
  ['caja', { en: [-16.4, 0, -3.3], tam: 0.7 }],
  ['caja', { en: [-16.45, 0.7, -3.3], tam: 0.5, gira: 20 }],
  ['barril', { en: [-10.2, 0, -3.4], alto: 0.9, color: '#7a5a3a' }],
  ['mesa_simple', { en: [-16.3, 0, 0.9], gira: 90, ancho: 1.2, fondo: 0.6, color: '#6e4a2c' }],
  ['jarra', { en: [-16.3, 0.75, 0.6], color: '#d7dde6' }],
  ['vela', { en: [-16.3, 0.75, 1.2], luz: false }],
  ['saco', { en: [-16.3, 0, 2.6], alto: 0.7, color: '#b9a98a' }],
];

export default {
  luz: 'interior_frio',
  cielo: { nubes: 4 },
  sala: {
    ancho: 18, fondo: 8, alto: 4.5,
    pared: { tipo: 'enlucido', color: '#a6cfa6' }, zocalo: { tipo: 'madera', color: '#7a3b2e' }, zocaloAlto: 1.1,
    suelo: { tipo: 'tablones', color: '#a87a4e' },
    huecos: [
      ...C.map((x) => ({ pared: 'fondo', x, y: 2.5, ancho: 1.1, alto: 1.4 })),
      { pared: 'fondo', x: 6.6, y: 0, ancho: 1.0, alto: 2.05 },
      { pared: 'izq', x: 1.5, y: 0, ancho: 1.4, alto: 2.4 },
    ],
  },
  suelo: { textura: { tipo: 'tablones', color: '#7a5a3e' }, y: -0.03 },
  fondos: [{ tipo: 'ciudad', distancia: 70, alto: 22, base: -2 }],
  marcas,
  piezas,
  banco: {
    centro: [-1, 0, -1],
    figurantes: [marcas.cama4, marcas.pie_cama4],
    camaras: [
      { pos: [-2.4, 1.25, 0.9], mira: [-1.2, 0.95, -2.6], focal: 26 },                 // travelling de camas (planos 2 y 17)
      { a: 'figurante2', plano: 'medio', lado: -10, focal: 40 },                      // medio entre camas (4, 8, 10, 12)
      { a: 'mesa_morgue', plano: 'conjunto', altura: 18 },                             // conjunto de la mesa (11, 13)
      { a: 'palangana', plano: 'detalle', altura: 30 },                                // detalle de la palangana (16)
      { pos: [-12.5, 1.6, 2.8], mira: [-8.5, 1.2, 0.8], focal: 24 },                   // paso de la morgue a la sala (13)
      { pos: [0, 6, 12], mira: [-3, 1, -1], focal: 20 },                               // general de control
    ],
  },
};
