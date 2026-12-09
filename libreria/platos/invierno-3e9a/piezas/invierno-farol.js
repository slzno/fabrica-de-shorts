// Farol de aceite colgado de un gancho (0,45 m): el cristal emite y da un charco de luz cálida que parpadea un poco.
// `en` es el gancho (de donde cuelga). Para el anclaje del aprendiz en las noches de invierno. partes.llama.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('invierno_farol', {
  mundo: 'comun',
  desc: 'Farol de aceite colgado de un gancho (`en` = el gancho; cuelga 0,6 m). Emite y da luz cálida. partes.llama.',
  op: { color: '#2f3340', luz: true, colorLuz: '#ffc46b', fuerza: 2.4, alcance: 11 },
}, (o) => {
  const p = new Pieza('invierno_farol');
  p.cilindro({ radio: 0.012, alto: 0.16, lados: 5, en: [0, -0.16, 0], color: o.color });                 // alambre
  p.cilindro({ radio: 0.06, radio2: 0.02, alto: 0.06, lados: 8, en: [0, -0.22, 0], color: o.color });   // asa
  p.cilindro({ radio: 0.15, radio2: 0.05, alto: 0.1, lados: 8, en: [0, -0.32, 0], color: o.color });    // sombrerete
  const ll = p.parte('llama', { en: [0, -0.52, 0] });
  ll.cilindro({ radio: 0.11, alto: 0.2, lados: 8, centro: true, color: '#ffe3a0', emite: '#ffb43c', fuerza: 2.2 });
  for (const a of [0, 90, 180, 270]) {
    const r = (a * Math.PI) / 180;
    p.caja({ tam: [0.02, 0.22, 0.02], centro: true, en: [Math.cos(r) * 0.115, -0.52, Math.sin(r) * 0.115], color: o.color });
  }
  p.cilindro({ radio: 0.14, alto: 0.05, lados: 8, en: [0, -0.67, 0], color: o.color });                 // base
  if (o.luz) p.luz({ en: [0, -0.55, 0.15], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.12 });
  return p.fin();
});
