// El espacio, 1965. Tres zonas:
//   principal (origen): la Tierra grande abajo (radio 150, su punto más alto en y = −12), las cuatro naves, la Luna lejos.
//   maqueta (x = 200): Tierra pequeña con dos aros de órbita y una navecita.
//   luna (x = −200): suelo de la Luna (se pisa en y = 0) con rocas, y la Tierra en el cielo.
// Luz: `luzNoche` (la del plató) y `luzAmanecer` (planos 16-17: el sol asoma por el borde de la Tierra). Se exportan para
// usarlas en los planos: luz: { de: luzNoche, a: luzAmanecer, desde: 'p177', hasta: 'p186' }.
import '../piezas/espacio.js';
import { Pieza } from '../motor/src/motor.js';

const espacio = {
  arriba: '#02030c', medio: '#060a26', horizonte: '#13205a', estrellas: 1,
};
export const luzNoche = {
  base: 'noche',
  sol: { az: 100, el: 22, color: [1.0, 0.95, 0.86], fuerza: 1.75, luna: false },
  ambiente: { cielo: [0.16, 0.2, 0.42], suelo: [0.08, 0.08, 0.2] },
  cielo: { ...espacio, disco: '#fffbe8', tamDisco: 1.6, halo: 0.12 },
  niebla: { color: '#060a26', cerca: 4000, lejos: 6000 },
  tarjeta: { dir: 0.6, amb: 2.2 },
  grado: { exposicion: 1.0, saturacion: 1.22, contraste: 1.12, vineta: 0.3, resplandor: 0.9 },
};
export const luzAmanecer = {
  base: 'amanecer',
  sol: { az: 168, el: -15, color: [1.0, 0.78, 0.55], fuerza: 1.9, luna: false },
  ambiente: { cielo: [0.22, 0.22, 0.44], suelo: [0.16, 0.12, 0.24] },
  cielo: { arriba: '#03040f', medio: '#0c0d36', horizonte: '#5a2a5e', disco: '#fff4d6', tamDisco: 2.8, halo: 1.8, estrellas: 0.7 },
  niebla: { color: '#141546', cerca: 4000, lejos: 6000 },
  tarjeta: { dir: 0.6, amb: 2.0 },
  grado: { exposicion: 1.02, saturacion: 1.2, contraste: 1.1, vineta: 0.28, resplandor: 1.1 },
};

// Estrellas gordas (las del cielo son finas): puntos que brillan repartidos en una cáscara lejana, sin las de debajo
// del horizonte de la Tierra.
function estrellas(o) {
  const p = new Pieza('orbita-estrellas');
  const cols = ['#ffffff', '#fff3c4', '#cfe0ff', '#ffd9a8', '#e6d8ff'];
  let s = o.semilla || 7;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < o.n; i++) {
    const az = rnd() * Math.PI * 2, el = -0.15 + rnd() * 1.6, r = o.radio;
    const x = Math.cos(el) * Math.sin(az) * r, y = Math.sin(el) * r, z = Math.cos(el) * Math.cos(az) * r;
    const c = cols[i % cols.length];
    p.esfera({ radio: o.tam * (0.5 + rnd()), en: [x, y, z], emite: c, color: c, fuerza: 1.4 + rnd(), lados: 6, tinta: false, sombra: false });
  }
  return p.fin();
}

// Rocas sobre la curva de la Luna (radio 40, centrada en [−200, −40, 0]).
const RL = 40;
const sobreLuna = (dx, dz) => Math.sqrt(Math.max(0, RL * RL - dx * dx - dz * dz)) - RL;
const rocas = [];
{
  let s = 11; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 26; i++) {
    const dx = -16 + rnd() * 32, dz = -22 + rnd() * 27;
    if (Math.abs(dx) < 3.2 && dz > -2.5) continue; // claro para el Doctor y la bandera
    const tam = 0.25 + rnd() * rnd() * 1.6;
    rocas.push(['roca', { en: [-200 + dx, sobreLuna(dx, dz) - tam * 0.25, dz], tam, color: '#b9b5c6', semilla: i + 1 }]);
  }
  // dos piedras en primer término
  rocas.push(['roca', { en: [-196.2, sobreLuna(3.8, 4.5) - 0.1, 4.5], tam: 0.55, color: '#aaa6b8', semilla: 41 }]);
  rocas.push(['roca', { en: [-203.6, sobreLuna(-3.6, 3.2) - 0.08, 3.2], tam: 0.4, color: '#aaa6b8', semilla: 42 }]);
}

