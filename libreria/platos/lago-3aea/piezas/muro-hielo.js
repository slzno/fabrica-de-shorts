// El muro de hielo de dos mitades (el objeto del chiste) y sus bloques sueltos. Lo comparten los platós «fuerte» y «lago».
//
// En el plató:  import '../piezas/muro-hielo.js';
//   ['muro_hielo', { en: [0, 0, -3], id: 'muro' }]              // mitad de vidrio a la IZQUIERDA (x < 0), café a la derecha
//   ['bloque_hielo', { en: [1, 0, 0], tipo: 'cafe' }]            // un bloque suelto (1 × 0,62 × 0,9 m): 'vidrio' | 'cafe'
//
// muro_hielo: `largo` 8 (x −4..4), `alto` 2,6, `grosor` 0,9; cara delantera en z = +grosor/2. Cuatro hileras de bloques.
// Partes (userData.partes; vuelven solas a su reposo en cada fotograma):
//   vidrio (toda la mitad izquierda) · v0..v15 (cada bloque de vidrio, pivote en su centro) · cafe (mitad derecha)
//   grieta (zigzag oscuro en la cara de la mitad de vidrio; pivote arriba) · bandera (asta y tela sobre el vidrio, oculta)
//   bala0..bala7 (balas clavadas en la cara café, ocultas)
// Ayudas para los actos (funciones puras de lo que se les pasa):
//   levanta(g, k)       k 0..1: el muro crece desde el suelo (0,12 = la primera hilera; 1 = entero)
//   grieta(g, k)        k 0..1: 0 sin grieta; 0,2 un pelo; 0,55 cabe una moneda; 0,85 cabe un dedo
//   bandera(g, si)      enseña la bandera clavada en el vidrio
//   balas(g, n, k)      enseña las n primeras balas; k 0..1 cuánto se han hundido (0 asoman, 1 clavadas)
//   revienta(g, s)      s = segundos desde que revienta (0 = entero): los bloques de vidrio salen volando y caen
//   cayendoBandera(g,s) la bandera se tumba y cae con el vidrio
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const G = Math.PI / 180;
const VIDRIO = '#bfefff', VIDRIO_BRILLO = '#8fe3ff', CAFE = '#9a6232';
const BX = 1.0, BY = 0.65;

function bloqueVidrio(p, tam, en) {
  p.caja({ tam, en, centro: true, color: VIDRIO, emite: VIDRIO_BRILLO, fuerza: 0.32 });
  // reflejo: dos rayas blancas en diagonal en la cara delantera
  const [w, h, d] = tam;
  p.caja({ tam: [w * 0.5, 0.05, 0.01], en: [en[0] - w * 0.12, en[1] + h * 0.18, en[2] + d / 2 + 0.006], gira: [0, 0, 28], centro: true, color: '#ffffff', emite: '#ffffff', fuerza: 0.9, tinta: false, sombra: false });
  p.caja({ tam: [w * 0.22, 0.035, 0.01], en: [en[0] + w * 0.16, en[1] - h * 0.05, en[2] + d / 2 + 0.006], gira: [0, 0, 28], centro: true, color: '#ffffff', emite: '#ffffff', fuerza: 0.9, tinta: false, sombra: false });
}

let _texCafe = null;
const texCafe = () => (_texCafe ||= tex.tierra({ color: CAFE, semilla: 7 }));

function bloqueCafe(p, tam, en) {
  p.caja({ tam, en, centro: true, textura: texCafe(), tinte: '#c98a52' });
  // motas de aserrín
  const [w, h, d] = tam;
  const motas = [[-0.3, 0.2], [0.18, -0.15], [0.35, 0.22], [-0.1, -0.25], [0.05, 0.08]];
  for (const [mx, my] of motas) p.caja({ tam: [0.07, 0.035, 0.01], en: [en[0] + mx * w, en[1] + my * h, en[2] + d / 2 + 0.006], gira: [0, 0, mx * 90], centro: true, color: '#f2c98a', tinta: false, sombra: false });
}

