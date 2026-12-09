// Pieza nueva del vídeo «El Tortuga»: el granero, las pacas de heno y el termómetro de sonda. Una sola pieza, `granero`, con `tipo`.
//  tipo 'granero': granero de techo quebrado (7 × 8 m; ~7,6 de alto) con portón de dos hojas al frente (+Z).
//     partes.puerta_izq / puerta_der (rotation.y: negativo abre la izquierda hacia fuera, positivo la derecha), `abierta` en grados.
//     `lleno: '#color'` pone pacas de ese color dentro del portón; `liston: true` cuelga una escarapela azul en la hoja derecha;
//     `viejo: true` lo hace pequeño, gris y con tablas que faltan.
//  tipo 'pacas': pila de pacas rectangulares (cada una 1 × 0,45 × 0,5 m) `nx` × `ny` (alto) × `nz`; `color`; `flacas` las adelgaza.
//  tipo 'termometro': sonda de 1,6 m clavada en el suelo con una esfera de 0,7 m arriba y su cartel; partes.aguja (rotation.z),
//     partes.c55 / c65 / c80 (los carteles: visible sí/no; `valor` elige el que sale montado).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const ROJO = '#d8402f', BLANCO = '#f6f0e2';

function paca(p, en, color, flaca) {
  const w = 1, h = flaca ? 0.36 : 0.48, d = flaca ? 0.42 : 0.52;
  p.caja({ tam: [w, h, d], en, textura: tex.paja({ color, metros: 0.8 }) });
  for (const s of [-0.28, 0.28]) p.caja({ tam: [0.04, h + 0.02, d + 0.02], en: [en[0] + s, en[1] - 0.01, en[2]], color: '#6b4a2a', funde: true, tinta: false });
}

