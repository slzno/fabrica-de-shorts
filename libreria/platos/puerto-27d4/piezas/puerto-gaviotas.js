// Plató puerto: bandada de gaviotas que planean en el cielo (aletean y se mecen solas; función pura de t).
// `zona`: [ancho, alto, fondo] alrededor de `en` donde se reparten las `n` gaviotas.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('puerto_gaviotas', {
  mundo: 'comun',
  desc: 'Bandada de n gaviotas blancas de 1 m de envergadura que aletean y planean despacio en una zona del cielo.',
  op: { n: 6, zona: [20, 4, 8], tam: 1, semilla: 3 },
}, (o) => {
  const p = new Pieza('puerto_gaviotas');
  const r = azar(o.semilla), aves = [];
  for (let i = 0; i < o.n; i++) {
    const en = [(r() - 0.5) * o.zona[0], r() * o.zona[1], (r() - 0.5) * o.zona[2]], f = 0.8 + r() * 0.5, fase = r() * 6.28;
    const g = p.parte('gaviota' + i, { en, gira: 65 + r() * 50 });
    g.esfera({ radio: 0.13 * o.tam, escala: [2.2, 0.8, 0.8], color: '#ffffff' });
    g.esfera({ radio: 0.07 * o.tam, en: [0.3 * o.tam, 0.04, 0], color: '#ffffff', funde: true });
    g.extrusion({ forma: [[0.36 * o.tam, 0.02], [0.5 * o.tam, 0.0], [0.36 * o.tam, -0.03]], fondo: 0.03, en: [0, 0.03, -0.015], color: '#ffc21a' });
        for (const s of [1, -1]) {
      const a = g.parte('ala' + (s > 0 ? 'd' : 'i') + i, { en: [0, 0.03, 0] });
      a.caja({ tam: [0.28 * o.tam, 0.03, 0.55 * o.tam], centro: true, en: [0, 0, s * 0.29 * o.tam], color: '#ffffff' });
      a.caja({ tam: [0.2 * o.tam, 0.032, 0.16 * o.tam], centro: true, en: [-0.04, 0, s * 0.5 * o.tam], color: '#2f3448', funde: true });
    }
    aves.push({ i, en, f, fase });
  }
  p.anima((t, grupo) => {
    const P = grupo.userData.partes;
    for (const a of aves) {
      const g = P['gaviota' + a.i];
      g.position.set(a.en[0] + Math.sin(t * 0.25 * a.f + a.fase) * 1.5, a.en[1] + Math.sin(t * 0.6 * a.f + a.fase) * 0.25, a.en[2]);
      const b = 0.15 + Math.sin(t * 5 * a.f + a.fase) * 0.45;
      P['alad' + a.i].rotation.x = -b;
      P['alai' + a.i].rotation.x = b;
    }
  });
  return p.fin();
});
