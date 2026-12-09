import { Pieza, registrar } from '../motor/src/motor.js';

// Aparato de radio de los años 40: caja metálica con diales, perillas, interruptores y un medidor ámbar. Frente a +Z.
registrar('radio_aparato', { mundo: 'actual', desc: 'Radio militar antigua (0,6 × 0,45 × 0,35 m por defecto) con diales, perillas y medidor que emite. Frente a +Z.', op: { ancho: 0.6, alto: 0.45, fondo: 0.35, color: '#5d6b5a', panel: '#2c302b', dial: '#f2e6c4', semilla: 1 } }, (o) => {
  const p = new Pieza('radio_aparato');
  const W = o.ancho, H = o.alto, D = o.fondo, z = D;
  let s = o.semilla * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  p.caja({ tam: [W, H, D], color: o.color });
  p.caja({ tam: [W - 0.06, H - 0.06, 0.01], en: [0, 0.03, z], color: o.panel, funde: true });
  const nd = W > 0.45 ? 2 : 1;
  for (let i = 0; i < nd; i++) {
    const x = nd === 1 ? 0 : (i ? W * 0.22 : -W * 0.22);
    p.cilindro({ radio: H * 0.2, alto: 0.02, lados: 20, en: [x, H * 0.6, z + 0.005], gira: [90, 0, 0], color: o.dial });
    p.caja({ tam: [0.008, H * 0.18, 0.004], en: [x, H * 0.6, z + 0.018], centro: true, gira: [0, 0, r() * 140 - 70], color: '#d93a2b', tinta: false });
  }
  p.caja({ tam: [W * 0.3, H * 0.1, 0.01], en: [0, H * 0.22, z + 0.006], emite: '#ffb347', fuerza: 1.4, tinta: false });
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.025, alto: 0.035, lados: 10, en: [-W * 0.36 + i * W * 0.24, H * 0.1, z], gira: [90, 0, 0], color: r() < 0.3 ? '#d93a2b' : '#1a1c1a' });
  p.caja({ tam: [0.025, 0.025, 0.012], en: [W * 0.4, H * 0.86, z + 0.004], emite: r() < 0.5 ? '#ff4b3a' : '#49ff8a', fuerza: 2.4, tinta: false, sombra: false });
  for (const sx of [-1, 1]) p.caja({ tam: [0.03, 0.05, 0.04], en: [sx * (W / 2 - 0.02), H * 0.75, z + 0.015], color: '#c9c3ad' });
  return p.fin();
});
