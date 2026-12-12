// Plató espacio: el Sol, la Tierra y la Luna en fila (planos 14 y 15). Sin suelo; telón de estrellas propio.
// Marcas: sol [-45, 0, -10] · tierra [0, 0, 0] · luna [16, 0, 0] (dentro de la sombra) · luna_fuera [16, 4, 0] (fuera).
// Piezas con id:
//   sol     espacio_sol (radio 10) en la marca sol.
//   tierra  `tierra` de piezas/eclipse.js, radio 5, rayos 15: partes.aro (aro naranja), partes.rayos (rayos rojos hacia +X).
//   luna    `luna_eclipse`, radio 1,4: se deja LLENA en montar; el acto la cambia con faseLuna(luna, 0..1, roja)
//           (import { faseLuna } from '../piezas/eclipse.js'). Las fotos del banco se hicieron con faseLuna(luna, 1, true).
//   sombra  espacio_sombra: cono translúcido de la Tierra hacia +X hasta x = 30.
// Plano 14: la luna viaja con alFotograma de luna_fuera a luna; la cámara la sigue.
import '../piezas/eclipse.js';
import '../piezas/espacio-cosmos.js';
import { faseLuna } from '../piezas/eclipse.js';

export default {
  luz: {
    base: 'noche',
    sol: { az: -80, el: 8, color: [1.0, 0.92, 0.78], fuerza: 1.3, luna: false },
    ambiente: { cielo: [0.06, 0.07, 0.2], suelo: [0.04, 0.04, 0.12] },
    cielo: { arriba: '#03051a', medio: '#050822', horizonte: '#060a22', disco: '#000000', tamDisco: 0, halo: 0, estrellas: 1 },
    niebla: { color: '#060a22', cerca: 1500, lejos: 4000 },
    grado: { saturacion: 1.25, contraste: 1.1, vineta: 0.3, resplandor: 1.1 },
  },
  cielo: { nubes: 0 },
  suelo: false,
  marcas: { sol: [-45, 0, -10], tierra: [0, 0, 0], luna: [16, 0, 0], luna_fuera: [16, 4, 0] },
  piezas: [
    ['espacio_estrellas', { en: [0, 0, -320] }],
    ['espacio_estrellas', { en: [0, -260, 0], gira: [-90, 0, 0] }],
    ['espacio_polvo', { n: 70, zona: [-90, -50, -120, 80, 60, -35], semilla: 3 }],
    ['espacio_polvo', { n: 25, zona: [-30, -30, -30, 60, 30, -12], semilla: 7 }],
    ['espacio_sol', { en: 'sol', radio: 10, id: 'sol' }],
    ['espacio_sombra', { en: [0, 0, 0], largo: 30, radio: 4.9, radio2: 2.2, id: 'sombra' }],
    ['tierra', { en: 'tierra', radio: 5, rayos: 15, id: 'tierra' }],
    ['luna_eclipse', { en: 'luna', radio: 1.4, id: 'luna' }],
  ],
  montar(plato) {
    faseLuna(plato.piezas.luna, 0, false); // llena; las fotos del banco se hicieron con (1, true)
  },
  banco: {
    centro: [0, 0, 0],
    amplitud: 30,
    figurantes: [],
    camaras: [
      // plano 14: general del sistema, de abajo a la derecha (Sol arriba a la izquierda, Tierra en medio, Luna delante)
      { pos: [30, -15, 44], mira: [-5, 1, -3], focal: 23 },
      // plano 15 (p180): borde de la Tierra con el aro y el arranque de los rayos
      { pos: [7.5, 0.8, 16], mira: [5.5, 0, 0], focal: 32 },
      // plano 15 (p185): los rayos llegan a la luna roja
      { pos: [14.5, 0.6, 10], mira: [14.6, 0, 0], focal: 35 },
    ],
  },
};
