// abajo_peces: un banco de pececillos que nada despacio (va y viene en X). `en` = centro del banco.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('abajo_peces', {
  mundo: 'comun',
  desc: 'Banco de `n` pececillos (0,5 m) en una nube de `ancho` × `alto` m; nadan hacia +X y el banco se mece solo (partes.banco).',
  op: { n: 9, ancho: 4, alto: 1.6, color: '#ffe14a', aleta: '#ff6f91', semilla: 1, recorrido: 1.5 },
}, (o) => {
  const p = new Pieza('abajo_peces');
  const b = p.parte('banco', { en: [0, 0, 0] });
  let s = o.semilla * 7919 + 13;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.n; i++) {
    const x = (r() - 0.5) * o.ancho, y = (r() - 0.5) * o.alto, z = (r() - 0.5) * 1.2, e = 0.8 + r() * 0.5;
    b.esfera({ radio: 0.14 * e, en: [x, y, z], escala: [2.0, 1.1, 0.5], color: o.color, lados: 10 });
    b.extrusion({ forma: [[0, 0], [-0.22 * e, 0.14 * e], [-0.22 * e, -0.14 * e]], fondo: 0.04, en: [x - 0.24 * e, y, z], color: o.aleta, funde: true });
    b.esfera({ radio: 0.03 * e, en: [x + 0.18 * e, y + 0.04 * e, z + 0.07 * e], color: '#1d2233', lados: 6, funde: true });
  }
  const fase = o.semilla;
  p.anima((t, g) => {
    const bb = g.userData.partes.banco;
    bb.position.x = Math.sin(t * 0.35 + fase) * o.recorrido;
    bb.position.y = Math.sin(t * 0.9 + fase) * 0.15;
  });
  return p.fin();
});
