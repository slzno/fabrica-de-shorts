// Plató «cocina»: cuchillo de cocinero grande, de pie con el filo hacia abajo (para cortar). Hoja hacia +X, mango a −X.
// Origen: el filo bajo la virola (y = 0 toca la tabla). Se mueve entero (id) con alFotograma.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_cuchillo', { mundo: 'comun', desc: 'Cuchillo de cocinero grande (0,52 m), de pie con el filo abajo; hoja a +X, mango a −X; origen en el filo junto al mango.', op: { hoja: '#cfd8e3', mango: '#2b2230', escala: 1 } }, (o) => {
  const p = new Pieza('cocina_cuchillo');
  const k = o.escala;
  const forma = [[0, 0], [0.24, 0], [0.31, 0.015], [0.36, 0.045], [0.38, 0.085], [0.0, 0.085]].map(([x, y]) => [x * k, y * k]);
  p.extrusion({ forma, fondo: 0.008 * k, color: o.hoja });
  // brillo del filo
  p.caja({ tam: [0.24 * k, 0.008 * k, 0.0095 * k], en: [0.12 * k, 0, 0], color: '#ffffff', emite: '#ffffff', fuerza: 0.4, funde: true });
  // virola y mango
  p.caja({ tam: [0.02 * k, 0.07 * k, 0.022 * k], en: [-0.01 * k, 0.012 * k, 0], color: '#9aa4b2' });
  p.caja({ tam: [0.14 * k, 0.034 * k, 0.03 * k], en: [-0.09 * k, 0.04 * k, 0], color: o.mango });
  for (const x of [-0.05, -0.1, -0.14]) p.cilindro({ radio: 0.006 * k, alto: 0.032 * k, en: [x * k, 0.057 * k, 0], gira: [90, 0, 0], centro: true, color: '#d9dee6', tinta: false });
  return p.fin();
});
