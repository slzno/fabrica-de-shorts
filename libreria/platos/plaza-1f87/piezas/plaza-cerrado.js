// Cartel CERRADO colgado de dos cordeles (origen en el centro del letrero; los cordeles suben `cuelga` m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('plaza_cerrado', {
  mundo: 'comun',
  desc: 'Letrero de tablas con CERRADO (1,7 × 0,52 m) colgado de dos cordeles; origen en el centro del letrero, mira a +Z.',
  op: { texto: 'CERRADO', ancho: 1.7, alto: 0.52, fondo: '#d8262c', colorTexto: '#ffffff', cuelga: 0.42 },
}, (o) => {
  const p = new Pieza('plaza_cerrado');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.1, H + 0.1, 0.05], centro: true, en: [0, 0, 0], color: '#6e4a2c' });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, 0, 0.027], fondo: o.fondo, colorTexto: o.colorTexto, borde: '#ffffff' });
  for (const sx of [-1, 1]) {
    p.cilindro({ radio: 0.012, alto: o.cuelga, lados: 5, en: [sx * W * 0.4, H / 2 + 0.05, 0], color: '#3a2a1e', sombra: false });
    p.esfera({ radio: 0.03, en: [sx * W * 0.4, H / 2 + 0.05, 0.03], lados: 6, color: '#c9ced8', funde: true });
  }
  return p.fin();
});
