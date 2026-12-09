// Plató «abajo»: corte bajo el agua. Superficie del mar a y = 16, arena a y = 0. Dos zonas separadas 60 m en X:
//   vecina (x ≈ -30): barco_vecino (cargas), haz_vecino, sub_vecino debajo y algo por delante, los barriles bajo la popa.
//   heroe  (x ≈ +30): barco_heroe (erizo), haz_heroe clavado en sub_heroe, unos 10 m por delante de la proa.
// Planos 8, 10, 11, 12, 13, 15. Luz por defecto: LUZ_NOCHE (agua profunda azul). Para los planos de atardecer, usa
// `luz: LUZ_ATARDECER` (exportada aquí): una luz por nombre ('noche', 'atardecer') pisa este retoque.
import '../piezas/flota.js';
import '../piezas/abajo-superficie.js';
import '../piezas/abajo-alga.js';
import '../piezas/abajo-burbujas.js';
import '../piezas/abajo-peces.js';
import '../piezas/abajo-luz.js';
import '../piezas/abajo-haz.js';

const AGUA = {
  cielo: { arriba: '#0b4f8f', medio: '#0f5c9e', horizonte: '#1468ab', disco: '#1468ab', tamDisco: 0.5, halo: 0, estrellas: 0 },
  fondo: { tinte: '#2f86c6', bruma: 0.6 },
};

export const LUZ_NOCHE = {
  base: 'noche',
  sol: { az: 25, el: 72, color: [0.55, 0.85, 1.0], fuerza: 1.0, luna: false },
  ambiente: { cielo: [0.3, 0.5, 0.85], suelo: [0.12, 0.22, 0.42] },
  ...AGUA,
  niebla: { color: '#11558f', cerca: 16, lejos: 80 },
  tarjeta: { dir: 0.6, amb: 2.6 }, puntuales: 1,
  grado: { exposicion: 0.96, saturacion: 1.22, contraste: 1.08, vineta: 0.3, resplandor: 1.0 },
};

export const LUZ_ATARDECER = {
  base: 'atardecer',
  sol: { az: 35, el: 62, color: [1.0, 0.78, 0.55], fuerza: 1.05 },
  ambiente: { cielo: [0.34, 0.5, 0.8], suelo: [0.2, 0.22, 0.4] },
  ...AGUA,
  cielo: { arriba: '#0f5a8e', medio: '#17689c', horizonte: '#2675a6', disco: '#1468ab', tamDisco: 0.5, halo: 0, estrellas: 0 },
  niebla: { color: '#1a6496', cerca: 16, lejos: 85 },
  grado: { exposicion: 0.96, saturacion: 1.2, contraste: 1.08, vineta: 0.28, resplandor: 0.9 },
};

const SUP = 16;              // nivel del agua
const XV = -30, XH = 30;     // centros de los barcos

const marcas = {
  barco_vecino: [XV, SUP, 0],
  sub_vecino: [-20, 7, 0],
  barriles: [XV - 7, 10, 0],
  barco_heroe: [XH, SUP, 0],
  sub_heroe: [48, 7.5, 0],
  impacto: [48, 8.2, 0],
};

