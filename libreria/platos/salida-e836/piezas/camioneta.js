// La pieza del chiste: una camioneta de rally (pickup 4x4) con llantas grandes que se pueden ver desinfladas.
// A lo largo de X, morro hacia +X (se ve de perfil desde +Z). 4,6 × 1,9 m; techo a ~2 m.
// Opciones: color, color2 (franja), numero (en la puerta), desinflada (0 = llanta dura y redonda; 1 = llanta blanda que se
// aplasta: la rueda baja y le sale una «panza» ancha de goma contra el suelo), abollada (unos parches en la carrocería),
// barro (manchas de arena en los bajos).
// partes: rueda_di, rueda_dd, rueda_ti, rueda_td (giran con rotation.z), caja (la carrocería entera, para temblar).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const GOMA = '#26232e';

registrar('camioneta', { mundo: 'actual', desc: 'Camioneta pickup de rally 4,6 m, morro a +X; `desinflada` 0..1 aplasta las llantas.',
  op: { color: '#e23b3b', color2: '#ffffff', cristal: '#a9dcff', numero: '1', desinflada: 0, abollada: false, barro: false } }, (o) => {
  const p = new Pieza('camioneta');
  const W = 1.9, R = 0.52, d = o.desinflada, baja = 0.36 * R * d;
  const c = p.parte('caja', { en: [0, -baja, 0] });
  const y0 = 0.62;                                                   // bajos de la carrocería
  // carrocería: el perfil de una pickup (caja atrás, cabina, capó)
  const arco = (cx) => { const a = []; for (let i = 0; i <= 8; i++) { const t = Math.PI - (i / 8) * Math.PI; a.push([cx + Math.cos(t) * (R + 0.1), y0 - 0.1 + Math.sin(t) * (R + 0.1)]); } return a; };
  const perfil = [[-2.3, 0.75], [-2.28, y0], ...arco(-1.45), ...arco(1.45), [2.28, y0], [2.32, 0.8], [2.3, 1.2], [2.1, 1.3], [0.55, 1.36], [0.5, 1.36], [-2.3, 1.36]];
  c.extrusion({ forma: perfil, fondo: W, color: o.color });
  // cabina con ventanas
  const cab = [[-0.6, 1.34], [0.6, 1.34], [0.15, 2.0], [-0.55, 2.0]];
  c.extrusion({ forma: cab, agujeros: [[[-0.48, 1.42], [0.42, 1.42], [0.1, 1.9], [-0.48, 1.9]]], fondo: W - 0.06, color: o.color });
  c.extrusion({ forma: cab.map(([x, y]) => [x * 0.97, 1.67 + (y - 1.67) * 0.94]), fondo: W - 0.14, color: o.cristal, funde: true });
  // la caja de carga abierta (un hueco oscuro arriba)
  c.caja({ tam: [1.6, 0.04, W - 0.2], en: [-1.45, 1.33, 0], color: '#3a3346', funde: true });
  // franja y número
  for (const s of [-1, 1]) {
    c.caja({ tam: [4.5, 0.14, 0.02], en: [0, 1.0, s * (W / 2 + 0.005)], color: o.color2, funde: true });
    c.cartel({ texto: String(o.numero), tam: [0.46, 0.46], en: [0.05, 0.72, s * (W / 2 + 0.015)], gira: s > 0 ? 0 : 180, fondo: '#ffffff', colorTexto: '#1d1a26', borde: '#1d1a26' });
    c.caja({ tam: [0.05, 0.14, 0.34], en: [2.3, 1.02, s * 0.62], color: '#fff6d8', sombra: false });
    if (o.abollada) {
      c.caja({ tam: [0.5, 0.3, 0.02], en: [-1.3, 0.85, s * (W / 2 + 0.01)], gira: [0, 0, 12], color: '#b08a5a', funde: true });
      c.caja({ tam: [0.35, 0.22, 0.02], en: [1.7, 0.9, s * (W / 2 + 0.01)], gira: [0, 0, -8], color: '#8c8fa0', funde: true });
    }
    if (o.barro) c.caja({ tam: [4.3, 0.12, 0.02], en: [0, 0.66, s * (W / 2 + 0.012)], color: '#d9a35a', funde: true });
  }
  // barra antivuelco y faros de techo
  c.tubo({ puntos: [[-0.75, 1.36, 0.8], [-0.75, 2.05, 0.8], [-0.75, 2.05, -0.8], [-0.75, 1.36, -0.8]], radio: 0.045, color: '#2f3340' });
  for (const z of [-0.5, -0.17, 0.17, 0.5]) c.cilindro({ radio: 0.1, alto: 0.1, en: [-0.03, 2.08, z], gira: [0, 0, 90], centro: true, color: '#f2c230' });
  c.caja({ tam: [0.12, 0.2, W + 0.08], en: [2.33, 0.5, 0], color: '#2f3340' });
  c.caja({ tam: [0.12, 0.2, W + 0.08], en: [-2.33, 0.52, 0], color: '#2f3340' });
  // ruedas grandes; con `desinflada` la rueda baja y le sale la panza contra el suelo
  for (const [n, x, z] of [['rueda_di', 1.45, W / 2 - 0.12], ['rueda_dd', 1.45, -W / 2 + 0.12], ['rueda_ti', -1.45, W / 2 - 0.12], ['rueda_td', -1.45, -W / 2 + 0.12]]) {
    const cy = R - baja;
    if (d > 0.05) {
      // la llanta blanda: un globo aplastado contra el suelo (abajo plana y ancha, como una chancla), fija; el buje gira dentro
      const forma = [];
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2, sa = Math.sin(a), ca = Math.cos(a);
        const abajo = Math.max(0, -sa);
        forma.push([ca * R * (1 + 0.34 * d * abajo), Math.max(-cy, sa * R)]);
      }
      p.extrusion({ forma, fondo: 0.44, en: [x, cy, z], color: GOMA });
    }
    const r = p.parte(n, { en: [x, cy, z] });
    if (d <= 0.05) r.cilindro({ radio: R, alto: 0.4, centro: true, gira: [90, 0, 0], lados: 20, color: GOMA });
    r.cilindro({ radio: R * 0.52, alto: 0.47, centro: true, gira: [90, 0, 0], lados: 12, color: '#c9ced8' });
    r.caja({ tam: [R * 0.9, R * 0.14, 0.49], centro: true, color: '#8c92a0', funde: true });
    r.caja({ tam: [R * 0.14, R * 0.9, 0.49], centro: true, color: '#8c92a0', funde: true });
    if (d <= 0.05) for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; r.caja({ tam: [0.1, 0.06, 0.41], centro: true, en: [Math.cos(a) * R, Math.sin(a) * R, 0], gira: [0, 0, a * 57.3], color: '#3a3644', funde: true }); }
  }
  return p.fin();
});
