// Carámbanos colgando de un alero: fila de conos de hielo a lo largo de X. `en` = el borde del alero (cuelgan hacia abajo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_carambanos', { mundo: 'comun', desc: 'Fila de carámbanos de hielo colgando (a lo largo de X, `largo` m); `en` es el borde de donde cuelgan.', op: { largo: 6, n: 16, alto: 0.6, color: '#bfe6ff', semilla: 1 } }, (o) => {
  const p = new Pieza('calle_carambanos');
  let s = o.semilla * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  p.caja({ tam: [o.largo, 0.1, 0.16], centro: true, en: [0, -0.04, 0], color: '#f4f8ff' });   // reborde de nieve
  for (let i = 0; i < o.n; i++) {
    const x = -o.largo / 2 + 0.15 + (i + r() * 0.5) * ((o.largo - 0.3) / o.n), h = o.alto * (0.4 + r() * 0.9), rad = 0.045 + r() * 0.04;
    p.cilindro({ radio: 0.005, radio2: rad, alto: h, lados: 6, en: [x, -0.06 - h, 0.02], color: o.color, emite: '#9fd8ff', fuerza: 0.35, funde: i > 0 });
  }
  return p.fin();
});
