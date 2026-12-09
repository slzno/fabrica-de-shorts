// Plató «cabina»: dentro de la Gemini 4 (junio de 1965). Sala estrecha de 3,4 × 3 × 2,4; la pared del fondo (cara interior
// en z = -1,5) tiene la ventana; fuera, en el espacio negro-azul, la etapa vacía del cohete (`etapa_fuera`).
// Planos 6 y 9.
import '../piezas/espacio.js';
import '../piezas/cabina-panel.js';

const VX = 0.3, VY = 1.2, VAN = 1.3, VAL = 0.85;   // hueco de la ventana (centro x, base, ancho, alto)
const ZM = -1.625;                                 // eje del muro del fondo

export default {
  luz: {
    base: 'interior_frio',
    cielo: { arriba: '#02030f', medio: '#050a24', horizonte: '#0b1440', tamDisco: 0.001, halo: 0, estrellas: 1 },
    niebla: { color: '#0b1236', cerca: 60, lejos: 400 },
    sol: { az: 35, el: 40, color: [0.62, 0.74, 1.0], fuerza: 0.5 },
    grado: { vineta: 0.34, contraste: 1.1 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 3.4, fondo: 3, alto: 2.4,
    pared: { tipo: 'chapa', color: '#55627f' }, pared_fondo: { tipo: 'chapa', color: '#4a5878' },
    suelo: { tipo: 'chapa', color: '#30364a' }, techo: '#2c3550',
    zocalo: '#22283a', zocaloAlto: 0.12,
    huecos: [{ pared: 'fondo', x: VX, y: VY, ancho: VAN, alto: VAL }],
  },
  marcas: {
    piloto: [-0.5, 0, -0.25],
    ventana: [VX, VY + VAL / 2, -1.5],
  },
  piezas: [
    // fuera: la etapa vacía, flotando a ~12 m tras la ventana
    ['espacio-nave', { id: 'etapa_fuera', tipo: 'etapa', en: [2.3, 3.0, -14.5], gira: [15, 55, 20] }],

    // la ventana (marco grueso, sin cruz ni cortinas) y su contorno de goma
    ['ventana', { id: 'ventana_marco', en: [VX, VY, ZM], ancho: VAN, alto: VAL, marco: '#7b88a8', cruz: false, cristal: false, alfeizar: false, grosor: 0.3 }],

    // el panel de mandos bajo la ventana
    ['cabina-panel', { id: 'panel', en: [0, 0, -1.19] }],
    ['monitor_pared', { en: [-1.05, 1.32, -1.49], ancho: 0.62, alto: 0.4, pantalla: 'texto', texto: 'ORBIT', acento: '#3dff8a', fondo: '#071226', sube: false }],
    ['monitor_pared', { en: [-1.05, 1.82, -1.49], ancho: 0.62, alto: 0.34, pantalla: 'grafica', acento: '#4dc8ff', fondo: '#071226' }],
    ['reloj_pared', { en: [1.3, 1.95, -1.49], radio: 0.17, hora: 2.3, velocidad: 30, color: '#f4f2ea', marco: '#1b1f2e' }],
    ['cartel', { tipo: 'pared', texto: 'GEMINI IV', en: [VX, 2.22, -1.49], ancho: 0.8, altoCartel: 0.16, fondo: '#1b1f2e', colorTexto: '#f4f2ea' }],
    ['camara_seguridad', { en: [1.3, 1.55, -1.49], inclinacion: 10 }],

    // techo
    ['cabina-techo', { en: [-0.2, 2.4, -0.6] }],
    ['cabina-tubos', { en: [0, 0, 0] }],

    // pared izquierda: bancos de equipo
    ['rack', { en: [-1.36, 0, -0.55], gira: 90, alto: 1.5, ancho: 0.55, fondo: 0.6, unidades: 6, colorLuz: '#3dff8a', color2: '#ffd23f', semilla: 3 }],
    ['rack', { en: [-1.4, 0, 0.55], gira: 90, alto: 1.0, ancho: 0.7, fondo: 0.5, unidades: 4, colorLuz: '#4dc8ff', color2: '#ff3b3b', semilla: 8 }],
    ['caja', { en: [-1.45, 1.55, 0.2], tam: [0.4, 0.3, 0.45], tipo: 'carton', color: '#c9ced8' }],
    ['cartel', { tipo: 'pared', texto: 'O₂', en: [-1.69, 1.95, -0.6], gira: 90, ancho: 0.3, altoCartel: 0.14, fondo: '#2456c8', colorTexto: '#ffffff' }],

    // pared derecha: equipo, luz roja de aviso y el asiento vacío del compañero
    ['rack', { en: [1.38, 0, -0.75], gira: -90, alto: 1.3, ancho: 0.6, fondo: 0.55, unidades: 5, colorLuz: '#ff8a3d', color2: '#4dc8ff', semilla: 5 }],
    ['cabina-asiento', { en: [1.05, 0, 0.55], gira: -15 }],
    ['cartel', { tipo: 'pared', texto: 'CABIN PRESS', en: [1.69, 2.0, -0.2], gira: -90, ancho: 0.5, altoCartel: 0.12, fondo: '#f2c230', colorTexto: '#1b1f2e' }],
    ['lampara', { tipo: 'techo', en: [1.3, 2.4, 0.2], alto: 0.12, color: '#2a2f40', colorLuz: '#ff4a4a', fuerza: 1.1, alcance: 2.6 }],

    // suelo: bolsas y cajitas de material (primer término)
    ['caja', { en: [-0.35, 0.01, 0.9], tam: [0.35, 0.22, 0.28], tipo: 'carton', color: '#dfe4ee' }],
    ['maletin', { en: [0.45, 0.01, 1.0], color: '#3b4256', gira: 20 }],
  ],
  banco: {
    centro: [0, 1.2, -0.8],
    amplitud: 4,
    figurantes: [[-0.5, 0, -0.25], [1.05, 0, 0.75]],
    camaras: [
      // plano 6: general de la cabina (abre el plano)
      { pos: [0.15, 1.4, 2.4], mira: [0, 1.15, -1.2], focal: 23 },
      // plano 6 y 9: primer del piloto, la ventana tras su hombro (a la derecha de la pantalla)
      { pos: [-0.4, 1.62, 1.25], mira: [-0.2, 1.3, -0.25], focal: 38 },
      // plano 9: ráfaga a la ventana, la etapa al fondo
      { pos: [0.05, 1.5, 0.6], mira: [0.5, 1.75, -1.5], focal: 30 },
    ],
  },
};
