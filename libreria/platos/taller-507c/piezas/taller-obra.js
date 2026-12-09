// Piezas del plató «taller» (patio de obras): montón de sillares, pila de tablones, vigas, caballete de carpintero y un
// tejadillo de madera a medio hacer. Todas miran a +Z y se apoyan en y = 0.
// En el plató:  import '../piezas/taller-obra.js';
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const azar = (s) => { let x = (s * 9301 + 49297) % 233280; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
const tono = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
};

registrar('taller_sillares', {
  mundo: 'comun',
  desc: 'Montón de sillares de piedra en pirámide (capas de bloques de 0,6 × 0,4 × 0,4 m). `capas` 1..4; `semilla` cambia el desorden.',
  op: { capas: 3, color: '#c9c0ae', semilla: 1 },
}, (o) => {
  const p = new Pieza('taller_sillares');
  const r = azar(o.semilla);
  const W = 0.62, H = 0.4, D = 0.42;
  for (let c = 0; c < o.capas; c++) {
    const n = o.capas - c + 1, filas = c < o.capas - 1 ? 2 : 1;
    for (let f = 0; f < filas; f++) for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * (W + 0.03) + (r() - 0.5) * 0.06;
      const z = (f - (filas - 1) / 2) * (D + 0.03) + (r() - 0.5) * 0.05;
      p.caja({ tam: [W, H, D], en: [x, c * H, z], gira: (r() - 0.5) * 8, color: tono(o.color, 0.9 + r() * 0.2), plana: true });
    }
  }
  return p.fin();
});

registrar('taller_tablones', {
  mundo: 'comun',
  desc: 'Pila de tablones de 3 m a lo largo de X sobre dos durmientes, con dos tablones apoyados delante. `capas` de 4 tablas.',
  op: { capas: 5, largo: 3, color: '#d29a5a', semilla: 1, apoyados: true },
}, (o) => {
  const p = new Pieza('taller_tablones');
  const r = azar(o.semilla + 7);
  for (const x of [-o.largo * 0.35, o.largo * 0.35]) p.caja({ tam: [0.14, 0.12, 1.2], en: [x, 0, 0], color: '#6e4a2c' });
  let y = 0.12;
  for (let c = 0; c < o.capas; c++) {
    for (let i = 0; i < 4; i++) {
      p.caja({ tam: [o.largo + (r() - 0.5) * 0.3, 0.06, 0.26], en: [(r() - 0.5) * 0.18, y, (i - 1.5) * 0.28], color: tono(o.color, 0.88 + r() * 0.24) });
    }
    y += 0.06;
    if (c < o.capas - 1) { for (const x of [-o.largo * 0.35, o.largo * 0.35]) p.caja({ tam: [0.06, 0.05, 1.15], en: [x, y, 0], color: '#8a5a33' }); y += 0.05; }
  }
  if (o.apoyados) {
    p.caja({ tam: [0.26, 2.4, 0.05], en: [o.largo * 0.42, 0, 0.75], gira: [-14, 0, 6], color: tono(o.color, 1.08) });
    p.caja({ tam: [0.24, 2.2, 0.05], en: [o.largo * 0.3, 0, 0.8], gira: [-12, 0, -5], color: tono(o.color, 0.92) });
  }
  return p.fin();
});

registrar('taller_vigas', {
  mundo: 'comun',
  desc: 'Tres vigas cuadradas de 4 m a lo largo de X, apiladas en dos alturas sobre tacos.',
  op: { largo: 4, color: '#9a6535' },
}, (o) => {
  const p = new Pieza('taller_vigas');
  for (const x of [-o.largo * 0.38, o.largo * 0.38]) p.caja({ tam: [0.15, 0.12, 0.8], en: [x, 0, 0], color: '#5b3a29' });
  p.caja({ tam: [o.largo, 0.24, 0.24], en: [0, 0.12, -0.15], color: o.color });
  p.caja({ tam: [o.largo * 0.96, 0.24, 0.24], en: [0.05, 0.12, 0.15], color: tono(o.color, 1.1) });
  p.caja({ tam: [o.largo * 0.9, 0.24, 0.24], en: [-0.1, 0.36, 0], color: tono(o.color, 0.92) });
  return p.fin();
});

