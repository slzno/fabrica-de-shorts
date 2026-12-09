// Atrezo de la cubierta de proa: salvavidas, cabo adujado, caja de munición, bita, manguerote, molinete con su cadena y
// cañón de proa. Todos se apoyan en y = 0 y miran a +Z salvo que se diga.
import { Pieza, registrar } from '../motor/src/motor.js';

const NEGRO = '#2b2d38';
const circulo = (r, y, n = 20) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * Math.PI * 2) * r, y, Math.sin(i / n * Math.PI * 2) * r]);

registrar('cubierta_salvavidas', {
  mundo: 'comun',
  desc: 'Salvavidas rojo y blanco de 0,75 m colgado (el centro en el origen, espalda en z = 0, mira a +Z).',
  op: { color: '#e23b3b', color2: '#f6f3ea', texto: true },
}, (o) => {
  const p = new Pieza('cubierta_salvavidas');
  const R = 0.28, n = 24;
  const pts = Array.from({ length: n }, (_, i) => [Math.cos(i / n * Math.PI * 2) * R, Math.sin(i / n * Math.PI * 2) * R, 0.1]);
  p.tubo({ puntos: pts, radio: 0.1, cerrado: true, color: o.color, lados: 10 });
  for (let k = 0; k < 4; k++) {
    const a0 = k * Math.PI / 2 + Math.PI / 4 - 0.28;
    const arco = Array.from({ length: 5 }, (_, i) => { const a = a0 + i * 0.14; return [Math.cos(a) * R, Math.sin(a) * R, 0.1]; });
    p.tubo({ puntos: arco, radio: 0.104, color: o.color2, lados: 10, funde: true, tapas: false });
  }
  p.caja({ tam: [0.1, 0.1, 0.08], en: [0, R + 0.08, 0.02], color: NEGRO });
  return p.fin();
});

registrar('cubierta_cabo', {
  mundo: 'comun',
  desc: 'Cabo adujado en el suelo (rollo de 0,8 m, 0,3 de alto) con un chicote suelto hacia +X.',
  op: { color: '#e0c48c', radio: 0.4 },
}, (o) => {
  const p = new Pieza('cubierta_cabo');
  for (let i = 0; i < 4; i++) p.tubo({ puntos: circulo(o.radio - i * 0.05, 0.055 + i * 0.075), radio: 0.05, cerrado: true, color: o.color, lados: 8, funde: i > 0 });
  p.tubo({ puntos: [[o.radio, 0.05, 0], [o.radio + 0.3, 0.04, 0.15], [o.radio + 0.65, 0.04, 0.05], [o.radio + 0.9, 0.04, 0.25]], radio: 0.045, color: o.color, lados: 8 });
  return p.fin();
});

registrar('cubierta_municion', {
  mundo: 'comun',
  desc: 'Caja metálica de munición verde gris (0,9 × 0,5 × 0,5 m) con asas, cierres y franja amarilla.',
  op: { color: '#56664a', franja: '#f2c230', tam: [0.9, 0.5, 0.5] },
}, (o) => {
  const p = new Pieza('cubierta_municion');
  const [w, h, d] = o.tam;
  p.caja({ tam: [w, h, d], color: o.color });
  p.caja({ tam: [w + 0.03, 0.07, d + 0.03], en: [0, h - 0.07, 0], color: '#44523a', funde: true });
  p.caja({ tam: [w * 0.6, 0.08, 0.01], en: [0, h * 0.42, d / 2 + 0.005], color: o.franja, funde: true });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.05, 0.12, 0.04], en: [s * w * 0.3, h - 0.12, d / 2 + 0.02], color: NEGRO });
    p.tubo({ puntos: [[s * (w / 2 + 0.01), h * 0.55, -0.1], [s * (w / 2 + 0.07), h * 0.6, 0], [s * (w / 2 + 0.01), h * 0.55, 0.1]], radio: 0.018, color: NEGRO, lados: 6 });
  }
  return p.fin();
});

registrar('cubierta_bita', {
  mundo: 'comun',
  desc: 'Bita doble de amarre (dos columnas de hierro de 0,45 m sobre una placa, a lo largo de X).',
  op: { color: '#3b4150' },
}, (o) => {
  const p = new Pieza('cubierta_bita');
  p.caja({ tam: [0.9, 0.08, 0.4], color: o.color });
  for (const x of [-0.25, 0.25]) {
    p.cilindro({ radio: 0.12, alto: 0.42, en: [x, 0.08, 0], color: o.color, lados: 12, funde: true });
    p.cilindro({ radio: 0.16, alto: 0.06, en: [x, 0.48, 0], color: o.color, lados: 12, funde: true });
  }
  return p.fin();
});