registrar('granero', {
  mundo: 'comun',
  desc: 'Granero rojo de techo quebrado con portón de dos hojas, o pila de pacas de heno, o termómetro de sonda con cartel (tipo).',
  op: { tipo: 'granero', color: ROJO, abierta: 0, lleno: null, liston: false, viejo: false, nx: 3, ny: 2, nz: 1, flacas: false, valor: 55 },
}, (o) => {
  if (o.tipo === 'pacas') {
    const p = new Pieza('pacas');
    const col = o.color === ROJO ? '#9cc23c' : o.color;
    const h = o.flacas ? 0.36 : 0.48, d = o.flacas ? 0.42 : 0.52;
    for (let y = 0; y < o.ny; y++) for (let z = 0; z < o.nz; z++) {
      const n = o.nx - (y % 2 && o.nx > 1 ? 1 : 0);
      for (let x = 0; x < n; x++) paca(p, [(x - (n - 1) / 2) * 1.04, y * h, -z * (d + 0.04)], col, o.flacas);
    }
    return p.fin();
  }
  if (o.tipo === 'termometro') {
    const p = new Pieza('termometro');
    p.cilindro({ radio: 0.035, alto: 1.7, en: [0, 0, 0], lados: 8, color: '#b9c1cc' });
    p.cilindro({ radio: 0.42, alto: 0.12, centro: true, en: [0, 2.05, 0], gira: [90, 0, 0], lados: 28, color: '#c9ced8' });
    p.cilindro({ radio: 0.36, alto: 0.02, centro: true, en: [0, 2.05, 0.07], gira: [90, 0, 0], lados: 28, color: '#fffaf0', funde: true });
    // zonas de color de la esfera: verde, amarillo, rojo (arcos)
    p.cilindro({ radio: 0.33, alto: 0.01, centro: true, en: [0, 2.05, 0.085], gira: [90, 0, 0], lados: 28, arco: 70, color: '#e23b3b', emite: '#ff3b2b', fuerza: 0.5, funde: true, tinta: false });
    const ag = p.parte('aguja', { en: [0, 2.05, 0.1] });
    ag.caja({ tam: [0.04, 0.3, 0.02], en: [0, 0, 0], color: '#1c1e27' });
    ag.esfera({ radio: 0.05, en: [0, 0, 0.01], color: '#1c1e27' });
    for (const v of [55, 65, 80]) {
      const c = p.parte('c' + v, { en: [0, 2.6, 0.05] });
      c.cartel({ texto: v + ' °C', tam: [0.95, 0.42], fondo: v === 80 ? '#e23b3b' : v === 65 ? '#f08a24' : '#f2c230', colorTexto: v === 55 ? '#2a1a2e' : '#fff6dc' });
    }
    p.anima((t, g) => {
      const P = g.userData.partes;
      for (const v of [55, 65, 80]) if (P['c' + v]) P['c' + v].visible = v === o.valor;
      // aguja: 55 → -20°, 65 → 20°, 80 → 75° (horario = negativo en z)
      if (P.aguja) P.aguja.rotation.z = -({ 55: -0.35, 65: 0.35, 80: 1.3 }[o.valor] ?? 0);
    });
    return p.fin();
  }
  // el granero
  const v = !!o.viejo, S = v ? 0.72 : 1;
  const W = 7 * S, D = 8 * S, H = 4 * S;
  const p = new Pieza('granero', { tinta: 'edificio' });
  const color = v ? '#a89a86' : o.color;
  const tabl = tex.tablones({ color, tablas: 9, vertical: true, metros: 2.2 });
  const pw = 3 * S, ph = 3.2 * S;
  p.muro({ tam: [W, H, 0.25], en: [0, 0, D / 2 - 0.125], huecos: [{ x: 0, y: 0, ancho: pw, alto: ph }], textura: tabl });
  p.caja({ tam: [W, H, 0.25], en: [0, 0, -D / 2 + 0.125], textura: tabl });
  for (const s of [-1, 1]) p.caja({ tam: [0.25, H, D - 0.5], en: [s * (W / 2 - 0.125), 0, 0], textura: tabl });
  // hastial del techo quebrado (frente y fondo) y faldones
  const r1 = W / 2, r2 = W * 0.3, hq = 1.6 * S, hc = 3.1 * S;
  const hast = [[-r1, 0], [r1, 0], [r2, hq], [0, hc], [-r2, hq]];
  for (const z of [D / 2 - 0.125, -D / 2 + 0.125]) p.extrusion({ forma: hast, fondo: 0.25, en: [0, H, z], textura: tabl });
  const teja = v ? '#6d6f7c' : '#5a4a6a';
  const fald = (x0, y0, x1, y1, s) => {
    const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    p.caja({ tam: [L + 0.3, 0.16, D + 0.5], centro: true, en: [s * (x0 + x1) / 2, H + (y0 + y1) / 2 + 0.08, 0], gira: [0, 0, s * a], textura: tex.tejas({ color: teja, metros: 1.2 }) });
  };
  for (const s of [-1, 1]) { fald(r1 + 0.25, -0.15, r2, hq, s); fald(r2, hq, -0.02, hc, s); }
  // remates blancos del portón y esquinas
  const tr = (tam, en) => p.caja({ tam, en, color: BLANCO, funde: true });
  tr([pw + 0.3, 0.2, 0.3], [0, ph, D / 2]);
  for (const s of [-1, 1]) { tr([0.18, ph, 0.3], [s * (pw / 2 + 0.06), 0, D / 2]); tr([0.2, H, 0.3], [s * (W / 2 - 0.05), 0, D / 2]); }
  tr([W, 0.18, 0.3], [0, H - 0.18, D / 2]);
  // ventana del pajar
  p.caja({ tam: [1.3 * S, 1.1 * S, 0.1], en: [0, H + 0.5 * S, D / 2 + 0.05], color: '#3a2a20' });
  p.caja({ tam: [1.5 * S, 0.16, 0.14], en: [0, H + 0.42 * S, D / 2 + 0.06], color: BLANCO });
  // interior oscuro y pacas dentro
  p.caja({ tam: [pw, ph, 0.05], en: [0, 0, D / 2 - 1.2], color: '#2a1d1a', tinta: false });
  if (o.lleno) {
    const col = o.lleno;
    for (let y = 0; y < 6; y++) for (let x = 0; x < 3; x++) paca(p, [(x - 1) * 1.02 * S, y * 0.5 * S, D / 2 - 0.8], col, false);
  }
  // hojas del portón: bisagras en los lados del hueco
  const hoja = (nom, s) => {
    const h = p.parte(nom, { en: [s * pw / 2, 0, D / 2 + 0.08], gira: 0 });
    const t2 = tex.tablones({ color: v ? '#9a8c78' : o.color, tablas: 4, vertical: true, metros: 1.5 });
    h.caja({ tam: [pw / 2, ph - 0.05, 0.12], en: [-s * pw / 4, 0, 0], textura: t2 });
    const cx = -s * pw / 4, w2 = pw / 2;
    h.caja({ tam: [w2, 0.14, 0.05], en: [cx, 0.05, 0.08], color: BLANCO, funde: true });
    h.caja({ tam: [w2, 0.14, 0.05], en: [cx, ph - 0.25, 0.08], color: BLANCO, funde: true });
    const L = Math.hypot(w2, ph - 0.3), a = Math.atan2(ph - 0.3, w2) * 180 / Math.PI;
    h.caja({ tam: [L, 0.12, 0.04], centro: true, en: [cx, (ph - 0.1) / 2, 0.09], gira: [0, 0, a], color: BLANCO, funde: true });
    h.caja({ tam: [L, 0.12, 0.04], centro: true, en: [cx, (ph - 0.1) / 2, 0.09], gira: [0, 0, -a], color: BLANCO, funde: true });
    if (nom === 'puerta_der' && o.liston) {
      const L2 = h.parte('liston', { en: [cx, ph * 0.62, 0.14] });
      L2.cilindro({ radio: 0.26, alto: 0.05, centro: true, gira: [90, 0, 0], lados: 14, color: '#2f6fe0', en: [0, 0, 0] });
      L2.cilindro({ radio: 0.14, alto: 0.06, centro: true, gira: [90, 0, 0], lados: 14, color: '#f6c32c', en: [0, 0, 0.02], funde: true });
      for (const sx of [-1, 1]) L2.caja({ tam: [0.14, 0.5, 0.03], centro: true, en: [sx * 0.09, -0.42, 0], gira: [0, 0, sx * 12], color: '#2f6fe0' });
    }
    return h;
  };
  const hi = hoja('puerta_izq', -1), hd = hoja('puerta_der', 1);
  const ab = (o.abierta || 0) * Math.PI / 180;
  p.anima((t, g) => { const P = g.userData.partes; if (P.puerta_izq && ab) { P.puerta_izq.rotation.y = -ab; P.puerta_der.rotation.y = ab; } });
  if (v) { // tablas que faltan: parches oscuros
    for (const [x, y] of [[-2.0, 1.2], [1.8, 2.0], [-1.6, 2.5]]) p.caja({ tam: [0.3, 0.7, 0.05], en: [x * S, y * S, D / 2 + 0.02], color: '#4a3a30', funde: true });
  }
  return p.fin();
});
