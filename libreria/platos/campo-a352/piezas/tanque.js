// El objeto del chiste: el tanque. `frente: 'inclinado'` (el del protagonista: la placa del frente tumbada a 60°)
// o 'derecho' (el de todos los demás: una caja con orugas). Se ve de costado desde +Z; el morro hacia +X.
// Partes: torreta (gira en Y), canon (dentro de la torreta; retrocede en X), rayas (arañazos en el frente; visible = o.rayas),
// trayecto (la barra amarilla que cruza la placa en horizontal: el camino del proyectil; visible = o.trayecto).
// Y 'tanque-proyectil': el proyectil (0,5 m, a lo largo de X, punta a +X), con estela opcional.
import { Pieza, registrar } from '../motor/src/motor.js';

const ACERO = '#3b3d46';

registrar('tanque', {
  mundo: 'comun',
  desc: 'Tanque de 6 m de largo (morro a +X, se ve de costado desde +Z). frente: "inclinado" (placa a 60°) o "derecho" (caja). Partes: torreta, canon, rayas, trayecto.',
  op: { frente: 'inclinado', color: '#5f8f3a', insignia: 'estrella', rayas: false, trayecto: false },
}, (o) => {
  const p = new Pieza('tanque');
  const inc = o.frente !== 'derecho';
  const c = o.color, oscuro = '#2c2c34';
  // casco (silueta de costado, extruida a lo ancho)
  const casco = inc
    ? [[-2.85, 0.55], [3.0, 0.55], [1.45, 1.45], [-2.55, 1.45], [-2.95, 0.85]]
    : [[-2.85, 0.55], [2.85, 0.55], [2.95, 0.7], [2.95, 1.25], [2.75, 1.5], [-2.85, 1.5]];
  p.extrusion({ forma: casco, fondo: 3.0, color: c });
  if (!inc) { // la caja de los demás: una superestructura derecha más
    p.caja({ tam: [2.2, 0.35, 2.4], en: [1.2, 1.5, 0], color: c });
    p.caja({ tam: [0.06, 0.14, 0.5], en: [2.3, 1.62, 0.6], color: '#1d1d24' });
  }
  // orugas: dos bandas de estadio con sus ruedas grandes
  const R = 0.45, oruga = [];
  for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i / 10) * Math.PI; oruga.push([2.6 + Math.cos(a) * R, 0.45 + Math.sin(a) * R]); }
  for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 + (i / 10) * Math.PI; oruga.push([-2.6 + Math.cos(a) * R, 0.45 + Math.sin(a) * R]); }
  for (const s of [-1, 1]) {
    p.extrusion({ forma: oruga, fondo: 0.62, en: [0, 0, s * 1.3], color: oscuro });
    for (let k = 0; k < 5; k++) {
      const x = -2.25 + k * 1.125;
      p.cilindro({ radio: 0.38, alto: 0.12, gira: [90, 0, 0], centro: true, en: [x, 0.45, s * 1.64], color: inc ? '#7a8a6a' : '#8d939c' });
      p.cilindro({ radio: 0.12, alto: 0.14, gira: [90, 0, 0], centro: true, en: [x, 0.45, s * 1.7], color: oscuro, funde: true });
    }
  }
  // torreta y cañón
  const tor = p.parte('torreta', { en: [-0.35, 1.45, 0] });
  if (inc) tor.extrusion({ forma: [[-1.15, 0], [1.0, 0], [0.7, 0.72], [-0.95, 0.72]], fondo: 1.9, color: c });
  else tor.caja({ tam: [2.0, 0.75, 1.9], en: [0, 0, 0], color: c });
  tor.cilindro({ radio: 0.32, radio2: 0.26, alto: 0.2, en: [-0.3, 0.72, 0], color: c });
  const can = tor.parte('canon', { en: [inc ? 0.85 : 1.0, 0.38, 0] });
  can.cilindro({ radio: 0.11, alto: 2.4, gira: [0, 0, -90], centro: true, en: [1.2, 0, 0], color: c });
  can.cilindro({ radio: 0.2, alto: 0.4, gira: [0, 0, -90], centro: true, en: [0.1, 0, 0], color: c, funde: true });
  // insignia en el costado de la torreta (z = +0,95)
  if (o.insignia === 'estrella') {
    const e = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.12 : 0.28; e.push([Math.cos(a) * r, Math.sin(a) * r]); }
    tor.extrusion({ forma: e, fondo: 0.03, en: [-0.15, 0.36, 0.96], color: '#e8322c' });
  } else if (o.insignia === 'cruz') {
    tor.caja({ tam: [0.5, 0.14, 0.03], en: [0, 0.29, 0.96], color: '#f4f4f0' });
    tor.caja({ tam: [0.14, 0.5, 0.03], en: [0, 0.11, 0.96], color: '#f4f4f0', funde: true });
    tor.caja({ tam: [0.36, 0.07, 0.04], en: [0, 0.325, 0.965], color: '#141418', funde: true });
    tor.caja({ tam: [0.07, 0.36, 0.04], en: [0, 0.145, 0.965], color: '#141418', funde: true });
  }
  if (inc) {
    // la placa del frente: su canto más oscuro en el costado (se lee el grosor) y una escotilla
    p.caja({ tam: [1.79, 0.1, 3.02], en: [2.225, 1.0, 0], gira: [0, 0, -30], centro: true, color: '#4f7a30', funde: true });
    p.caja({ tam: [0.5, 0.04, 0.5], en: [2.0, 1.27, 0.6], gira: [0, 0, -30], centro: true, color: oscuro });
    // arañazos (rebotes): tiras claras sobre la placa
    const ray = p.parte('rayas', { en: [2.225, 1.0, 0], gira: [0, 0, -30] });
    const pos = [[-0.5, 0.7, 20], [0.1, -0.4, -15], [0.45, 0.9, 35], [-0.2, -1.0, 5], [0.6, -0.1, -30], [-0.65, 0.2, 50], [0.25, 0.35, 10]];
    for (const [x, z, g] of pos) ray.caja({ tam: [0.55, 0.03, 0.05], en: [x, 0.065, z], gira: [0, g, 0], centro: true, color: '#e9edf2', sombra: false });
    // el camino del proyectil: barra amarilla horizontal que cruza la placa en el costado visible
    const tr = p.parte('trayecto', { en: [0, 0, 1.53] });
    tr.caja({ tam: [1.15, 0.09, 0.04], en: [2.32, 0.98, 0], centro: true, emite: '#ffd23a', fuerza: 2.2, sombra: false });
    tr.caja({ tam: [0.09, 0.42, 0.04], en: [3.1, 0.98, 0], centro: true, emite: '#ffffff', fuerza: 1.6, sombra: false });
  }
  const g = p.fin();
  const pa = g.userData.partes;
  if (pa.rayas) pa.rayas.visible = !!o.rayas;
  if (pa.trayecto) pa.trayecto.visible = !!o.trayecto;
  return g;
});

registrar('tanque-proyectil', {
  mundo: 'comun',
  desc: 'Proyectil de cañón (0,55 m de largo, punta a +X) con estela de luz opcional hacia −X.',
  op: { estela: true, color: '#e8b33a' },
}, (o) => {
  const p = new Pieza('tanque-proyectil');
  p.cilindro({ radio: 0.09, alto: 0.34, gira: [0, 0, -90], centro: true, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.09, radio2: 0, alto: 0.2, gira: [0, 0, -90], centro: true, en: [0.27, 0, 0], color: '#a8adb8', funde: true });
  if (o.estela) p.cilindro({ radio: 0.05, radio2: 0.01, alto: 1.6, gira: [0, 0, 90], centro: true, en: [-0.97, 0, 0], emite: '#ffe08a', fuerza: 1.8, sombra: false, tinta: false });
  return p.fin();
});
