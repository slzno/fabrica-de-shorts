// La incubadora con su tanque de oxígeno (el objeto del chiste), y la cuna de madera de la sala de los pobres.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('incubadora', {
  mundo: 'actual',
  desc: 'Incubadora de prematuro (1 × 0,6 m; colchón a 0,9 m) con un bebé acostado a lo largo de X (cabeza en −X, cara hacia +Z y arriba) bajo una campana de cristal, y a su derecha (+X) un TANQUE de oxígeno verde de 1,3 m con manómetro, válvula y tubo a la campana. `tanque: false` lo quita. `cuna: true` la cambia por una cuna de madera con barrotes, sin cristal ni tanque. `ojos`: "nublados" (blancos sin pupila: ciego), "abiertos" o "cerrados"; partes.ojosNublados / ojosAbiertos / ojosCerrados (visible) para cambiarlos. `sabana: true` echa una sábana blanca sobre la campana (partes.sabana). `gorro`: color del gorrito; `lazo`: color de un lazo (la hija). partes.valvula gira en Z; partes.bebe. Mira a +Z.',
  op: { tanque: true, cuna: false, ojos: 'nublados', sabana: false, gorro: '#8fd3ff', manta: '#ffe08a', lazo: null, color: '#f4f7fb', metal: '#9aa6b8', verde: '#2fb36a' },
}, (o) => {
  const p = new Pieza('incubadora');
  const L = 1.0, A = 0.6, Y = 0.9;   // largo, ancho, altura del colchón
  if (o.cuna) {
    // cuna de madera con barrotes
    const M = '#b9773f';
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      p.caja({ tam: [0.06, Y + 0.45, 0.06], en: [sx * L / 2, 0, sz * A / 2], color: M });
    p.caja({ tam: [L + 0.06, 0.1, A + 0.06], en: [0, Y - 0.12, 0], color: M });
    for (const sz of [-1, 1]) {
      p.caja({ tam: [L, 0.05, 0.05], en: [0, Y + 0.38, sz * A / 2], color: M });
      for (let i = 0; i < 9; i++) p.caja({ tam: [0.025, 0.4, 0.025], en: [-L / 2 + 0.1 + i * 0.1, Y - 0.02, sz * A / 2], color: M, funde: true });
    }
    p.caja({ tam: [L - 0.04, 0.08, A - 0.04], en: [0, Y - 0.04, 0], color: '#fff6e2', funde: true });
  } else {
    // pie metálico con ruedas y bandeja
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      p.cilindro({ radio: 0.025, alto: Y - 0.2, en: [sx * (L / 2 - 0.08), 0.06, sz * (A / 2 - 0.08)], color: o.metal });
      p.esfera({ radio: 0.05, en: [sx * (L / 2 - 0.08), 0.05, sz * (A / 2 - 0.08)], color: '#3a3d4a' });
    }
    p.caja({ tam: [L + 0.1, 0.22, A + 0.1], en: [0, Y - 0.24, 0], color: o.color });
    p.caja({ tam: [L + 0.11, 0.05, A + 0.11], en: [0, Y - 0.1, 0], color: '#5aa9e6', funde: true });
    p.caja({ tam: [L - 0.04, 0.06, A - 0.04], en: [0, Y - 0.04, 0], color: '#ffffff', funde: true });
    // la campana de cristal
    p.caja({ tam: [L, 0.5, A], en: [0, Y, 0], color: '#cdefff', cristal: 0.22 });
    // el marco de la campana: tapa y cuatro postes
    p.caja({ tam: [L + 0.04, 0.05, A + 0.04], en: [0, Y + 0.5, 0], color: '#5aa9e6' });
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      p.caja({ tam: [0.035, 0.5, 0.035], en: [sx * (L / 2 - 0.01), Y, sz * (A / 2 - 0.01)], color: '#5aa9e6', funde: true });
  }
  // el bebé: manta (cuerpo) y cabeza
  const b = p.parte('bebe', { en: [0, Y + 0.02, 0] });
  b.cilindro({ radio: 0.11, alto: 0.42, gira: [0, 0, 90], centro: true, en: [0.1, 0.1, 0], color: o.manta, lados: 14 });
  b.esfera({ radio: 0.16, en: [-0.22, 0.15, 0.03], color: '#ffffff' });
  b.esfera({ radio: 0.165, media: true, achata: 0.6, en: [-0.3, 0.2, 0.0], gira: [0, 0, 60], color: o.gorro, funde: true });
  if (o.lazo) {
    b.esfera({ radio: 0.05, en: [-0.32, 0.3, 0.06], color: o.lazo });
    b.esfera({ radio: 0.05, en: [-0.38, 0.27, 0.06], color: o.lazo, funde: true });
  }
  b.esfera({ radio: 0.012, en: [-0.21, 0.09, 0.18], color: '#ff9aa8', tinta: false });   // boquita
  // los ojos (tres juegos; se ve uno)
  const ojos = (nombre, f) => { const g = b.parte(nombre, { en: [0, 0, 0] }); f(g); return g; };
  ojos('ojosNublados', (g) => { for (const dx of [-0.28, -0.15]) { g.esfera({ radio: 0.042, achata: 0.5, en: [dx, 0.17, 0.165], color: '#cfd8e6' }); g.esfera({ radio: 0.022, achata: 0.5, en: [dx, 0.17, 0.18], color: '#e9eef6', tinta: false }); } });
  ojos('ojosAbiertos', (g) => { for (const dx of [-0.28, -0.15]) { g.esfera({ radio: 0.034, achata: 0.5, en: [dx, 0.17, 0.165], color: '#14101a' }); g.esfera({ radio: 0.011, en: [dx + 0.01, 0.185, 0.18], color: '#ffffff', tinta: false }); } });
  ojos('ojosCerrados', (g) => { for (const dx of [-0.28, -0.15]) g.caja({ tam: [0.06, 0.012, 0.01], centro: true, en: [dx, 0.165, 0.17], color: '#14101a', tinta: false }); });
  if (!o.cuna) {
    // la sábana sobre la campana
    const s = p.parte('sabana', { en: [0, Y, 0] });
    s.caja({ tam: [L + 0.1, 0.56, A + 0.1], en: [0, -0.04, 0], color: '#fbfbf7' });
    for (let i = 0; i < 4; i++) s.caja({ tam: [0.03, 0.5, A + 0.12], en: [-0.38 + i * 0.25, -0.06, 0], color: '#e9ecf0', funde: true });
  }
  if (o.tanque && !o.cuna) {
    const T = p.parte('tanque', { en: [L / 2 + 0.3, 0, 0] });
    T.cilindro({ radio: 0.17, alto: 1.15, color: o.verde, lados: 18 });
    T.esfera({ radio: 0.17, media: true, en: [0, 1.15, 0], color: o.verde, funde: true });
    T.cilindro({ radio: 0.18, alto: 0.08, en: [0, 0.9, 0], color: '#f6f3ea', funde: true });   // franja blanca
    T.cilindro({ radio: 0.04, alto: 0.12, en: [0, 1.3, 0], color: '#c9ced8' });
    // manómetro
    T.cilindro({ radio: 0.07, alto: 0.03, gira: [90, 0, 0], centro: true, en: [0, 1.4, 0.06], color: '#ffffff' });
    T.caja({ tam: [0.01, 0.05, 0.01], en: [0.0, 1.4, 0.08], gira: [0, 0, -35], color: '#e23b3b', tinta: false });
    const v = T.parte('valvula', { en: [0, 1.48, 0] });
    v.cilindro({ radio: 0.07, alto: 0.025, color: '#e23b3b' });
    v.caja({ tam: [0.16, 0.025, 0.025], en: [0, 0.01, 0], color: '#e23b3b', funde: true });
    // tubo a la campana
    T.tubo({ puntos: [[-0.05, 1.32, 0.05], [-0.2, 1.45, 0.1], [-0.4, 1.3, 0.12], [-0.5, Y + 0.45, 0.1]], radio: 0.02, color: '#7fd3ff' });
  }
  const g = p.fin();
  const pa = g.userData.partes;
  pa.ojosNublados.visible = o.ojos === 'nublados';
  pa.ojosAbiertos.visible = o.ojos === 'abiertos';
  pa.ojosCerrados.visible = o.ojos === 'cerrados';
  if (pa.sabana) pa.sabana.visible = !!o.sabana;
  return g;
});
