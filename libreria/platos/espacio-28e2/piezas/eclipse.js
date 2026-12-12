// Piezas del eclipse (las comparten los platós playa, camarote y espacio). Las escribe el director (5.1).
//   luna_eclipse  disco de luna que mira a +Z, con la «mordida» de la sombra en 9 fases y la cara roja.
//                 Desde un acto: import { faseLuna } from '../piezas/eclipse.js'; faseLuna(pieza, mordida 0..1, roja true|false)
//   tierra        la Tierra vista desde el espacio, con su aro de atardecer (naranja que emite) y rayos rojos hacia +X.
//   reloj_arena   reloj de arena de 0,4 m. Desde un acto: arenaReloj(pieza, k 0..1) (k = cuánto ha caído).
//   almanaque     libro gordo abierto de 0,7 × 0,5 m con tablas de números y lunitas (una fila marcada en rojo).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const FASES = 8;

function lente(R, Rs, d) {
  // la parte del disco de la luna (radio R, en el origen) que tapa la sombra (radio Rs, centro en x = d)
  const pts = [];
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    const x = R * Math.cos(a), y = R * Math.sin(a);
    if ((x - d) ** 2 + y ** 2 <= Rs * Rs) pts.push([x, y]);
    const xs = d + Rs * Math.cos(a), ys = Rs * Math.sin(a);
    if (xs * xs + ys * ys <= R * R) pts.push([xs, ys]);
  }
  if (pts.length < 3) return null;
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
  return pts;
}

registrar('luna_eclipse', {
  mundo: 'comun',
  desc: 'Disco de luna de `radio` m que mira a +Z (en = su centro). partes.mordida1..8 (la sombra de la Tierra que entra por la izquierda) y partes.roja; usa faseLuna(g, mordida, roja).',
  op: { radio: 6, color: '#fff3d2', sombra: '#3a1622', rojo: '#e2482a', fuerza: 1.6 },
}, (o) => {
  const R = o.radio;
  const p = new Pieza('luna_eclipse');
  p.cilindro({ radio: R, alto: 0.04 * R, gira: [90, 0, 0], centro: true, lados: 48, color: o.color, emite: o.color, fuerza: o.fuerza, sombra: false });
  for (const [x, y, r] of [[-0.35, 0.3, 0.18], [0.3, -0.2, 0.24], [0.1, 0.45, 0.1], [-0.2, -0.45, 0.12], [0.5, 0.25, 0.09]]) {
    p.cilindro({ radio: r * R, alto: 0.01 * R, gira: [90, 0, 0], centro: true, en: [x * R, y * R, 0.025 * R], lados: 20, color: '#e6d6b4', emite: '#e6d6b4', fuerza: o.fuerza * 0.85, sombra: false, tinta: false });
  }
  const Rs = 1.15 * R;
  for (let k = 1; k <= FASES; k++) {
    const d = -(R + Rs) * (1 - k / FASES) * 0.98; // entra por la izquierda
    const forma = k === FASES ? null : lente(R, Rs, d);
    const m = p.parte('mordida' + k, { en: [0, 0, 0.05 * R] });
    if (forma) m.extrusion({ forma, fondo: 0.01 * R, color: o.sombra, emite: o.sombra, fuerza: 0.9, sombra: false, tinta: false });
    else m.cilindro({ radio: R * 1.001, alto: 0.01 * R, gira: [90, 0, 0], centro: true, lados: 48, color: o.sombra, emite: o.sombra, fuerza: 0.9, sombra: false, tinta: false });
  }
  const roja = p.parte('roja', { en: [0, 0, 0.07 * R] });
  roja.cilindro({ radio: R * 1.002, alto: 0.01 * R, gira: [90, 0, 0], centro: true, lados: 48, color: o.rojo, emite: o.rojo, fuerza: 1.25, sombra: false, tinta: false });
  roja.cilindro({ radio: 0.3 * R, alto: 0.01 * R, gira: [90, 0, 0], centro: true, en: [0.25 * R, -0.2 * R, 0.012 * R], lados: 20, color: '#b8301f', emite: '#b8301f', fuerza: 1.1, sombra: false, tinta: false });
  roja.cilindro({ radio: 0.16 * R, alto: 0.01 * R, gira: [90, 0, 0], centro: true, en: [-0.35 * R, 0.3 * R, 0.012 * R], lados: 20, color: '#b8301f', emite: '#b8301f', fuerza: 1.1, sombra: false, tinta: false });
  const g = p.fin();
  for (let k = 1; k <= FASES; k++) g.userData.partes['mordida' + k].visible = false;
  g.userData.partes.roja.visible = false;
  return g;
});

