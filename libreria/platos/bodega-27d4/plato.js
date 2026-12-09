// Plató «bodega»: dentro del navío del maestro, atrapado en el hielo, de noche en invierno (planos 13 y 14).
// Sala estrecha de roble (6 × 5 × 3 m) con cuadernas cada metro, faroles cálidos y una escotilla por la que entra la luz
// fría de la luna y la nieve.
//
// Pieza con id que la historia mueve:
//   tablas   la pared de tablas del fondo (piezas/bodega-tablas.js). En alFotograma:
//              piezas.tablas.userData.dobla(k)   k 0..1 (0 recta · 0,3 «un dedo», ~14 cm · 1 «una mano», ~45 cm y rajada)
//            El centro de la panza está en [0, 1.35, -2.39] en reposo y llega a z ≈ -1.95 con k = 1 (marca `panza`).
// Marcas: maestro [-1, 0, 0.6] · tablas [0, 0, -2.45] · panza [0, 1.35, -2.0] (donde mete la mano)
//         · maestro_pared [-0.75, 0, -1.55] (de pie junto a la panza, para meter el dedo y la mano).
import { pieza } from '../motor/src/motor.js';
import '../piezas/bodega-tablas.js';
import '../piezas/bodega-cuaderna.js';
import '../piezas/bodega-farol.js';
import '../piezas/bodega-escotilla.js';
import '../piezas/bodega-hamaca.js';
import '../piezas/bodega-rollo.js';

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 105, el: 30, color: [0.55, 0.75, 1.0], fuerza: 0.9 },
    ambiente: { cielo: [0.3, 0.34, 0.62], suelo: [0.18, 0.18, 0.4] },
    grado: { saturacion: 1.18, contraste: 1.1, vineta: 0.3 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 6, fondo: 5, alto: 3,
    pared: { tipo: 'tablones', color: '#6e3b22', junta: '#24110a', tablas: 6, vertical: false, metros: 2.2 },
    suelo: { tipo: 'tablones', color: '#a2643a', junta: '#3a2214', tablas: 5, metros: 1.6 },
    techo: { tipo: 'tablones', color: '#5c321c', junta: '#22110a', tablas: 6, metros: 2 },
  },
  marcas: {
    maestro: [-1, 0, 0.6],
    tablas: [0, 0, -2.45],
    panza: [0, 1.35, -2.0],
    maestro_pared: [-0.75, 0, -1.55],
  },
  piezas: [
    // la pared que se dobla
    ['bodega_tablas', { en: [0, 0, -2.45], id: 'tablas' }],
    // el casco: cuadernas cada metro
    ['bodega_cuaderna', { fila: { desde: [0, 0, -2.0], hasta: [0, 0, 2.0], n: 5 } }],
    // luz: dos faroles cálidos colgados de los baos y la escotilla fría
    ['bodega_farol', { en: [-2.35, 2.8, 0.0], cuelga: 0.55, id: 'farol' }],
    ['bodega_farol', { en: [1.95, 2.8, 1.0], cuelga: 0.5, fuerza: 2.0 }],
    ['bodega_escotilla', { en: [1.55, 3, -0.5] }],
    ['escalera_mano', { en: [1.55, 0, 0.28], alto: 3.1, inclina: 14, color: '#b98a55' }],
    // fondo izquierda: barriles y sacos
    ['barril', { en: [-2.45, 0, -2.0], alto: 1.05, color: '#a0602f' }],
    ['barril', { en: [-2.5, 0, -1.2], color: '#b06d36' }],
    ['barril', { en: [-2.48, 1.05, -2.0], alto: 0.7, radio: 0.3, color: '#9a5a2c' }],
    ['saco', { en: [-2.05, 0, -1.65], color: '#d6b47a' }],
    ['fardo', { en: [-2.45, 0, -0.45], n: 3, semilla: 2 }],
    // pared izquierda: baúl, balda con botes, mapa y cubo
    ['cofre', { en: [-2.5, 0, 0.45], gira: 90, color: '#2f8a5a', herraje: '#e0b030' }],
    ['estante', { en: [-2.97, 1.55, 0.55], gira: 90, ancho: 1.1, color: '#8a5230', semilla: 3 }],
    ['cuadro', { en: [-2.98, 1.75, -0.8], gira: 90, tipo: 'mapa', ancho: 0.9, alto: 0.65, marco: '#c9962f' }],
    ['cubo', { en: [-2.0, 0, 1.15], color: '#8f98a8', agua: '#6fb8e8' }],
    // fondo derecha: barriles y cajas
    ['barril', { en: [2.45, 0, -2.0], alto: 1.05, color: '#a0602f' }],
    ['barril', { en: [2.5, 0, -1.2], color: '#b06d36' }],
    ['barril', { en: [2.1, 0.38, -1.62], gira: [0, 20, 90], alto: 0.9, radio: 0.34, color: '#a9703c' }],
    ['caja', { en: [2.4, 0, -0.35], tam: 0.8 }],
    ['caja', { en: [2.42, 0.8, -0.32], tam: 0.55, gira: 12 }],
    // pared derecha: la hamaca y lo de debajo
    ['bodega_hamaca', { en: [2.3, 0, 1.15] }],
    ['saco', { en: [2.35, 0, 1.0], tumbado: true, color: '#c9ab78' }],
    ['fardo', { en: [2.45, 0, 1.85], n: 2, semilla: 5 }],
    // primer término y en medio
    ['barril', { en: [2.0, 0, 2.35], alto: 0.95, color: '#b87436' }],
    ['vela', { en: [2.0, 0.95, 2.35] }],
    ['bodega_rollo', { en: [-1.85, 0, 2.05] }],
    ['saco', { en: [-2.55, 0, 2.0], color: '#d6b47a' }],
    ['taburete', { en: [0.55, 0, 1.75], color: '#8a5230' }],
    ['jarra', { en: [0.55, 0.45, 1.75] }],
    ['bodega_rollo', { en: [0.6, 0, -1.6], radio: 0.24, vueltas: 2, color: '#c99a4e' }],
    // un cabo que cuelga combado entre dos baos (rompe las rectas)
    [() => pieza('bodega_cabo', (p) => p.tubo({ puntos: [[-2.6, 2.8, -1.0], [-1.6, 2.2, -0.55], [-0.4, 2.62, 0.0]], radio: 0.03, lados: 6, color: '#c9a165' })), { en: [0, 0, 0] }],
    [() => pieza('bodega_cabo2', (p) => p.tubo({ puntos: [[0.6, 2.8, 1.0], [1.3, 2.35, 1.5], [2.3, 2.8, 2.0]], radio: 0.03, lados: 6, color: '#c9a165' })), { en: [0, 0, 0] }],
  ],
  montar(plato) {
    plato.pon(['bodega_rollo', { en: [-1.2, 0, -1.95], radio: 0.2, vueltas: 2, color: '#d4a95a' }]);
  },
  banco: {
    centro: [0, 0, -1],
    figurantes: [[-1, 0, 0.6], [2.0, 0, 1.4]],
    camaras: [
      // plano 13: medio del maestro con la pared de tablas a su lado
      { pos: [-0.2, 1.6, 2.6], mira: [-0.7, 1.25, -0.36], focal: 28 },
      // plano 14: primer de la panza (la mano del maestro entra por la izquierda)
      { pos: [-1.45, 1.5, -0.95], mira: [0.1, 1.3, -2.25], focal: 28 },
      // plano 14, corte a más cerca (p136)
      { pos: [-1.05, 1.42, -1.35], mira: [0.1, 1.32, -2.2], focal: 32 },
    ],
  },
};
