// Farolillo de papel rojo colgado de su cordel (de la librería: interior-farolillo, del plató interior-507c).
// El origen es el punto de donde cuelga (el techo); el globo queda `alto` m más abajo. Emite y, con `luz`, da luz cálida.
import { Pieza, registrar } from '../motor/src/motor.js';

const HIERRO = '#33333f';

registrar('salon-farolillo', {
  mundo: 'medieval',
  desc: 'Farolillo de papel rojo colgado de su cordel (el origen es el punto de donde cuelga). Emite y da luz cálida.',
  op: { alto: 0.8, color: '#ff5a3a', luz: true, fuerza: 1.8, alcance: 6.5, colorLuz: '#ffc888' },
}, (o) => {
  const p = new Pieza('salon-farolillo');
  const h = o.alto;
  p.cilindro({ radio: 0.012, alto: h - 0.3, en: [0, -(h - 0.3), 0], lados: 5, color: HIERRO, tinta: false });
  p.cilindro({ radio: 0.12, alto: 0.06, en: [0, -h + 0.24, 0], lados: 12, color: '#2a2230' });
  p.esfera({ radio: 0.24, achata: 1.15, en: [0, -h, 0], lados: 16, color: o.color, emite: o.color, fuerza: 1.5 });
  p.cilindro({ radio: 0.12, alto: 0.06, en: [0, -h - 0.33, 0], lados: 12, color: '#2a2230' });
  p.cilindro({ radio: 0.015, alto: 0.18, en: [0, -h - 0.5, 0], lados: 5, color: '#f2b632', tinta: false });
  if (o.luz) p.luz({ en: [0, -h, 0.05], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
