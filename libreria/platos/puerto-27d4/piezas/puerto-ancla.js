// Plató puerto: ancla de hierro de almirantazgo (1,7 m), de pie sobre sus uñas, con cepo de madera arriba.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('puerto_ancla', {
  mundo: 'comun',
  desc: 'Ancla negra de 1,7 m de pie (los brazos en el plano XY, se ve entera desde +Z), con argolla y cepo de madera.',
  op: { alto: 1.7, color: '#2b2f44', cepo: '#8a5a33' },
}, (o) => {
  const p = new Pieza('puerto_ancla');
  const H = o.alto, R = H * 0.38;
  // caña
  p.cilindro({ radio: 0.06, alto: H - 0.2, en: [0, 0.2, 0], lados: 8, color: o.color });
  // brazos en arco
  const arco = [];
  for (let k = 0; k <= 8; k++) { const a = Math.PI * (1.05 + (k / 8) * 0.9); arco.push([Math.cos(a) * R, R * 0.55 + 0.2 + Math.sin(a) * R * 0.55 + 0.1, 0]); }
  p.tubo({ puntos: arco, radio: 0.065, lados: 8, color: o.color });
  // uñas
  for (const s of [-1, 1]) {
    const [x, y] = s < 0 ? arco[0] : arco[arco.length - 1];
    p.extrusion({ forma: [[0, -0.05], [s * 0.22, 0.18], [0, 0.32]], fondo: 0.08, en: [x, y - 0.05, -0.04], color: o.color });
  }
  // cepo y argolla
  p.cilindro({ radio: 0.07, alto: R * 1.8, centro: true, en: [0, H - 0.32, 0], gira: [0, 0, 90], lados: 8, color: o.cepo });
  p.tubo({ puntos: [[0, H - 0.04, 0], [0.13, H + 0.08, 0], [0, H + 0.22, 0], [-0.13, H + 0.08, 0]], cerrado: true, radio: 0.035, lados: 6, color: o.color });
  return p.fin();
});