/** mordida 0..1 (0 = llena, 1 = tapada entera), roja: la cara roja de la totalidad encima de todo. */
export function faseLuna(g, mordida = 0, roja = false) {
  if (!g) return;
  const P = g.userData.partes;
  const k = Math.round(Math.max(0, Math.min(1, mordida)) * FASES);
  for (let i = 1; i <= FASES; i++) P['mordida' + i].visible = i === k;
  P.roja.visible = !!roja;
}

registrar('tierra', {
  mundo: 'comun',
  desc: 'La Tierra desde el espacio (en = su centro, `radio` m): océano azul, continentes verdes y nubes que miran a +Z; aro de atardecer naranja que emite (partes.aro) y rayos rojos que salen del borde hacia +X hasta `rayos` m (partes.rayos; 0 = sin rayos).',
  op: { radio: 6, mar: '#2f7fe0', tierra: '#4faa3c', aro: '#ff7a2e', rayos: 0 },
}, (o) => {
  const R = o.radio;
  const p = new Pieza('tierra');
  p.esfera({ radio: R, lados: 40, color: o.mar });
  for (const [x, y, r, a] of [[-0.35, 0.35, 0.32, 0.5], [0.25, 0.1, 0.38, 0.45], [-0.1, -0.4, 0.26, 0.6], [0.5, -0.45, 0.16, 0.6], [-0.6, -0.05, 0.14, 0.7]]) {
    const z = Math.sqrt(Math.max(0, 1 - x * x - y * y)) * R;
    p.esfera({ radio: r * R, achata: a, en: [x * R, y * R, z - 0.12 * r * R], color: o.tierra, lados: 14, funde: true });
  }
  for (const [x, y, r] of [[0.05, 0.55, 0.14], [-0.45, 0.05, 0.1], [0.4, -0.15, 0.12]]) {
    const z = Math.sqrt(Math.max(0, 1 - x * x - y * y)) * R;
    p.esfera({ radio: r * R, achata: 0.35, en: [x * R, y * R, z + 0.02 * R], color: '#ffffff', lados: 12, tinta: false });
  }
  const aro = p.parte('aro', { en: [0, 0, -0.15 * R] });
  const ext = [], int = [];
  for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; ext.push([Math.cos(a) * R * 1.09, Math.sin(a) * R * 1.09]); int.push([Math.cos(-a) * R * 0.9, Math.sin(-a) * R * 0.9]); }
  aro.extrusion({ forma: ext, agujeros: [int], fondo: 0.02 * R, color: o.aro, emite: o.aro, fuerza: 2.2, sombra: false, tinta: false });
  if (o.rayos > 0) {
    const ry = p.parte('rayos');
    for (const s of [-1, 1]) for (const f of [0.55, 0.8, 0.98]) {
      const a = Math.acos(0.25) * f + 0.1;
      const x0 = Math.cos(a) * R * 1.05, y0 = s * Math.sin(a) * R * 1.05;
      ry.tubo({ puntos: [[x0, y0, 0.2 * R], [x0 + o.rayos * 0.5, y0 * 0.45, 0.1 * R], [o.rayos, s * 0.12 * R * f, 0]], radio: 0.025 * R, color: '#ff5a2a', emite: '#ff5a2a', fuerza: 1.9, sombra: false, tinta: false });
    }
  }
  return p.fin();
});

registrar('reloj_arena', {
  mundo: 'comun',
  desc: 'Reloj de arena de 0,4 m (`alto`): dos tapas de madera, tres columnas, ampollas de cristal y arena dorada. partes.arriba y partes.abajo; usa arenaReloj(g, k) con k = lo que ha caído (0..1).',
  op: { alto: 0.4, madera: '#8a5a33', arena: '#f2c14e' },
}, (o) => {
  const H = o.alto, Rb = H * 0.26;
  const p = new Pieza('reloj_arena');
  p.cilindro({ radio: Rb * 1.25, alto: H * 0.07, lados: 20, color: o.madera });
  p.cilindro({ radio: Rb * 1.25, alto: H * 0.07, lados: 20, en: [0, H * 0.93, 0], color: o.madera });
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; p.cilindro({ radio: H * 0.022, alto: H * 0.86, lados: 8, en: [Math.cos(a) * Rb * 1.08, H * 0.07, Math.sin(a) * Rb * 1.08], color: o.madera }); }
  const perfil = [[0.02, 0.07], [Rb * 0.9 / H, 0.12], [Rb / H, 0.25], [Rb * 0.7 / H, 0.4], [0.03, 0.5], [Rb * 0.7 / H, 0.6], [Rb / H, 0.75], [Rb * 0.9 / H, 0.88], [0.02, 0.93]].map(([r, y]) => [r * H, y * H]);
  p.torno({ perfil, lados: 24, color: '#dff3ff', cristal: 0.28 });
  const ar = p.parte('arriba', { en: [0, H * 0.505, 0] });
  ar.cilindro({ radio: 0.02 * H, radio2: Rb * 0.92, alto: H * 0.3, lados: 18, color: o.arena, emite: o.arena, fuerza: 0.35 });
  const ab = p.parte('abajo', { en: [0, H * 0.07, 0] });
  ab.cilindro({ radio: Rb * 0.95, radio2: 0.02 * H, alto: H * 0.24, lados: 18, color: o.arena, emite: o.arena, fuerza: 0.35 });
  const ch = p.parte('chorro', { en: [0, H * 0.1, 0] });
  ch.cilindro({ radio: 0.008 * H, alto: H * 0.4, lados: 6, color: o.arena, emite: o.arena, fuerza: 0.6, tinta: false });
  return p.fin();
});

