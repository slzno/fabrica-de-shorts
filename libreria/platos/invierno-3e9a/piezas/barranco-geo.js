// La geografía del barranco (platós `barranco` e `invierno`): el MISMO sitio en verano y nevado.
//
//   import { geografia, BARRANCO } from '../piezas/barranco-geo.js';
//   const g = geografia({ nieve: false });   // → { suelo, fondos, piezas, cielo }
//
// El hueco del barranco va de x = −15 a x = +15 y corre a lo largo de Z; los dos acantilados arriba en y = 0, paredes de
// roca en estratos que bajan hasta el fondo en y = −22, con el río del kit por el fondo. Junto a los puentes (|z| < 11) las
// paredes van a plomo y un poco metidas bajo el borde (x = ±15,6), para que las mitades de un puente roto cuelguen sin
// atravesar la roca; lejos de los puentes bajan en escalones (el barranco se estrecha hacia el fondo, en V).
//
// Piezas que registra: barranco_acantilado, barranco_pino, barranco_pena, barranco_rollo.
import { Pieza, registrar, texturaPropia, tex, util } from '../motor/src/motor.js';

const { tono, azar } = util;

export const BARRANCO = { hueco: 15, fondo: -22 };

/** Las marcas de los dos platós (los mismos sitios en verano y en invierno). */
export const MARCAS = {
  anclaA: [-16, 0, 6.2], anclaM: [-16, 0, -3.8], alcalde: [-17.5, 0, 1], pieA: [-14.2, 0, 5],
  mitadM: [0, 0, -5], mitadA: [0, -8, 5], rio: [0, -22, 0], orillaDer: [17, 0, 0],
};

/** Las cámaras de los planos que los usan (para el banco). */
export const CAMARAS = [
  { pos: [0, 4, 55], mira: [0, -8, 0], focal: 24 },                    // general de costado (1, 5, 11, 16)
  { pos: [-11, 1.6, 12], mira: [-16, 1, 5], focal: 28 },               // el anclaje A (7, 8, 9)
  { pos: [0, 0.3, 1], mira: [0, 0, -5], focal: 35 },                   // la mitad de puenteM de cerca (12, 13)
  { pos: [-13.5, 2, -1], mira: [-15.35, 2.1, -4.4], focal: 40 },      // el portal con la medalla (10, 15)
];

// estratos: [y abajo, y arriba]; el 0 es la tapa (hierba o nieve)
const CAPAS = [[-0.7, 0], [-5, -0.7], [-10, -5], [-15, -10], [-19, -15], [-22.6, -19]];

const liso = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const ondula = (z, k) => 0.62 * Math.sin(z * 0.37 + k * 1.7) + 0.38 * Math.sin(z * 0.93 + k * 4.1 + 0.6);
/** Cuánto se mete hacia el barranco (positivo) el borde del estrato k a la altura z. */
function retranqueo(k, z) {
  if (k === 0) return liso(9, 15, Math.abs(z)) * 0.7 * ondula(z, 0);
  const w = liso(11, 19, Math.abs(z)), j = ondula(z, k);
  return w * (k * 1.05 + 0.55 * j) + (1 - w) * -0.6;
}
/** |x| del borde del estrato k en z. */
export const borde = (k, z) => BARRANCO.hueco - retranqueo(k, z);

function muestras(cerca, lejos) {
  const zs = [];
  for (let z = cerca; z > 70; z -= 10) zs.push(z);
  for (let z = 70; z > -70; z -= 2) zs.push(z);
  for (let z = -70; z >= lejos; z -= 10) zs.push(z);
  return zs;
}

function texNieve() {
  return texturaPropia('barranco-nieve', 4, 512, (g, w, h, r) => {
    g.fillStyle = '#f3f7ff'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      g.fillStyle = i % 3 ? 'rgba(206,222,248,0.55)' : 'rgba(255,255,255,0.8)';
      g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 60, 8 + r() * 20, r() * 0.4, 0, 7); g.fill();
    }
    g.fillStyle = 'rgba(170,196,236,0.6)';
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(r() * w, r() * h, 1.5 + r() * 2.5, 0, 7); g.fill(); }
  });
}

