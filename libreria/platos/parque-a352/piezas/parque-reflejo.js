import { Pieza, registrar } from '../motor/src/motor.js';

// Reflejo de una farola en agua de noche: tiras cortadas que brillan, a lo largo de X (gíralo para orientarlo).
registrar('parque_reflejo', { mundo: 'comun', desc: 'Reflejo de luz sobre agua de noche: tiras emisivas cortadas a lo largo de X, pegadas al suelo.', op: { largo: 3, ancho: 0.35, color: '#ffd9a0', fuerza: 1.6, n: 7, y: 0.05 } }, (o) => {
  const p = new Pieza('parque_reflejo', { tinta: 'suelo' });
  for (let i = 0; i < o.n; i++) {
    const k = i / Math.max(1, o.n - 1);
    const w = o.ancho * (1 - 0.6 * k) * (i % 2 ? 0.7 : 1);
    const l = (o.largo / o.n) * (0.75 - 0.3 * k);
    p.plano({ suelo: true, tam: [l, w], en: [k * o.largo, o.y + i * 0.0005, (i % 3 - 1) * 0.06], emite: o.color, fuerza: o.fuerza * (1 - 0.55 * k), color: o.color, sombra: false, tinta: false, funde: i > 0 });
  }
  return p.fin();
});
