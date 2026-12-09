// Estructura de la nave de la fábrica: pilar de hierro remachado, cercha del techo, gancho de grúa colgado y mesa con planos.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

const HIERRO = '#3a3f4c', OXIDO = '#8a4a2c';

registrar('fabrica_pilar', {
  mundo: 'comun',
  desc: 'Pilar de hierro de nave industrial (perfil en H de 0,45 m, alto 9) con zapata de hormigón y ménsula arriba.',
  op: { alto: 9, color: HIERRO },
}, (o) => {
  const p = new Pieza('fabrica_pilar');
  p.caja({ tam: [0.8, 0.25, 0.8], en: [0, 0, 0], color: '#9b978f' });
  p.caja({ tam: [0.45, o.alto - 0.25, 0.08], en: [0, 0.25, -0.2], color: o.color });
  p.caja({ tam: [0.45, o.alto - 0.25, 0.08], en: [0, 0.25, 0.2], color: o.color, funde: true });
  p.caja({ tam: [0.08, o.alto - 0.25, 0.34], en: [0, 0.25, 0], color: '#2c303a', funde: true });
  for (let y = 1.2; y < o.alto - 0.5; y += 1.6) p.caja({ tam: [0.5, 0.12, 0.5], en: [0, y, 0], color: OXIDO });
  p.caja({ tam: [1.2, 0.35, 0.5], en: [0, o.alto - 1.6, 0], color: o.color });
  return p.fin();
});

registrar('fabrica_cercha', {
  mundo: 'comun',
  desc: 'Cercha de hierro del techo a lo ancho de X (largo 26 m, canto 1,4 m); `en` = centro del cordón inferior.',
  op: { largo: 26, canto: 1.4, color: HIERRO },
}, (o) => {
  const p = new Pieza('fabrica_cercha');
  const L = o.largo, H = o.canto;
  p.caja({ tam: [L, 0.18, 0.2], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [L, 0.18, 0.2], en: [0, H, 0], color: o.color });
  const n = Math.round(L / 2);
  for (let i = 0; i < n; i++) {
    const x0 = -L / 2 + i * (L / n), x1 = x0 + L / n;
    p.tubo({ puntos: [[x0, 0.1, 0], [x1, H + 0.1, 0]], radio: 0.05, color: OXIDO, curva: false });
    p.caja({ tam: [0.1, H, 0.12], en: [x1, 0.09, 0], color: o.color, funde: true });
  }
  return p.fin();
});

registrar('fabrica_gancho', {
  mundo: 'comun',
  desc: 'Gancho de grúa colgado de su cadena: el origen es el punto de arriba, cuelga `alto` m. partes.gancho.',
  op: { alto: 3, color: '#e0a822' },
}, (o) => {
  const p = new Pieza('fabrica_gancho');
  const g = p.parte('gancho', { en: [0, 0, 0] });
  g.cilindro({ radio: 0.03, alto: o.alto, en: [0, -o.alto, 0], color: '#2a2c33', lados: 6 });
  g.caja({ tam: [0.36, 0.3, 0.2], en: [0, -o.alto - 0.3, 0], color: o.color });
  g.tubo({ puntos: [[0, -o.alto - 0.3, 0], [0, -o.alto - 0.6, 0], [0.12, -o.alto - 0.72, 0], [0.22, -o.alto - 0.6, 0], [0.2, -o.alto - 0.5, 0]], radio: 0.045, color: '#2a2c33' });
  return p.fin();
});

registrar('fabrica_mesa_planos', {
  mundo: 'comun',
  desc: 'Mesa de taller con planos azules desplegados, una regla y un tintero (1,8 × 0,9 m).',
  op: { semilla: 1 },
}, (o) => {
  const p = new Pieza('fabrica_mesa_planos');
  p.pon(hacer('mesa', { color: '#8a5a34' }), { en: [0, 0, 0] });
  const y = 0.79;
  p.caja({ tam: [1.1, 0.01, 0.7], en: [-0.2, y, 0], gira: [0, 6 * o.semilla, 0], color: '#2f5fb8', tinta: false });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.8 - i * 0.12, 0.012, 0.015], en: [-0.25, y, -0.2 + i * 0.13], gira: [0, 6 * o.semilla, 0], color: '#e8f0ff', tinta: false, sombra: false });
  p.caja({ tam: [0.012 + 0.001, 0.013, 0.5], en: [0.1, y, 0], gira: [0, 6 * o.semilla, 0], color: '#e8f0ff', tinta: false, sombra: false });
  p.caja({ tam: [0.6, 0.01, 0.45], en: [0.55, y + 0.005, 0.15], gira: [0, -12, 0], color: '#f1e6c8', tinta: false });
  p.caja({ tam: [0.7, 0.02, 0.05], en: [0.4, y + 0.02, -0.25], gira: [0, 20, 0], color: '#d9a441' });
  p.cilindro({ radio: 0.05, alto: 0.08, en: [0.75, y, -0.3], color: '#1d1d24' });
  return p.fin();
});
