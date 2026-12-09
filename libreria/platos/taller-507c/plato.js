// Plató «taller»: el patio de obras del pueblo, partido en dos. A la izquierda (x < 0) el del maestro cantero (sillares,
// carretilla, cubo de argamasa, yunque); a la derecha (x > 0) el del carpintero (tablones, vigas, cajas, tocón con hacha,
// tejadillo a medio hacer). Fondo: valla y casas. Planos 4 (americano contrapicado del maestro) y 5 (entero/medio del chico).
import '../piezas/taller-obra.js';

export default {
  luz: { base: 'dia', sol: { az: 55, el: 30 } },
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'tierra', color: '#c9a46a' } },
  fondos: [
    { tipo: 'colinas', distancia: 220, alto: 40, base: -3, color: '#6fae4a' },
    { tipo: 'pueblo', distancia: 70, alto: 14, base: -1, semilla: 3 },
  ],
  marcas: {
    maestro: [-2.2, 0, 0],
    chico: [2.2, 0, 0],
    sillares: [-3.4, 0, -2.2],
    tejadillo: [3.4, 0, -2.6],
  },
  piezas: [
    // ── fondo: casas, árboles y la valla del patio
    ['casa', { en: [-9.5, 0, -12], semilla: 2, tejado: '#bf4a38', color: '#f2e4c6' }],
    ['casa', { en: [-3.5, 0, -13], semilla: 4, pisos: 2, tejado: '#d06a2a', color: '#f6d9a8' }],
    ['casa', { en: [2.8, 0, -12.5], semilla: 6, tejado: '#a83a4a', color: '#efe0c8' }],
    ['casa', { en: [9, 0, -13], semilla: 8, pisos: 2, tejado: '#bf4a38', color: '#f2cfa0' }],
    ['arbol', { en: [-6.4, 0, -9], alto: 6, semilla: 3 }],
    ['arbol', { en: [6.2, 0, -9.5], alto: 5.5, semilla: 5 }],
    ['arbol', { en: [0.2, 0, -10], alto: 6.5, semilla: 7, tipo: 'pino', color: '#3f8f3a' }],
    ['valla', { fila: { desde: [-10, 0, -6], hasta: [10, 0, -6], n: 6 }, largo: 4, alto: 1.4, tipo: 'madera', color: '#8a5a33' }],
    ['arbusto', { en: [-7.5, 0, -6.8], semilla: 2, flores: '#ff5d73' }],
    ['arbusto', { en: [7.8, 0, -6.8], semilla: 4, flores: '#ffd23f' }],

    // ── el lado del cantero (x < 0)
    ['taller_sillares', { en: [-3.4, 0, -2.2], capas: 4, semilla: 1, color: '#b9aa8e', id: 'sillares' }],
    ['taller_sillares', { en: [-0.9, 0, -3.4], capas: 2, semilla: 4, color: '#d4c9b2' }],
    ['taller_sillares', { en: [-6.2, 0, -1.6], capas: 3, semilla: 7, color: '#bdb3a0' }],
    ['carretilla_oro', { en: [-4.4, 0, 0.6], gira: 25, oro: false, color: '#c0392b', id: 'carretilla' }],
    ['cubo', { en: [-2.85, 0, 0.7], alto: 0.4, color: '#8a8fa0', agua: '#e3ddd0', id: 'argamasa' }],
    ['yunque', { en: [-1.5, 0, -0.3], id: 'yunque' }],
    ['taller_sillares', { en: [-3.3, 0, 2.0], capas: 1, semilla: 9, color: '#c4b69a' }],
    ['taller_cascotes', { en: [-2.0, 0, 1.6], semilla: 2 }],
    ['taller_cascotes', { en: [-4.0, 0, -0.6], semilla: 5, n: 7 }],
    ['saco', { en: [-1.4, 0, -1.4], color: '#d9c49a' }],
    ['saco', { en: [-1.0, 0, -1.7], tumbado: true, color: '#cfb98c', gira: 30 }],
    ['roca', { en: [-1.5, 0, 2.0], tam: 0.45, color: '#b5ad9c', semilla: 3 }],
    ['roca', { en: [-5.4, 0, 2.4], tam: 0.55, color: '#a9a294', semilla: 5 }],
    ['roca', { en: [-2.7, 0, 2.6], tam: 0.3, color: '#c2baa8', semilla: 9 }],
    ['escalera_mano', { en: [-5.2, 0, -4.9], alto: 2.6, inclina: 12 }],
    ['barril', { en: [-7.6, 0, -3.5], color: '#9a6535' }],

    // ── el lado del carpintero (x > 0)
    ['taller_tejadillo', { en: [3.6, 0, -2.8], id: 'tejadillo' }],
    ['taller_tablones', { en: [3.5, 0, -0.7], gira: -6, capas: 5, id: 'tablones' }],
    ['taller_vigas', { en: [1.4, 0, -4.4], largo: 3.6 }],
    ['taller_caballete', { en: [3.35, 0, 1.3], gira: 6, id: 'caballete' }],
    ['taller_caballete', { en: [3.6, 0, -2.9], gira: 8 }],
    ['taller_recortes', { en: [2.2, 0, 1.2], semilla: 1, radio: 1.1, n: 12 }],
    ['taller_tablones', { en: [7.0, 0, -0.8], gira: -15, capas: 3, apoyados: false, semilla: 3 }],
    ['caja', { en: [1.0, 0, -1.2], tam: 0.7, id: 'caja' }],
    ['caja', { en: [1.05, 0.7, -1.2], tam: 0.5, gira: 15 }],
    ['caja', { en: [6.6, 0, -3.4], tam: 0.8 }],
    ['tocon', { en: [1.35, 0, 0.9], hacha: true, id: 'tocon' }],
    ['tronco', { en: [5.4, 0, 2.0], largo: 1.8, gira: 15 }],
    ['escalera_mano', { en: [5.7, 0, -4.9], alto: 2.8, inclina: 12 }],
    ['barril', { en: [7.2, 0, -1.6], color: '#a9703c' }],

    // ── primer término y bordes
    ['hierba', { en: [-0.4, 0.01, 2.8], semilla: 2 }],
    ['hierba', { en: [1.4, 0.01, 2.9], semilla: 5 }],
    ['hierba', { en: [-6.8, 0.01, 1.8], semilla: 8 }],
    ['flores', { en: [8.2, 0, 0.6], semilla: 3 }],
  ],
  banco: {
    centro: [0, 0, -1.5],
    amplitud: 12,
    figurantes: [[-2.2, 0, 0], [2.2, 0, 0]],
    camaras: [
      { a: 'figurante1', plano: 'americano', altura: -10, focal: 35 },          // plano 4: el maestro con sus piedras
      { a: 'figurante2', plano: 'entero', focal: 35 },                          // plano 5: el chico entre sus maderas
      { a: 'figurante2', plano: 'medio', focal: 40 },                           // plano 5: ráfaga a medio
      { a: [0, 1.6, -1.5], alto: 12, apunta: 0, lado: 0, altura: 6, focal: 28 }, // general (para el barrido)
    ],
  },
};
