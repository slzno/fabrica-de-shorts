// Congreso: auditorio de médicos. Tarima al fondo (−Z) con atril y pancarta; público en gradas de espaldas hacia +Z;
// podio a la derecha de la tarima con el vaso de caldo y su medalla.
import '../piezas/bacteria.js';

const MADERA = '#9a5a30';

export default {
  luz: { base: 'interior_calido', sol: { az: 35, el: 38 }, grado: { vineta: 0.24 } },
  sala: {
    ancho: 12, fondo: 10, alto: 5,
    pared: { tipo: 'tablones', color: '#a8643a' },
    pared_fondo: '#6e1f33',
    suelo: { tipo: 'tablones', color: '#7a4a2c' },
    techo: '#3a2230',
    zocalo: '#4a2a1c', zocaloAlto: 1.0,
  },
  marcas: {
    atril: [0, 0.5, -3.2],          // Nico de pie tras el atril
    gran: [-1.9, 0.5, -3.0],         // el Gran Doctor en la tarima, a la izquierda del atril
    podio: [4.4, 0, -1.2],           // el podio (el 1 arriba a 0,9 m)
    podio_1: [4.4, 0.9, -1.2],       // encima del escalón 1 (donde está el vaso)
    podio_3: [5.3, 0.4, -1.2],       // encima del escalón 3 (el Gran Doctor en el plano 18)
    nico_podio: [3.35, 0, -0.45],    // Nico junto al podio
    tobias_podio: [2.55, 0, -0.6],   // Tobías junto al podio
    publico: [0, 0, 2.2],            // centro de las gradas (pasillo central)
  },
  piezas: [
    // --- la tarima y lo que hay en ella ---
    ['tarima', { en: [0, 0, -3.6], ancho: 7.6, fondo: 2.8, alto: 0.5, color: '#c08a55', faldon: '#b3202c', id: 'tarima' }],
    ['atril', { en: [0, 0.5, -2.75], texto: 'CONGRESO', color: '#7a4a2a', id: 'atril' }],
    ['pancarta', { en: [0, 0.5, -4.75], ancho: 5.4, alto: 3.3, texto: 'CONGRESO DE MEDICINA', fondo: '#1d3f8f', colorTexto: '#ffd23f', id: 'pancarta' }],
    ['mesa_simple', { en: [2.4, 0.5, -4.1], ancho: 1.8, fondo: 0.7, mantel: '#1d3f8f' }],
    ['jarra', { en: [2.0, 1.25, -4.1], tipo: 'jarra', color: '#e9e2cf' }],
    ['jarra', { en: [2.8, 1.25, -4.1], tipo: 'copa' }],
    ['silla', { en: [2.4, 0.5, -4.65], color: '#7a2a2a', cojin: '#b3202c' }],
    ['maceta', { en: [-3.4, 0.5, -2.55], alto: 1.3, semilla: 2 }],
    ['jarron', { en: [-1.0, 0.5, -2.45], color: '#1d3f8f', alto: 0.45 }],
    ['candelabro', { en: [-3.2, 0.5, -4.5], luz: false }],

    // --- telón y paredes ---
    ['cortina', { en: [-4.9, 0, -4.98], ancho: 2.3, alto: 4.9, color: '#c0222e' }],
    ['cortina', { en: [4.9, 0, -4.98], ancho: 2.3, alto: 4.9, color: '#c0222e' }],
    ['cortina', { en: [-3.25, 0, -4.98], ancho: 1.2, alto: 4.9, color: '#a51c28' }],
    ['cortina', { en: [3.25, 0, -4.98], ancho: 1.2, alto: 4.9, color: '#a51c28' }],
    ['reloj_pared', { en: [0, 4.4, -4.99], radio: 0.32, hora: 11.5, anda: false }],
    ['estandarte', { en: [-5.99, 4.3, -2.6], gira: 90, ancho: 1.0, alto: 2.2, color: '#1d3f8f', color2: '#ffffff', emblema: 'cruz' }],
    ['estandarte', { en: [5.99, 4.3, -2.6], gira: -90, ancho: 1.0, alto: 2.2, color: '#1d3f8f', color2: '#ffffff', emblema: 'cruz' }],
    ['cuadro', { en: [-5.99, 2.3, 0.2], gira: 90, ancho: 0.9, alto: 1.1, tipo: 'retrato', semilla: 3 }],
    ['cuadro', { en: [-5.99, 2.3, 2.4], gira: 90, ancho: 0.9, alto: 1.1, tipo: 'retrato', semilla: 7 }],
    ['cuadro', { en: [5.99, 2.6, 1.6], gira: -90, ancho: 0.9, alto: 1.1, tipo: 'retrato', semilla: 5 }],
    ['cuadro', { en: [5.99, 2.6, 3.6], gira: -90, ancho: 0.9, alto: 1.1, tipo: 'retrato', semilla: 9 }],

    // --- focos ---
    ['lampara', { en: [-2.4, 5, -3.1], tipo: 'techo', alto: 1.1, color: '#2b2b38', fuerza: 2.0, alcance: 7 }],
    ['lampara', { en: [0, 5, -2.9], tipo: 'techo', alto: 1.1, color: '#2b2b38', fuerza: 2.4, alcance: 7 }],
    ['lampara', { en: [2.4, 5, -3.1], tipo: 'techo', alto: 1.1, color: '#2b2b38', fuerza: 2.0, alcance: 7 }],
    ['lampara', { en: [4.4, 5, -1.2], tipo: 'techo', alto: 1.4, color: '#2b2b38', fuerza: 2.2, alcance: 6, colorLuz: '#ffe6a8' }],
    ['lampara', { en: [-5.4, 0, 4.4], tipo: 'pie', color: '#c9962f', fuerza: 1.2, alcance: 4 }],

    // --- la zona del podio ---
    ['alfombra', { en: [0, 0.012, -1.0], ancho: 10.6, largo: 2.2, color: '#b3202c', borde: '#f2c230', motivo: '#7b1a2c' }],
    ['podio', { en: [4.4, 0.02, -1.2], color: '#f1ead8', colorNumero: '#2b3558', id: 'podio' }],
    ['vaso_caldo', { en: [4.4, 0.92, -1.2], escala: 2.5, medalla: true, id: 'vaso_podio' }],
    ['maceta', { en: [5.6, 0, -0.2], alto: 1.2, semilla: 4 }],
    ['maceta', { en: [-5.4, 0, -1.4], alto: 1.4, semilla: 6 }],

    // --- las gradas (suben hacia +Z) ---
    ['escalera', { en: [0, 0, 1.2], gira: 180, ancho: 9.6, peldanos: 3, huella: 1.0, contrahuella: 0.35, color: '#8a2a35' }],
    ['escalera', { en: [0, 0, 4.2], gira: 180, ancho: 9.6, peldanos: 1, huella: 0.8, contrahuella: 1.05, color: '#8a2a35' }],
    ['banco_madera', { en: [-5.2, 0, 1.6], gira: 90, largo: 1.6 }],
  ],
  multitudes: {
    // dos bloques de gradas con un pasillo central de 1,4 m (por él se ve el atril desde detrás del público)
    publico: {
      tipo: 'formacion', en: [-2.8, 0, 2.2], filas: 4, columnas: 5, separa: [0.85, -1.0], escalon: 0.35,
      accion: 'vitorea', espaldas: true, variantes: 7, semilla: 11, desorden: 0.08,
      base: { ropa: { color: '#f4f4f4' }, pelo: 'corto', variantes: { pelos: ['corto', 'calvo', 'rizado', 'coleta', 'largo'], colores: ['#f4f4f4', '#eef3f8', '#f8f4ec'] } },
    },
    publico_der: {
      tipo: 'formacion', en: [2.8, 0, 2.2], filas: 4, columnas: 5, separa: [0.85, -1.0], escalon: 0.35,
      accion: 'vitorea', espaldas: true, variantes: 7, semilla: 23, desorden: 0.08,
      base: { ropa: { color: '#f4f4f4' }, pelo: 'rizado', variantes: { pelos: ['corto', 'calvo', 'tupe', 'coleta', 'flequillo'], colores: ['#f4f4f4', '#eef3f8', '#f8f4ec'] } },
    },
  },
  banco: {
    centro: [0, 1, -2],
    amplitud: 14,
    figurantes: [[0, 0.5, -3.2], [-1.9, 0.5, -3.0]],
    camaras: [
      { pos: [0.3, 3.0, 4.7], mira: [0, 1.5, -3.0], focal: 26 },                // plano 7: general desde detrás del público
      { pos: [0, 2.45, 4.6], mira: [0, 1.45, -3.0], focal: 50 },              // plano 9: Nico en el atril, cabezas delante
      { pos: [4.4, 1.55, 0.4], mira: [4.4, 1.2, -1.2], focal: 40 },           // plano 18: detalle del vaso con la medalla
      { pos: [1.2, 3.5, 4.7], mira: [3.2, 1.1, -1.3], focal: 24 },            // plano 18: revela el auditorio y el podio
    ],
  },
};
