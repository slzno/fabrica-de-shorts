// Atrezo de la zanja de Schliemann (plató «zanja»).
//   zanja-tablas      — pila de tablones en el suelo.
//   zanja-puntal      — viga de madera que apuntala las dos paredes de la zanja (con sus tablas contra cada pared).
//   zanja-herramienta — pico o pala apoyados (inclinados hacia -X con `inclina` > 0).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('zanja-tablas', {
  mundo: 'comun',
  desc: 'Pila de tablones sueltos (largo 2,4 m a lo largo de X), algo desordenados.',
  op: { largo: 2.4, n: 4, color: '#b98a55', semilla: 1 },
}, (o) => {
  const p = new Pieza('zanja-tablas');
  let s = o.semilla * 7919;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.n; i++) {
    p.caja({ tam: [o.largo, 0.06, 0.28], en: [(r() - 0.5) * 0.3, i * 0.06, (r() - 0.5) * 0.25], gira: [0, (r() - 0.5) * 14, 0],
      textura: tex.madera({ color: i % 2 ? o.color : '#a5743f', semilla: i + o.semilla }) });
  }
  return p.fin();
});

registrar('zanja-puntal', {
  mundo: 'comun',
  desc: 'Puntal de madera que cruza la zanja a lo ancho (eje X) a la altura de `en`, con una tabla vertical contra cada pared.',
  op: { ancho: 6, color: '#8a5a32' },
}, (o) => {
  const p = new Pieza('zanja-puntal');
  const T = tex.madera({ color: o.color, semilla: 4 });
  p.caja({ tam: [o.ancho - 0.16, 0.24, 0.24], en: [0, 0, 0], textura: T });
  for (const sx of [-1, 1]) p.caja({ tam: [0.08, 2.4, 0.4], en: [sx * (o.ancho / 2 - 0.05), -1.08, 0], textura: tex.tablones({ color: '#a5743f' }) });
  return p.fin();
});

registrar('zanja-herramienta', {
  mundo: 'comun',
  desc: 'Pico ("pico") o pala ("pala") de mango de madera, inclinado `inclina` grados (positivo: la punta de arriba hacia -X).',
  op: { tipo: 'pico', inclina: 18, color: '#9a6535', hierro: '#5d6274' },
}, (o) => {
  const p = new Pieza('zanja-herramienta');
  const h = p.parte('h', { gira: [0, 0, o.inclina] });
  if (o.tipo === 'pala') {
    h.caja({ tam: [0.26, 0.34, 0.04], en: [0, 0.01, 0], color: o.hierro });
    h.cilindro({ radio: 0.025, alto: 1.05, en: [0, 0.3, 0], color: o.color, lados: 8 });
    h.caja({ tam: [0.18, 0.04, 0.04], en: [0, 1.35, 0], color: o.color });
  } else {
    h.cilindro({ radio: 0.03, alto: 0.95, en: [0, 0.02, 0], color: o.color, lados: 8 });
    h.cilindro({ radio: 0.035, radio2: 0.005, alto: 0.38, en: [0.02, 0.97, 0], gira: [0, 0, -84], color: o.hierro, lados: 6 });
    h.cilindro({ radio: 0.035, radio2: 0.005, alto: 0.38, en: [-0.02, 0.97, 0], gira: [0, 0, 84], color: o.hierro, lados: 6 });
  }
  return p.fin();
});
