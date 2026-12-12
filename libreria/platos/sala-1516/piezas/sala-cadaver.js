import { Pieza, registrar } from '../motor/src/motor.js';
// Cuerpo tapado con una sábana (1,8 m a lo largo de X; la cabeza en -X). Un pie descalzo asoma con su etiqueta.
// El origen va en la superficie donde se apoya (sobre la mesa de la morgue, y = 0,87).
registrar('sala_cadaver', { mundo: 'comun', desc: 'Cuerpo bajo una sábana blanca (1,8 m a lo largo de X, cabeza en -X) con un pie asomando y su etiqueta.', op: { sabana: '#f1efe6', piel: '#c9d3b8' } }, (o) => {
  const p = new Pieza('sala_cadaver');
  p.esfera({ radio: 0.5, en: [0, 0.1, 0], escala: [1.6, 0.36, 0.56], color: o.sabana });
  p.esfera({ radio: 0.14, en: [-0.78, 0.12, 0], escala: [1, 0.9, 1], color: o.sabana, funde: true });
  p.esfera({ radio: 0.5, en: [-0.25, 0.15, 0], escala: [0.6, 0.3, 0.6], color: o.sabana, funde: true });
  for (const z of [-0.1, 0.1]) p.esfera({ radio: 0.08, en: [0.72, 0.2, z], escala: [0.8, 1.3, 0.9], color: o.sabana, funde: true });
  p.esfera({ radio: 0.5, en: [0.08, 0.02, 0], escala: [1.9, 0.06, 0.7], color: o.sabana, funde: true });
  p.caja({ tam: [0.16, 0.1, 0.09], en: [0.95, 0.12, 0.1], color: o.piel });
  p.esfera({ radio: 0.05, en: [1.03, 0.2, 0.1], escala: [0.7, 1.2, 1], color: o.piel, funde: true });
  p.caja({ tam: [0.02, 0.12, 0.08], en: [1.08, 0.08, 0.1], color: '#f2d48a' });
  return p.fin();
});
