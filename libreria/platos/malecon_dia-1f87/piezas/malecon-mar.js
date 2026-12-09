// Lo que se ve al otro lado de la barandilla: el faro sobre su espigón y un velero.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('malecon_faro', {
  mundo: 'comun',
  desc: 'Faro de rayas rojas y blancas (alto ~13 m) sobre su roca. La linterna emite; con `noche` brilla fuerte y su haz gira solo (partes.haz).',
  op: { alto: 11, color: '#e23b3b', color2: '#f6f3ea', noche: false },
}, (o) => {
  const p = new Pieza('malecon_faro', { tinta: 'edificio' });
  const r = azar(7);
  for (let i = 0; i < 6; i++) p.esfera({ radio: r.entre(1.6, 2.6), lados: 7, plana: true, en: [r.entre(-2.5, 2.5), 0.3, r.entre(-2, 2)], escala: [1.3, 0.6, 1], color: tono('#7f7d8e', r.entre(0.85, 1.1)) });
  const H = o.alto, n = 6, r0 = 1.5, r1 = 1.0;
  for (let i = 0; i < n; i++) {
    const a = i / n, b = (i + 1) / n;
    p.cilindro({ radio: r0 + (r1 - r0) * a, radio2: r0 + (r1 - r0) * b, alto: H / n, lados: 16, en: [0, 1.0 + a * H, 0], color: i % 2 ? o.color2 : o.color, funde: i > 0 });
  }
  const y = 1.0 + H;
  p.cilindro({ radio: 1.45, alto: 0.2, lados: 16, en: [0, y, 0], color: '#2f3340' });
  p.cilindro({ radio: 0.8, alto: 1.2, lados: 12, en: [0, y + 0.2, 0], color: '#fff3b0', emite: '#ffe58a', fuerza: o.noche ? 4 : 1.2, sombra: false });
  p.cilindro({ radio: 1.0, radio2: 0.05, alto: 1.0, lados: 12, en: [0, y + 1.4, 0], color: o.color });
  if (o.noche) {
    const haz = p.parte('haz', { en: [0, y + 0.8, 0] });
    haz.cilindro({ radio: 0.3, radio2: 2.6, alto: 30, lados: 12, abierto: true, en: [0, 0, 0], gira: [0, 0, -90], color: '#fff0a8', cristal: 0.16, sombra: false });
    p.anima((t, g) => { g.userData.partes.haz.rotation.y = t * 0.9; });
  }
  return p.fin();
});

registrar('malecon_velero', {
  mundo: 'comun',
  desc: 'Velero pequeño (6 m de eslora, a lo largo de X) con vela blanca triangular; se mece solo. Ponlo en la cota del agua.',
  op: { color: '#f6f3ea', franja: '#2456c8', vela: '#ffffff', fase: 0 },
}, (o) => {
  const p = new Pieza('malecon_velero');
  const b = p.parte('barco');
  b.extrusion({ forma: [[-3, 0.9], [-2.6, -0.1], [2.2, -0.1], [3.2, 1.0]], fondo: 1.8, color: o.color });
  b.caja({ tam: [5.9, 0.14, 1.84], en: [0.1, 0.62, 0], color: o.franja, funde: true });
  b.cilindro({ radio: 0.07, alto: 7, lados: 6, en: [-0.2, 0.9, 0], color: '#5b4a3a' });
  b.extrusion({ forma: [[-0.1, 1.3], [0, 7.6], [2.6, 1.3]], fondo: 0.04, en: [-0.15, 0, 0], color: o.vela });
  b.extrusion({ forma: [[-0.25, 1.1], [-0.25, 7.0], [-2.6, 1.1]], fondo: 0.04, color: '#e8f1ff' });
  p.anima((t, g) => { const q = g.userData.partes.barco; q.rotation.z = Math.sin(t * 1.1 + o.fase) * 0.05; q.position.y = Math.sin(t * 0.9 + o.fase) * 0.12; });
  return p.fin();
});
