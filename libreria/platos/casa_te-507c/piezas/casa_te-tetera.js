// Tetera de hierro redonda con asa arqueada y pitorro (0,3 m) para la mesa del plató casa_te. Pitorro hacia −X.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('casa_te-tetera', {
  mundo: 'comun',
  desc: 'Tetera de hierro redonda (0,3 m) con asa arqueada y pitorro hacia −X.',
  op: { color: '#3b3550', asa: '#b8862f' },
}, (o) => {
  const p = new Pieza('casa_te-tetera');
  p.esfera({ radio: 0.13, achata: 0.8, en: [0, 0.11, 0], lados: 18, color: o.color });
  p.cilindro({ radio: 0.06, radio2: 0.05, alto: 0.04, en: [0, 0.2, 0], lados: 14, color: o.color, funde: true });
  p.esfera({ radio: 0.022, en: [0, 0.25, 0], lados: 8, color: o.asa });
  p.tubo({ puntos: [[-0.1, 0.1, 0], [-0.17, 0.15, 0], [-0.21, 0.2, 0]], radio: 0.022, lados: 8, color: o.color });
  p.tubo({ puntos: [[-0.1, 0.19, 0], [-0.05, 0.33, 0], [0.05, 0.33, 0], [0.1, 0.19, 0]], radio: 0.012, lados: 6, color: o.asa });
  return p.fin();
});
