// La pared de tablas del navío que el hielo empuja hacia dentro (plató «bodega»).
//
//   ['bodega_tablas', { en: 'tablas', id: 'tablas' }]
//   piezas.tablas.userData.dobla(k)      k de 0 a 1, función pura de k:
//       0    tablas rectas
//       0,3  panza de «un dedo» (unos 14 cm en el centro)
//       1    panza de «una mano» (unos 45 cm; dos tablas rajadas que se abren, astillas claras y el hielo asomando)
//
// 3,5 m de ancho y 3 de alto (del suelo al techo), 8 tablas horizontales de roble con sus clavos entre dos cuadernas
// (x = ±1,82). El centro de la panza queda en x = 0, y = 1,35 (a la altura de la mano de un hombre de 1,85 m). La cara de
// las tablas está en z = +0,06 de la pieza; con la panza entera, su punto más saliente llega a z ≈ +0,5.
// Las tablas se deforman vértice a vértice (su malla se reconstruye en cada llamada a partir de la de reposo), así que
// `dobla` no guarda estado: el motor llama a `userData.reposo` (que la deja en 0) al empezar cada fotograma.
// partes.panza (lo que se dobla), partes.astillas (oculta en reposo; la enseña dobla con k > 0,6).
import { Pieza, tex, registrar, THREE } from '../motor/src/motor.js';

const PASO = 0.375, N = 8, ANCHO = 3.5;
const GRIETAS = [{ i: 3, x: 0.1 }, { i: 4, x: -0.32 }];
const JUNTAS = [-0.9, 0.62, -0.15, null, null, 0.95, -0.55, 0.3];

const bump = (u) => (Math.abs(u) >= 1 ? 0 : Math.cos((u * Math.PI) / 2) ** 2);
const suave = (a, b, k) => { const t = Math.min(1, Math.max(0, (k - a) / (b - a))); return t * t * (3 - 2 * t); };
const fila = (y) => Math.min(N - 1, Math.max(0, Math.floor(y / PASO)));

