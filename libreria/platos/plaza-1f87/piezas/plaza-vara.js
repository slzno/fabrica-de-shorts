// Vara de medir del jurado: poste de 4 m con rayas rojas y blancas cada 0,5 m sobre una base pequeña (origen en el suelo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('plaza_vara', {
  mundo: 'comun',
  desc: 'Vara de medir de 4 m (rayas rojas y blancas cada 0,5 m) sobre una base de 0,36 m. partes.vara (pivote en la base).',
  op: { alto: 4, radio: 0.035, tramo: 0.5, color: '#e0262f', color2: '#ffffff', base: '#3f4254' },
}, (o) => {
  const p = new Pieza('plaza_vara');
  p.cilindro({ radio: 0.18, radio2: 0.15, alto: 0.06, lados: 14, en: [0, 0.01, 0], color: o.base });
  const v = p.parte('vara', { en: [0, 0.07, 0] });
  v.cilindro({ radio: 0.06, radio2: 0.045, alto: 0.1, lados: 10, en: [0, 0, 0], color: o.base });
  const n = Math.round(o.alto / o.tramo);
  for (let i = 0; i < n; i++) {
    v.cilindro({ radio: o.radio, alto: o.tramo, lados: 10, en: [0, i * o.tramo, 0], color: i % 2 ? o.color2 : o.color, funde: i > 0 });
    if (i > 0) v.caja({ tam: [0.12, 0.018, 0.02], en: [o.radio + 0.04, i * o.tramo - 0.009, 0], color: '#22242e', tinta: false });
  }
  v.esfera({ radio: o.radio * 1.6, en: [0, o.alto + o.radio * 0.8, 0], lados: 10, color: '#f6c32c' });
  return p.fin();
});
