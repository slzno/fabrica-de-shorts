// abajo_alga: alga alta (kelp) que se mece sola. `en` = pie en la arena.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('abajo_alga', {
  mundo: 'comun',
  desc: 'Alga alta de fondo marino (kelp) de `alto` m con hojas alternas; se mece sola (partes.tallo gira en Z).',
  op: { alto: 6, color: '#3fb860', hoja: '#6fd86a', semilla: 1, velocidad: 0.7 },
}, (o) => {
  const p = new Pieza('abajo_alga');
  const fase = o.semilla * 1.7;
  const t = p.parte('tallo', { en: [0, 0, 0] });
  const n = 5, pts = [];
  for (let i = 0; i <= n; i++) pts.push([Math.sin(i * 1.3 + fase) * 0.35 * (i / n), (i / n) * o.alto, 0]);
  t.tubo({ puntos: pts, radio: 0.07, color: o.color, lados: 6 });
  for (let i = 1; i <= Math.round(o.alto / 0.9); i++) {
    const y = i * 0.85, k = y / o.alto; if (k > 0.98) break;
    const x = Math.sin(k * n * 1.3 + fase) * 0.35 * k, lado = i % 2 ? 1 : -1;
    t.esfera({ radio: 0.32, en: [x + lado * 0.32, y, 0], escala: [1.5, 0.45, 0.35], gira: [0, 0, lado * 28], color: o.hoja, lados: 8, funde: i > 1 });
  }
  t.esfera({ radio: 0.2, en: [pts[n][0], o.alto, 0], color: '#e8d45a', lados: 8 });
  p.anima((tt, g) => { g.userData.partes.tallo.rotation.z = Math.sin(tt * o.velocidad + fase) * 0.07; });
  return p.fin();
});
