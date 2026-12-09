import { Pieza, registrar } from '../motor/src/motor.js';

// Tuberías bajo el techo a lo largo de X (origen = punto alto del lado izquierdo), una baja por la pared con su volante rojo.
registrar('radio_tuberias', { mundo: 'actual', desc: 'Haz de 3 tuberías a lo largo de X (`largo`) colgadas del techo; una baja `baja` m en x = `xBaja` con volante rojo.', op: { largo: 4.4, baja: 1.2, xBaja: 1.9, colores: ['#c9c3ad', '#d93a2b', '#e8b931'] } }, (o) => {
  const p = new Pieza('radio_tuberias');
  const L = o.largo;
  o.colores.forEach((c, i) => p.tubo({ puntos: [[0, -i * 0.12, i * 0.12], [L, -i * 0.12, i * 0.12]], radio: 0.045 - i * 0.008, lados: 10, curva: false, color: c }));
  for (let x = 0.4; x < L; x += 1.1) p.caja({ tam: [0.05, 0.3, 0.3], en: [x, -0.28, 0.12], color: '#3a3f3a' });
  p.tubo({ puntos: [[o.xBaja, 0, 0], [o.xBaja, -o.baja, 0]], radio: 0.045, lados: 10, curva: false, color: o.colores[0] });
  p.cilindro({ radio: 0.13, alto: 0.025, lados: 16, en: [o.xBaja, -o.baja * 0.6, 0.08], gira: [90, 0, 0], centro: true, color: '#d93a2b' });
  p.cilindro({ radio: 0.06, alto: 0.08, lados: 10, en: [o.xBaja, -o.baja * 0.6, 0.03], gira: [90, 0, 0], centro: true, color: '#9aa09a' });
  return p.fin();
});
