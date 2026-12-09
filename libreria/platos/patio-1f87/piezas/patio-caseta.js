// Caseta de madera del vivero (patio y patio_verano). Fachada a +Z, cumbrera a lo largo de Z; el hastial de la fachada
// deja sitio para un reloj de pared (lo pone el plató, con su id): centro en [0, alto + hastial * 0.38, fondo / 2 + 0.07].
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

const G = 180 / Math.PI;

registrar('patio-caseta', {
  mundo: 'comun',
  desc: 'Caseta de tablones (3 × 2,4 m; pared 2,6, cumbrera 3,9) con puerta, ventana con jardinera, farol y hastial libre para un reloj. `luces` enciende la ventana.',
  op: { ancho: 3, fondo: 2.4, alto: 2.6, hastial: 1.3, color: '#3aa6a0', tejado: '#c44536', marco: '#f6f1e3', luces: false, farol: true },
}, (o) => {
  const p = new Pieza('patio-caseta', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, hr = o.hastial, zf = D / 2;
  const tabla = tex.tablones({ color: o.color, tablas: 6, metros: 1.6, junta: tono(o.color, 0.45) });
  const blanco = o.marco;
  // cuerpo, zócalo de piedra y hastiales
  p.caja({ tam: [W + 0.1, 0.22, D + 0.1], color: '#9c968c' });
  p.caja({ tam: [W, H - 0.22, D], en: [0, 0.22, 0], textura: tabla });
  p.extrusion({ forma: [[-W / 2, 0], [W / 2, 0], [0, hr]], fondo: D, en: [0, H, 0], textura: tabla, funde: true });
  // esquineras y cenefas blancas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.12, H - 0.22, 0.12], en: [sx * (W / 2 - 0.03), 0.22, sz * (D / 2 - 0.03)], color: blanco });
  const fi = Math.atan2(hr, W / 2), al = 0.32, w2 = W / 2 + al, L = w2 / Math.cos(fi);
  for (const s of [1, -1]) {
    // faldón de tejas
    p.caja({ tam: [L + 0.04, 0.13, D + 0.6], centro: true, en: [s * (w2 / 2 - 0.02), H + hr - (w2 / 2) * Math.tan(fi) + 0.1, 0], gira: [0, 0, -s * fi * G], textura: tex.tejas({ color: o.tejado }) });
    // tabla de alero blanca en el hastial
    const Lh = (W / 2) / Math.cos(fi);
    p.caja({ tam: [Lh + 0.1, 0.14, 0.06], centro: true, en: [s * W / 4, H + hr / 2 + 0.02, zf + 0.05], gira: [0, 0, -s * fi * G], color: blanco });
  }
  p.cilindro({ radio: 0.09, alto: D + 0.66, centro: true, en: [0, H + hr + 0.17, 0], gira: [90, 0, 0], lados: 8, color: tono(o.tejado, 0.75) });
  p.caja({ tam: [W + 0.04, 0.12, 0.06], en: [0, H - 0.06, zf + 0.03], color: blanco });
  // puerta (a la izquierda) con su marco, cruceta en Z y escalón
  const xp = -W * 0.22, ap = 0.9, hp = 2.0;
  p.caja({ tam: [ap + 0.2, hp + 0.1, 0.05], en: [xp, 0.0, zf + 0.02], color: blanco });
  p.caja({ tam: [ap, hp, 0.07], en: [xp, 0.0, zf + 0.04], textura: tex.tablones({ color: '#f2c230', tablas: 4, metros: 1.1, junta: '#8a6418' }) });
  for (const y of [0.35, hp - 0.35]) p.caja({ tam: [ap - 0.06, 0.1, 0.04], en: [xp, y, zf + 0.09], color: '#d9a92a' });
  p.caja({ tam: [Math.hypot(ap - 0.1, hp - 0.8), 0.1, 0.04], centro: true, en: [xp, hp / 2, zf + 0.09], gira: [0, 0, Math.atan2(hp - 0.8, ap - 0.1) * G], color: '#d9a92a' });
  p.esfera({ radio: 0.05, en: [xp + ap * 0.36, 1.0, zf + 0.12], lados: 8, color: '#3f4254' });
  p.caja({ tam: [ap + 0.5, 0.12, 0.42], en: [xp, 0, zf + 0.2], color: '#a9a397' });
  // ventana (a la derecha) con cruz, contraventanas y jardinera
  const xv = W * 0.24, yv = 1.15, av = 0.78;
  p.caja({ tam: [av + 0.18, av + 0.18, 0.05], en: [xv, yv - 0.09, zf + 0.02], color: blanco });
  p.caja({ tam: [av, av, 0.05], en: [xv, yv, zf + 0.035], ...(o.luces ? { color: '#ffd98a', emite: '#ffc45e', fuerza: 1.6 } : { color: '#5b86c9' }) });
  p.caja({ tam: [av, 0.05, 0.04], en: [xv, yv + av / 2 - 0.025, zf + 0.07], color: blanco });
  p.caja({ tam: [0.05, av, 0.04], en: [xv, yv, zf + 0.07], color: blanco });
  for (const sx of [-1, 1]) p.caja({ tam: [av * 0.42, av + 0.1, 0.04], en: [xv + sx * (av / 2 + 0.09 + av * 0.21), yv - 0.05, zf + 0.03], textura: tex.tablones({ color: '#f2c230', tablas: 3, metros: 0.8, junta: '#8a6418' }) });
  p.caja({ tam: [av + 0.3, 0.2, 0.24], en: [xv, yv - 0.32, zf + 0.12], color: '#a6532f' });
  const flor = ['#e8455a', '#ffffff', '#f7d21e', '#b06cff', '#e8455a', '#ff7fb0'];
  for (let i = 0; i < 6; i++) {
    const x = xv - av / 2 - 0.05 + (i * (av + 0.1)) / 5;
    p.esfera({ radio: 0.11, en: [x, yv - 0.1, zf + 0.12], lados: 7, color: '#3f9a3a', funde: true });
    p.esfera({ radio: 0.06, en: [x + 0.03, yv - 0.02, zf + 0.2], lados: 6, color: flor[i], funde: true });
  }
  // farol junto a la puerta
  if (o.farol) {
    const xf = xp + ap / 2 + 0.32, yf = 2.05;
    p.caja({ tam: [0.05, 0.05, 0.28], en: [xf, yf + 0.32, zf + 0.14], color: '#2f3340' });
    p.caja({ tam: [0.2, 0.05, 0.2], en: [xf, yf + 0.25, zf + 0.3], color: '#2f3340' });
    p.caja({ tam: [0.15, 0.24, 0.15], en: [xf, yf, zf + 0.3], color: '#ffe2a0', emite: '#ffc860', fuerza: 1.6 });
    p.cilindro({ radio: 0.14, radio2: 0.02, alto: 0.12, lados: 4, gira: 45, en: [xf, yf + 0.29, zf + 0.3], color: '#2f3340' });
    p.luz({ en: [xf, yf + 0.1, zf + 0.55], color: '#ffcf80', fuerza: 1.6, alcance: 6 });
  }
  return p.fin();
});