// ---------------------------------------------------------------------------------------------------------------------
registrar('barranco_acantilado', {
  mundo: 'comun',
  desc: 'Un acantilado del barranco (lado −1 izquierda, +1 derecha): tapa de hierba o nieve en y = 0 con el borde en x = ±15 y paredes de roca en estratos hasta y = −22. Se pone en [0, 0, 0].',
  op: { lado: -1, nieve: false, cerca: 130, lejos: -420, ancho: 420 },
}, (o) => {
  const p = new Pieza('barranco_acantilado', { tinta: 'edificio' });
  const s = o.lado < 0 ? -1 : 1, zs = muestras(o.cerca, o.lejos);
  const rocas = o.nieve ? ['#8a90b4', '#7a809f', '#9389a6', '#6f7898', '#857f9c', '#5f6788'] : ['#a39db8', '#b9a48e', '#9497b8', '#ad9888', '#8a8aa8', '#7b7d9c'];
  const tapa = o.nieve ? texNieve() : tex.hierba({ color: '#5fb83a' });
  const repisa = o.nieve ? texNieve() : tex.hierba({ color: '#6cbf45', semilla: 3 });
  const capa = (k, y0, y1, textura) => {
    const forma = zs.map((z) => [s * borde(k, z), -z]);
    forma.push([s * o.ancho, -zs[zs.length - 1]], [s * o.ancho, -zs[0]]);
    p.extrusion({ forma, fondo: y1 - y0, en: [0, (y0 + y1) / 2, 0], gira: [-90, 0, 0], textura });
  };
  CAPAS.forEach(([y0, y1], k) => {
    capa(k, y0, y1, k === 0 ? tapa : tex.roca({ color: rocas[k - 1], metros: 3.2, semilla: k }));
    // repisa: hierba o nieve sobre lo que asoma de cada escalón
    if (k >= 1 && k < CAPAS.length) capa(k, y1, y1 + 0.14, repisa);
  });
  return p.fin();
});

registrar('barranco_pino', {
  mundo: 'comun',
  desc: 'Pino de cuatro pisos de conos (7 m). `nieve: true` le pone un capuchón de nieve en cada piso.',
  op: { alto: 7, color: '#2f8a4e', tronco: '#7a4e2c', nieve: false },
}, (o) => {
  const p = new Pieza('barranco_pino');
  const H = o.alto;
  p.cilindro({ radio: H * 0.045, radio2: H * 0.03, alto: H * 0.26, lados: 7, color: o.tronco });
  for (let i = 0; i < 4; i++) {
    const y = H * (0.16 + i * 0.19), R = H * (0.27 - i * 0.048), A = H * 0.33;
    p.cilindro({ radio: R, radio2: 0.02, alto: A, lados: 9, en: [0, y, 0], gira: i * 37, color: tono(o.color, 0.84 + i * 0.07) });
    if (o.nieve) p.cilindro({ radio: R * 0.66, radio2: 0.02, alto: A * 0.66, lados: 9, en: [0, y + A * 0.36, 0], gira: i * 37, color: '#f4f8ff', funde: true });
  }
  return p.fin();
});