registrar('cubierta_manguerote', {
  mundo: 'comun',
  desc: 'Manguerote de ventilación (1,7 m): tubo blanco con la boca acampanada mirando a +Z, roja por dentro.',
  op: { color: '#dfe5ec', boca: '#d8342c', alto: 1.3 },
}, (o) => {
  const p = new Pieza('cubierta_manguerote');
  p.cilindro({ radio: 0.32, alto: 0.12, color: '#8e9cb2', lados: 16 });
  p.cilindro({ radio: 0.2, alto: o.alto, en: [0, 0.12, 0], color: o.color, lados: 16, funde: true });
  p.esfera({ radio: 0.24, en: [0, o.alto + 0.12, 0], color: o.color, lados: 16, funde: true });
  p.cilindro({ radio: 0.24, radio2: 0.42, alto: 0.4, en: [0, o.alto + 0.18, 0.2], gira: [90, 0, 0], centro: true, color: o.color, lados: 18, abierto: true, funde: true });
  p.cilindro({ radio: 0.4, alto: 0.02, en: [0, o.alto + 0.18, 0.32], gira: [90, 0, 0], centro: true, color: o.boca, lados: 18, tinta: false });
  return p.fin();
});

registrar('cubierta_molinete', {
  mundo: 'comun',
  desc: 'Molinete del ancla (1,6 m a lo largo de Z) con sus dos barbotenes, y la cadena que sale hacia +X por la cubierta hasta `hasta` (x relativa).',
  op: { color: '#4b5568', cadena: '#3a3a44', hasta: 8 },
}, (o) => {
  const p = new Pieza('cubierta_molinete');
  p.caja({ tam: [0.9, 0.5, 1.4], color: o.color });
  p.cilindro({ radio: 0.12, alto: 1.9, en: [0, 0.62, 0], gira: [90, 0, 0], centro: true, color: NEGRO, lados: 10 });
  for (const z of [-0.45, 0.45]) {
    p.cilindro({ radio: 0.34, alto: 0.22, en: [0, 0.62, z], gira: [90, 0, 0], centro: true, color: '#6c778a', lados: 16 });
    p.cilindro({ radio: 0.36, alto: 0.04, en: [0, 0.62, z + 0.12], gira: [90, 0, 0], centro: true, color: '#d8342c', lados: 16, funde: true });
  }
  // cadenas: eslabones aplanados
  for (const z of [-0.45, 0.45]) {
    const n = Math.round(o.hasta / 0.16);
    for (let i = 0; i < n; i++) {
      const x = 0.4 + i * 0.16;
      p.caja({ tam: [0.15, i % 2 ? 0.03 : 0.09, i % 2 ? 0.09 : 0.03], en: [x, 0.01 + (i % 2 ? 0 : 0.0), z], color: o.cadena, funde: i > 0, tinta: i % 2 === 0 });
    }
  }
  return p.fin();
});

registrar('cubierta_canon', {
  mundo: 'comun',
  desc: 'Cañón naval de proa sobre su plataforma redonda (radio 1,6, 0,9 de alto), con escudo curvo; el tubo apunta a +X.',
  op: { color: '#8e9cb2', plataforma: '#c9d3df' },
}, (o) => {
  const p = new Pieza('cubierta_canon');
  p.cilindro({ radio: 1.6, alto: 0.9, color: o.plataforma, lados: 24 });
  p.cilindro({ radio: 1.62, alto: 0.08, en: [0, 0.9, 0], color: '#eef2f7', lados: 24, funde: true });
  p.cilindro({ radio: 0.4, alto: 0.7, en: [0, 0.9, 0], color: o.color, lados: 14 });
  p.cilindro({ radio: 1.0, alto: 1.3, en: [0, 1.25, 0], gira: [0, 20, 0], arco: 140, color: o.color, lados: 20, abierto: true });
  p.caja({ tam: [1.1, 0.45, 0.6], en: [0.2, 1.45, 0], color: '#7d8aa0' });
  p.cilindro({ radio: 0.1, radio2: 0.08, alto: 2.6, en: [1.9, 1.7, 0], gira: [0, 0, -90], centro: true, color: '#5b6577', lados: 10 });
  p.cilindro({ radio: 0.12, alto: 0.18, en: [3.1, 1.7, 0], gira: [0, 0, -90], centro: true, color: NEGRO, lados: 10 });
  return p.fin();
});
