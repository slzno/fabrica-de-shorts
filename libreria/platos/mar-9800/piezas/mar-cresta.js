// Cresta de ola con espuma (borreguito) para salpicar el mar abierto. Se apoya en el agua (y = 0) y cabecea sola.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mar_cresta', {
  mundo: 'comun',
  desc: 'Cresta de ola con espuma blanca (2,4 m de largo, 0,5 de alto) que cabecea sola; para el mar abierto.',
  op: { largo: 2.4, color: '#2f8fe0', espuma: '#f4fbff', fase: 0 },
}, (o) => {
  const p = new Pieza('mar_cresta');
  const c = p.parte('cresta', { en: [0, 0, 0] });
  c.esfera({ radio: 1, media: true, escala: [o.largo / 2, 0.38, 0.7], en: [0, 0.01, 0], color: o.color, lados: 14 });
  c.esfera({ radio: 1, media: true, escala: [o.largo * 0.34, 0.2, 0.42], en: [0.1, 0.22, 0.12], color: o.espuma, lados: 12, funde: true });
  c.esfera({ radio: 0.22, en: [-o.largo * 0.28, 0.3, 0.2], color: o.espuma, lados: 10, funde: true });
  c.esfera({ radio: 0.16, en: [o.largo * 0.33, 0.24, 0.25], color: o.espuma, lados: 10, funde: true });
  p.anima((t, g) => { g.userData.partes.cresta.position.y = -0.06 + Math.sin(t * 1.3 + o.fase) * 0.06; });
  return p.fin();
});
