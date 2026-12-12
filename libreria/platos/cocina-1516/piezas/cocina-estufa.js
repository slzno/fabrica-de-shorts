// Plató «cocina»: estufa de leña de hierro con su tubo al techo, puerta con fuego que brilla y una tetera encima.
// Mira a +Z; 0,8 × 0,6 m, encimera a 0,85 m; el tubo sube hasta `tubo` m. Luz cálida opcional. partes.fuego.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_estufa', {
  mundo: 'comun',
  desc: 'Estufa de leña de hierro con tubo, fuego que asoma por la puerta y tetera roja encima (0,8 × 0,6 m). Mira a +Z.',
  op: { color: '#2f3446', tetera: '#e23b3b', tubo: 3, luz: true, fuerza: 1.4, alcance: 4 },
}, (o) => {
  const p = new Pieza('estufa');
  for (const x of [-0.33, 0.33]) for (const z of [-0.24, 0.24]) p.cilindro({ radio: 0.04, radio2: 0.03, alto: 0.14, en: [x, 0, z], color: o.color, lados: 8 });
  p.caja({ tam: [0.8, 0.66, 0.6], en: [0, 0.14, 0], color: o.color });
  p.caja({ tam: [0.86, 0.05, 0.66], en: [0, 0.8, 0], color: '#454c63' });
  for (const x of [-0.18, 0.2]) p.cilindro({ radio: 0.12, alto: 0.015, en: [x, 0.85, 0.05], color: '#1e2230', lados: 16, funde: true });
  // la puerta del hogar con el fuego
  p.caja({ tam: [0.44, 0.32, 0.03], en: [0, 0.3, 0.3], color: '#3d4458' });
  const fuego = p.parte('fuego', { en: [0, 0.34, 0.32] });
  fuego.caja({ tam: [0.3, 0.2, 0.01], en: [0, 0, 0], color: '#ff8a1f', emite: '#ff6a10', fuerza: 2.2, tinta: false });
  for (const x of [-0.1, 0, 0.1]) fuego.caja({ tam: [0.025, 0.2, 0.02], en: [x, 0, 0.005], color: '#1e2230', tinta: false });
  p.cilindro({ radio: 0.035, alto: 0.03, en: [0.25, 0.42, 0.31], gira: [90, 0, 0], centro: true, color: '#f6c32c', lados: 8 });
  // el tubo de humos
  p.cilindro({ radio: 0.08, alto: o.tubo - 0.85, en: [0.2, 0.85, -0.18], color: '#3a4155', lados: 12 });
  // la tetera
  p.torno({ perfil: [[0.0, 0], [0.13, 0.0], [0.15, 0.07], [0.12, 0.16], [0.05, 0.2], [0.0, 0.2]], en: [-0.18, 0.865, 0.05], color: o.tetera });
  p.tubo({ puntos: [[-0.06, 0.92, 0.05], [0.04, 0.99, 0.05], [0.08, 1.04, 0.05]], radio: 0.022, color: o.tetera });
  p.tubo({ puntos: [[-0.27, 1.05, 0.05], [-0.18, 1.13, 0.05], [-0.09, 1.05, 0.05]], radio: 0.014, curva: true, color: '#2a2433' });
  if (o.luz) p.luz({ en: [0, 0.4, 0.6], color: '#ff9a40', fuerza: o.fuerza, alcance: o.alcance, parpadea: true });
  return p.fin();
});