registrar('muro_hielo', {
  mundo: 'comun',
  desc: 'Muro de hielo de dos mitades (8 × 2,6 m): bloques de vidrio a la izquierda (partes v0..v15, vidrio), bloques café de aserrín a la derecha (cafe), grieta, bandera y balas (ocultas). Mira a +Z.',
  op: { largo: 8, alto: 2.6, grosor: 0.9 },
}, (o) => {
  const p = new Pieza('muro_hielo');
  const D = o.grosor, filas = Math.round(o.alto / BY), cols = Math.round(o.largo / 2 / BX);
  const vidrio = p.parte('vidrio', { en: [0, 0, 0] });
  const cafe = p.parte('cafe', { en: [0, 0, 0] });
  let n = 0;
  for (let f = 0; f < filas; f++) {
    const y = BY / 2 + f * BY, off = f % 2 ? BX / 2 : 0;
    // vidrio: de x = −largo/2 a 0
    for (let c = 0; c < cols + (f % 2 ? 1 : 0); c++) {
      let x0 = -o.largo / 2 + c * BX - off, x1 = x0 + BX;
      x0 = Math.max(x0, -o.largo / 2); x1 = Math.min(x1, 0);
      if (x1 - x0 < 0.1) continue;
      const cx = (x0 + x1) / 2;
      const b = vidrio.parte('v' + n++, { en: [cx, y, 0] });
      bloqueVidrio(b, [x1 - x0 - 0.035, BY - 0.035, D], [0, 0, 0]);
    }
    for (let c = 0; c < cols + (f % 2 ? 1 : 0); c++) {
      let x0 = c * BX - off, x1 = x0 + BX;
      x0 = Math.max(x0, 0); x1 = Math.min(x1, o.largo / 2);
      if (x1 - x0 < 0.1) continue;
      bloqueCafe(cafe, [x1 - x0 - 0.035, BY - 0.035, D], [(x0 + x1) / 2, y, 0]);
    }
  }
  // la grieta: zigzag desde arriba, en la cara de la mitad de vidrio (x ≈ −1,6)
  const gr = p.parte('grieta', { en: [-1.6, o.alto - 0.05, D / 2 + 0.015] });
  const pts = [[0, 0], [0.12, -0.35], [-0.08, -0.7], [0.15, -1.05], [-0.05, -1.45], [0.1, -1.8], [-0.02, -2.2]];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0) / G;
    gr.caja({ tam: [L + 0.02, 0.03, 0.012], en: [(x0 + x1) / 2, (y0 + y1) / 2, 0], gira: [0, 0, a], centro: true, color: '#0e2a52', emite: '#081a3a', fuerza: 0.2, sombra: false });
  }
  // ramitas
  gr.caja({ tam: [0.3, 0.02, 0.012], en: [0.2, -0.75, 0], gira: [0, 0, -25], centro: true, color: '#0e2a52', sombra: false });
  gr.caja({ tam: [0.26, 0.02, 0.012], en: [-0.18, -1.4, 0], gira: [0, 0, 30], centro: true, color: '#0e2a52', sombra: false });
  // bandera sobre el vidrio
  const ba = p.parte('bandera', { en: [-2, o.alto, 0] });
  ba.cilindro({ radio: 0.04, alto: 2.2, color: '#6b4226', lados: 8 });
  ba.esfera({ radio: 0.08, en: [0, 2.24, 0], color: '#f2c230' });
  ba.caja({ tam: [1.15, 0.72, 0.03], en: [0.6, 1.72, 0], centro: true, color: '#d62f2f' });
  ba.cilindro({ radio: 0.2, alto: 0.04, en: [0.6, 1.72, 0], gira: [90, 0, 0], centro: true, color: '#f2c230', funde: true, lados: 20 });
  // balas clavadas en la cara café (con su estrellita de golpe)
  const sitios = [[1.1, 1.9], [2.6, 1.3], [0.7, 0.85], [3.2, 2.15], [1.9, 0.5], [2.2, 2.0], [3.4, 0.9], [1.4, 1.35]];
  sitios.forEach(([x, y], i) => {
    const b = p.parte('bala' + i, { en: [x, y, D / 2] });
    b.esfera({ radio: 0.075, en: [0, 0, 0.03], color: '#3a3d4a' });
    for (let r = 0; r < 4; r++) b.caja({ tam: [0.26, 0.025, 0.01], en: [0, 0, 0.008], gira: [0, 0, r * 45 + 10], centro: true, color: '#4a2c14', tinta: false, sombra: false });
  });
  const g = p.fin();
  const P = g.userData.partes;
  P.bandera.visible = false;
  P.grieta.visible = false;
  for (let i = 0; i < 8; i++) P['bala' + i].visible = false;
  g.userData.nVidrio = n;
  return g;
});

