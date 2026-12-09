// Farol de barco colgado de un bao (plató «bodega»): el origen es el punto del techo; cuelga `cuelga` m de su cadena.
// Jaula de latón, cristal que emite y luz cálida que parpadea un poco. partes.farol (para mecerlo: rotation.z).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bodega_farol', {
  mundo: 'comun',
  desc: 'Farol de barco de latón colgado de una cadena (origen = punto del techo). Luz cálida. partes.farol.',
  op: { cuelga: 0.6, color: '#d9a22b', vidrio: '#ffcf70', luz: true, colorLuz: '#ffb25a', fuerza: 2.6, alcance: 7 },
}, (o) => {
  const p = new Pieza('bodega_farol');
  const f = p.parte('farol', { en: [0, 0, 0] });
  const y = -o.cuelga;
  f.cilindro({ radio: 0.012, alto: o.cuelga, en: [0, y, 0], lados: 6, color: '#2e2a36' });
  f.tubo({ puntos: [[-0.06, y - 0.02, 0], [-0.05, y + 0.05, 0], [0, y + 0.08, 0], [0.05, y + 0.05, 0], [0.06, y - 0.02, 0]], radio: 0.012, color: o.color });
  f.cilindro({ radio: 0.15, radio2: 0.04, alto: 0.12, en: [0, y - 0.12, 0], lados: 10, color: o.color });
  f.cilindro({ radio: 0.105, alto: 0.32, en: [0, y - 0.44, 0], lados: 12, color: o.vidrio, emite: o.vidrio, fuerza: 2.6 });
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.6; f.cilindro({ radio: 0.014, alto: 0.34, en: [Math.cos(a) * 0.115, y - 0.45, Math.sin(a) * 0.115], lados: 6, color: o.color, funde: true }); }
  f.cilindro({ radio: 0.14, alto: 0.06, en: [0, y - 0.5, 0], lados: 12, color: o.color });
  if (o.luz) p.luz({ en: [0, y - 0.3, 0.05], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.12 });
  return p.fin();
});
