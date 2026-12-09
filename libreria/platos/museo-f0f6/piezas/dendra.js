// Pieza nueva del vídeo: la armadura de Dendra (placas de bronce solapadas, atadas con cuero) y, con tipo 'camaron',
// la cola de camarón de la comparación. Las placas son partes (partes.aro0..aro3, partes.hombro_izq/der, partes.seg0..5):
// con `ondula: true` se deslizan solas unas sobre otras (función pura de t); `dobla` (grados) las deja dobladas en reposo.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const BRONCE = '#e0a53c', CUERO = '#7a4a26';

registrar('dendra', {
  mundo: 'antiguo',
  desc: 'Armadura micénica de Dendra sobre su soporte (1,9 m): casco de colmillos, gola, hombreras, coraza y cuatro aros de faldar solapados atados con cuero (partes.aro0..3, hombro_izq/der). `ondula` las hace resbalar unas sobre otras; `dobla` en grados. tipo "camaron": cola de camarón de 1,4 m (partes.seg0..5) que se curva.',
  op: { tipo: 'armadura', color: BRONCE, cuero: CUERO, soporte: true, ondula: false, dobla: 0, vel: 2.4 },
}, (o) => {
  const p = new Pieza('dendra');
  const G = Math.PI / 180;
  if (o.tipo === 'camaron') {
    const C = '#ff8a5c';
    p.esfera({ radio: 0.2, en: [-0.55, 0.32, 0], achata: 0.8, color: C });
    for (const z of [-0.09, 0.09]) p.esfera({ radio: 0.045, en: [-0.68, 0.42, z], color: '#1a1220' });
    p.tubo({ puntos: [[-0.7, 0.36, 0.05], [-1.0, 0.6, 0.2], [-1.15, 0.9, 0.25]], radio: 0.012, color: C });
    p.tubo({ puntos: [[-0.7, 0.36, -0.05], [-1.0, 0.62, -0.15], [-1.2, 0.85, -0.2]], radio: 0.012, color: C });
    let x = -0.38;
    for (let i = 0; i < 6; i++) {
      const r = 0.19 - i * 0.022;
      const s = p.parte('seg' + i, { en: [x, 0.32, 0] });
      s.cilindro({ radio: r, radio2: r * 0.92, alto: 0.2, lados: 14, gira: [0, 0, -90], centro: true, en: [0.08, 0, 0], color: i % 2 ? '#ff9f74' : C });
      x += 0.15;
    }
    p.caja({ tam: [0.05, 0.28, 0.3], en: [x + 0.06, 0.18, 0], color: '#ffb08a' });
    p.anima((t, g) => {
      const k = o.ondula ? Math.sin(t * o.vel) * 0.5 + 0.5 : 0;
      for (let i = 0; i < 6; i++) { const s = g.userData.partes['seg' + i]; s.rotation.z = -(o.dobla * G * 0.3) - k * 0.09 * (i + 1); s.position.y = 0.32 - k * 0.03 * i * i; }
    });
    return p.fin();
  }
  const met = { textura: tex.chapa({ color: o.color }) };
  if (o.soporte) {
    p.cilindro({ radio: 0.35, alto: 0.08, lados: 16, color: '#5b3a29' });
    p.cilindro({ radio: 0.04, alto: 1.9, lados: 8, color: '#5b3a29' });
  }
  // casco de colmillos de jabalí: cono de bandas claras y oscuras con penacho
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.2 - i * 0.035, radio2: 0.2 - (i + 1) * 0.035, alto: 0.08, lados: 16, en: [0, 1.62 + i * 0.08, 0], color: i % 2 ? '#f3ead2' : '#8a6a3a', funde: i > 0 });
  p.esfera({ radio: 0.05, en: [0, 1.96, 0], color: '#c0392b' });
  // gola alta
  p.cilindro({ radio: 0.2, radio2: 0.16, alto: 0.16, lados: 18, en: [0, 1.42, 0], ...met });
  // hombreras, que se levantan
  for (const sx of [-1, 1]) {
    const h = p.parte(sx < 0 ? 'hombro_izq' : 'hombro_der', { en: [sx * 0.28, 1.36, 0] });
    h.esfera({ radio: 0.2, media: true, achata: 0.7, en: [sx * 0.06, 0, 0], ...met });
    h.cilindro({ radio: 0.17, alto: 0.14, lados: 14, en: [sx * 0.1, -0.2, 0], ...met });
  }
  // coraza: dos conchas
  p.cilindro({ radio: 0.33, radio2: 0.3, alto: 0.46, lados: 20, en: [0, 0.94, 0], ...met });
  p.cilindro({ radio: 0.335, alto: 0.03, lados: 20, en: [0, 1.12, 0], color: o.cuero, funde: true });
  // faldar: cuatro aros que se montan uno sobre otro, cada uno colgado del de arriba
  let y = 0.94;
  for (let i = 0; i < 4; i++) {
    const r = 0.34 + i * 0.035, alto = 0.2;
    const a = p.parte('aro' + i, { en: [0, y, 0], gira: [-o.dobla * (i + 1) * 0.25, 0, 0] });
    a.cilindro({ radio: r, radio2: r + 0.03, alto, lados: 20, en: [0, -alto + 0.04, 0], ...met });
    // tiras de cuero que lo atan al de arriba
    for (const ang of [-40, 0, 40]) {
      const x = Math.sin(ang * G) * (r + 0.02), z = Math.cos(ang * G) * (r + 0.02);
      a.caja({ tam: [0.04, 0.12, 0.015], en: [x, -0.02, z], gira: [0, ang, 0], color: o.cuero, funde: true });
    }
    y -= 0.155;
  }
  if (o.ondula) p.anima((t, g) => {
    const k = Math.sin(t * o.vel) * 0.5 + 0.5;
    for (let i = 0; i < 4; i++) { const a = g.userData.partes['aro' + i]; a.rotation.x = -o.dobla * (i + 1) * 0.25 * G - k * 0.07 * (i + 1); a.position.y = 0.94 - 0.155 * i + k * 0.03 * i; }
    g.userData.partes.hombro_izq.rotation.z = k * 0.25; g.userData.partes.hombro_der.rotation.z = -k * 0.25;
  });
  return p.fin();
});
