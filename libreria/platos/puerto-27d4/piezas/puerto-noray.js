// Plató puerto: noray de hierro con su cabo de amarre. `cabo`: [dx, dy, dz] desde la cabeza del noray hasta donde se ata
// (null = sin cabo); `caida` = cuánto cuelga en el centro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('puerto_noray', {
  mundo: 'comun',
  desc: 'Noray de hierro (0,5 m) con cabo de amarre que va hasta `cabo` (relativo) colgando `caida` m.',
  op: { color: '#2f3448', cabo: null, caida: 0.35, colorCabo: '#f0e2b6' },
}, (o) => {
  const p = new Pieza('puerto_noray');
  p.cilindro({ radio: 0.26, alto: 0.08, en: [0, 0.01, 0], lados: 12, color: o.color });
  p.cilindro({ radio: 0.15, radio2: 0.18, alto: 0.36, en: [0, 0.09, 0], lados: 12, color: o.color, funde: true });
  p.cilindro({ radio: 0.24, alto: 0.09, en: [0, 0.45, 0], lados: 12, color: o.color, funde: true });
  // vueltas de cabo al cuello
  p.tubo({ puntos: [[0.19, 0.3, 0], [0, 0.32, 0.19], [-0.19, 0.3, 0], [0, 0.28, -0.19]], cerrado: true, radio: 0.045, lados: 6, color: o.colorCabo });
  if (o.cabo) {
    const [dx, dy, dz] = o.cabo, y0 = 0.3, n = 7, pts = [];
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      pts.push([dx * k, y0 + dy * k - o.caida * 4 * k * (1 - k), dz * k]);
    }
    p.tubo({ puntos: pts, radio: 0.04, lados: 6, color: o.colorCabo });
  }
  return p.fin();
});