registrar('taller_caballete', {
  mundo: 'comun',
  desc: 'Caballete de carpintero (1,2 m, 0,7 de alto) con un tablón encima y un serrucho. A lo largo de X.',
  op: { color: '#b07a45' },
}, (o) => {
  const p = new Pieza('taller_caballete');
  p.caja({ tam: [1.2, 0.08, 0.12], en: [0, 0.62, 0], color: o.color });
  for (const sx of [-0.5, 0.5]) for (const sz of [-1, 1]) p.caja({ tam: [0.06, 0.72, 0.06], en: [sx, -0.02, sz * 0.14], gira: [sz * 14, 0, 0], color: tono(o.color, 0.85) });
  p.caja({ tam: [1.9, 0.05, 0.3], en: [0.15, 0.7, 0], color: '#e0ad6c' });
  p.caja({ tam: [0.5, 0.12, 0.012], en: [0.55, 0.75, 0.12], gira: [0, 0, -10], color: '#c9cede' });
  p.caja({ tam: [0.12, 0.1, 0.03], en: [0.3, 0.78, 0.12], color: '#7b1a2c' });
  return p.fin();
});

registrar('taller_tejadillo', {
  mundo: 'comun',
  desc: 'Tejadillo de madera a medio hacer (3 × 2,4 m; alero delante a 2,5 m, atrás a 3 m): cuatro postes, vigas, cabios y medio tejado cubierto de tablas. Mira a +Z. partes.tablas (lo ya cubierto).',
  op: { ancho: 3, fondo: 2.4, color: '#a9703c', tablas: '#d9a35f' },
}, (o) => {
  const p = new Pieza('taller_tejadillo', { tinta: 'edificio' });
  const A = o.ancho / 2, F = o.fondo / 2, yD = 2.5, yT = 3.0;
  const mad = tex.madera({ color: o.color, metros: 1 });
  for (const sx of [-A, A]) {
    p.caja({ tam: [0.16, yD, 0.16], en: [sx, 0, F], textura: mad });
    p.caja({ tam: [0.16, yT, 0.16], en: [sx, 0, -F], textura: mad });
  }
  p.caja({ tam: [o.ancho + 0.4, 0.18, 0.18], en: [0, yD, F], textura: mad });
  p.caja({ tam: [o.ancho + 0.4, 0.18, 0.18], en: [0, yT, -F], textura: mad });
  // tornapuntas
  for (const sx of [-1, 1]) p.caja({ tam: [0.08, 0.7, 0.08], en: [sx * (A - 0.25), yD - 0.6, F], gira: [0, 0, sx * 45], color: o.color });
  // cabios inclinados
  const L = Math.hypot(o.fondo + 0.5, yT - yD), ang = Math.atan2(yT - yD, o.fondo + 0.5) * 180 / Math.PI;
  const n = 6;
  for (let i = 0; i < n; i++) {
    const x = -A + (i / (n - 1)) * o.ancho;
    p.caja({ tam: [0.09, 0.12, L], centro: true, en: [x, (yD + yT) / 2 + 0.15, 0], gira: [ang, 0, 0], color: tono(o.color, 1.08) });
  }
  // medio tejado ya cubierto (la mitad izquierda)
  const t = p.parte('tablas', { en: [0, 0, 0] });
  t.caja({ tam: [o.ancho * 0.55, 0.05, L], centro: true, en: [-A + o.ancho * 0.275 - 0.05, (yD + yT) / 2 + 0.25, 0], gira: [ang, 0, 0],
    textura: tex.tablones({ color: o.tablas, tablas: 6, vertical: true, metros: 1.2 }) });
  return p.fin();
});

registrar('taller_recortes', {
  mundo: 'comun',
  desc: 'Recortes de tabla y virutas tirados por el suelo en un corro de `radio` m (pegados al suelo).',
  op: { n: 9, radio: 0.9, color: '#e0ad6c', semilla: 1 },
}, (o) => {
  const p = new Pieza('taller_recortes');
  const r = azar(o.semilla + 3);
  for (let i = 0; i < o.n; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * o.radio;
    if (i % 3 === 2) p.esfera({ radio: 0.07, achata: 0.45, en: [Math.cos(a) * d, 0.02, Math.sin(a) * d], color: '#f2cf8f', lados: 6 });
    else p.caja({ tam: [0.25 + r() * 0.35, 0.04, 0.1 + r() * 0.06], en: [Math.cos(a) * d, 0.01, Math.sin(a) * d], gira: r() * 180, color: tono(o.color, 0.85 + r() * 0.3) });
  }
  return p.fin();
});

registrar('taller_cascotes', {
  mundo: 'comun',
  desc: 'Esquirlas y lascas de piedra por el suelo en un corro de `radio` m.',
  op: { n: 10, radio: 0.9, color: '#bdb3a0', semilla: 1 },
}, (o) => {
  const p = new Pieza('taller_cascotes');
  const r = azar(o.semilla + 11);
  for (let i = 0; i < o.n; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * o.radio, s = 0.06 + r() * 0.1;
    p.caja({ tam: [s * 1.4, s * 0.6, s], en: [Math.cos(a) * d, 0.01, Math.sin(a) * d], gira: [r() * 20, r() * 180, r() * 20], color: tono(o.color, 0.85 + r() * 0.3), plana: true });
  }
  return p.fin();
});
