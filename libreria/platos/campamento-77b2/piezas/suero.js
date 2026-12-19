// El objeto del chiste: el sobrecito de sal y azúcar (suero oral) y lo que daba la abuela (salero y cono de piloncillo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('suero_sobrecito', { mundo: 'comun', desc: 'Sobrecito de papel de sal y azúcar (0,22 × 0,3 m, grande para que se vea), blanco con franja naranja, una gota azul y letras «SAL + AZÚCAR». De pie e inclinado, mira a +Z.', op: { color: '#fbf7ee', franja: '#ff7a1a', texto: 'SAL+AZÚCAR' } }, (o) => {
  const p = new Pieza('suero_sobrecito');
  const g = p.parte('sobre', { en: [0, 0, 0], gira: [-12, 0, 0] });
  g.caja({ tam: [0.22, 0.3, 0.025], color: o.color });
  for (let i = 0; i < 6; i++) g.caja({ tam: [0.034, 0.02, 0.026], en: [-0.09 + i * 0.036, 0.3, 0], color: o.color, funde: true });
  g.caja({ tam: [0.222, 0.06, 0.027], en: [0, 0.2, 0], color: o.franja, funde: true });
  g.esfera({ radio: 0.032, en: [0, 0.12, 0.016], escala: [1, 1.25, 0.35], color: '#3fa2ff' });
  g.cartel({ texto: o.texto, tam: [0.2, 0.05], en: [0, 0.045, 0.016], fondo: o.color, colorTexto: '#2b3558' });
  return p.fin();
});

registrar('suero_piloncillo', { mundo: 'comun', desc: 'Lo de la abuela: cono de piloncillo marrón (0,16 m) y salero blanco de cerámica (0,14 m) juntos, para una mesa o el suelo. Origen en la base.', op: { color: '#8a4a1c' } }, (o) => {
  const p = new Pieza('suero_piloncillo');
  p.cilindro({ radio: 0.07, radio2: 0.025, alto: 0.16, en: [-0.07, 0, 0], color: o.color, lados: 12, plana: true });
  p.cilindro({ radio: 0.045, alto: 0.11, en: [0.08, 0, 0.01], color: '#f4f1ea', lados: 16 });
  p.esfera({ radio: 0.045, media: true, en: [0.08, 0.11, 0.01], color: '#c9ced8' });
  for (let i = 0; i < 5; i++) p.esfera({ radio: 0.008, en: [0.15 + (i % 3) * 0.02, 0.005, 0.04 + (i % 2) * 0.03], color: '#ffffff', tinta: false });
  return p.fin();
});