export default {
  luz: LUZ_NOCHE,
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tierra', color: '#d9c38a' }, y: 0 },
  marcas,
  piezas: [
    // la superficie y sus rayos de luz
    ['abajo_superficie', { en: [5, SUP + 0.02, 10], ancho: 260, fondo: 150, color: '#4fb8e8', brillo: '#3fb0f0', fuerza: 0.3, opacidad: 0.9 }],

    // zona vecina
    ['corbeta', { en: [XV, SUP, 0], id: 'barco_vecino', cargas: true, numero: 'K-17', color: '#9aa8bc', franja: '#2456c8' }],
    ['abajo_haz', { en: [XV + 7.3, SUP - 1.0, 0], id: 'haz_vecino', largo: 14, radio: 4, inclina: -12, opacidad: 0.5 }],
    ['submarino', { en: marcas.sub_vecino, id: 'sub_vecino' }],
    ['abajo_luz', { en: [XV + 16, 12.5, 3], color: '#6ff2ff', fuerza: 2.2, alcance: 14 }],

    // zona heroe
    ['corbeta', { en: [XH, SUP, 0], id: 'barco_heroe', erizo: true, numero: 'K-24', color: '#9aa8bc', franja: '#f2a516' }],
    ['abajo_haz', { en: [XH + 7.3, SUP - 1.0, 0], id: 'haz_heroe', largo: 16, radio: 4, inclina: -35 }],
    ['submarino', { en: marcas.sub_heroe, id: 'sub_heroe' }],
    ['abajo_luz', { en: [44, 10, 3], color: '#6ff2ff', fuerza: 2.4, alcance: 14 }],

    // fondo: cresta de rocas grandes, bosque de algas, banco de peces
    ['roca', { dispersa: { n: 14, zona: [-60, -42, 75, -24], semilla: 4, escala: [5, 10], gira: true }, color: '#5f6f9a', musgo: true }],
    ['abajo_alga', { dispersa: { n: 22, zona: [-58, -22, 72, -8], semilla: 7, escala: [0.8, 1.5], separa: 3 }, alto: 7 }],
    ['abajo_alga', { dispersa: { n: 6, zona: [-55, -8, 70, -3], semilla: 12, escala: [0.7, 1.1], separa: 8, libre: [[-20, 0, 6], [48, 0, 7]] }, alto: 5, color: '#2f9f6a', hoja: '#5ccf7d' }],
    ['juncos', { dispersa: { n: 26, zona: [-58, -14, 72, 3], semilla: 3, escala: [1.2, 2.2], separa: 2.5 }, color: '#3fae55' }],
    ['roca', { dispersa: { n: 12, zona: [-58, -12, 72, 2], semilla: 9, escala: [1.2, 2.8], gira: true }, color: '#7a86b0', musgo: true }],
    ['abajo_peces', { en: [-40, 5, -6], n: 10, semilla: 2, color: '#ffe14a', aleta: '#ff6f91' }],
    ['abajo_peces', { en: [-8, 11, -10], n: 8, semilla: 5, color: '#ff8fc8', aleta: '#ffe14a' }],
    ['abajo_peces', { en: [36, 4, -7], n: 10, semilla: 8, color: '#b7ff5a', aleta: '#ff5d73' }],
    ['abajo_peces', { en: [60, 12, -12], n: 7, semilla: 11, color: '#ffe14a', aleta: '#ff6f91' }],
    ['abajo_burbujas', { en: [-27, 0.2, -4], alto: 14, semilla: 1 }],
    ['abajo_burbujas', { en: [-12, 0.2, -6], alto: 14, semilla: 2 }],
    ['abajo_burbujas', { en: [22, 0.2, -5], alto: 14, semilla: 3 }],
    ['abajo_burbujas', { en: [55, 0.2, -4], alto: 14, semilla: 4 }],
    // en la arena: barriles hundidos y una caja (algo de la guerra en el fondo)
    ['barril', { en: [-36, 0.02, -5], gira: [90, 20, 0], color: '#3a4256', aros: '#f2c230' }],
    ['barril', { en: [-6, 0.02, -7], color: '#3a4256', aros: '#f2c230' }],
    ['caja', { en: [26, 0.02, -6], tam: 1.1, gira: 25 }],

    // primer término: rocas y juncos bajos (quedan bajo los subtítulos)
    ['roca', { en: [-25, 0, 7], tam: 2.2, semilla: 2, color: '#8792bc', musgo: true }],
    ['roca', { en: [-15, 0, 8], tam: 1.4, semilla: 5, color: '#8792bc' }],
    ['roca', { en: [37, 0, 7], tam: 2.4, semilla: 6, color: '#8792bc', musgo: true }],
    ['roca', { en: [50, 0, 8], tam: 1.5, semilla: 8, color: '#8792bc' }],
    ['juncos', { en: [-23, 0, 8], escala: 1.8, color: '#4fc160' }],
    ['juncos', { en: [40, 0, 8.5], escala: 1.8, color: '#4fc160' }],
    ['abajo_alga', { en: [-34, 0, 6], alto: 6, semilla: 4 }],
    ['abajo_alga', { en: [56, 0, 6], alto: 6.5, semilla: 9 }],
  ],
  banco: {
    centro: [0, 0, 0],
    figurantes: [[-26, 0.02, 5.5], [43, 0.02, 5.5]],
    camaras: [
      // 10/11: costado de la zona vecina, casco arriba, submarino abajo
      { pos: [-23, 9.5, 24], mira: [-23, 9.5, 0], focal: 35 },
      // 15/8: costado de la zona heroe, el haz clavado en el submarino
      { pos: [42, 9.5, 25], mira: [42, 9.5, 0], focal: 35 },
      // 12: medio sobre sub_vecino
      { a: 'sub_vecino', alto: 15, lado: 0, altura: 4, focal: 40 },
      // 13: conjunto sobre los barriles (bajo la popa del vecino)
      { pos: [-33, 10, 20], mira: [-33, 11, 0], focal: 35 },
    ],
  },
};