registrar('barranco_pena', {
  mundo: 'comun',
  desc: 'Peña facetada (1 m con `tam`); `nieve: true` le pone un capuchón de nieve; `musgo` una mancha verde.',
  op: { tam: 1, color: '#9a94b0', nieve: false, musgo: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('barranco_pena');
  const r = azar(o.semilla), s = o.tam, sx = r.entre(1.05, 1.35), sz = r.entre(0.85, 1.1), g = r() * 360;
  p.esfera({ radio: s * 0.5, lados: 7, plana: true, en: [0, s * 0.28, 0], escala: [sx, 0.78, sz], gira: [r.entre(-8, 8), g, 0], color: o.color });
  if (r() < 0.6) p.esfera({ radio: s * 0.3, lados: 6, plana: true, en: [s * 0.45 * sx, s * 0.15, s * 0.1], escala: [1.1, 0.8, 1], gira: [0, g + 40, 0], color: tono(o.color, 0.9) });
  if (o.nieve) p.esfera({ radio: s * 0.5, lados: 7, plana: true, en: [0, s * 0.44, 0], escala: [sx * 1.04, 0.5, sz * 1.04], gira: [0, g + 20, 0], color: '#f4f8ff' });
  else if (o.musgo) p.esfera({ radio: s * 0.36, lados: 8, en: [0, s * 0.5, 0], escala: [1.2, 0.45, 1.05], media: true, color: '#5fa64a' });
  return p.fin();
});

registrar('barranco_rollo', {
  mundo: 'comun',
  desc: 'Rollo de cuerda en el suelo (0,7 m de diámetro, 0,3 de alto).',
  op: { radio: 0.32, color: '#b08a55', vueltas: 4 },
}, (o) => {
  const p = new Pieza('barranco_rollo');
  for (let v = 0; v < o.vueltas; v++) {
    const pts = [], R = o.radio * (1 - v * 0.04);
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; pts.push([Math.cos(a) * R, 0.05 + v * 0.075, Math.sin(a) * R]); }
    p.tubo({ puntos: pts, cerrado: true, radio: 0.045, lados: 6, color: tono(o.color, v % 2 ? 0.92 : 1), funde: v > 0 });
  }
  p.tubo({ puntos: [[o.radio, 0.3, 0], [o.radio + 0.25, 0.15, 0.1], [o.radio + 0.6, 0.04, 0.3]], radio: 0.045, lados: 6, color: o.color });
  return p.fin();
});

registrar('barranco_carambanos', {
  mundo: 'comun',
  desc: 'Fila de carámbanos colgando (a lo largo de Z, `largo` m; `en` = la línea de donde cuelgan). `huecos`: [[z0, z1], ...] sin carámbanos.',
  op: { largo: 24, n: 46, alto: 0.7, ancho: 0.35, huecos: [], color: '#d8f0ff', semilla: 1 },
}, (o) => {
  const p = new Pieza('barranco_carambanos');
  const r = azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const z = -o.largo / 2 + (i + r.entre(0.1, 0.9)) * (o.largo / o.n);
    if (o.huecos.some(([a, b]) => z > a && z < b)) continue;
    const h = o.alto * r.entre(0.35, 1.25), rr = r.entre(0.05, 0.1);
    p.cilindro({ radio: 0.004, radio2: rr, alto: h, lados: 6, en: [r.entre(-o.ancho / 2, o.ancho / 2), -h, z], color: i % 3 ? o.color : '#bfe4ff', funde: i > 0 });
  }
  return p.fin();
});

// ---------------------------------------------------------------------------------------------------------------------
/**
 * La geografía entera. `nieve: true` = invierno (nieve en los bordes, pinos nevados, río oscuro, ventanas encendidas).
 * Deja libres las marcas: anclaA [−16,0,6.2], anclaM [−16,0,−3.8], alcalde [−17.5,0,1], la gente (x −26..−19, z −2..4),
 * los vientos de los portales (x ±17,6) y orillaDer [17,0,0].
 */
