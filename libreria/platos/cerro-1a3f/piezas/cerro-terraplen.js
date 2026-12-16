// La tierra del cerro detrás de los muros (plató `cerro` y `tormenta`): un terreno de lodo pegado a la espalda de los
// muros (z = −0,27) a la altura de su remate (2,42 m), que sube hacia el fondo (−Z) hasta un cerro de ~20 m en z ≈ −28,
// con la parte alta cubierta de hierba. A los lados (|x| > 7,1) baja hasta el suelo. Detrás del muro liso (x −7,1..−0,7,
// hasta 3,5 m de fondo) hay una hoya a 2,12 m para que se vea el charco embalsado de la pieza `cerro_muro`.
//   import { alturaTerraplen } from '../piezas/cerro-terraplen.js';   // y del terreno en (x, z), para apoyar cosas
//   ['cerro_terraplen', { id: 'terraplen', color: '#7a4f2c', hierba: '#5aa83a' }]
import { Pieza, tex, registrar, THREE } from '../motor/src/motor.js';

const Z0 = -0.27, X = 34, ZF = -44, PASO = 0.4;
const ss = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

export function alturaTerraplen(x, z) {
  const d = Math.max(0, Z0 - z) + 0.27;   // fondo desde la cara delantera de los muros
  const ax = Math.abs(x);
  let h = 2.42 + 5.5 * ss(0, 1, (d - 0.27) / 12) + 0.1 * Math.max(0, d - 0.27)
    + 10 * Math.exp(-(((d - 28) / 9) ** 2)) * Math.exp(-((x / 22) ** 2));
  const lado = ss(7.1, 11, ax);
  h = h * (1 - lado) + Math.min(h, 0.5 * d) * lado;
  const bulto = (0.25 * Math.sin(x * 1.3 + d * 0.7) * Math.sin(d * 1.1 - x * 0.4) + 0.12 * Math.sin(x * 3.1) * Math.sin(d * 2.7)) * ss(0.3, 2.5, d);
  h += bulto;
  const hoya = ss(-7.4, -7.0, x) * (1 - ss(-0.8, -0.5, x)) * (1 - ss(3.4, 4.6, d));
  h = h * (1 - hoya) + 2.12 * hoya;
  return Math.max(0, h);
}
const esHierba = (x, z) => { const d = Z0 - z; return d > 12.5 + Math.sin(x * 0.7) * 1.3 + Math.sin(x * 0.23) * 1.5 || Math.abs(x) > 9.6 + d * 0.15; };

function malla(filtro, dy) {
  const nx = Math.round((2 * X) / PASO), nz = Math.round((Z0 - ZF) / PASO);
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = -X + i * PASO, z = Z0 - j * PASO;
    pos.push(x, alturaTerraplen(x, z) + dy, z); uv.push(x, -z);
  }
  const v = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = -X + i * PASO, z = Z0 - j * PASO, t = PASO / 3;
    if (filtro(x + t, z - t)) idx.push(v(i, j), v(i + 1, j), v(i, j + 1));
    if (filtro(x + 2 * t, z - 2 * t)) idx.push(v(i + 1, j), v(i + 1, j + 1), v(i, j + 1));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

registrar('cerro_terraplen', {
  mundo: 'naturaleza',
  desc: 'Terraplén de lodo detrás de dos muros de contención (cara delantera en z = −0,27, a 2,42 m) que sube hasta un cerro de hierba de ~20 m en z ≈ −28. alturaTerraplen(x, z) da la y del terreno.',
  op: { color: '#7a4f2c', hierba: '#5aa83a', semilla: 4 },
}, (o) => {
  const p = new Pieza('cerro_terraplen', { tinta: 'suelo' });
  const tierra = tex.tierra({ color: o.color, semilla: o.semilla });
  p._mete(malla(() => true, 0), { textura: tierra, tinta: false }, false);
  if (o.hierba) p._mete(malla(esHierba, 0.04), { textura: tex.hierba({ color: o.hierba, semilla: o.semilla }), tinta: false }, false);
  // faldón delantero (se ve entre los dos muros y a los lados): de y = 0 al borde del terreno, en z = −0,27
  const pos = [], uv = [], idx = [];
  let n = 0;
  for (let x = -12; x < 12 - 1e-6; x += PASO) {
    const a = alturaTerraplen(x, Z0), b = alturaTerraplen(x + PASO, Z0);
    pos.push(x, -0.02, Z0, x + PASO, -0.02, Z0, x + PASO, b, Z0, x, a, Z0);
    uv.push(x, 0, x + PASO, 0, x + PASO, b, x, a);
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
  }
  const f = new THREE.BufferGeometry();
  f.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  f.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  f.setIndex(idx); f.computeVertexNormals();
  p._mete(f, { textura: tierra, tinta: false }, false);
  return p.fin();
});
