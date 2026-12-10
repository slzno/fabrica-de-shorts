// Pabellón chino del palacio Han para el plató `patio`: terraza de piedra con escalinata, columnas rojas, puertas de
// celosía, viga verde y oro, y tejado de tejas oscuras de faldones curvos con las esquinas levantadas y farolillos rojos
// colgados del alero. Mira a +Z; `en` = centro de la base de la terraza.
// `cuerpo: false` deja solo el tejado (sobre `alto`): sirve de albardilla para los muros rojos y de tejadillo del portón.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('patio-pabellon', {
  mundo: 'antiguo',
  desc: 'Pabellón chino: terraza de piedra con escalinata, columnas rojas, celosías y tejado de tejas de faldones curvos con esquinas levantadas y farolillos rojos. cuerpo: false = solo el tejado (albardilla de muro, tejadillo).',
  op: { ancho: 15, fondo: 6, alto: 4.2, terraza: 1.0, columnas: 8, cuerpo: true, farolillos: true, luz: true,
    color: '#d1312a', pared: '#f3e6c8', tejado: '#33395a', oro: '#f2b632', verde: '#2f9e8a', piedra: '#ddd2bd', vuelo: 1.6, altoTejado: 2.6 },
}, (o) => {
  const p = new Pieza('patio-pabellon', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, T = o.cuerpo ? o.terraza : 0, H = o.alto;
  if (o.cuerpo) {
    const tPiedra = tex.sillares({ color: o.piedra, columnas: 6 });
    // terraza y escalinata
    p.caja({ tam: [W + 2, T, D + 2], textura: tPiedra });
    p.caja({ tam: [W + 2.2, 0.14, D + 2.2], en: [0, T - 0.12, 0], color: '#efe7d6' });
    const n = 5, ph = T / n, hu = 0.36;
    for (let k = 0; k < n; k++) p.caja({ tam: [4.2, ph * (k + 1), hu], en: [0, 0, D / 2 + 1 + (n - 1 - k) * hu + hu / 2], textura: tPiedra });
    for (const sx of [-1, 1]) p.caja({ tam: [0.35, T + 0.25, n * hu], en: [sx * 2.27, 0, D / 2 + 1 + n * hu / 2], color: '#efe7d6' });
    // barandilla roja de la terraza a los lados de la escalinata
    for (const sx of [-1, 1]) {
      const x0 = sx * 2.5, x1 = sx * (W / 2 + 0.9), z = D / 2 + 0.85;
      p.caja({ tam: [Math.abs(x1 - x0), 0.1, 0.12], en: [(x0 + x1) / 2, T + 0.75, z], color: o.color });
      for (let k = 0; k <= 6; k++) p.caja({ tam: [0.12, 0.8, 0.12], en: [x0 + (x1 - x0) * k / 6, T, z], color: o.color });
    }
    // muro del fondo y laterales (crema) y puertas de celosía (rojo oscuro con rejilla dorada)
    p.caja({ tam: [W, H, 0.3], en: [0, T, -D / 2 + 0.15], color: o.pared });
    for (const sx of [-1, 1]) p.caja({ tam: [0.3, H, D], en: [sx * (W / 2 - 0.15), T, 0], color: o.pared });
    const zf = D / 2 - 1.4, nc = o.columnas, paso = W / (nc - 1);
    for (let i = 0; i < nc - 1; i++) {
      const x = -W / 2 + paso * (i + 0.5);
      p.caja({ tam: [paso - 0.5, H - 0.6, 0.16], en: [x, T, zf], color: i === (nc - 2) / 2 || i === Math.floor((nc - 1) / 2) ? '#5a1a14' : '#9c2a20' });
      for (let k = 1; k < 4; k++) p.caja({ tam: [0.05, H - 1.2, 0.05], en: [x - (paso - 0.5) / 2 + (paso - 0.5) * k / 4, T + 0.3, zf + 0.1], color: o.oro, tinta: false });
      for (let k = 1; k < 5; k++) p.caja({ tam: [paso - 0.7, 0.05, 0.05], en: [x, T + 0.3 + (H - 1.2) * k / 5, zf + 0.1], color: o.oro, tinta: false });
    }
    p.caja({ tam: [W, 0.6, 0.18], en: [0, T + H - 0.6, zf], color: o.pared });
    // columnas rojas con basa de piedra
    for (let i = 0; i < nc; i++) {
      const x = -W / 2 + paso * i;
      p.cilindro({ radio: 0.42, alto: 0.25, en: [x, T, D / 2 - 0.3], lados: 12, color: '#efe7d6' });
      p.cilindro({ radio: 0.27, alto: H, en: [x, T, D / 2 - 0.3], lados: 14, color: o.color });
    }
    // viga corrida verde con franja de oro (los colores de los aleros chinos)
    p.caja({ tam: [W + 0.8, 0.55, 0.55], en: [0, T + H - 0.1, D / 2 - 0.3], color: o.verde });
    p.caja({ tam: [W + 0.82, 0.12, 0.57], en: [0, T + H + 0.12, D / 2 - 0.3], color: o.oro, funde: true });
    p.caja({ tam: [W + 0.5, 0.45, D + 0.4], en: [0, T + H + 0.4, 0], color: o.color });
  }
  // tejado de faldones curvos (sección cóncava extruida a lo largo de X) con cumbrera y esquinas levantadas
  const R = D / 2 + o.vuelo, AT = o.altoTejado, y0 = o.cuerpo ? T + H + 0.8 : 0;
  const sup = [], inf = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const s = i / N;                            // 0 = cumbrera, 1 = alero
    const z = s * R, y = AT * (1 - s) * (1 - s) * 0.85 + AT * 0.15 * (1 - s) + 0.18 * Math.pow(s, 6);
    sup.push([z, y]); inf.push([z * 0.97, y - 0.28]);
  }
  const forma = [];
  for (let i = N; i >= 0; i--) forma.push([-sup[i][0], sup[i][1]]);
  for (let i = 1; i <= N; i++) forma.push(sup[i]);
  for (let i = N; i >= 0; i--) forma.push(inf[i]);
  for (let i = 1; i <= N; i++) forma.push([-inf[i][0], inf[i][1]]);
  const largo = W + 2 * o.vuelo * 0.8;
  p.extrusion({ forma, fondo: largo, gira: [0, 90, 0], en: [0, y0, 0], textura: tex.tejas({ color: o.tejado }) });
  // cumbrera con remates dorados
  p.caja({ tam: [largo * 0.92, 0.36, 0.4], en: [0, y0 + AT - 0.05, 0], color: '#262a44' });
  for (const sx of [-1, 1]) {
    p.tubo({ puntos: [[sx * largo * 0.45, y0 + AT, 0], [sx * largo * 0.47, y0 + AT + 0.5, 0], [sx * largo * 0.44, y0 + AT + 0.9, 0]], radio: 0.16, color: o.oro });
  }
  // esquinas del alero levantadas (cuernos dorados) y farolillos
  const ex = largo / 2, ez = R;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.tubo({ puntos: [[sx * (ex - 0.6), y0 + 0.25, sz * (ez - 0.5)], [sx * (ex - 0.05), y0 + 0.3, sz * (ez - 0.05)], [sx * (ex + 0.25), y0 + 0.85, sz * (ez + 0.25)]], radio: 0.12, color: o.oro });
  }
  if (o.cuerpo && o.farolillos) {
    const xs = [-W * 0.36, -W * 0.12, W * 0.12, W * 0.36];
    xs.forEach((x, i) => {
      const yt = y0 - 0.1, z = R - 0.5;
      p.cilindro({ radio: 0.015, alto: 0.6, en: [x, yt - 0.6, z], lados: 4, color: '#2a1a12', tinta: false });
      p.cilindro({ radio: 0.2, alto: 0.1, en: [x, yt - 0.72, z], lados: 10, color: o.oro });
      p.esfera({ radio: 0.4, achata: 1.25, en: [x, yt - 1.2, z], lados: 14, color: '#e8352b', emite: '#ff5a2a', fuerza: 0.9 });
      p.cilindro({ radio: 0.2, alto: 0.1, en: [x, yt - 1.78, z], lados: 10, color: o.oro });
      p.cilindro({ radio: 0.04, alto: 0.3, en: [x, yt - 2.08, z], lados: 6, color: o.oro, tinta: false });
      if (o.luz && (i === 1 || i === 2)) p.luz({ en: [x, yt - 1.4, z + 0.6], color: '#ff9a5a', fuerza: 1.6, alcance: 8 });
    });
  }
  return p.fin();
});
