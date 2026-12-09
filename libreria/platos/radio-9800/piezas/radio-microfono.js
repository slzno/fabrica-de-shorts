import { Pieza, registrar } from '../motor/src/motor.js';

// Micrófono antiguo de pie (estilo años 40): base redonda, barra, aro con la cápsula colgada. El frente mira a +Z.
registrar('radio_microfono', { mundo: 'actual', desc: 'Micrófono antiguo de pie: base, barra de `alto` m y cápsula en su aro (partes.cabeza). Frente a +Z.', op: { alto: 1.35, color: '#c9ccd4', barra: '#2a2d33', cable: 1.2 } }, (o) => {
  const p = new Pieza('radio_microfono');
  const H = o.alto;
  p.cilindro({ radio: 0.16, radio2: 0.12, alto: 0.04, lados: 18, color: o.barra });
  p.cilindro({ radio: 0.016, alto: H - 0.12, lados: 8, en: [0, 0.04, 0], color: o.barra });
  const c = p.parte('cabeza', { en: [0, H, 0] });
  c.cilindro({ radio: 0.11, alto: 0.025, lados: 20, en: [0, 0, 0], gira: [90, 0, 0], abierto: false, color: o.barra, centro: true });
  c.cilindro({ radio: 0.075, alto: 0.07, lados: 18, en: [0, 0, 0.0], gira: [90, 0, 0], centro: true, color: o.color });
  c.cilindro({ radio: 0.06, alto: 0.01, lados: 18, en: [0, 0, 0.04], gira: [90, 0, 0], centro: true, color: '#8a8f99' });
  for (const a of [0, 90, 180, 270]) c.caja({ tam: [0.012, 0.05, 0.01], en: [Math.sin(a * Math.PI / 180) * 0.09, Math.cos(a * Math.PI / 180) * 0.09, 0], centro: true, gira: [0, 0, -a], color: '#d8b04a', tinta: false });
  p.tubo({ puntos: [[0, 0.03, -0.1], [-0.2, 0.01, -0.3], [-0.6, 0.01, -0.4], [-o.cable, 0.01, -0.6]], radio: 0.012, lados: 6, color: '#141414' });
  return p.fin();
});
