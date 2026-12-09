// abajo_burbujas: columna de burbujas que suben solas (función pura del tiempo). `en` = de donde salen.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('abajo_burbujas', {
  mundo: 'comun',
  desc: 'Columna de burbujas translúcidas que suben solas `alto` m y vuelven a empezar. partes.b0..b(n-1).',
  op: { n: 7, alto: 10, velocidad: 1.2, tam: 0.18, semilla: 1 },
}, (o) => {
  const p = new Pieza('abajo_burbujas');
  const fases = [];
  for (let i = 0; i < o.n; i++) {
    const f = ((i * 0.618 + o.semilla * 0.37) % 1);
    fases.push(f);
    const b = p.parte('b' + i, { en: [0, f * o.alto, 0] });
    const r = o.tam * (0.6 + ((i * 7 + o.semilla) % 5) * 0.18);
    b.esfera({ radio: r, color: '#e8fbff', emite: '#bff4ff', fuerza: 0.45, cristal: 0.55, lados: 10 });
  }
  p.anima((t, g) => {
    for (let i = 0; i < o.n; i++) {
      const b = g.userData.partes['b' + i];
      const y = ((fases[i] + t * o.velocidad / o.alto) % 1) * o.alto;
      b.position.y = y;
      b.position.x = Math.sin(y * 1.4 + i) * 0.18;
    }
  });
  return p.fin();
});