/** k = cuánto ha caído (0: todo arriba, 1: todo abajo). */
export function arenaReloj(g, k) {
  if (!g) return;
  const P = g.userData.partes; k = Math.max(0, Math.min(1, k));
  const a = Math.cbrt(1 - k), b = Math.cbrt(Math.max(0.001, k));
  P.arriba.scale.set(a, a, a); P.arriba.visible = k < 0.999;
  P.abajo.scale.set(b, b, b); P.abajo.visible = k > 0.001;
  P.chorro.visible = k > 0.001 && k < 0.999;
}

const PAGINA = (lado) => texturaPropia('almanaque-pagina-' + lado, null, 512, (g, w, h, r) => {
  g.fillStyle = '#f6ecd0'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#7a5a3a'; g.font = `bold ${Math.round(h * 0.06)}px serif`; g.textAlign = 'center';
  g.fillText(lado === 'izq' ? 'LVNA · I' : 'LVNA · II', w / 2, h * 0.09);
  g.strokeStyle = '#7a5a3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(w * 0.08, h * 0.12); g.lineTo(w * 0.92, h * 0.12); g.stroke();
  const filas = 9;
  for (let i = 0; i < filas; i++) {
    const y = h * (0.18 + i * 0.088);
    g.fillStyle = '#3a2a1e'; g.font = `${Math.round(h * 0.045)}px serif`; g.textAlign = 'left';
    const n1 = Math.floor(r() * 28) + 1, n2 = Math.floor(r() * 12) + 1, n3 = Math.floor(r() * 59);
    g.fillText(`${n1}  ${n2}  ${String(n3).padStart(2, '0')}`, w * 0.1, y + h * 0.015);
    const cx = w * 0.72, cr = h * 0.03;
    const marcada = lado === 'der' && i === 5;
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx, y, cr, 0, Math.PI * 2); g.fill();
    g.fillStyle = marcada ? '#c8321e' : '#2a2238'; g.beginPath();
    const f = marcada ? 1 : (i % 4) / 4 + 0.15;
    g.arc(cx - cr * 2 * (1 - f), y, cr, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#3a2a1e'; g.lineWidth = 2; g.beginPath(); g.arc(cx, y, cr, 0, Math.PI * 2); g.stroke();
    if (marcada) { g.strokeStyle = '#d62f2f'; g.lineWidth = 6; g.beginPath(); g.ellipse(w * 0.5, y, w * 0.44, h * 0.045, 0, 0, Math.PI * 2); g.stroke(); }
  }
}, lado === 'izq' ? 3 : 7);

registrar('almanaque', {
  mundo: 'comun',
  desc: 'Libro gordo abierto (0,7 × 0,5 m, tumbado sobre una mesa; las páginas miran arriba y la cabecera al fondo, −Z): tablas de números con lunitas; en la página derecha, una fila con la luna roja rodeada en rojo.',
  op: { ancho: 0.7, fondo: 0.5, color: '#8e2a2a' },
}, (o) => {
  const W = o.ancho, D = o.fondo;
  const p = new Pieza('almanaque');
  p.caja({ tam: [W * 1.04, 0.03, D * 1.04], color: o.color });
  p.caja({ tam: [W / 2, 0.06, D], en: [-W / 4, 0.03, 0], color: '#efe2c0', gira: [0, 0, 4] });
  p.caja({ tam: [W / 2, 0.06, D], en: [W / 4, 0.03, 0], color: '#efe2c0', gira: [0, 0, -4] });
  p.plano({ tam: [W / 2 * 0.94, D * 0.94], en: [-W / 4, 0.112, 0], gira: [-90, 0, 4], textura: PAGINA('izq'), tinta: false });
  p.plano({ tam: [W / 2 * 0.94, D * 0.94], en: [W / 4, 0.112, 0], gira: [-90, 0, -4], textura: PAGINA('der'), tinta: false });
  return p.fin();
});
