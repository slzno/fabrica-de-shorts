// Franja de tormenta (plató rio): un frente de nubarrones de dibujos que cruza el cielo a lo ancho (eje X), en lo alto,
// con un rayo que emite (partes.rayo; quieto: si se quiere que destelle, se enciende y apaga desde alFotograma).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('rio_tormenta', {
  mundo: 'naturaleza',
  desc: 'Frente de nubarrones a lo ancho de X (`ancho` m), para poner en lo alto; con un rayo (partes.rayo).',
  op: { ancho: 60, color: '#6a70b8', color2: '#8890d4', borde: '#c3c9f2', bajo: '#454a92', rayo: true, tamRayo: 2.4, xRayo: -0.24, semilla: 2 },
}, (o) => {
  const p = new Pieza('rio_tormenta');
  const r = util.azar(o.semilla);
  const n = Math.round(o.ancho / 3.2);
  for (let i = 0; i < n; i++) {
    const x = -o.ancho / 2 + (i + 0.5) * (o.ancho / n) + (r() - 0.5) * 1.5;
    const rr = 3 + r() * 3.2, y = (r() - 0.5) * 3, zz = (r() - 0.5) * 8;
    p.esfera({ radio: rr, lados: 16, achata: 0.7, en: [x, y, zz], color: i % 2 ? o.color : o.color2, sombra: false });
    p.esfera({ radio: rr * 0.6, lados: 14, achata: 0.8, en: [x + rr * 0.35, y + rr * 0.4, zz + rr * 0.3], color: o.borde, sombra: false, funde: true });
    if (r() < 0.6) p.esfera({ radio: rr * 0.7, lados: 14, achata: 0.75, en: [x - rr * 0.5, y + rr * 0.5, zz - rr * 0.4], color: o.color2, sombra: false });
  }
  // capa de abajo, más oscura y plana
  for (let i = 0; i < n; i++) {
    const x = -o.ancho / 2 + (i + 0.2) * (o.ancho / n);
    p.esfera({ radio: 2.4 + r() * 1.4, lados: 12, achata: 0.42, en: [x, -1.8, 1.5 + (r() - 0.5) * 2], color: o.bajo, sombra: false });
  }
  if (o.rayo) {
    const ry = p.parte('rayo', { en: [o.ancho * o.xRayo, -2.5, 3] });
    const k = o.tamRayo;
    const forma = [[0, 0], [0.9, 0], [0.2, -3.2], [1.4, -3.2], [-0.6, -8.5], [0.1, -4.4], [-0.9, -4.4], [-0.3, 0]].map(([a, b]) => [a * k, b * k]);
    ry.extrusion({ forma, fondo: 0.1, color: '#f4f8ff', emite: '#e6f0ff', fuerza: 3.2, tinta: false, sombra: false });
  }
  return p.fin();
});
