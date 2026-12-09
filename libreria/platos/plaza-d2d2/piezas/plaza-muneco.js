// Muñeco de nieve de la plaza (1,5 m): tres bolas, nariz de zanahoria, bufanda roja y cubo por sombrero. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('plaza_muneco', { mundo: 'comun', desc: 'Muñeco de nieve (1,5 m) con bufanda y cubo de sombrero. Mira a +Z.', op: { color: '#f4f8ff', bufanda: '#e23b3b' } }, (o) => {
  const p = new Pieza('plaza_muneco');
  p.esfera({ radio: 0.42, en: [0, 0.38, 0], color: o.color, achata: 0.9 });
  p.esfera({ radio: 0.3, en: [0, 0.92, 0], color: o.color });
  p.esfera({ radio: 0.21, en: [0, 1.32, 0], color: o.color });
  p.cilindro({ radio: 0.24, alto: 0.08, en: [0, 1.1, 0], color: o.bufanda, lados: 14 });
  p.caja({ tam: [0.09, 0.32, 0.04], en: [0.14, 0.82, 0.25], gira: [0, 0, 12], color: o.bufanda });
  p.cilindro({ radio: 0.035, radio2: 0, alto: 0.2, en: [0, 1.33, 0.2], gira: [90, 0, 0], color: '#ff8a1f', lados: 8 });
  for (const x of [-0.07, 0.07]) p.esfera({ radio: 0.025, en: [x, 1.39, 0.19], color: '#1c1a22' });
  for (const y of [0.78, 0.92, 1.0]) p.esfera({ radio: 0.025, en: [0, y, 0.29], color: '#1c1a22' });
  p.cilindro({ radio: 0.12, radio2: 0.15, alto: 0.2, en: [0, 1.48, 0], color: '#3d7fd9', lados: 12 });
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 0.26, 0.98, 0], [s * 0.45, 1.12, 0], [s * 0.55, 1.25, 0]], radio: 0.018, color: '#6e4a2c' });
  return p.fin();
});
