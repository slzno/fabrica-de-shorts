// Pared de roca del barranco vista desde el río (plató rio). Corre a lo largo de Z (`largo`, centrada en `en`); su cara
// mira al centro del cauce: `lado: -1` es la pared izquierda (cara hacia +X), `lado: 1` la derecha. La cara está a `base`
// m del eje en el pie y a `cima` m arriba (y = `alto`). Tramos de roca facetada con repisas nevadas, voladizos con
// carámbanos y la nieve del borde de arriba.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';

registrar('rio_pared', {
  mundo: 'naturaleza',
  desc: 'Pared de roca de barranco de `alto` m a lo largo de Z, con repisas nevadas y carámbanos. `lado` -1 izquierda / 1 derecha.',
  op: { largo: 90, alto: 22, base: 9.5, cima: 14.6, lado: -1, color: '#7c74b2', color2: '#958cc8', nieve: '#eef6ff', hielo: '#bfe6ff', semilla: 1, tramo: 6.5 },
}, (o) => {
  const p = new Pieza('rio_pared', { tinta: 'edificio' });
  const r = util.azar(o.semilla);
  const e = (a, b) => a + (b - a) * r();
  const L = o.lado, A = o.alto;
  const texA = tex.roca({ color: o.color, metros: 5, semilla: o.semilla });
  const texB = tex.roca({ color: o.color2, metros: 5, semilla: o.semilla + 7 });
  const dDe = (y) => o.base + (o.cima - o.base) * (y / A);
  const atras = o.cima + 12;
  let z = -o.largo / 2, k = 0;
  while (z < o.largo / 2 - 0.01) {
    const fondo = Math.min(o.largo / 2 - z, e(o.tramo * 0.7, o.tramo * 1.3));
    const zc = z + fondo / 2;
    // perfil (d = distancia al eje del cauce, y)
    const cara = [];
    const sale = e(-0.5, 0.6);
    cara.push([dDe(0) + sale, 0]);
    const repisas = [], voladizos = [];
    const niveles = 6;
    for (let i = 1; i < niveles; i++) {
      const y = (A * i) / niveles + e(-1.1, 1.1);
      const d = dDe(y) + sale + e(-0.6, 0.6);
      const tipo = r();
      if (tipo < 0.38) {            // repisa: la cara se retira al subir (arriba queda una cornisa con nieve)
        const paso = e(0.6, 1.3);
        cara.push([d, y], [d + paso, y + 0.05]);
        repisas.push([d, d + paso, y]);
      } else if (tipo < 0.7) {      // voladizo: la cara avanza al subir (debajo cuelgan carámbanos)
        const paso = e(0.5, 1.0);
        cara.push([d, y], [d - paso, y + 0.05]);
        voladizos.push([d - paso, y]);
      } else cara.push([d, y]);
    }
    const dTop = dDe(A) + e(-0.3, 0.3);
    cara.push([dTop, A]);
    const forma = [[atras, 0], ...cara, [atras, A]].map(([d, y]) => [L * d, y]);
    p.extrusion({ forma, fondo: fondo + 0.25, en: [0, 0, zc], textura: k % 2 ? texB : texA, plana: true });
    // nieve en las cornisas
    for (const [d0, d1, y] of repisas) p.caja({ tam: [d1 - d0 + 0.15, 0.16, fondo * 0.94], en: [L * (d0 + d1) / 2, y + 0.02, zc], color: o.nieve });
    // carámbanos bajo los voladizos
    for (const [d, y] of voladizos) {
      const n = Math.max(3, Math.round(fondo / 0.55));
      for (let j = 0; j < n; j++) {
        const zz = zc - fondo / 2 + (j + 0.5) * (fondo / n) + e(-0.12, 0.12);
        p.cilindro({ radio: e(0.06, 0.13), radio2: 0, alto: e(0.4, 1.5), lados: 5, gira: [180, 0, 0], en: [L * (d + e(0.12, 0.35)), y, zz], color: o.hielo });
      }
    }
    // nieve del borde de arriba
    p.caja({ tam: [atras - dTop + 0.3, 0.35, fondo + 0.2], en: [L * (dTop + atras) / 2 - L * 0.15, A - 0.05, zc], color: o.nieve });
    // agua que rezuma y se hiela en la base: una franja oscura y brillante
    p.caja({ tam: [0.35, e(0.6, 1.4), fondo * 0.9], en: [L * (dDe(0) + sale - 0.1), 0, zc], color: '#5d5a96' });
    z += fondo; k++;
  }
  return p.fin();
});
