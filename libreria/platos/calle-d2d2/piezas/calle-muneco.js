// Muñeco de nieve: dos bolas, cabeza, nariz de zanahoria, ojos y botones de carbón, brazos de palo y bufanda.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_muneco', { mundo: 'comun', desc: 'Muñeco de nieve de 1,4 m mirando a +Z, con bufanda.', op: { bufanda: '#e8455a', nieve: '#f4f8ff' } }, (o) => {
  const p = new Pieza('calle_muneco');
  p.esfera({ radio: 0.42, en: [0, 0.38, 0], color: o.nieve, lados: 14 });
  p.esfera({ radio: 0.3, en: [0, 0.95, 0], color: o.nieve, lados: 14 });
  p.esfera({ radio: 0.21, en: [0, 1.38, 0], color: o.nieve, lados: 14 });
  p.cilindro({ radio: 0.045, radio2: 0.002, alto: 0.24, en: [0, 1.36, 0.2], gira: [90, 0, 0], color: '#f08a24', lados: 6 });
  for (const x of [-0.07, 0.07]) p.esfera({ radio: 0.025, en: [x, 1.44, 0.18], color: '#1a1a22', lados: 6 });
  for (const y of [0.88, 1.0]) p.esfera({ radio: 0.03, en: [0, y, 0.29], color: '#1a1a22', lados: 6 });
  p.cilindro({ radio: 0.24, alto: 0.08, en: [0, 1.17, 0], lados: 12, color: o.bufanda });
  p.caja({ tam: [0.1, 0.32, 0.04], en: [0.1, 0.88, 0.24], gira: [0, 0, 8], color: o.bufanda });
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 0.26, 1.0, 0], [s * 0.5, 1.15, 0], [s * 0.62, 1.3, 0.02]], radio: 0.02, color: '#6b4428' });
  return p.fin();
});
