// Regadera de jardín (0,4 m) del plató «invernadero». El caño apunta a +X.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('invernadero_regadera', {
  mundo: 'naturaleza',
  desc: 'Regadera de jardín de 0,4 m con asa arriba y caño largo hacia +X rematado en alcachofa.',
  op: { color: '#e23b3b' },
}, (o) => {
  const p = new Pieza('invernadero_regadera');
  p.cilindro({ radio: 0.14, radio2: 0.12, alto: 0.3, lados: 16, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.125, alto: 0.02, lados: 16, en: [0, 0.3, 0], color: tono(o.color, 0.8), funde: true });
  p.tubo({ puntos: [[-0.1, 0.3, 0], [-0.02, 0.43, 0], [0.08, 0.3, 0]], radio: 0.016, color: tono(o.color, 0.85) });
  p.tubo({ puntos: [[-0.12, 0.25, 0], [-0.2, 0.18, 0], [-0.12, 0.08, 0]], radio: 0.014, color: tono(o.color, 0.85) });
  p.tubo({ puntos: [[0.11, 0.05, 0], [0.26, 0.2, 0], [0.36, 0.36, 0]], radio: 0.022, curva: false, color: o.color });
  p.cilindro({ radio: 0.028, radio2: 0.055, alto: 0.06, lados: 12, en: [0.36, 0.36, 0], gira: [0, 0, -40], color: '#f2c230' });
  return p.fin();
});
