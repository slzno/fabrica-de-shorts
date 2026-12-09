// Montón de sillares cortados y cubo de argamasa con su paleta (delante de la torre de piedra). ~1,6 × 1,2 m, 1,1 de alto.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('plaza_sillares', {
  mundo: 'comun',
  desc: 'Montón de sillares de piedra apilados (1,6 × 1,2 m, 1,1 de alto) con un cubo de argamasa y su paleta al lado.',
  op: { color: '#cfc6b4', argamasa: '#e9e1cf', cubo: '#8a5a33' },
}, (o) => {
  const p = new Pieza('plaza_sillares');
  const t = tex.sillares({ color: o.color, columnas: 1 });
  const S = [[-0.45, 0, 0.25, 4], [0.42, 0, 0.2, -6], [-0.4, 0, -0.38, 8], [0.45, 0, -0.42, -3],
    [-0.05, 0.42, -0.05, 12], [0.1, 0.42, 0.42, -10], [-0.5, 0.42, -0.25, 2], [0.05, 0.84, 0.15, 20]];
  for (const [x, y, z, g] of S) p.caja({ tam: [0.82, 0.42, 0.55], en: [x, y, z], gira: g, textura: t });
  // cubo de argamasa con la paleta clavada
  p.cilindro({ radio: 0.3, radio2: 0.25, alto: 0.48, en: [1.25, 0, 0.45], lados: 12, color: o.cubo });
  p.cilindro({ radio: 0.32, alto: 0.05, en: [1.25, 0.42, 0.45], lados: 12, color: '#4a4a60' });
  p.cilindro({ radio: 0.27, alto: 0.03, en: [1.25, 0.46, 0.45], lados: 12, color: o.argamasa, tinta: false });
  p.caja({ tam: [0.05, 0.5, 0.05], en: [1.3, 0.45, 0.4], gira: [0, 0, -18], color: '#6e4a2c' });
  p.caja({ tam: [0.22, 0.02, 0.3], en: [1.18, 0.47, 0.4], gira: [0, 0, -18], color: '#9aa4b2' });
  return p.fin();
});
