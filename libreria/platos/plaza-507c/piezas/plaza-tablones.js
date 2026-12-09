// Pila de tablones y tejas de madera del chico carpintero (delante de la pagoda). ~2,6 × 1,2 m, 0,7 de alto.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('plaza_tablones', {
  mundo: 'comun',
  desc: 'Pila de tablones cruzados (2,6 m) con un caballete y una teja roja suelta apoyada.',
  op: { color: '#c48a4e', rojo: '#e0452f' },
}, (o) => {
  const p = new Pieza('plaza_tablones');
  const t = tex.madera({ color: o.color });
  // dos durmientes y tres capas de tablones
  p.caja({ tam: [0.15, 0.12, 1.2], en: [-0.9, 0, 0], color: '#6e4a2c' });
  p.caja({ tam: [0.15, 0.12, 1.2], en: [0.9, 0, 0], color: '#6e4a2c' });
  for (let c = 0; c < 3; c++) for (let k = 0; k < 4; k++) {
    p.caja({ tam: [2.6 - c * 0.2, 0.08, 0.26], en: [(k % 2 ? 0.06 : -0.06) * c, 0.12 + c * 0.09, -0.45 + k * 0.3], gira: (c - 1) * 3, textura: t });
  }
  // un tablón apoyado en diagonal y una teja de alero roja
  p.caja({ tam: [0.26, 0.08, 2.2], en: [1.55, 0, -0.1], gira: [-62, 10, 0], textura: t });
  p.caja({ tam: [0.9, 0.06, 0.5], en: [-0.4, 0.4, 0.05], gira: [0, 25, 6], color: o.rojo });
  p.caja({ tam: [0.9, 0.06, 0.5], en: [0.35, 0.47, -0.1], gira: [0, -12, -4], color: '#3f4a6e' });
  return p.fin();
});
