// Bloque liso de color (vigas, pilares, tarimas, cojines del plató casa_te). `tam: [ancho, alto, fondo]`, base en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('casa_te-bloque', {
  mundo: 'comun',
  desc: 'Bloque liso de color: tam [ancho, alto, fondo], base en y = 0. `edificio: true` para vigas y pilares.',
  op: { tam: [1, 1, 1], color: '#8a4a2a', edificio: false, redondo: false },
}, (o) => {
  const p = new Pieza('casa_te-bloque', o.edificio ? { tinta: 'edificio' } : {});
  const [w, h, d] = o.tam;
  if (o.redondo) p.cilindro({ radio: w / 2, alto: h, lados: 20, color: o.color });
  else p.caja({ tam: [w, h, d], color: o.color });
  return p.fin();
});
