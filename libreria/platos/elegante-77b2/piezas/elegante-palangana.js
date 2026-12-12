// Palangana de loza sobre su trípode de hierro, con agua limpia (0,85 m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('elegante-palangana', {
  mundo: 'comun',
  desc: 'Palangana de loza blanca con franja azul sobre un trípode de hierro (0,85 m), con agua limpia y una toalla doblada colgando.',
  op: { color: '#ffffff', franja: '#3f86d9', agua: '#7fc8f0', hierro: '#3a3d4a' },
}, (o) => {
  const p = new Pieza('elegante-palangana');
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3;
    p.cilindro({ radio: 0.018, alto: 0.72, lados: 6, en: [Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], gira: [Math.sin(a) * -8, 0, Math.cos(a) * 8], color: o.hierro });
  }
  p.cilindro({ radio: 0.22, alto: 0.02, lados: 18, en: [0, 0.7, 0], color: o.hierro });
  p.torno({ perfil: [[0.08, 0], [0.2, 0.04], [0.27, 0.12], [0.29, 0.13]], en: [0, 0.72, 0], color: o.color, lados: 20 });
  p.cilindro({ radio: 0.285, alto: 0.025, lados: 20, en: [0, 0.81, 0], color: o.franja, funde: true });
  p.cilindro({ radio: 0.25, alto: 0.01, lados: 20, en: [0, 0.81, 0], color: o.agua, tinta: false, sombra: false });
  p.caja({ tam: [0.04, 0.3, 0.24], en: [0.3, 0.5, 0], color: '#f4f6fb' });
  p.caja({ tam: [0.045, 0.03, 0.245], en: [0.3, 0.56, 0], color: o.franja, funde: true });
  return p.fin();
});
