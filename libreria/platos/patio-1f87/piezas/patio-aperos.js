// Aperos y detalles del vivero (patio y patio_verano): alcorque, regadera, pala, manguera y girasol.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

const G = 180 / Math.PI;

registrar('patio-alcorque', {
  mundo: 'naturaleza',
  desc: 'Círculo de tierra removida al pie de un arbolito (radio 0,4), pegado al suelo, con su caballón.',
  op: { radio: 0.4, color: '#6b4226', semilla: 1 },
}, (o) => {
  const p = new Pieza('patio-alcorque', { tinta: 'suelo' });
  const r = azar(o.semilla);
  p.cilindro({ radio: o.radio, alto: 0.02, lados: 16, en: [0, 0.012, 0], color: o.color, sombra: false });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + r.entre(-0.3, 0.3);
    p.esfera({ radio: 0.1, achata: 0.45, en: [Math.cos(a) * o.radio, 0.0, Math.sin(a) * o.radio], lados: 7, color: tono(o.color, 1.15), sombra: false });
  }
  return p.fin();
});

registrar('patio-regadera', {
  mundo: 'comun',
  desc: 'Regadera de cinc (0,45 m de alto) con asa y pitorro hacia +X.',
  op: { color: '#9fb6c9', banda: '#4e7fb0' },
}, (o) => {
  const p = new Pieza('patio-regadera');
  p.torno({ perfil: [[0.16, 0], [0.18, 0.02], [0.18, 0.3], [0.15, 0.34], [0.05, 0.36], [0.001, 0.36]], lados: 16, color: o.color });
  p.cilindro({ radio: 0.183, alto: 0.05, en: [0, 0.12, 0], lados: 16, color: o.banda, funde: true });
  p.tubo({ puntos: [[0.14, 0.06, 0], [0.32, 0.22, 0], [0.46, 0.4, 0]], radio: 0.025, lados: 7, color: o.color });
  p.cilindro({ radio: 0.035, radio2: 0.07, alto: 0.07, en: [0.46, 0.38, 0], gira: [0, 0, -40], lados: 10, color: tono(o.color, 0.85) });
  p.tubo({ puntos: [[-0.17, 0.08, 0], [-0.3, 0.25, 0], [-0.18, 0.42, 0], [0.0, 0.45, 0], [0.08, 0.36, 0]], radio: 0.018, lados: 6, color: tono(o.color, 0.8) });
  return p.fin();
});

registrar('patio-pala', {
  mundo: 'comun',
  desc: 'Pala de jardín (1,2 m) clavada en la tierra, algo inclinada.',
  op: { mango: '#b9854f', hoja: '#8c96a6', inclina: 10 },
}, (o) => {
  const p = new Pieza('patio-pala');
  const pl = p.parte('pala', { en: [0, 0, 0], gira: 0 });
  pl.extrusion({ forma: [[-0.13, 0.0], [0.13, 0.0], [0.14, 0.3], [-0.14, 0.3]], fondo: 0.025, en: [0, -0.12, 0], color: o.hoja });
  pl.cilindro({ radio: 0.022, alto: 0.95, en: [0, 0.17, 0], lados: 7, color: o.mango });
  pl.caja({ tam: [0.2, 0.04, 0.04], en: [0, 1.1, 0], color: o.mango });
  pl.cilindro({ radio: 0.02, alto: 0.1, en: [0, 1.1 - 0.06, 0], lados: 6, color: o.mango, funde: true });
  const g = p.fin();
  g.userData.partes.pala.rotation.z = -o.inclina / G;
  return g;
});

registrar('patio-manguera', {
  mundo: 'comun',
  desc: 'Manguera verde enrollada en el suelo (rollo de 0,5 m) con un tramo suelto que serpentea hacia +X `largo` m.',
  op: { color: '#3dbb5a', largo: 2.2, semilla: 1 },
}, (o) => {
  const p = new Pieza('patio-manguera');
  const r = azar(o.semilla), R = 0.035;
  for (let k = 0; k < 4; k++) {
    const rr = 0.26 - k * 0.012, pts = [];
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; pts.push([Math.cos(a) * rr, R + k * R * 1.6, Math.sin(a) * rr]); }
    p.tubo({ puntos: pts, radio: R, cerrado: true, lados: 7, color: k % 2 ? tono(o.color, 0.9) : o.color, funde: k > 0 });
  }
  const pts = [[0.26, R, 0]];
  for (let i = 1; i <= 6; i++) pts.push([0.26 + (i / 6) * o.largo, R, Math.sin(i * 1.3) * r.entre(0.12, 0.3)]);
  p.tubo({ puntos: pts, radio: R, lados: 7, color: o.color });
  p.cilindro({ radio: 0.05, alto: 0.12, en: [pts[6][0] + 0.06, R, pts[6][2]], gira: [0, 0, -90], centro: true, lados: 8, color: '#f2c230' });
  return p.fin();
});

registrar('patio-girasol', {
  mundo: 'naturaleza',
  desc: 'Girasol de verano (alto 1,8 m) con la flor mirando a +Z y un poco abajo.',
  op: { alto: 1.8, petalo: '#ffd21f', centro: '#5b3a1e', tallo: '#4f9d3a', semilla: 1 },
}, (o) => {
  const p = new Pieza('patio-girasol');
  const r = azar(o.semilla), H = o.alto, cx = r.entre(-0.06, 0.06);
  p.tubo({ puntos: [[0, 0, 0], [cx, H * 0.5, 0.02], [cx * 0.5, H - 0.05, 0.06]], radio: 0.025, lados: 6, color: o.tallo });
  for (const [y, s] of [[0.45, 1], [0.8, -1], [1.15, 1]]) if (y < H - 0.3) p.esfera({ radio: 0.16, achata: 0.25, en: [s * 0.15, y * H / 1.8, 0.02], gira: [0, 0, s * 25], lados: 8, color: tono(o.tallo, 1.1) });
  const f = p.parte('flor', { en: [cx * 0.5, H, 0.08], gira: 0 });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 6.283;
    f.esfera({ radio: 0.11, en: [Math.cos(a) * 0.19, Math.sin(a) * 0.19, 0], gira: [0, 0, a * G - 90], escala: [0.5, 1, 0.3], lados: 7, color: i % 2 ? o.petalo : tono(o.petalo, 0.93), funde: i > 0 });
  }
  f.cilindro({ radio: 0.13, alto: 0.06, centro: true, en: [0, 0, 0.03], gira: [90, 0, 0], lados: 14, color: o.centro });
  const g = p.fin();
  g.userData.partes.flor.rotation.x = 0.25;
  return g;
});
