// Cámara de fotos de fuelle del siglo XIX sobre trípode (1,6 m). El objetivo mira a +Z. partes.fogonazo: bandeja de magnesio.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('hisarlik-camara', {
  mundo: 'antiguo',
  desc: 'Cámara de fotos de cajón con fuelle sobre trípode de madera (1,6 m), objetivo de latón hacia +Z, paño negro detrás y bandeja de magnesio (partes.fogonazo) en alto.',
  op: { color: '#7a4a2a' },
}, (o) => {
  const p = new Pieza('hisarlik-camara');
  for (const a of [0, 120, 240]) {
    const r = a * Math.PI / 180;
    p.tubo({ puntos: [[Math.sin(r) * 0.55, 0, Math.cos(r) * 0.55], [0, 1.2, 0]], radio: 0.03, lados: 6, color: '#a9703c' });
  }
  p.caja({ tam: [0.45, 0.42, 0.4], en: [0, 1.2, -0.12], color: o.color });
  p.caja({ tam: [0.36, 0.34, 0.25], en: [0, 1.24, 0.18], color: '#2a2230' });           // fuelle
  p.cilindro({ radio: 0.09, alto: 0.16, en: [0, 1.41, 0.36], gira: [90, 0, 0], centro: true, color: '#d9a23a', lados: 12 });
  p.cilindro({ radio: 0.06, alto: 0.02, en: [0, 1.41, 0.45], gira: [90, 0, 0], centro: true, color: '#1a1420', lados: 12 });
  p.caja({ tam: [0.55, 0.6, 0.08], en: [0, 0.95, -0.36], color: '#1e1a24' });           // paño
  const f = p.parte('fogonazo', { en: [0.3, 1.8, 0] });
  f.tubo({ puntos: [[0, -0.45, 0], [0, 0, 0]], radio: 0.015, lados: 5, color: '#4a4a60' });
  f.caja({ tam: [0.32, 0.04, 0.12], en: [0, 0, 0], color: '#c9ced8' });
  return p.fin();
});
