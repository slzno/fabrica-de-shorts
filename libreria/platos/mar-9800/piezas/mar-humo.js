// Penacho de humo de una chimenea: bolas grises que salen de `en` y se van hacia −X (el barco avanza a +X), creciendo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mar_humo', {
  mundo: 'comun',
  desc: 'Penacho de humo de chimenea (`en` = boca de la chimenea): 7 bolas grises que suben y se alejan hacia −X, latiendo despacio.',
  op: { color: '#8b8f9e', color2: '#c9ccd6', largo: 7, escala: 0.45 },
}, (o) => {
  const p = new Pieza('mar_humo');
  const N = 7;
  for (let i = 0; i < N; i++) {
    const k = i / (N - 1), b = p.parte('b' + i, { en: [-k * o.largo, 0.3 + k * 2.2 + Math.sin(i * 1.7) * 0.3, Math.sin(i * 2.3) * 0.3] });
    b.esfera({ radio: (0.55 + k * 1.3) * o.escala, color: i < 2 ? o.color : o.color2, lados: 14, sombra: false });
  }
  p.anima((t, g) => {
    for (let i = 0; i < N; i++) { const s = 1 + Math.sin(t * 1.6 + i * 1.1) * 0.08; g.userData.partes['b' + i].scale.set(s, s, s); }
  });
  return p.fin();
});
