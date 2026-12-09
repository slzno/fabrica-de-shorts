// Roca con su capa de nieve encima (plató «llanura»).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('llanura_roca_nevada', { mundo: 'naturaleza', desc: 'Roca facetada con un gorro de nieve encima.', op: { tam: 1, semilla: 1, color: '#7d7f95', nieve: '#f4f8ff' } }, (o) => {
  const p = new Pieza('llanura_roca_nevada');
  p.pon(hacer('roca', { tam: o.tam, semilla: o.semilla, color: o.color }), { en: [0, 0, 0] });
  p.esfera({ radio: o.tam * 0.46, achata: 0.32, en: [0, o.tam * 0.72, 0], color: o.nieve, funde: true });
  p.esfera({ radio: o.tam * 0.6, achata: 0.18, en: [0, 0.03, 0], color: o.nieve, tinta: false });
  return p.fin();
});
