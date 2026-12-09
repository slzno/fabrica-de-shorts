// Gaviota en vuelo (1,4 m de envergadura): `en` = el cuerpo en el aire. Aletea sola; las alas abren a ±Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mar_gaviota', {
  mundo: 'comun',
  desc: 'Gaviota en vuelo de 1,4 m de envergadura (`en` = el cuerpo, en el aire; vuela hacia +X). Aletea sola (partes.ala_i, ala_d).',
  op: { color: '#ffffff', punta: '#2b2d38', pico: '#f2c230', fase: 0 },
}, (o) => {
  const p = new Pieza('mar_gaviota');
  p.esfera({ radio: 1, escala: [0.34, 0.12, 0.12], color: o.color, lados: 10 });
  p.esfera({ radio: 0.1, en: [0.3, 0.05, 0], color: o.color, lados: 10, funde: true });
  p.cilindro({ radio: 0.035, radio2: 0, alto: 0.14, gira: [0, 0, -90], en: [0.38, 0.04, 0], color: o.pico, lados: 6 });
  for (const s of [-1, 1]) {
    const a = p.parte(s < 0 ? 'ala_i' : 'ala_d', { en: [0.02, 0.04, s * 0.08] });
    a.caja({ tam: [0.26, 0.03, 0.34], en: [0, 0, s * 0.17], centro: true, color: o.color });
    a.caja({ tam: [0.2, 0.03, 0.3], en: [-0.04, 0.06, s * 0.48], gira: [s * 20, 0, 0], centro: true, color: o.color, funde: true });
    a.caja({ tam: [0.14, 0.032, 0.1], en: [-0.06, 0.1, s * 0.62], gira: [s * 20, 0, 0], centro: true, color: o.punta, funde: true });
  }
  p.anima((t, g) => {
    const w = Math.sin(t * 7 + o.fase) * 0.55 + 0.15;
    g.userData.partes.ala_i.rotation.x = w; g.userData.partes.ala_d.rotation.x = -w;
  });
  return p.fin();
});
