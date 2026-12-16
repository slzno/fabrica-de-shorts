import { Pieza, registrar } from '../motor/src/motor.js';

// Grieta en zigzag que cruza el suelo a lo largo de X. partes.raja: scale.z abre la grieta (0,001 cerrada, 1 abierta)
// y en reposo está oculta (visible = false) si `abierta` es 0: el plano que la use pone visible = true y anima scale.z.
registrar('longxi_grieta', {
  mundo: 'comun',
  desc: 'Grieta oscura en zigzag pegada al suelo, a lo largo de X (`largo` 24 m, `ancho` 1,2). partes.raja: visible + scale.z (0→1) la abren.',
  op: { largo: 24, ancho: 1.2, color: '#1b1022', borde: '#6b4a3a', abierta: 0 },
}, (o) => {
  const p = new Pieza('longxi_grieta', { tinta: 'suelo' });
  const raja = p.parte('raja', { en: [0, 0.015, 0] });
  const n = 18, L = o.largo;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = -L / 2 + (L * i) / n;
    const z = Math.sin(i * 2.3) * 0.55 + Math.sin(i * 0.7) * 0.4;
    const w = o.ancho * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7 + 0.4))) * (1 - Math.pow((2 * i) / n - 1, 6));
    pts.push([x, z, Math.max(0.08, w)]);
  }
  for (let i = 0; i < n; i++) {
    const [x0, z0, w0] = pts[i], [x1, z1, w1] = pts[i + 1];
    const dx = x1 - x0, dz = z1 - z0, largo = Math.hypot(dx, dz) + 0.25;
    const ang = -Math.atan2(dz, dx) * 180 / Math.PI;
    const w = (w0 + w1) / 2;
    raja.caja({ tam: [largo, 0.02, w + 0.35], en: [(x0 + x1) / 2, 0, (z0 + z1) / 2], gira: ang, color: o.borde, sombra: false, tinta: false });
    raja.caja({ tam: [largo, 0.03, w], en: [(x0 + x1) / 2, 0.005, (z0 + z1) / 2], gira: ang, color: o.color, sombra: false, funde: true });
  }
  const g = p.fin();
  const r = g.userData.partes.raja;
  r.scale.z = Math.max(0.001, o.abierta);
  r.visible = o.abierta > 0;
  return g;
});
