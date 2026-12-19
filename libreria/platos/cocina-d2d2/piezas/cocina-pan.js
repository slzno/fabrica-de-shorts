// Plató «cocina»: hogaza de pan de dibujos (~0,4 m) sobre una bandeja de hierro con su pala de madera, que baja al suelo.
// El origen es el centro de la base de la hogaza (sobre la bandeja); la pala sale hacia +Z y apoya en el suelo a `altura` m.
// partes.dorado (visible) y partes.quemado (oculta en reposo): para quemarlo, dorado.visible = false y quemado.visible = true.
import { Pieza, registrar } from '../motor/src/motor.js';

function hogaza(h, color, corte, oscuro) {
  h.esfera({ radio: 0.2, en: [0, 0.105, 0], escala: [1, 0.55, 0.66], color });
  for (const [x, g] of [[-0.095, 14], [0, 0], [0.095, -14]]) {
    const y = 0.105 + 0.11 * Math.sqrt(Math.max(0, 1 - (x / 0.2) ** 2)) - 0.006;
    h.caja({ tam: [0.028, 0.014, 0.11], en: [x, y, 0], gira: [0, 18, g], centro: true, color: corte, ...(oscuro ? { emite: corte, fuerza: 1.2 } : {}) });
  }
}

registrar('cocina_pan', {
  mundo: 'comun',
  desc: 'Hogaza de pan (0,4 m) dorada con cortes, en bandeja con pala de madera que baja al suelo. partes.dorado / partes.quemado (oculta).',
  op: { altura: 0.24, quemado: false, pala: true },
}, (o) => {
  const p = new Pieza('pan');
  // bandeja de hierro con reborde
  p.caja({ tam: [0.5, 0.025, 0.36], en: [0, -0.03, 0], color: '#3a3f52' });
  for (const z of [-0.18, 0.18]) p.caja({ tam: [0.5, 0.04, 0.02], en: [0, -0.03, z], color: '#4a5066' });
  // la pala: mango de madera que baja hasta el suelo, hacia +Z
  if (o.pala) {
    p.caja({ tam: [0.14, 0.02, 0.1], en: [0, -0.05, 0.22], color: '#c08a4a' });
    p.tubo({ puntos: [[0, -0.04, 0.26], [0, -o.altura * 0.5, 0.6], [0, -o.altura + 0.03, 0.95]], radio: 0.022, color: '#a9703c' });
  }
  const dorado = p.parte('dorado');
  hogaza(dorado, '#e0a040', '#fbe2a0', false);
  const quemado = p.parte('quemado');
  hogaza(quemado, '#2a1a14', '#ff6a1a', true);
  // grietas
  for (const [x, z, g] of [[-0.14, 0.05, 30], [0.13, -0.05, -40], [0.05, 0.09, 70]]) {
    const y = 0.105 + 0.11 * Math.sqrt(Math.max(0, 1 - (x / 0.2) ** 2 - (z / 0.132) ** 2)) - 0.004;
    quemado.caja({ tam: [0.07, 0.012, 0.012], en: [x, y, z], gira: [0, g, 0], centro: true, color: '#0e0807' });
  }
  const g = p.fin();
  g.userData.partes.dorado.visible = !o.quemado;
  g.userData.partes.quemado.visible = !!o.quemado;
  return g;
});
