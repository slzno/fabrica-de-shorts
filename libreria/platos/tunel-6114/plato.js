// El túnel de mina que el ejército de fuera cava bajo la muralla. Va a lo largo de Z: el frente de excavación (id `pared`)
// en z = -2 y la boca hacia la cámara en z = 14. Detrás de la pared, la contramina de los defensores (z = -2 a -6) con el
// brasero y el fuelle (id `fuelle2`). Para «romper» la pared: piezas.pared.visible = false.
import '../piezas/tinaja.js';
import '../piezas/zanja-utiles.js';
import '../piezas/tunel-galeria.js';

const marcas = {
  cavador1: [-0.7, 0, 0.2],
  cavador2: [0.7, 0, 0.6],
  cavador3: [0, 0, 1.8],
  boquete: [0, 1, -2],
  sargento: [0.6, 0, -3.6],
  fondo_tunel: [0, 1.1, 12],
};

// cámaras de los planos 15, 17 y 18 (y una general con la pared rota)
const camaras = [
  { pos: [0.35, 1.35, 3.3], mira: [-0.1, 1.15, -0.6], focal: 28 },                 // 15: primer de los picos
  { pos: [0.2, 1.55, 13.4], mira: [0, 1.15, 1], focal: 26 },                      // 15: al final del retroceso
  { pos: [0.5, 1.2, 5.2], mira: [0, 1.0, 0.6], focal: 30 },                       // 17: entero de los cavadores
  { pos: [-0.1, 0.75, 0.9], mira: [0.3, 1.35, -3.6], focal: 28 },                 // 18: contrapicado del sargento (pared rota)
  { pos: [0.3, 1.6, 5.5], mira: [0.2, 1.0, -3.2], focal: 26 },                    // 18: los cavadores y la contramina detrás
];
const rota = [false, false, false, true, true];