export function geografia({ nieve = false } = {}) {
  const N = nieve;
  const F = BARRANCO.fondo;
  const roca = N ? '#8a90b0' : '#a39db8';
  const pinoV = N ? '#2c6e58' : '#2f8a4e';
  const piezas = [];
  const P = (...e) => piezas.push(e);

  // ---- el barranco ----
  P('barranco_acantilado', { lado: -1, nieve: N });
  P('barranco_acantilado', { lado: 1, nieve: N });
  P('rio', { en: [0, F, -140], gira: 90, largo: 560, ancho: 8, color: N ? '#2b5f9e' : '#2c9be3', orilla: N ? '#d3dceb' : '#d0a86e', velocidad: N ? 0.35 : 0.5 });
  // peñas del fondo (cantos rodados, algunas dentro del agua)
  P('barranco_pena', { color: N ? '#7c84a4' : '#9a94b0', nieve: N, dispersa: { n: 46, zona: [-13.5, -170, 13.5, 60], y: F, semilla: 11, escala: [0.7, 2.6], separa: 2.2 } });
  P('barranco_pena', { color: N ? '#6f7896' : '#8c86a6', nieve: N, musgo: !N, fila: { desde: [-12.6, F, -16], hasta: [-11.2, F, 22], n: 3 }, escala: 3.4 });
  P('barranco_pena', { color: N ? '#6f7896' : '#8c86a6', nieve: N, musgo: !N, semilla: 4, fila: { desde: [12.8, F, -22], hasta: [11.4, F, 16], n: 3 }, escala: 3.8 });
  if (!N) {
    for (const [x0, x1, sm] of [[-13.5, -5.2, 21], [5.2, 13.5, 22]]) {
      P('arbusto', { color: '#4c9f3e', dispersa: { n: 12, zona: [x0, -140, x1, 50], y: F, semilla: sm, escala: [0.9, 1.9], separa: 4 } });
      P('flores', { colores: ['#ffd23f', '#ffffff', '#ff8a3d'], dispersa: { n: 6, zona: [x0, -60, x1, 45], y: F, semilla: sm + 5, escala: [0.9, 1.4], separa: 6 } });
    }
    P('juncos', { dispersa: { n: 10, zona: [4.9, -80, 6.2, 50], y: F, semilla: 23, escala: [1, 1.5] } });
    P('juncos', { dispersa: { n: 10, zona: [-6.2, -80, -4.9, 50], y: F, semilla: 24, escala: [1, 1.5] } });
  }
  P('tronco', { en: [-9, F, 26], gira: 30, color: N ? '#6e4a2c' : '#8a5a33' });
  P('tronco', { en: [8.5, F, -14], gira: -50, largo: 3.2, color: N ? '#6e4a2c' : '#8a5a33' });
  // pinos en el fondo del barranco, lejos, en las dos orillas (nunca en el agua)
  const pinosFondo = [];
  for (let i = 0; i < 12; i++) pinosFondo.push([(i % 2 ? 1 : -1) * (6.4 + (i % 3) * 0.9), F, -42 - i * 17 - (i % 3) * 4]);
  for (const en of pinosFondo) P('barranco_pino', { color: pinoV, nieve: N, en, escala: 1.1 + ((en[2] * 7) % 3 + 3) % 3 * 0.15 });
  // la pared junto a los puentes: hiedra, peñas incrustadas y matas que asoman del borde (rompen el plano de roca)
  for (const s of [-1, 1]) {
    const xp = s * (15.6 - 0.02);
    // hiedra solo en la pared izquierda, donde la ve de cerca la cámara del anclaje A (de lejos se lee como manchas)
    if (!N && s < 0) for (const [z, y, a] of [[11.6, -5.2, 4.4], [9.0, -6.2, 5.4], [1.2, -7, 6.2]]) {
      P('enredadera', { en: [xp, y, z], gira: 90, ancho: 2.2, alto: a, color: '#46a13e', semilla: Math.round(z + 20) });
    }
    for (const [z, y, t] of [[12, -3.2, 1.6], [8.2, -4.2, 1.5], [10.8, -8.5, 2.2], [3.5, -2.2, 1.2], [-2.5, -12, 2.4], [7, -15.5, 2], [-11, -9.5, 1.8], [0, -18.5, 2.8]]) {
      P('barranco_pena', { color: roca, nieve: N, en: [s * 15.75, y, z * (s < 0 ? 1 : -1)], escala: t, semilla: Math.round(Math.abs(z) + 3) });
    }
    for (const z of [10.5, -1.2, -9.6]) P(N ? 'barranco_pena' : 'arbusto', N ? { color: '#f4f8ff', en: [s * 15.25, -0.25, z], escala: 1.1 } : { color: '#55a843', en: [s * 15.3, -0.35, z], escala: 0.8, semilla: 4 });
  }
  // primer término del plano general: pinos en las orillas, cerca de la cámara
  for (const en of [[-7.2, F, 34], [7.4, F, 26], [-7.0, F, 19]]) P('barranco_pino', { color: pinoV, nieve: N, en, escala: 1.15 });
  if (N) {
    // carámbanos bajo el borde de nieve, junto a los puentes (sin estorbar a los anclajes)
    for (const s of [-1, 1]) P('barranco_carambanos', { en: [s * 15.3, -0.7, 0], largo: 26, n: 60, semilla: s + 3, huecos: [[-6.4, -3.6], [3.6, 6.4]] });
    P('barranco_pena', { color: '#f2f6ff', en: [-17.3, 0, 10.4], escala: 1.3, semilla: 12 });
    P('barranco_pena', { color: '#f2f6ff', en: [-15.9, 0, 12.6], escala: 0.9, semilla: 13 });
    P('barranco_pena', { color: '#f2f6ff', en: [17.4, 0, 10.8], escala: 1.2, semilla: 14 });
  }

  // ---- arriba: árboles y rocas en los bordes, sin tapar las marcas ----
  const libreIzq = [[-16, 5, 3.4], [-16, -5, 3.4], [-22.5, 1, 7.5], [-24, -14, 6], [-32, -38, 7], [-40, -62, 8], [-62, -105, 24]];
  const libreDer = [[17.5, 5, 3.6], [17.5, -5, 3.6], [17, 0, 3]];
  if (N) {
    P('barranco_pino', { color: pinoV, nieve: true, dispersa: { n: 34, zona: [-75, -95, -18, 40], semilla: 41, escala: [0.8, 1.35], libre: libreIzq, separa: 4 } });
    P('barranco_pino', { color: pinoV, nieve: true, dispersa: { n: 34, zona: [18, -95, 75, 40], semilla: 43, escala: [0.8, 1.4], libre: libreDer, separa: 4 } });
    P('barranco_pino', { color: tono(pinoV, 0.9), nieve: true, dispersa: { n: 30, zona: [-150, -260, 150, -95], semilla: 45, escala: [1.2, 1.9], libre: [[0, -180, 30], [-62, -105, 24]], separa: 8 } });
  } else {
    P('arbol', { tipo: 'redondo', color: '#4faa3c', dispersa: { n: 16, zona: [-75, -95, -19, 40], semilla: 41, escala: [1.0, 1.5], libre: libreIzq, separa: 5 } });
    P('barranco_pino', { color: pinoV, dispersa: { n: 18, zona: [-75, -95, -18, 40], semilla: 42, escala: [0.8, 1.3], libre: libreIzq, separa: 4 } });
    P('arbol', { tipo: 'redondo', color: '#58b043', dispersa: { n: 16, zona: [18, -95, 75, 40], semilla: 43, escala: [1.0, 1.6], libre: libreDer, separa: 5 } });
    P('barranco_pino', { color: pinoV, dispersa: { n: 18, zona: [18, -95, 75, 40], semilla: 44, escala: [0.8, 1.3], libre: libreDer, separa: 4 } });
    P('barranco_pino', { color: tono(pinoV, 0.9), dispersa: { n: 30, zona: [-150, -260, 150, -95], semilla: 45, escala: [1.2, 1.9], libre: [[0, -180, 30], [-62, -105, 24]], separa: 8 } });
    P('hierba', { color: '#5db33c', dispersa: { n: 40, zona: [-30, -30, -15.6, 24], semilla: 51, escala: [0.9, 1.6], libre: [[-16, 5, 2.2], [-16, -5, 2.2], [-17.5, 1, 1]] } });
    P('hierba', { color: '#5db33c', dispersa: { n: 28, zona: [15.6, -30, 30, 24], semilla: 52, escala: [0.9, 1.6], libre: [[17.5, 5, 2.2], [17.5, -5, 2.2]] } });
    P('flores', { en: [-21.5, 0, 8.6], colores: ['#ffd23f', '#ffffff', '#ff8a3d'] });
    P('flores', { en: [-27.5, 0, -4.5], semilla: 2, colores: ['#ffd23f', '#ffffff', '#b06cff'] });
    P('flores', { en: [21, 0, 8.5], semilla: 3 });
  }
  // peñas en los bordes
  P('barranco_pena', { color: roca, nieve: N, musgo: !N, dispersa: { n: 14, zona: [-45, -60, -17.8, 30], semilla: 61, escala: [0.8, 2.2], libre: libreIzq, separa: 3 } });
  P('barranco_pena', { color: roca, nieve: N, musgo: !N, dispersa: { n: 14, zona: [17.8, -60, 45, 30], semilla: 62, escala: [0.8, 2.4], libre: libreDer, separa: 3 } });
  P('barranco_pena', { color: roca, nieve: N, en: [-18.6, 0, 11.5], escala: 1.6, semilla: 7 });
  P('barranco_pena', { color: roca, nieve: N, en: [19.5, 0, 9.5], escala: 2.2, semilla: 8 });
  P('barranco_pena', { color: roca, nieve: N, en: [18.8, 0, -9.2], escala: 1.4, semilla: 9 });

  // ---- el trabajo de los dos constructores, junto a sus anclajes ----
  P('barril', { en: [-18.7, 0, 8.1] });
  P('caja', { en: [-19.7, 0, 7.3], gira: 14, tam: 0.7 });
  P('barranco_rollo', { en: [-17.9, 0, 8.6] });
  P('saco', { en: [-19.6, 0, 8.7], gira: -20 });
  P('caja', { en: [-19.0, 0, -7.6], tam: [2.4, 0.32, 0.9], color: '#c9925a', gira: 8 });   // tablas apiladas del maestro
  P('caja', { en: [-19.1, 0.32, -7.5], tam: [2.2, 0.28, 0.8], color: '#d9a066', gira: 3 });
  P('tocon', { en: [-21.2, 0, -6.6], hacha: true });
  P('barranco_rollo', { en: [19.2, 0, 7.4], color: '#8a6a45' });

  // ---- el pueblo, a la izquierda y lejos, en su loma ----
  const loma = { x: -66, z: -108, R: 30, alto: 8 };
  P('colina', { en: [loma.x, 0, loma.z], radio: loma.R, alto: loma.alto, color: N ? '#e6edf7' : '#64b043' });
  const enLoma = (x, z) => { const d = Math.hypot(x - loma.x, z - loma.z) / loma.R; return Math.max(0, loma.alto * Math.sqrt(Math.max(0, 1 - d * d)) - 0.35); };
  const casas = [[-60, -98, 60, 1], [-70, -96, 75, 2], [-56, -108, 70, 3], [-66, -110, 80, 4], [-76, -106, 85, 5], [-62, -120, 65, 6], [-72, -118, 90, 7]];
  for (const [x, z, g, sm] of casas) {
    P('casa', { en: [x, enLoma(x, z), z], gira: g, escala: 1.5, semilla: sm, pisos: sm % 3 === 0 ? 2 : 1, luces: N, tejado: N ? '#eef3fb' : (sm % 2 ? '#c4503a' : '#d0683d') });
  }
  P('torre', { en: [-67, enLoma(-67, -103), -103], cuadrada: true, radio: 2, alto: 13, color: N ? '#d9d4ca' : '#e8dcc0', tejado: N ? '#eef3fb' : '#b5473a', ventanas: 2 });

  // ---- montañas que cierran el barranco ----
  const mont = N ? '#8193c4' : '#5d72b8';
  P('montana', { en: [0, F, -175], radio: 46, alto: 84, color: mont, semilla: 2 });
  P('montana', { en: [-140, 0, -240], radio: 48, alto: 74, color: tono(mont, 0.95), semilla: 3 });
  P('montana', { en: [150, 0, -220], radio: 55, alto: 86, color: tono(mont, 1.05), semilla: 5 });

  const fondos = [
    { tipo: 'montanas', distancia: 540, alto: 190, base: F, color: N ? '#b6c6e6' : '#8a9fd2', semilla: 3 },
    { tipo: 'colinas', distancia: 360, alto: 46, base: -6, color: N ? '#e4ebf6' : '#6fae52', semilla: 4 },
    { tipo: 'bosque', distancia: 300, alto: 20, base: -2, color: N ? '#5f8a86' : '#3f8a4a', pinos: true, semilla: 5 },
  ];
  const suelo = { textura: { tipo: 'tierra', color: N ? '#dfe6f2' : '#bda788', piedras: 90 }, y: F };
  return { suelo, fondos, piezas, cielo: { nubes: N ? 12 : 8 } };
}

/** y de la cuerda de barandilla de un puente colgante en x (centro del puente en x = 0). */
export function barandillaY(x, { flecha = 8, largo = 30, barandilla = 1.0 } = {}) {
  return -flecha * (1 - Math.pow((2 * x) / largo, 2)) + barandilla;
}
