// Plató puerto: faro de franjas blancas y rojas con su linterna (13 m), para la otra orilla.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('puerto_faro', {
  mundo: 'comun',
  desc: 'Faro troncocónico de franjas blanca y roja (13 m) con balconcillo, linterna que brilla y cúpula.',
  op: { alto: 11, radio: 1.6, color: '#fbf6ea', color2: '#d8342c', franjas: 4 },
}, (o) => {
  const p = new Pieza('puerto_faro', { tinta: 'edificio' });
  const n = o.franjas * 2, h = o.alto / n, r2 = o.radio * 0.62;
  for (let i = 0; i < n; i++) {
    const a = o.radio + (r2 - o.radio) * (i / n), b = o.radio + (r2 - o.radio) * ((i + 1) / n);
    p.cilindro({ radio: a, radio2: b, alto: h, en: [0, i * h, 0], lados: 16, color: i % 2 ? o.color2 : o.color, funde: i > 0 });
  }
  const H = o.alto;
  p.cilindro({ radio: r2 + 0.45, alto: 0.18, en: [0, H, 0], lados: 16, color: '#2f3448' });
  p.cilindro({ radio: r2 * 0.75, alto: 1.3, en: [0, H + 0.18, 0], lados: 12, color: '#fff2a8', emite: '#ffe58a', fuerza: 1.2 });
  p.cilindro({ radio: r2 * 0.95, radio2: 0.05, alto: 1.1, en: [0, H + 1.48, 0], lados: 12, color: o.color2 });
  p.esfera({ radio: 0.16, en: [0, H + 2.6, 0], color: '#2f3448' });
  // puerta
  p.caja({ tam: [0.9, 1.9, 0.1], en: [0, 0, o.radio - 0.02], color: '#2456c8' });
  return p.fin();
});
