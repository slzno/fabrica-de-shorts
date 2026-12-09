// Garita de frontera de madera (1,4 × 1,4 m, 2,6 de alto), puerta y ventanuco hacia +Z; esquinas a rayas.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('campo_caseta', {
  mundo: 'comun',
  desc: 'Garita de frontera de madera (1,4 m de lado, 2,6 de alto) con tejadillo, puerta abierta y esquinas a rayas; mira a +Z.',
  op: { color: '#d9cfb8', raya: '#c8312b', tejado: '#5a4a3a' },
}, (o) => {
  const p = new Pieza('campo_caseta');
  p.caja({ tam: [1.4, 2.2, 1.4], en: [0, 0, 0], textura: tex.tablones({ color: o.color }) });
  p.caja({ tam: [1.7, 0.12, 1.7], en: [0, 2.2, 0], color: o.tejado });
  p.caja({ tam: [1.2, 0.3, 1.2], en: [0, 2.32, 0], color: o.tejado, funde: true });
  p.caja({ tam: [0.7, 1.8, 0.04], en: [-0.25, 0.02, 0.71], color: '#2a2420' });       // puerta (hueco oscuro)
  p.caja({ tam: [0.36, 0.3, 0.04], en: [0.38, 1.35, 0.71], color: '#ffe7a0', emite: '#ffd36a', fuerza: 0.6 }); // ventanuco
  for (const [x, z] of [[-0.72, 0.72], [0.72, 0.72], [-0.72, -0.72], [0.72, -0.72]]) {
    for (let k = 0; k < 5; k++) p.caja({ tam: [0.1, 0.22, 0.1], en: [x, 0.05 + k * 0.44, z], color: k % 2 ? '#f4f1e8' : o.raya });
  }
  return p.fin();
});
