 v1 (python herramientas/libreria.py ver sala-d2d2)
// Plató «sala»: la sala-cocina grande y moderna del vecino perfecto (9 × 7 × 3,2 m).
// Pared del fondo (z = −3,5), de izquierda a derecha: nevera y muebles bajo la ventana grande (con el termómetro por fuera),
// el fregadero, el medidor, los tubos de cobre (con el estallido oculto delante) y el radiador. En el centro, la mesa con
// la copa; a la derecha, el sofá; a la izquierda delante, los invitados de la fiesta.
import '../piezas/tuberia.js';
import '../piezas/sala-cocina.js';
import '../piezas/bichos.js';
// AJUSTADO para ni-quejido: la cocina de noche con la olla en el fuego y el detector de humo desconectado; alguien duerme en el sofá.

const ZP = -3.49;   // lo colgado de la pared del fondo (1 cm por delante)

export default {
  luz: 'interior_calido',
  suelo: { textura: { tipo: 'adoquin', color: '#eef3ff' }, y: -0.05 },   // la nieve de fuera, por la ventana
  fondos: [
    { tipo: 'montanas', distancia: 300, alto: 70, base: -6, color: '#dfe8f7' },
    { tipo: 'pueblo', distancia: 60, alto: 9, base: -1, color: '#c9d6ea' },
  ],
  sala: {
    ancho: 9, fondo: 7, alto: 3.2,
    pared: '#a9d6f5', suelo: { tipo: 'baldosa', color: '#efe6d6' }, techo: '#f6f3ea',
    zocalo: '#ffffff', zocaloAlto: 0.12,
    huecos: [
      { pared: 'fondo', x: -2.4, y: 1.3, ancho: 2.4, alto: 1.5 },
      { pared: 'der', x: 2.3, y: 0, ancho: 0.95, alto: 2.05 },
    ],
  },
  marcas: {
    vecino: [0, 0, 0],
    olla: [-0.54, 0.91, -3.2], detector: [-0.5, 3.2, -2.3], dormido: [3.6, 0, -0.1],
    vecino_fregadero: [-0.8, 0, -2.3],
    vecino_radiador: [2.0, 0, -2.5],
    inspector: [-1.8, 0, 0.6],
    invitados: [-3.1, 0, 1.0],
    pared: [1.8, 1.0, -3.4],
    termo: [-3.1, 1.9, -3.9],
    copa: [0.6, 0.77, -0.7],
    llave: [-1.6, 1.25, -3.15],
    medidor: [-0.5, 1.35, ZP],
    tubos: [1.8, 1.6, -3.45],
  },
  piezas: [
    // ---- fuera: nieve y pinos que se ven por la ventana
    ['arbol', { tipo: 'pino', alto: 6, color: '#dbe8f5', tronco: '#6e4a2c', fila: { desde: [-8, 0, -9], hasta: [1, 0, -12], n: 4 } }],
    ['arbol', { tipo: 'pino', alto: 4, color: '#cfe0f2', tronco: '#6e4a2c', en: [-3.4, 0, -6.5], semilla: 3 }],
    ['roca', { tam: 1.2, color: '#f2f6ff', en: [-1.6, -0.3, -5.6], semilla: 2 }],

    // ---- pared del fondo: la cocina
    ['ventana', { en: [-2.4, 1.3, -3.625], ancho: 2.4, alto: 1.5 }],
    ['sala_cocina', { largo: 2.24, nevera: true, en: [-3.36, 0, -3.5] }],
    ['tuberia', { tipo: 'fregadero', flujo: 'nada', en: [-1.6, 0, -3.19], id: 'fregadero_vecino' }],
    ['sala_cocina', { largo: 0.88, en: [-0.54, 0, -3.5] }],
    ['tuberia', { tipo: 'medidor', texto: '0', en: [-0.5, 1.35, ZP], id: 'medidor_vecino' }],
    ['jarra', { en: [-2.9, 0.91, -3.25] }],
    ['maceta', { alto: 0.35, tipo: 'cactus', en: [-2.55, 0.91, -3.3] }],
    ['jarron', { alto: 0.32, color: '#e23b3b', flores: false, en: [-0.3, 0.91, -3.25] }],
    ['tuberia', { tipo: 'tubos', escarcha: false, en: [1.8, 0.6, -3.48], id: 'tubos_vecino' }],
    ['tuberia', { tipo: 'estallido', copa: true, en: [1.8, 1.0, -3.47], id: 'estallido' }],
    ['tuberia', { tipo: 'radiador', en: [2.9, 0, ZP], id: 'radiador' }],
    ['reloj_pared', { en: [3.9, 2.3, ZP], radio: 0.25 }],
    ['banderines', { en: [0, 3.08, -3.2], largo: 8.6, n: 17, caida: 0.35 }],
    ['planta', { en: [4.05, 0, -3.05], alto: 1.4, semilla: 2 }],

    // ---- lámparas (los charcos de luz)
    ['lampara', { tipo: 'techo', en: [-1.4, 3.2, -1.4], alto: 0.7, color: '#e23b3b', fuerza: 1.4, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.8, 3.2, -1.2], alto: 0.7, color: '#e23b3b', fuerza: 1.4, alcance: 6 }],
    ['lampara', { tipo: 'pie', en: [4.05, 0, -1.75], color: '#2fa866', fuerza: 1.6, alcance: 5 }],

    ['cubo', { en: [-0.54, 0.91, -3.2], alto: 0.3, escala: [1.3, 1, 1.3], color: '#3a3d4a', agua: '#c0392b', id: 'olla' }],
    ['coc_detector', { en: [-0.5, 3.2, -2.3], id: 'detector' }],
    // ---- centro: la mesa con la copa
    ['alfombra', { en: [0.6, 0.012, -0.4], ancho: 3.4, largo: 2.8, color: '#d6455a', borde: '#f6c32c', motivo: '#8e1f3a' }],
    ['mesa_simple', { en: [0.6, 0, -0.7], ancho: 1.4, mantel: '#ffffff' }],
    ['jarra', { en: [0.6, 0.77, -0.7], id: 'copa_sala' }],
    ['jarron', { en: [1.1, 0.77, -0.85], alto: 0.36, color: '#3d7fd9' }],
    ['silla', { en: [1.75, 0, -0.9], gira: -70, color: '#a56c3a', id: 'silla_der' }],
    ['silla', { en: [-0.45, 0, -1.3], gira: 60, color: '#a56c3a' }],

    // ---- derecha: el rincón del sofá
    ['sofa', { en: [3.85, 0, -0.1], gira: -90, color: '#f08a24', ancho: 2.2 }],
    ['cuadro', { en: [4.49, 1.75, -0.1], gira: -90, ancho: 1.3, alto: 0.9, tipo: 'paisaje', semilla: 3 }],
    ['puerta_interior', { en: [4.625, 0, 2.3], gira: -90, color: '#ffffff', marco: '#f3efe6' }],
    ['alfombra', { en: [3.2, 0.012, -0.1], ancho: 1.2, largo: 1.6, redonda: true, color: '#f6c32c' }],

    // ---- izquierda: estante y cuadro sobre los invitados
    ['estante', { en: [-4.49, 1.55, -1.3], gira: 90, ancho: 1.2, semilla: 2 }],
    ['cuadro', { en: [-4.49, 1.8, 0.9], gira: 90, ancho: 1.1, alto: 0.8, tipo: 'abstracto', semilla: 5 }],
    ['planta', { en: [-4.05, 0, -2.35], alto: 1.2, semilla: 4 }],

    // ---- primer término: regalos de la fiesta y una planta
    ['caja', { tipo: 'carton', tam: [0.45, 0.4, 0.45], color: '#e23b3b', en: [1.5, 0, 1.6], gira: 20 }],
    ['caja', { tipo: 'carton', tam: [0.3, 0.3, 0.3], color: '#b06cff', en: [1.85, 0, 1.9], gira: -15 }],
    ['caja', { tipo: 'carton', tam: [0.35, 0.22, 0.35], color: '#f6c32c', en: [1.52, 0.4, 1.6], gira: 40 }],
    ['maceta', { en: [2.6, 0, 2.6], alto: 1.3, semilla: 3 }],
  ],
  multitudes: {
    fiesta: {
      tipo: 'grupo', en: [-3.1, 0, 1.0], n: 6, zona: [1.8, 2.2], accion: 'vitorea', mira: 'der', semilla: 4, variantes: 6,
      base: { ropa: { color: '#e23b3b' }, variantes: { colores: ['#e23b3b', '#f6c32c', '#b06cff', '#ff8a3d', '#ff5d9e', '#2fb5a8'], sombreros: ['gorro', 'boina', 'cinta', 'gorra'] } },
    },
  },
  montar(plato) {
    // el estallido de hielo sale solo en el plano que lo enseña
    plato.piezas.estallido.visible = false;
  },
  banco: {
    centro: [0, 0, -1],
    figurantes: [[-0.8, 0, -2.3], [0, 0, 0]],
    camaras: [
      { pos: [0.3, 1.7, 3.4], mira: [0, 1.35, -1.5], focal: 22 },                         // general de la fiesta (16, 18)
      { a: 'figurante1', plano: 'americano', lado: -15, focal: 40 },                     // el vecino junto al fregadero (4, 12)
      { pos: [-2.85, 1.95, -1.9], mira: [-3.1, 2.05, -3.9], focal: 40 },                // detalle del termómetro (10-12)
      { pos: [-1.2, 1.45, -1.55], mira: [-1.6, 1.2, -3.15], focal: 40 },                // detalle de la llave (10-12)
      { pos: [1.5, 1.6, -0.3], mira: [1.8, 1.55, -3.45], focal: 26 },                   // detalle de los tubos (13)
      { pos: [-0.6, 1.5, 3.2], mira: [1.6, 1.2, -3.0], focal: 26 },                     // general de la pared (17, 18)
      { a: 'copa_sala', plano: 'detalle', lado: 10, altura: 10, focal: 50 },             // la copa (16)
    ],
  },
};
