// Larva de mosca gigante para el plató «herida» (macro): segmentos crema, boca oscura con ganchos, se ondula.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('herida-gusano', {
  mundo: 'comun',
  desc: 'Larva de mosca gigante (1 m) a lo largo de X, la cabeza en +X: segmentos crema, boca oscura con dos ganchos negros. Se ondula y mueve la cabeza (anima). `jugo` 0..1: gota/chorrito verde en la boca. partes.cabeza, partes.jugo, partes.s0..s8 (segmentos).',
  op: { largo: 1, color: '#f8ecc8', color2: '#ecd9a6', fase: 0, jugo: 0, come: true },
}, (o) => {
  const p = new Pieza('herida-gusano');
  const L = o.largo, n = 9, R = L * 0.12;
  const segs = [];
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1);                       // 0 = cola, 1 = cabeza
    const x = (k - 0.5) * L * 0.86;
    const r = R * (k < 0.75 ? 0.82 + 0.18 * Math.sin(k / 0.75 * Math.PI * 0.6 + 0.6) : 1 - (k - 0.75) * 1.9);
    const s = p.parte('s' + i, { en: [x, 0, 0] });
    s.esfera({ radio: r, en: [0, r * 0.92, 0], escala: [0.8, 0.92, 1], lados: 14, color: i % 2 ? o.color2 : o.color });
    // pliegue claro arriba (brillo húmedo)
    s.esfera({ radio: r * 0.35, en: [0, r * 1.62, r * 0.1], escala: [1.3, 0.35, 1], lados: 8, color: '#fffaf0', tinta: false, funde: true });
    segs.push({ s, x, r });
  }
  // espiráculos en la cola
  segs[0].s.esfera({ radio: R * 0.08, en: [-R * 0.7, R * 0.95, R * 0.28], lados: 8, color: '#6b4a2a', tinta: false });
  segs[0].s.esfera({ radio: R * 0.08, en: [-R * 0.7, R * 0.95, -R * 0.28], lados: 8, color: '#6b4a2a', tinta: false });
  // cabeza: punta, boca y ganchos
  const cab = p.parte('cabeza', { en: [L * 0.47, R * 0.5, 0] });
  cab.esfera({ radio: R * 0.42, en: [0, 0, 0], escala: [1.2, 0.9, 1], lados: 12, color: o.color });
  cab.esfera({ radio: R * 0.2, en: [R * 0.42, -R * 0.08, 0], escala: [0.6, 1, 1.1], lados: 10, color: '#3a1626', tinta: false });
  for (const z of [-1, 1]) {
    cab.tubo({ puntos: [[R * 0.3, R * 0.02, z * R * 0.1], [R * 0.62, -R * 0.08, z * R * 0.14], [R * 0.66, -R * 0.32, z * R * 0.12], [R * 0.52, -R * 0.42, z * R * 0.1]], radio: R * 0.045, lados: 6, color: '#141014' });
  }
  // jugo digestivo verde: un chorrito y su charquito
  const jugo = cab.parte('jugo', { en: [R * 0.6, -R * 0.2, 0] });
  jugo.tubo({ puntos: [[0, 0, 0], [R * 0.6, R * 0.1, 0], [R * 1.2, -R * 0.2, 0], [R * 1.5, -R * 0.55, 0]], radio: R * 0.09, lados: 8, color: '#9cf03c', emite: '#7fd62a', fuerza: 0.6 });
  jugo.esfera({ radio: R * 0.5, en: [R * 1.6, -R * 0.62, 0], achata: 0.22, lados: 12, color: '#a6f24a', emite: '#7fd62a', fuerza: 0.5 });
  const nombres = segs.map((_, i) => 's' + i);
  p.anima((t, g) => {
    const P = g.userData.partes; if (!P) return;
    const ph = t * 3.2 + o.fase;
    nombres.forEach((nm, i) => {
      const q = P[nm]; if (!q) return;
      q.position.z = Math.sin(ph - i * 0.75) * L * 0.035;
      q.scale.x = 1 + Math.sin(ph * 1.3 - i * 0.9) * 0.08;
    });
    if (P.cabeza) {
      P.cabeza.position.z = Math.sin(ph - 9 * 0.75) * L * 0.04;
      P.cabeza.rotation.z = o.come ? -0.25 - Math.max(0, Math.sin(t * 6 + o.fase)) * 0.35 : 0;
    }
    if (P.jugo) { P.jugo.visible = o.jugo > 0.001; const k = Math.max(0.001, o.jugo); P.jugo.scale.set(k, k, k); }
  });
  return p.fin();
});
