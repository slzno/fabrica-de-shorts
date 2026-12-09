// Panel de papel de arroz con su celosía de madera oscura (plató casa_te). Trasera en z = 0, nace en el suelo, mira a +Z.
// El papel emite un poco (luz cálida de detrás). Sin partes.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('casa_te-shoji', {
  mundo: 'comun',
  desc: 'Panel corredero de papel con celosía de madera (ancho × alto); trasera en z = 0, nace en el suelo.',
  op: { ancho: 0.9, alto: 2.2, madera: '#4a2a1a', papel: '#fff1cf', brillo: 0.35, nx: 3, ny: 5 },
}, (o) => {
  const p = new Pieza('casa_te-shoji', { tinta: 'edificio' });
  const W = o.ancho, A = o.alto, m = 0.06, z = 0.02;
  p.caja({ tam: [W - m, A - m, 0.01], en: [0, m / 2, 0.005], color: o.papel, emite: o.papel, fuerza: o.brillo });
  p.caja({ tam: [m, A, 0.05], en: [-W / 2 + m / 2, 0, z], color: o.madera });
  p.caja({ tam: [m, A, 0.05], en: [W / 2 - m / 2, 0, z], color: o.madera, funde: true });
  p.caja({ tam: [W, m, 0.05], en: [0, A - m, z], color: o.madera, funde: true });
  p.caja({ tam: [W, 0.16, 0.05], en: [0, 0, z], color: o.madera, funde: true });
  for (let i = 1; i < o.nx; i++) p.caja({ tam: [0.022, A - 0.2, 0.03], en: [-W / 2 + (W * i) / o.nx, 0.14, z], color: o.madera, funde: true });
  for (let j = 1; j < o.ny; j++) p.caja({ tam: [W - 0.06, 0.022, 0.03], en: [0, 0.16 + ((A - 0.22) * j) / o.ny, z], color: o.madera, funde: true });
  return p.fin();
});
