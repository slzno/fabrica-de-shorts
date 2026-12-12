 v1 (python herramientas/libreria.py ver bodega-27d4)
// Plató «camarote»: el camarote del capitán dentro de su barco varado en una playa tropical, de noche (planos 9, 12, 13, 16).
// Sala estrecha de roble (6 × 5 × 3 m) con cuadernas cada metro, faroles y velas cálidos y una escotilla por la que entra
// la luz fría de la luna. Puerta en la pared derecha (x = 3, z = 1,5). La pared de tablas del fondo queda recta.
//
// Marcas: capitan [-0.6, 0, 0.6] (de rodillas junto a la mesa) · mesa [0.4, 0, -0.4] · puerta [2.3, 0, 1.5] (recién entrado)
// Piezas con id:
//   mesa       mesa baja (1,4 × 0,8, alto 0,7) en [0.4, 0, -0.4]; tablero a y = 0.7
//   almanaque  libro abierto con tablas de lunitas, sobre la mesa en [0.3, 0.7, -0.45]
//   reloj      reloj_arena (alto 0.4) en [0.88, 0.7, -0.5]; partes arriba/abajo/chorro. Se anima con
//                import { arenaReloj } from '../piezas/eclipse.js';  arenaReloj(piezas.reloj, k)  (k 0..1, lo caído).
//              Para voltearlo: rotation.z = π (gira sobre su base: súbelo 0,4 m o gíralo sobre su centro a 0,2 m).
//   vela       vela encendida en la esquina delantera de la mesa [-0.12, 0.7, -0.08] (primer término del plano 12)
//   cofre      cofre cerrado verde junto a la pared izquierda [-2.5, 0, 0.45]; partes.tapa
//   puerta     puerta_interior en la pared derecha [2.97, 0, 1.5]; partes.hoja (abre con rotation.y)
//   farol      farol colgado a la izquierda
import { pieza } from '../motor/src/motor.js';
import '../piezas/bodega-tablas.js';
import '../piezas/bodega-cuaderna.js';
import '../piezas/bodega-farol.js';
import '../piezas/bodega-escotilla.js';
import '../piezas/bodega-hamaca.js';
import '../piezas/bodega-rollo.js';
import '../piezas/eclipse.js';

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
    huecos: [{ pared: 'der', x: 1.5, y: 0, ancho: 0.95, alto: 2.05 }],
  },
  marcas: {
    capitan: [-0.6, 0, 0.6],
    mesa: [0.4, 0, -0.4],
    puerta: [2.3, 0, 1.5],
  },
  piezas: [
    // la pared de tablas del fondo (recta)
    ['bodega_tablas', { en: [0, 0, -2.45] }],
    // lo de la historia: la mesa baja con el almanaque, el reloj de arena y la vela
    ['mesa', { en: [0.4, 0, -0.4], largo: 1.4, ancho: 0.8, alto: 0.7, color: '#8a5230', mantel: '#b8322a', id: 'mesa' }],
    ['almanaque', { en: [0.3, 0.71, -0.45], id: 'almanaque' }],
    ['reloj_arena', { en: [0.88, 0.7, -0.5], alto: 0.4, id: 'reloj' }],
    ['vela', { en: [-0.12, 0.7, -0.08], fuerza: 0.4, id: 'vela' }],
    ['libros', { en: [-2.2, 0, 1.05], n: 4, semilla: 4 }],
    // la puerta por la que entra el capitán
    ['puerta_interior', { en: [2.97, 0, 1.5], gira: -90, color: '#7a4526', marco: '#4e2c18', pomo: '#e0b030', id: 'puerta' }],
    // el casco: cuadernas cada metro
    ['bodega_cuaderna', { fila: { desde: [0, 0, -2.0], hasta: [0, 0, 2.0], n: 5 } }],
    // luz: dos faroles cálidos colgados de los baos y la escotilla fría
    ['bodega_farol', { en: [-2.35, 2.8, 0.0], cuelga: 0.55, id: 'farol' }],
    ['bodega_farol', { en: [1.95, 2.8, 1.0], cuelga: 0.5, fuerza: 2.0 }],
    ['bodega_escotilla', { en: [1.55, 3, -0.5], invierno: false, cielo: '#cfe2ff' }],
    ['escalera_mano', { en: [1.55, 0, 0.28], alto: 3.1, inclina: 14, color: '#b98a55' }],
    // fondo izquierda: barriles y sacos
    ['barril', { en: [-2.45, 0, -2.0], alto: 1.05, color: '#a0602f' }],
    ['barril', { en: [-2.5, 0, -1.2], color: '#b06d36' }],
    ['barril', { en: [-2.48, 1.05, -2.0], alto: 0.7, radio: 0.3, color: '#9a5a2c' }],
    ['saco', { en: [-2.05, 0, -1.65], color: '#d6b47a' }],
    ['fardo', { en: [-2.45, 0, -0.45], n: 3, semilla: 2 }],
    // pared izquierda: baúl, balda con botes, mapa y cubo
    ['cofre', { en: [-2.5, 0, 0.45], gira: 90, color: '#2f8a5a', herraje: '#e0b030', id: 'cofre' }],
    ['estante', { en: [-2.97, 1.55, 0.55], gira: 90, ancho: 1.1, color: '#8a5230', semilla: 3 }],
    ['cuadro', { en: [-2.98, 1.75, -0.8], gira: 90, tipo: 'mapa', ancho: 0.9, alto: 0.65, marco: '#c9962f' }],
    ['cubo', { en: [-1.95, 0, 1.6], color: '#8f98a8', agua: '#6fb8e8' }],
    // fondo derecha: barriles y cajas
    ['barril', { en: [2.45, 0, -2.0], alto: 1.05, color: '#a0602f' }],
    ['barril', { en: [2.5, 0, -1.2], color: '#b06d36' }],
    ['barril', { en: [2.1, 0.38, -1.62], gira: [0, 20, 90], alto: 0.9, radio: 0.34, color: '#a9703c' }],
    // pared derecha: la hamaca y lo de debajo (la puerta queda delante)
    ['bodega_hamaca', { en: [2.35, 0, -0.35] }],
    ['saco', { en: [2.35, 0, -0.2], tumbado: true, color: '#c9ab78' }],
    ['caja', { en: [-2.4, 0, 1.2], tam: 0.6, gira: 10 }],
    // primer término y en medio
    ['barril', { en: [2.0, 0, 2.35], alto: 0.95, color: '#b87436' }],
    ['vela', { en: [2.0, 0.95, 2.35] }],
    ['bodega_rollo', { en: [-1.85, 0, 2.05] }],
    ['saco', { en: [-2.55, 0, 2.0], color: '#d6b47a' }],
    ['taburete', { en: [1.0, 0, 2.1], color: '#8a5230' }],
    ['jarra', { en: [1.0, 0.45, 2.1] }],
    ['bodega_rollo', { en: [0.6, 0, -1.6], radio: 0.24, vueltas: 2, color: '#c99a4e' }],
    // un cabo que cuelga combado entre dos baos (rompe las rectas)
    [() => pieza('bodega_cabo', (p) => p.tubo({ puntos: [[-2.6, 2.8, -1.0], [-1.6, 2.2, -0.55], [-0.4, 2.62, 0.0]], radio: 0.03, lados: 6, color: '#c9a165' })), { en: [0, 0, 0] }],
    [() => pieza('bodega_cabo2', (p) => p.tubo({ puntos: [[0.6, 2.8, 1.0], [1.3, 2.35, 1.5], [2.3, 2.8, 2.0]], radio: 0.03, lados: 6, color: '#c9a165' })), { en: [0, 0, 0] }],
  ],
  montar(plato) {
    plato.pon(['bodega_rollo', { en: [-1.2, 0, -1.95], radio: 0.2, vueltas: 2, color: '#d4a95a' }]);
  },
  banco: {
    centro: [0.3, 0.8, -0.4],
    figurantes: [[-0.6, 0, 0.6], [2.3, 0, 1.5]],
    camaras: [
      // plano 9: el capitán entra por la puerta y se arrodilla ante la mesa
      { pos: [-0.3, 1.5, 3.8], mira: [0.8, 1.0, 0.0], focal: 20 },
      // planos 9 y 16: detalle del reloj de arena
      { pos: [0.68, 0.98, 0.4], mira: [0.86, 0.88, -0.5], focal: 40 },
      // plano 12: entra hacia la mesa con la vela en primer término
      { pos: [-0.35, 0.95, 0.55], mira: [0.35, 0.78, -0.5], focal: 26 },
      // plano 13: cenital del almanaque
      { pos: [0.3, 1.8, -0.3], mira: [0.3, 0.7, -0.46], focal: 32 },
      // plano 16: primer plano del capitán
      { pos: [-0.45, 1.2, 2.0], mira: [-0.6, 1.1, 0.6], focal: 40 },
    ],
  },
};