export default {
  luz: luzNoche,
  cielo: { nubes: 0 },
  suelo: false,
  marcas: {
    // principal
    g4: [-6, 0, 0], etapa: [4, 1, -2], g6: [-6, -2, 14], g7: [6, 2, 14],
    // maqueta
    maqueta: [200, -3, 0],
    // luna
    doc_luna: [-200, 0, 1], bandera: [-199, 0, 1],
  },
  piezas: [
    // ── principal
    ['espacio-tierra', { en: [0, -12, 0], radio: 150, id: 'tierra' }],
    ['espacio-nave', { en: [-6, 0, 0], tipo: 'gemini', id: 'gemini4' }],
    ['espacio-nave', { en: [4, 1, -2], tipo: 'etapa', id: 'etapa', gira: [0, 0, 8] }],
    ['espacio-nave', { en: [-6, -2, 14], tipo: 'gemini', retro: true, id: 'gemini6' }],
    ['espacio-nave', { en: [6, 2, 14], tipo: 'gemini7', id: 'gemini7' }],
    ['espacio-tierra', { en: [40, 40, -220], radio: 14, luna: true, id: 'luna_lejos' }],
    // ── maqueta
    ['espacio-tierra', { en: [200, 0, 0], radio: 3, id: 'mini_tierra' }],
    ['espacio-orbita', { en: [200, -3, 0], radio: 7, color: '#ffd23f', id: 'aro_alto' }],
    ['espacio-orbita', { en: [200, -3, 0], radio: 5, color: '#4dd2ff', id: 'aro_bajo' }],
    ['espacio-nave', { en: [207, -3, 0], tipo: 'gemini', escala: 0.18, gira: [0, 90, 0], id: 'mini_nave' }],
    // ── luna
    ['espacio-tierra', { en: [-200, 0, 0], radio: RL, luna: true, id: 'luna_suelo' }],
    ['espacio-tierra', { en: [-215, 20, -60], radio: 6, id: 'tierra_cielo' }],
    ...rocas,
    // ── estrellas gordas para todo el plató
    [estrellas, { en: [0, 0, 0], n: 260, radio: 700, tam: 1.3, semilla: 7 }],
  ],
  banco: {
    centro: [0, 0, 6],
    figurantes: [[-200, 0, 1], [-201.3, -0.02, 0.4]],
    camaras: [
      { pos: [0, 6, 40], mira: [0, -1, 6], focal: 26 },                 // 1 general de la zona principal
      { pos: [-16, -2, 26], mira: [2, 0.5, 14], focal: 32 },            // 2 planos 1 y 16: Gemini 6 con retro, Gemini 7 delante
      { pos: [0, 2, 40], mira: [40, 40, -220], focal: 35 },             // 3 plano 2: la Luna lejos
      { pos: [-13, 2.5, 3], mira: [5, 1, -2], focal: 32 },              // 4 planos 7 y 8: Gemini 4 y la etapa
      { pos: [-2, -7, 24], mira: [3, 1, 14], focal: 28 },               // 5 plano 17: contrapicado
      { pos: [200, 5, 17], mira: [200, -3, 0], focal: 32 },             // 6 planos 11-14: la maqueta
      { pos: [-197.5, 1.3, 6.5], mira: [-205, 5, -25], focal: 26 },     // 7 plano 18: la Luna con la Tierra en el cielo
    ],
  },
};