export default {
  luz: { base: 'interior_calido', sol: { az: 30, el: 70, fuerza: 0.45 }, ambiente: { cielo: [0.5, 0.36, 0.36], suelo: [0.3, 0.2, 0.3] }, grado: { vineta: 0.32, contraste: 1.1 } },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tierra', color: '#8f5634' }, y: 0 },
  marcas,
  piezas: [
    // la galería y su entibado
    ['tunel_galeria', { desde: -2, hasta: 14.5, id: 'galeria' }],
    ['tunel_marco', { fila: { desde: [0, 0, -1.2], hasta: [0, 0, 12.8], n: 8 } }],
    // el frente que se rompe
    ['tunel_pared', { en: [0, 0, -2.15], id: 'pared' }],
    // antorchas en los postes (6 luces)
    ['antorcha', { escala: 0.85, en: [-1.07, 1.1, 0.8], gira: 90, fuerza: 2.4, alcance: 6 }],
    ['antorcha', { escala: 0.85, en: [1.07, 1.1, 2.8], gira: -90, fuerza: 2.2, alcance: 6 }],
    ['antorcha', { escala: 0.85, en: [-1.07, 1.1, 4.8], gira: 90, fuerza: 2.2, alcance: 6 }],
    ['antorcha', { escala: 0.85, en: [1.07, 1.1, 6.8], gira: -90, fuerza: 2.2, alcance: 6 }],
    ['antorcha', { escala: 0.85, en: [-1.07, 1.1, 8.8], gira: 90, fuerza: 2.2, alcance: 6 }],
    ['antorcha', { escala: 0.85, en: [1.07, 1.1, 10.8], gira: -90, fuerza: 2.2, alcance: 6 }],
    // junto al frente: herramientas, tierra arrancada, cestos
    ['tunel_monton', { en: [-0.95, 0.01, -1.55], radio: 0.5, alto: 0.4, semilla: 2 }],
    ['tunel_monton', { en: [0.95, 0.01, -1.6], radio: 0.45, alto: 0.35, semilla: 5 }],
    ['tunel_cesto', { en: [-0.95, 0, 1.4] }],
    ['tunel_cesto', { en: [1.0, 0, 2.2], radio: 0.26, alto: 0.45 }],
    ['zanja-herramienta', { en: [1.15, 0, 1.2], tipo: 'pala', inclina: -14, gira: 90 }],
    ['zanja-herramienta', { en: [-1.15, 0, 3.4], tipo: 'pico', inclina: 14, gira: -90 }],
    ['zanja-herramienta', { en: [-1.15, 0, 3.8], tipo: 'pala', inclina: 16, gira: -90 }],
    ['cubo', { en: [0.35, 0, 3.2], agua: null, color: '#8a6a45' }],
    ['tunel_monton', { en: [0.2, 0.01, 3.9], radio: 0.35, alto: 0.2, semilla: 8 }],
    // la carretilla y sacos a media galería
    ['carretilla_oro', { en: [0.65, 0, 5.6], gira: -100, oro: false, color: '#8a5a32', id: 'carretilla' }],
    ['tunel_monton', { en: [0.6, 0.42, 5.55], radio: 0.32, alto: 0.25, semilla: 3 }],
    ['saco', { en: [-0.85, 0, 5.4], color: '#c9ab78' }],
    ['saco', { en: [-0.95, 0, 6.0], color: '#b99a68', tumbado: true }],
    ['tunel_cesto', { en: [-0.9, 0, 7.6] }],
    ['tunel_cesto', { en: [-0.75, 0, 8.1], radio: 0.25, alto: 0.42 }],
    ['zanja-tablas', { en: [0.8, 0, 9.0], largo: 1.8, n: 4, gira: 88 }],
    ['barril', { en: [-0.85, 0, 10.4], alto: 0.8, radio: 0.3 }],
    ['caja', { en: [0.85, 0, 10.9], tam: 0.6 }],
    ['tunel_monton', { en: [0.85, 0.01, 12.4], radio: 0.5, alto: 0.35, semilla: 9 }],
    ['roca', { dispersa: { n: 9, zona: [-1.0, -1.2, 1.0, 13.5], semilla: 4, escala: [0.12, 0.22], libre: [[-0.7, 0.2, 0.5], [0.7, 0.6, 0.5], [0, 1.8, 0.5], [0.5, 5.6, 0.8]], separa: 0.6 } }],
    // la contramina, detrás de la pared
    ['tunel_camara', { en: [0, 0, -2.0] }],
    ['brasero', { en: [-1.0, 0, -4.4], fuerza: 2.4, alcance: 6, id: 'brasero' }],
    ['tinaja_fuelle', { en: [-0.25, 0, -3.25], gira: -90, id: 'fuelle2' }],
    ['fardo', { en: [-1.2, 0, -3.0], n: 3, color: '#a7b05a', semilla: 2 }],
    ['barril', { en: [1.3, 0, -5.0], alto: 0.9, radio: 0.32 }],
    ['zanja-herramienta', { en: [1.55, 0, -3.0], tipo: 'pala', inclina: -14, gira: 90 }],
    ['antorcha', { en: [1.2, 1.05, -5.78], fuerza: 1.6, alcance: 5 }],
  ],
  banco: {
    centro: [0, 0, 1],
    figurantes: [[-0.7, 0, 0.2], [0.6, 0, -3.6]],
    camaras,
    // con la pared rota en las dos últimas cámaras
    corto: {
      planos: camaras.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0,
        actores: {
          figurante1: { en: [-0.7, 0, 0.2], mira: 'der', pose: 'jarras', expresion: 'neutro' },
          figurante2: { en: [0.6, 0, -3.6], mira: 'izq', pose: 'saludar', expresion: 'contento' },
        },
        alFotograma: rota[i] ? (t, { piezas }) => { piezas.pared.visible = false; } : undefined,
      })),
    },
  },
};