registrar('bloque_hielo', {
  mundo: 'comun',
  desc: 'Bloque suelto de hielo (1 × 0,62 × 0,9 m): `tipo` "vidrio" (transparente que brilla) o "cafe" (con aserrín).',
  op: { tipo: 'vidrio' },
}, (o) => {
  const p = new Pieza('bloque_hielo');
  if (o.tipo === 'cafe') bloqueCafe(p, [0.97, 0.62, 0.88], [0, 0.31, 0]);
  else bloqueVidrio(p, [0.97, 0.62, 0.88], [0, 0.31, 0]);
  return p.fin();
});

const partes = (g) => (g && g.userData && g.userData.partes) || null;
const lim = (x) => Math.max(0, Math.min(1, x));

export function levanta(g, k) {
  const P = partes(g); if (!P) return;
  const s = Math.max(0.001, lim(k));
  P.vidrio.scale.y = s; P.cafe.scale.y = s;
}

export function grieta(g, k) {
  const P = partes(g); if (!P) return;
  k = lim(k);
  P.grieta.visible = k > 0.001;
  P.grieta.scale.set(1 + k * 1.2, 0.45 + 0.55 * Math.min(1, k * 1.6), 1);
  // el ancho de la raya crece (escala en el eje del grosor de cada tramo: la aproximamos escalando z del grupo y x)
  P.grieta.children.forEach((m) => { m.scale.y = 1 + k * 5; });
}

export function bandera(g, si = true) { const P = partes(g); if (P) P.bandera.visible = !!si; }

export function balas(g, n, k = 1) {
  const P = partes(g); if (!P) return;
  for (let i = 0; i < 8; i++) {
    const b = P['bala' + i]; b.visible = i < n;
    if (i < n) b.position.z += 0.12 * (1 - lim(k));
  }
}

/** Un número de 0 a 1 fijo por bloque (sin Math.random). */
const hash = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

export function revienta(g, s) {
  const P = partes(g); if (!P || s <= 0) return;
  const n = g.userData.nVidrio || 16;
  for (let i = 0; i < n; i++) {
    const b = P['v' + i]; if (!b) continue;
    const vx = (b.position.x + 2) * 1.6 + (hash(i, 1) - 0.5) * 3;
    const vy = 2.5 + hash(i, 2) * 4.5;
    const vz = 3 + hash(i, 3) * 5;
    const y = b.position.y + vy * s - 4.9 * s * s;
    b.position.x += vx * s;
    b.position.z += vz * s;
    b.position.y = Math.max(0.25, y);
    b.rotation.set((hash(i, 4) - 0.5) * 12 * s, (hash(i, 5) - 0.5) * 12 * s, (hash(i, 6) - 0.5) * 12 * s);
    const e = 1 - Math.min(0.55, s * 0.4);
    b.scale.setScalar(e);
  }
  P.grieta.visible = false;
}

export function cayendoBandera(g, s) {
  const P = partes(g); if (!P || s <= 0) return;
  P.bandera.visible = true;
  P.bandera.rotation.z = -Math.min(1.45, s * 2.2);   // cae hacia la derecha (hacia la mitad café y el coronel)
  P.bandera.position.y = Math.max(0.1, P.bandera.position.y + 1.5 * s - 4.9 * s * s);
  P.bandera.position.z += 1.5 * s;
}
