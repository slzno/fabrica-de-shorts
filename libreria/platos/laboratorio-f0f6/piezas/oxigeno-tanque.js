// La pila de tanques de oxígeno de guardia (plató oxigeno): cinco o seis cilindros verdes con franja blanca, de pie y apoyados.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oxigeno_tanque', {
  mundo: 'actual',
  desc: 'Pila de tanques de oxígeno verdes (1,3 m, franja blanca, válvula roja) de pie en un corro de ~1,2 × 0,8 m, el último tumbado delante. `n`: cuántos de pie (5). partes.tanque0..N (pivote en su base), partes.valvula0..N giran en Y. Mira a +Z.',
  op: { n: 5, verde: '#2fb36a', franja: '#f6f3ea', valvula: '#e23b3b', tumbado: true },
}, (o) => {
  const p = new Pieza('oxigeno_tanque');
  const R = 0.16, H = 1.15;
  const sitios = [[-0.42, -0.22], [-0.05, -0.28], [0.32, -0.2], [-0.25, 0.12], [0.12, 0.1], [0.45, 0.18], [-0.5, 0.25]];
  const uno = (g, i) => {
    g.cilindro({ radio: R, alto: H, color: o.verde, lados: 18 });
    g.esfera({ radio: R, media: true, en: [0, H, 0], color: o.verde, funde: true });
    g.cilindro({ radio: R + 0.01, alto: 0.09, en: [0, 0.92, 0], color: o.franja, funde: true });
    g.cilindro({ radio: R + 0.01, alto: 0.05, en: [0, 0.05, 0], color: '#1f7d48', funde: true });
    g.cilindro({ radio: 0.04, alto: 0.12, en: [0, H + 0.12, 0], color: '#c9ced8' });
    const v = g.parte('valvula' + i, { en: [0, H + 0.24, 0] });
    v.cilindro({ radio: 0.065, alto: 0.025, color: o.valvula });
    v.caja({ tam: [0.15, 0.025, 0.025], en: [0, 0.01, 0], color: o.valvula, funde: true });
  };
  const n = Math.min(o.n, sitios.length);
  for (let i = 0; i < n; i++) {
    const [x, z] = sitios[i];
    const t = p.parte('tanque' + i, { en: [x, 0, z] });
    uno(t, i);
  }
  if (o.tumbado) {
    // uno tumbado delante, sobre el suelo (rompe las verticales)
    const t = p.parte('tanque' + n, { en: [-0.05, R + 0.01, 0.55] });
    t.cilindro({ radio: R, alto: H, gira: [0, 0, 90], centro: true, color: o.verde, lados: 18 });
    t.cilindro({ radio: R + 0.01, alto: 0.09, gira: [0, 0, 90], centro: true, en: [0.35, 0, 0], color: o.franja, funde: true });
    t.esfera({ radio: R, en: [0.575, 0, 0], color: o.verde, funde: true });
    t.cilindro({ radio: 0.04, alto: 0.14, gira: [0, 0, 90], centro: true, en: [0.78, 0, 0], color: '#c9ced8' });
    t.cilindro({ radio: 0.065, alto: 0.025, gira: [0, 0, 90], centro: true, en: [0.86, 0, 0], color: o.valvula });
  }
  return p.fin();
});
