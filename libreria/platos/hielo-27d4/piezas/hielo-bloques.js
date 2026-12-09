// Trozos de hielo sueltos y témpanos para el plató «hielo» (decorado). Se importa desde platos/hielo.js.
//   ['hielo_bloques', { en, n: 5, radio: 1.6, tam: 1, semilla: 3, tempanos: true }]
// Un montón de `n` trozos facetados (placas inclinadas y bloques) repartidos en un círculo de `radio` m; con `tempanos`
// añade placas planas tumbadas alrededor. Todo hundido unos cm en el hielo: nada flota.
import { Pieza, registrar, util, texturaPropia } from '../motor/src/motor.js';

// suelo de hielo: blanco azulado con placas, vetas de nieve y grietas finas (que no quede gris)
export const texturaHielo = () => texturaPropia('hielo-suelo-mar', 9, 512, (g, w, h, r) => {
  g.fillStyle = '#e3eefa'; g.fillRect(0, 0, w, h);
  const env = (x, y, rad, fn) => { for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) if (x + dx > -rad && x + dx < w + rad && y + dy > -rad && y + dy < h + rad) fn(x + dx, y + dy); };
  // placas de hielo: manchas poligonales un poco más azules o más blancas
  for (let i = 0; i < 26; i++) {
    const x = r() * w, y = r() * h, s = r.entre(40, 110), n = r.entero(5, 7), a0 = r() * 6.3;
    const col = r() < 0.55 ? 'rgba(196,222,250,0.55)' : 'rgba(250,253,255,0.7)';
    env(x, y, s * 1.2, (X, Y) => { g.fillStyle = col; g.beginPath(); for (let k = 0; k < n; k++) { const a = a0 + (k / n) * 6.28, d = s * r.entre(0.7, 1.1); g.lineTo(X + Math.cos(a) * d, Y + Math.sin(a) * d * 0.8); } g.fill(); });
  }
  // vetas de nieve arrastrada por el viento
  g.lineCap = 'round';
  for (let i = 0; i < 30; i++) {
    const x = r() * w, y = r() * h, l = r.entre(40, 130);
    env(x, y, 140, (X, Y) => { g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = r.entre(3, 7); g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + l / 2, Y - 6, X + l, Y + 3); g.stroke(); });
  }
  // grietas finas
  for (let i = 0; i < 9; i++) {
    let x = r() * w, y = r() * h;
    const pts = [[x, y]];
    for (let k = 0; k < 7; k++) { x += r.entre(-30, 30); y += r.entre(10, 34) * (i % 2 ? 1 : -1); pts.push([x, y]); }
    for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) {
      g.strokeStyle = 'rgba(92,140,206,0.5)'; g.lineWidth = 1.6; g.beginPath();
      pts.forEach(([px, py], k) => (k ? g.lineTo(px + dx, py + dy) : g.moveTo(px + dx, py + dy))); g.stroke();
    }
  }
}, 21);

const BLANCO = '#f3f9ff', AZUL = '#c9e2fb', AZUL2 = '#9fcaf2';

// polígono irregular (planta o silueta) de `k` lados y radio medio `rad`
export function poligono(r, k, rad, rx = 1, rz = 1) {
  const pts = [];
  for (let i = 0; i < k; i++) {
    const a = (i / k) * Math.PI * 2 + r.entre(-0.25, 0.25);
    const d = rad * r.entre(0.72, 1.12);
    pts.push([Math.cos(a) * d * rx, Math.sin(a) * d * rz]);
  }
  return pts;
}

registrar('hielo_bloques', {
  mundo: 'comun',
  desc: 'Montón de trozos de hielo sueltos (placas inclinadas, bloques facetados y témpanos planos), blancos y azules, en un círculo de `radio` m. Decorado del mar helado.',
  op: { n: 5, radio: 1.6, tam: 1, semilla: 1, tempanos: true },
}, (o) => {
  const p = new Pieza('hielo_bloques');
  const r = util.azar(o.semilla * 7.31 + 2);
  const T = o.tam;
  for (let i = 0; i < o.n; i++) {
    const a = r() * Math.PI * 2, d = i === 0 ? 0 : r.entre(0.35, 1) * o.radio;
    const x = Math.cos(a) * d, z = Math.sin(a) * d;
    const col = r.elige([BLANCO, BLANCO, AZUL, AZUL2]);
    const tipo = r();
    if (tipo < 0.55) {
      // placa inclinada con el canto roto: silueta irregular extruida
      const w = r.entre(0.6, 1.3) * T, h = r.entre(0.5, 1.1) * T, g = r.entre(0.16, 0.3) * T;
      const forma = [[-w / 2, -0.4 * T], [w / 2, -0.4 * T], [w / 2 * r.entre(0.7, 1), h * r.entre(0.6, 0.9)], [w * r.entre(-0.1, 0.25), h], [-w / 2 * r.entre(0.6, 1), h * r.entre(0.5, 0.85)]];
      p.extrusion({ forma, fondo: g, en: [x, 0, z], gira: [r.entre(-38, 38), r() * 360, r.entre(-20, 20)], color: col, plana: true });
    } else {
      // bloque facetado (cono truncado de pocas caras, achatado)
      const rad = r.entre(0.28, 0.6) * T;
      p.cilindro({ radio: rad, radio2: rad * r.entre(0.45, 0.8), alto: r.entre(0.3, 0.7) * T, lados: r.entero(5, 7), en: [x, -0.05, z], gira: [r.entre(-12, 12), r() * 360, r.entre(-12, 12)], color: col, plana: true });
    }
  }
  if (o.tempanos) {
    const k = Math.max(2, Math.round(o.n * 0.7));
    for (let i = 0; i < k; i++) {
      const a = r() * Math.PI * 2, d = r.entre(0.8, 1.5) * o.radio;
      const forma = poligono(r, r.entero(5, 7), r.entre(0.35, 0.8) * T);
      // placa tumbada, un pelo inclinada: un canto asoma y el otro se mete en el hielo
      p.extrusion({ forma, fondo: r.entre(0.1, 0.18) * T, en: [Math.cos(a) * d, 0.02, Math.sin(a) * d], gira: [-90 + r.entre(-7, 7), r() * 360, r.entre(-6, 6)], color: r.elige([BLANCO, AZUL]), plana: true });
    }
  }
  return p.fin();
});
