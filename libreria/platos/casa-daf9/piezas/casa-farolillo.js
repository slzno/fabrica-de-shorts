// Plató «casa»: farolillo de papel rojo colgado de una viga (el origen es el punto de donde cuelga).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('casa_farolillo', {
  mundo: 'comun',
  desc: 'Farolillo de papel rojo colgado de su cordel (el origen es el punto de donde cuelga; cuelga `alto` m). Emite y da luz cálida.',
  op: { alto: 0.6, color: '#ff4a2e', luz: true, fuerza: 1.6, alcance: 6, colorLuz: '#ffc888' },
}, (o) => {
  const p = new Pieza('casa_farolillo');
  const h = o.alto;
  p.cilindro({ radio: 0.01, alto: h - 0.28, en: [0, -(h - 0.28), 0], lados: 5, color: '#33333f', tinta: false });
  p.cilindro({ radio: 0.1, alto: 0.05, en: [0, -h + 0.22, 0], lados: 12, color: '#2a2230' });
  p.esfera({ radio: 0.21, achata: 1.15, en: [0, -h, 0], lados: 16, color: o.color, emite: o.color, fuerza: 1.5 });
  p.cilindro({ radio: 0.1, alto: 0.05, en: [0, -h - 0.29, 0], lados: 12, color: '#2a2230' });
  p.cilindro({ radio: 0.014, alto: 0.16, en: [0, -h - 0.45, 0], lados: 5, color: '#f2b632', tinta: false });
  if (o.luz) p.luz({ en: [0, -h, 0.05], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
