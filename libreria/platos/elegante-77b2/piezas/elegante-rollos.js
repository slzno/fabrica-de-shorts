// Rollos de venda blanca apilados (para la mesa del doctor).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('elegante-rollos', {
  mundo: 'comun',
  desc: 'Pila de rollos de venda blanca (n rollos de 0,09 m de radio), unos tumbados en pirámide y uno de pie con la punta suelta.',
  op: { n: 6, color: '#ffffff', semilla: 1 },
}, (o) => {
  const p = new Pieza('elegante-rollos');
  const R = 0.07, L = 0.13;
  let k = 0;
  const filas = [3, 2, 1];
  for (let f = 0; f < filas.length && k < o.n; f++) {
    for (let i = 0; i < filas[f] && k < o.n; i++, k++) {
      const x = (i - (filas[f] - 1) / 2) * R * 2.05;
      p.cilindro({ radio: R, alto: L, lados: 14, gira: [90, 0, 0], centro: true, en: [x, R + f * R * 1.75, 0], color: k % 2 ? o.color : '#f3f6fb' });
      p.cilindro({ radio: R * 0.3, alto: L + 0.004, lados: 10, gira: [90, 0, 0], centro: true, en: [x, R + f * R * 1.75, 0], color: '#dfe6f0', funde: true, tinta: false });
    }
  }
  p.cilindro({ radio: R, alto: L, lados: 14, en: [0.3, 0, 0.02], color: o.color });
  p.caja({ tam: [0.11, 0.004, 0.3], en: [0.3, 0.002, 0.2], color: o.color });
  return p.fin();
});
