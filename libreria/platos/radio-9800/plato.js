// La sala de radio y sonar de la corbeta vecina (planos 5 y 14). Interior pequeño de chapa pintada; se mira de frente (+Z).
import '../piezas/flota.js';
import '../piezas/radio-aparato.js';
import '../piezas/radio-sonar.js';
import '../piezas/radio-microfono.js';
import '../piezas/radio-ojo.js';
import '../piezas/radio-tuberias.js';
import '../piezas/radio-salvavidas.js';
import '../piezas/radio-auriculares.js';

const Z = -1.79; // cara interior de la pared del fondo + 1 cm
const MESA = 0.75;

export default {
  luz: { base: 'interior_frio', sol: { az: 30, el: 50 }, grado: { vineta: 0.26 } },
  sala: {
    ancho: 4.4, fondo: 3.6, alto: 2.6,
    pared: { tipo: 'chapa', color: '#a9c4b0' },
    suelo: { tipo: 'chapa', color: '#a8442f' },
    techo: '#e6ead9',
    zocalo: '#55665c', zocaloAlto: 0.85,
  },
  marcas: {
    vecino: [0, 0, 0.6],
    sonarista: [0.9, 0, 0.5],
    microfono: [-0.42, 0, 0.72],
    sonar: [1.5, 1.31, -1.45],
    ojo: [0.3, 1.9, Z],
  },
  piezas: [
    // pared del fondo: la consola de radio (izquierda) y la de sonar (derecha)
    ['escritorio', { en: [-0.45, 0, -1.4], ancho: 1.5, color: '#6f7d74', patas: '#2c302b' }],
    ['escritorio', { en: [1.3, 0, -1.4], ancho: 1.5, color: '#6f7d74', patas: '#2c302b', cajones: false }],
    ['archivador', { en: [-1.85, 0, -1.48], color: '#5d6b5a' }],
    ['radio_aparato', { en: [-1.85, 1.32, -1.62], ancho: 0.5, alto: 0.4, semilla: 3 }],
    ['radio_aparato', { en: [-1.85, 1.72, -1.62], ancho: 0.46, alto: 0.32, color: '#4f5b6e', semilla: 7 }],
    ['radio_aparato', { en: [-0.75, MESA, -1.75], ancho: 0.72, alto: 0.5, fondo: 0.42, id: 'radio', semilla: 1 }],
    ['radio_aparato', { en: [-0.75, MESA + 0.5, -1.75], ancho: 0.62, alto: 0.36, fondo: 0.38, color: '#6b5e4a', semilla: 5 }],
    ['ordenador', { en: [0.05, MESA, -1.55], pantalla: 'grafica', fondo: '#06261a', acento: '#6dff9c', color: '#3c4740', teclado: false, torre: false, ancho: 0.5, luz: true, colorLuz: '#7dffb0', fuerza: 1.0 }],
    ['radio_sonar', { en: [1.5, MESA, Z], id: 'sonar' }],
    ['radio_aparato', { en: [0.85, MESA, -1.72], ancho: 0.4, alto: 0.55, color: '#4f5b6e', semilla: 9 }],
    ['radio_auriculares', { en: [0.45, MESA + 0.01, -1.25], gira: -20 }],
    ['radio_auriculares', { en: [1.2, MESA + 0.01, -1.15], gira: 15, copa: '#2a2d33' }],
    ['libros', { en: [-0.15, MESA, -1.2], n: 3, semilla: 4 }],
    ['lampara', { tipo: 'mesa', en: [-1.25, MESA, -1.5], color: '#2f6b4f', fuerza: 1.0, alcance: 3 }],
    ['silla_oficina', { en: [1.25, 0, -0.55], color: '#5a3a2a', base: '#2c2e3a', brazos: false }],

    // pared del fondo, arriba
    ['radio_ojo', { en: [0.3, 1.9, Z], id: 'ojo' }],
    ['radio_salvavidas', { en: [1.88, 2.02, Z], radio: 0.27 }],
    ['reloj_pared', { en: [1.1, 2.12, Z], radio: 0.22, marco: '#2c302b', hora: 2.4, anda: true, velocidad: 4 }],
    ['cartel', { tipo: 'pared', en: [-0.7, 2.12, Z], texto: '•••  — — —  •••', ancho: 0.9, altoCartel: 0.22, fondo: '#f2e6c4', colorTexto: '#2c302b' }],
    ['radio_tuberias', { en: [-2.2, 2.48, -1.66], largo: 4.4, baja: 1.0, xBaja: 0.2 }],
    ['lampara', { tipo: 'techo', en: [-0.1, 2.6, 0.1], alto: 0.4, color: '#3d4a44', colorLuz: '#ffdca0', fuerza: 1.8, alcance: 5 }],

    // primer término y lados
    ['radio_microfono', { en: [-0.42, 0, 0.72], alto: 1.36, id: 'microfono' }],
    ['silla', { en: [-1.4, 0, 0.6], gira: 35, color: '#6f7d74' }],
    ['caja', { en: [1.85, 0, 0.6], tam: [0.6, 0.45, 0.45], tipo: 'madera', color: '#7a8a4a' }],
    ['caja', { en: [1.85, 0.45, 0.6], tam: [0.45, 0.32, 0.4], tipo: 'madera', color: '#6b7a40', gira: 12 }],
    ['cubo', { en: [-1.9, 0, 1.1], color: '#c9c3ad', agua: null }],
    ['papelera', { en: [0.55, 0, -0.75], color: '#55665c' }],
    ['radio_aparato', { en: [-1.85, 0, 0.0], gira: 90, ancho: 0.55, alto: 0.6, fondo: 0.4, color: '#4a5550', semilla: 11 }],
    ['estante', { en: [2.19, 1.5, -0.2], gira: -90, ancho: 1.0, semilla: 3 }],
    ['radio_ojo', { en: [-2.19, 1.75, -0.4], gira: 90 }],
  ],
  banco: {
    centro: [0.45, 0, 0],
    figurantes: [[0, 0, 0.6], [0.9, 0, 0.5]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 0, focal: 40 },        // plano 5: medio del vecino
      { a: 'figurante1', plano: 'primer', lado: 0, focal: 50 },       // plano 5: primer del vecino (p71)
      { a: 'figurante2', plano: 'primer', lado: 0, focal: 50 },       // plano 14: primer del sonarista
      { pos: [0.3, 1.45, 3.4], mira: [0.3, 1.2, -1], focal: 28 }, // la sala entera
    ],
  },
};