registrar('bodega_tablas', {
  mundo: 'comun',
  desc: 'Pared de 8 tablas de roble con clavos (3,5 × 3 m) entre dos cuadernas; userData.dobla(k) la curva hacia +Z (0 recta, 0,3 un dedo, 1 una mano rajada).',
  op: { panza: 0.42, centroY: 1.35, radioX: 1.5, radioY: 1.45, color: '#b8763e', cuaderna: '#5e3620', hielo: '#d4f3ff' },
}, (o) => {
  // el campo de desplazamiento: dz hacia la cámara y dx (las grietas se abren)
  let DX = 0, DZ = 0;
  const campo = (x, y, k, i) => {
    const m = 1 + 0.12 * Math.sin(i * 2.1 + 0.5), xo = 0.07 * Math.sin(i * 1.3 + 0.4);
    DZ = o.panza * k * m * bump((x - xo) / o.radioX) * bump((y - o.centroY) / o.radioY);
    DX = 0;
    const s = suave(0.55, 0.95, k);
    if (s > 0) for (const g of GRIETAS) if (g.i === i) {
      const d = Math.abs(x - g.x);
      DZ += 0.13 * s * Math.exp(-d / 0.22);
      DX += Math.sign(x - g.x) * 0.035 * s * Math.exp(-d / 0.3);
    }
  };

  const p = new Pieza('bodega_tablas');
  const maderas = [0, 1, 2].map((j) => tex.madera({ color: ['#a8683a', '#94552f', '#bb7c47'][j], metros: 1.3, semilla: 11 + j }));
  const oscura = tex.madera({ color: o.cuaderna, metros: 1.1, semilla: 4 });

  // fondo oscuro (brea) que asoma entre las tablas, y las dos cuadernas que enmarcan la pared
  p.caja({ tam: [ANCHO + 0.1, 3, 0.012], en: [0, 0, -0.025], color: '#24140f', sombra: false });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.22, 3, 0.24], en: [s * 1.83, 0, 0.09], textura: oscura });
    for (let i = 0; i < N; i++) for (const dy of [0.1, 0.27]) p.cilindro({ radio: 0.024, alto: 0.016, gira: [90, 0, 0], centro: true, en: [s * 1.83, i * PASO + dy, 0.215], lados: 8, color: '#2e2a36', funde: true });
  }

  // lo que se dobla
  const pz = p.parte('panza');
  const tabla = (x0, x1, y0, y1, z0, z1, t) => {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0;
    const g = new THREE.BoxGeometry(w, h, d, Math.max(2, Math.ceil(w / 0.06)), 3, 1);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const P = g.attributes.position, Nn = g.attributes.normal, U = g.attributes.uv, [mx, my] = t.userData.metros;
    for (let v = 0; v < P.count; v++) {
      const ax = Math.abs(Nn.getX(v)), ay = Math.abs(Nn.getY(v)), az = Math.abs(Nn.getZ(v));
      const x = P.getX(v), y = P.getY(v), z = P.getZ(v);
      if (az >= ax && az >= ay) U.setXY(v, x / mx, y / my); else if (ax >= ay) U.setXY(v, z / mx, y / my); else U.setXY(v, x / mx, z / my);
    }
    pz._mete(g, { textura: t }, true);
  };
  for (let i = 0; i < N; i++) {
    const y0 = i * PASO + 0.012, y1 = (i + 1) * PASO - 0.012;
    const grieta = GRIETAS.find((g) => g.i === i);
    const j = grieta ? grieta.x : JUNTAS[i];
    tabla(-ANCHO / 2, j - 0.01, y0, y1, 0, 0.06, maderas[i % 3]);
    tabla(j + 0.01, ANCHO / 2, y0, y1, 0, 0.06, maderas[(i + 1) % 3]);
    // clavos: dos por tabla en cada cuaderna de dentro
    let primero = true;
    for (const x of [-1.25, -0.62, 0, 0.62, 1.25]) {
      if (Math.abs(x - j) < 0.08) continue;
      for (const dy of [0.085, PASO - 0.105]) {
        pz.cilindro({ radio: 0.017, alto: 0.016, gira: [90, 0, 0], centro: true, en: [x, i * PASO + dy, 0.066], lados: 8, color: '#2e2a36', funde: !primero });
        primero = false;
      }
    }
  }
  // el hielo detrás de las tablas: asoma por las juntas cuando empuja
  pz.esfera({ radio: 0.6, en: [0, o.centroY, -0.3], escala: [1.9, 1.6, 0.3], lados: 24, color: o.hielo, emite: '#9fdcff', fuerza: 0.45 });

  // astillas y madera viva en las grietas (solo con la panza grande)
  const as = pz.parte('astillas');
  for (const g of GRIETAS) {
    const yc = (g.i + 0.5) * PASO;
    for (const s of [-1, 1]) as.caja({ tam: [0.018, PASO - 0.04, 0.064], centro: true, en: [g.x + s * 0.019, yc, 0.031], color: '#f4d79e' });
    const lista = [[-0.07, 0.08, 22, 8, 0.2], [0.08, -0.07, -26, -6, 0.18], [-0.04, -0.09, 18, -10, 0.14]];
    for (const [dx, dy, ry, rz, l] of lista) as.caja({ tam: [l, 0.026, 0.018], centro: true, en: [g.x + dx, yc + dy, 0.075], gira: [0, ry, rz], color: '#f0cf94', funde: true });
  }

  if (Array.isArray(o.prueba)) p.anima((t, g) => g.userData.dobla(o.prueba[Math.min(o.prueba.length - 1, Math.floor(t * 2))]));

  const g = p.fin();
  const partes = g.userData.partes;
  partes.astillas.visible = false;
  const mallas = [];
  partes.panza.traverse((m) => {
    if (!m.isMesh) return;
    m.frustumCulled = false;
    mallas.push({ geo: m.geometry, p0: m.geometry.attributes.position.array.slice(), n0: m.geometry.attributes.normal.array.slice() });
  });
  let actual = 0;
  const e = 0.01;
  const dobla = (k) => {
    k = Math.min(1, Math.max(0, Number(k) || 0));
    partes.astillas.visible = k > 0.6;
    if (k === actual) return;
    actual = k;
    for (const { geo, p0, n0 } of mallas) {
      const P = geo.attributes.position.array, Nn = geo.attributes.normal.array;
      for (let v = 0; v < P.length; v += 3) {
        const x = p0[v], y = p0[v + 1], z = p0[v + 2];
        const i = fila(y);
        campo(x, y, k, i);
        if (DZ === 0 && DX === 0) { P[v] = x; P[v + 1] = y; P[v + 2] = z; Nn[v] = n0[v]; Nn[v + 1] = n0[v + 1]; Nn[v + 2] = n0[v + 2]; continue; }
        const dx = DX, dz = DZ;
        campo(x + e, y, k, i); const a = DZ; campo(x - e, y, k, i); const b = DZ;
        campo(x, y + e, k, i); const c = DZ; campo(x, y - e, k, i); const d = DZ;
        const gx = (a - b) / (2 * e), gy = (c - d) / (2 * e);
        const nx = n0[v] - gx * n0[v + 2], ny = n0[v + 1] - gy * n0[v + 2], nz = n0[v + 2];
        const l = Math.hypot(nx, ny, nz) || 1;
        P[v] = x + dx; P[v + 1] = y; P[v + 2] = z + dz;
        Nn[v] = nx / l; Nn[v + 1] = ny / l; Nn[v + 2] = nz / l;
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.normal.needsUpdate = true;
    }
  };
  g.userData.dobla = dobla;
  g.userData.reposo = () => dobla(0);
  return g;
});
