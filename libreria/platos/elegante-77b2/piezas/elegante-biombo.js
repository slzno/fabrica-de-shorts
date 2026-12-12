// Biombo de hospital: tres paneles de tela blanca con marco, en zigzag.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('elegante-biombo', {
  mundo: 'comun',
  desc: 'Biombo de tres hojas (cada una 0,6 × 1,75 m) de tela blanca con marco de madera, en zigzag; mira a +Z.',
  op: { tela: '#f7f9fd', marco: '#9b6a3f', franja: '#3f86d9' },
}, (o) => {
  const p = new Pieza('elegante-biombo');
  const W = 0.6, H = 1.75;
  [[-W * 0.92, 20], [0, -20], [W * 0.92, 20]].forEach(([x, g], i) => {
    const h = p.parte('hoja' + i, { en: [x, 0, i === 1 ? 0.1 : 0], gira: [0, g, 0] });
    h.caja({ tam: [0.04, H, 0.04], en: [-W / 2, 0, 0], color: o.marco });
    h.caja({ tam: [0.04, H, 0.04], en: [W / 2, 0, 0], color: o.marco });
    h.caja({ tam: [W, 0.04, 0.04], en: [0, H - 0.04, 0], color: o.marco });
    h.caja({ tam: [W, 0.04, 0.04], en: [0, 0.18, 0], color: o.marco });
    h.caja({ tam: [W - 0.04, H - 0.28, 0.012], en: [0, 0.22, 0], color: o.tela });
    h.caja({ tam: [W - 0.04, 0.08, 0.016], en: [0, 0.4, 0], color: o.franja, funde: true });
  });
  return p.fin();
});
