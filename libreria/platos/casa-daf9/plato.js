// Plató «casa»: dentro de la choza de adobe de la abuela (aldea china antigua). Sala de 7 × 6 × 3 m.
// La cámara mira desde +Z. Zona de actuación libre: x de −1 a 1,6, z de 0,3 a 2.
// El cuarto de atrás: x de 1,6 a 3,5 y z de −3 a −1, cerrado por dos tabiques de tablones; su puerta mira a cámara.
import '../piezas/frasquito.js';
import '../piezas/casa-vigas.js';
import '../piezas/casa-farolillo.js';
import '../piezas/casa-tabique.js';
import '../piezas/casa-tranca.js';

const ADOBE = '#e0b27a';
const XP = 2.55;   // x de la puerta del cuarto de atrás
const ZT = -1.0;   // z del tabique de delante del cuarto

export default {
  luz: { base: 'interior_calido', sol: { az: -70, el: 28 } },
  sala: {
    ancho: 7, fondo: 6, alto: 3,
    pared: { tipo: 'enlucido', color: ADOBE },
    suelo: { tipo: 'tierra', color: '#b98a5a' },
    techo: { tipo: 'tablones', color: '#7a5536' },
    zocalo: '#a0683e', zocaloAlto: 0.3,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: -0.4, y: 1.15, ancho: 0.95, alto: 0.8 },   // ventanita con la aldea detrás
      { pared: 'izq', x: 1.6, y: 0, ancho: 1.0, alto: 2.05 },         // la puerta de la calle (luz que entra)
    ],
  },
  suelo: { textura: { tipo: 'tierra', color: '#c99a62' }, y: -0.04 },
  cielo: { nubes: 6 },
  fondos: [
    { tipo: 'montanas', distancia: 260, alto: 70, base: -6, color: '#7d8fc0' },
    { tipo: 'colinas', distancia: 90, alto: 18, base: -2, color: '#6fa84a' },
    { tipo: 'pueblo', distancia: 40, alto: 6, base: -1 },
  ],
  marcas: {
    nino: [-0.5, 0, 0.8],
    abuela: [0.4, 0, 0.8],
    prima: [1.2, 0, 0.8],
    cama: [-2, 0, -1.5],
    mesa: [0, 0, -0.8],
    rincon: [2.6, 0, -2.1],
    puerta_atras: [XP, 0, -0.45],
  },
  piezas: [
    // --- la estructura ---
    ['casa_vigas', { en: [0, 0, 0] }],
    ['ventana', { en: [-0.4, 1.15, -3.125], ancho: 0.95, alto: 0.8, marco: '#6e4a2c', cristal: false, cruz: true, cortinas: null }],
    ['casa_tabique', { en: [XP, 0, ZT], largo: 1.9, puerta: true, xPuerta: 0 }],
    ['casa_tabique', { en: [1.6, 0, -2.0], gira: 90, largo: 2.0 }],
    ['puerta_interior', { en: [XP, 0, ZT], id: 'puerta_cuarto', color: '#8a5a33', marco: '#5e3d22', pomo: '#3a3540' }],
    ['casa_tranca', { en: [XP, 1.05, ZT + 0.14], id: 'tranca' }],
    ['casa_farolillo', { en: [0.9, 2.68, -0.75], alto: 0.5 }],
    ['cartel', { tipo: 'pared', texto: '福', ancho: 0.5, altoCartel: 0.5, en: [0.85, 1.95, -2.99], fondo: '#d0342c', colorTexto: '#f6c32c', gira: 0 }],

    // --- la mesa y lo de encima ---
    ['alfombra', { en: [0, 0.012, -0.75], ancho: 1.9, largo: 1.4, color: '#d9b46a', borde: '#8a5a33', motivo: '#c09048' }],
    ['mesa_simple', { en: [0, 0, -0.8], ancho: 1.1, fondo: 0.65, alto: 0.45, color: '#8a5a33', id: 'mesita' }],
    ['frasquito', { abierto: true, id: 'frasco_mesa', en: [0.16, 0.455, -0.72] }],
    ['vela', { en: [-0.3, 0.455, -0.88], id: 'vela', fuerza: 0.9 }],
    ['jarra', { en: [0.42, 0.455, -0.95], tipo: 'jarra', color: '#5a6fa8' }],

    // --- asientos (detrás de las marcas: la tarjeta queda delante) ---
    ['taburete', { en: [-0.5, 0, 0.55], color: '#9a6535' }],
    ['taburete', { en: [1.2, 0, 0.55], color: '#9a6535' }],

    // --- la cama baja ---
    ['cama', { en: [-2, 0, -1.5], escala: [1, 0.65, 1], color: '#c0392b', madera: '#6e4a2c', sabana: '#f4ecd8' }],

    // --- estantes con jarras ---
    ['estante', { en: [-2.3, 1.55, -2.99], ancho: 1.4, lleno: false, color: '#6e4a2c' }],
    ['jarra', { fila: { desde: [-2.8, 1.575, -2.86], hasta: [-1.8, 1.575, -2.86], n: 4 }, tipo: 'jarra', color: '#b85a32' }],
    ['estante', { en: [3.49, 1.45, 1.4], gira: -90, ancho: 1.3, lleno: false, color: '#6e4a2c' }],
    ['jarra', { en: [3.36, 1.475, 1.0], tipo: 'jarra', color: '#3f7d9a' }],
    ['jarra', { en: [3.36, 1.475, 1.4], tipo: 'jarra', color: '#c98a3a' }],
    ['jarra', { en: [3.36, 1.475, 1.8], tipo: 'jarra', color: '#b85a32' }],

    // --- por el suelo ---
    ['jarra', { en: [-3.05, 0, -0.35], tipo: 'anfora', color: '#b8693a' }],
    ['fardo', { en: [1.05, 0, -2.5], n: 3, color: '#d2b38a' }],
    ['jarra', { en: [0.95, 0, -1.6], tipo: 'jarra', color: '#9a5030' }],
    ['cubo', { en: [-3.0, 0, 2.3], color: '#8a6a45', agua: '#4a7fc0' }],

    // --- primer término ---
    ['jarra', { en: [-2.7, 0, 2.6], tipo: 'anfora', color: '#c0703a' }],
    ['saco', { en: [3.0, 0, 2.3], color: '#c9ab78' }],
    ['tronco', { en: [2.3, 0.12, 2.75], largo: 0.9, radio: 0.12, gira: 15 }],
    ['tronco', { en: [2.35, 0.36, 2.7], largo: 0.8, radio: 0.11, gira: -10 }],

    // --- el cuarto de atrás ---
    ['alfombra', { en: [2.6, 0.012, -2.1], ancho: 1.1, largo: 1.3, color: '#cfa860', borde: '#7a5530', motivo: '#b8904a' }],
    ['jarra', { en: [3.1, 0, -2.6], tipo: 'jarra', color: '#e8e2d6' }],
    ['saco', { en: [3.15, 0, -1.4], alto: 0.6, color: '#b89a68', parche: false }],

    // --- fuera: la aldea por la ventana y la puerta ---
    ['choza', { en: [-2, 0, -11], semilla: 2 }],
    ['choza', { en: [3.5, 0, -15], semilla: 4, radio: 2 }],
    ['choza', { en: [-10, 0, 2], semilla: 5 }],
    ['arbol', { en: [-7, 0, -18], alto: 6, semilla: 3 }],
    ['arbol', { en: [-12, 0, 6], alto: 5, semilla: 6 }],
  ],
  // el frasquito de la mesa va abierto: su `abierto` esconde el tapón en una Pieza, no en el grupo, así que se esconde aquí
  montar(plato) {
    const t = plato.piezas.frasco_mesa?.userData?.partes?.tapon;
    if (t) t.visible = false;
  },
  banco: {
    centro: [0.3, 0, -0.5],
    amplitud: 7,
    figurantes: [[-0.5, 0, 0.8], [0.4, 0, 0.8]],
    camaras: [
      // plano 1: los dos de lado
      { a: [-0.05, 0, 0.8], plano: 'medio', lado: 25 },
      // plano 6: la prima (lado +25), con el cuarto de atrás detrás
      { a: 'prima', plano: 'primer', lado: 25 },
      // plano 7: picado sobre la cama
      { a: 'cama', plano: 'entero', altura: 55, lado: 10 },
      // plano 9: la puerta atrancada vista desde la sala
      { pos: [2.1, 1.5, 1.9], mira: [2.55, 1.05, -1], focal: 24 },
      // plano 9: picado del cuarto de atrás desde dentro (vacío; el niño iría en «rincon»)
      { pos: [2.0, 2.4, -1.15], mira: [2.85, 0.2, -2.4], focal: 20 },
      // plano 15: detalle del frasquito abierto en la mesa
      { a: 'frasco_mesa', plano: 'detalle', altura: 20 },
      // general de la sala
      { pos: [0, 1.5, 4.2], mira: [0.2, 1.0, -1], focal: 22 },
    ],
  },
};
