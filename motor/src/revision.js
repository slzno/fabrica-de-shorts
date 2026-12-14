// Revisión de la geometría de un plató: las caras que se pisan (el 14-12-2026, en el riel, la placa «1er LUGAR» atornillada
// con su cara en el mismo plano que el pie del riel: en el vídeo salía una franja negra dentada que parpadeaba).
//
// Dos caras que miran al mismo lado y están en el mismo plano (a menos de 2 mm) y se solapan no tienen un orden: la tarjeta
// pinta a ratos una y a ratos otra («z-fighting»), y el pase de tinta, que busca aristas comparando normales e ids de pieza,
// lo convierte en ruido negro que cambia en cada fotograma. En una foto suelta casi no se ve; en el vídeo, sí.
//
// Al montar cada plató, el motor las arregla solo (`arreglaPisadas`: la cara de la pieza pequeña, 3 mm hacia fuera) y
// vuelve a mirar: lo que quede, en la puerta del motor, no pasa. Con las piezas en reposo y solo lo visible. No cuentan: las caras de un mismo sólido (mismo
// id de pieza), las que miran a lados opuestos (una de las dos no se pinta), lo que no escribe profundidad (sombras de
// contacto, cielo), las multitudes instanciadas y los letreros, que el motor ya pinta siempre delante (polygonOffset).
// Una pieza que se solapa a propósito y sin problema se marca con `userData.sinRevision = true`.
import * as THREE from './tres.js';

const TOL = 0.002;          // m: más cerca que esto, dos planos paralelos se pisan (a 30 m la tarjeta distingue ~0,5 mm)
const AREA_MIN = 4e-4;      // m²: solapes de menos de 2 × 2 cm no se ven
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3();
const _e1 = new THREE.Vector3(), _e2 = new THREE.Vector3();

function visible(o) {
  for (let x = o; x; x = x.parent) if (!x.visible) return false;
  return true;
}

function nombreDe(o, raiz) {
  const partes = [];
  for (let x = o; x && x !== raiz; x = x.parent) if (x.name && !partes.includes(x.name)) partes.unshift(x.name);
  return partes.join('/') || '(sin nombre)';
}

function marcada(o) {
  for (let x = o; x; x = x.parent) if (x.userData && x.userData.sinRevision) return true;
  return false;
}

/** Recorta el polígono convexo `p` (puntos 2D) con el semiplano a la izquierda de a→b (Sutherland-Hodgman). */
function recorta(p, a, b) {
  const out = [];
  const lado = (q) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
  for (let i = 0; i < p.length; i++) {
    const q = p[i], r = p[(i + 1) % p.length], sq = lado(q), sr = lado(r);
    if (sq >= 0) out.push(q);
    if ((sq >= 0) !== (sr >= 0)) {
      const k = sq / (sq - sr);
      out.push([q[0] + (r[0] - q[0]) * k, q[1] + (r[1] - q[1]) * k]);
    }
  }
  return out;
}

function area2(p) {
  let s = 0;
  for (let i = 0; i < p.length; i++) { const q = p[i], r = p[(i + 1) % p.length]; s += q[0] * r[1] - r[0] * q[1]; }
  return s / 2;
}

/** El área del solape de dos triángulos 2D (en sentido antihorario). */
function solape(t1, t2) {
  let p = t1;
  for (let i = 0; i < 3 && p.length; i++) p = recorta(p, t2[i], t2[(i + 1) % 3]);
  return p.length >= 3 ? Math.abs(area2(p)) : 0;
}

/** Los triángulos visibles de `escena`, en coordenadas del mundo, y las parejas que se pisan (con sus triángulos). */
function busca(escena) {
  escena.updateMatrixWorld(true);
  const tris = [];
  escena.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.geometry || !visible(o) || marcada(o)) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (!m || m.depthWrite === false || m.depthTest === false || m.side === THREE.BackSide || m.polygonOffset) return;
    const g = o.geometry, pos = g.attributes.position;
    if (!pos) return;
    const tid = g.attributes.tid, idx = g.index;
    const n = idx ? idx.count : pos.count;
    const nombre = nombreDe(o, escena);
    for (let i = 0; i + 2 < n; i += 3) {
      const i0 = idx ? idx.getX(i) : i, i1 = idx ? idx.getX(i + 1) : i + 1, i2 = idx ? idx.getX(i + 2) : i + 2;
      _a.fromBufferAttribute(pos, i0).applyMatrix4(o.matrixWorld);
      _b.fromBufferAttribute(pos, i1).applyMatrix4(o.matrixWorld);
      _c.fromBufferAttribute(pos, i2).applyMatrix4(o.matrixWorld);
      _n.crossVectors(_e1.subVectors(_b, _a), _e2.subVectors(_c, _a));
      const doble = _n.length();
      if (doble < 2e-6) continue;
      _n.divideScalar(doble);
      if (m.side === THREE.DoubleSide && _n.y < 0) _n.negate();   // un plano de dos caras: se compara como uno solo
      tris.push({
        n: [_n.x, _n.y, _n.z], d: _n.dot(_a), p: [_a.toArray(), _b.toArray(), _c.toArray()], malla: o, vs: [i0, i1, i2],
        pieza: o.id + ':' + (tid ? tid.getX(i0) : 0), nombre, area: doble / 2,
      });
    }
  });
  // por plano: normal redondeada y distancia al origen en pasos de TOL (y se mira también el paso de al lado)
  const cubos = new Map();
  const clave = (t, k) => `${Math.round(t.n[0] * 400)},${Math.round(t.n[1] * 400)},${Math.round(t.n[2] * 400)},${k}`;
  for (const t of tris) {
    const c = clave(t, Math.round(t.d / TOL));
    if (!cubos.has(c)) cubos.set(c, []);
    cubos.get(c).push(t);
  }
  const choques = [];
  for (const [c, lista] of cubos) {
    const [nx, ny, nz, k] = c.split(',').map(Number);
    const todos = lista.concat(cubos.get(`${nx},${ny},${nz},${k + 1}`) || []);
    if (todos.length < 2) continue;
    // lo que ocupa cada pieza en este plano (para saber cuál es la pequeña: la que va pegada encima)
    const ocupa = new Map();
    for (const t of todos) ocupa.set(t.pieza, (ocupa.get(t.pieza) || 0) + t.area);
    const n = new THREE.Vector3(...todos[0].n);
    const u = Math.abs(n.x) < 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    u.sub(n.clone().multiplyScalar(u.dot(n))).normalize();
    const v = new THREE.Vector3().crossVectors(n, u);
    const en2d = todos.map((t) => {
      let q = t.p.map((p) => [p[0] * u.x + p[1] * u.y + p[2] * u.z, p[0] * v.x + p[1] * v.y + p[2] * v.z]);
      if (area2(q) < 0) q = [q[0], q[2], q[1]];
      const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]);
      return { t, q, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), propio: lista.includes(t) };
    }).sort((a, b) => a.x0 - b.x0);
    // barrido por x: solo se comparan los que se cruzan en x y en y
    for (let i = 0; i < en2d.length; i++) {
      const A = en2d[i];
      for (let j = i + 1; j < en2d.length && en2d[j].x0 < A.x1; j++) {
        const B = en2d[j];
        if (!A.propio && !B.propio) continue;              // dos del cubo vecino: ya se miran en el suyo
        if (A.t.pieza === B.t.pieza || B.y0 >= A.y1 || A.y0 >= B.y1) continue;
        if (Math.abs(A.t.d - B.t.d) > TOL) continue;
        const s = solape(A.q, B.q);
        if (s > 0) choques.push({ A: A.t, B: B.t, area: s, chica: ocupa.get(A.t.pieza) < ocupa.get(B.t.pieza) ? A.t : B.t });
      }
    }
  }
  return choques;
}

function resume(choques, max) {
  const parejas = new Map();
  for (const { A, B, area } of choques) {
    const par = [A.nombre + ' #' + A.pieza.split(':')[1], B.nombre + ' #' + B.pieza.split(':')[1]].sort().join(' ↔ ');
    const r = parejas.get(par) || { a: A.nombre, b: B.nombre, area: 0, n: A.n.map((x) => +x.toFixed(2)), d: [+A.d.toFixed(4), +B.d.toFixed(4)], en: A.p[0].map((x, i) => +((x + A.p[1][i] + A.p[2][i]) / 3).toFixed(2)) };
    r.area += area;
    parejas.set(par, r);
  }
  return [...parejas.values()].filter((r) => r.area >= AREA_MIN).sort((x, y) => y.area - x.area).slice(0, max)
    .map((r) => ({ ...r, area: +r.area.toFixed(4) }));
}

/**
 * Las caras que se pisan en `escena` (un THREE.Scene o grupo).
 * Devuelve [{ a, b, area, en: [x, y, z] }] de mayor a menor área, una por pareja de piezas.
 */
export function carasPisadas(escena, { max = 12 } = {}) {
  return resume(busca(escena), max);
}

/**
 * Las arregla solas: de cada pareja, la cara de la pieza más pequeña en ese plano (la tabla sobre la pared, la placa
 * sobre el riel, el marco sobre la fachada) se adelanta `separa` metros hacia donde mira. Queda siempre delante, sin
 * parpadeo y sin que se note (3 mm). Devuelve cuántos triángulos ha movido.
 */
export function arreglaPisadas(escena, { separa = 0.003, pasadas = 8 } = {}) {
  let n = 0;
  const inv = new THREE.Matrix4(), lin = new THREE.Matrix3(), d = new THREE.Vector3();
  // un triángulo se reconoce por su geometría (la comparten los clones de una pieza) y su primer vértice
  const llave = (t) => t.malla.geometry.uuid + ':' + t.vs[0];
  for (let pasada = 0; pasada < pasadas; pasada++) {
    const choques = busca(escena).filter((c) => c.area > 1e-6).sort((x, y) => y.area - x.area);
    if (!choques.length) break;
    // de cada choque se mueve uno solo (el de la pieza pequeña), y un triángulo que ya se mueve no hace mover al otro
    const elegidos = new Map();
    for (const { A, B, chica } of choques) {
      if (elegidos.has(llave(A)) || elegidos.has(llave(B))) continue;
      elegidos.set(llave(chica), chica);
    }
    const hechos = new Set();
    for (const t of elegidos.values()) {
      const g = t.malla.geometry, pos = g.attributes.position;
      inv.copy(t.malla.matrixWorld).invert();
      lin.setFromMatrix4(inv);
      d.set(t.n[0] * separa, t.n[1] * separa, t.n[2] * separa).applyMatrix3(lin);
      for (const i of t.vs) {
        const k = g.uuid + ':' + i;
        if (hechos.has(k)) continue;
        hechos.add(k);
        pos.setXYZ(i, pos.getX(i) + d.x, pos.getY(i) + d.y, pos.getZ(i) + d.z);
        n++;
      }
      pos.needsUpdate = true;
    }
    for (const t of elegidos.values()) { t.malla.geometry.computeBoundingBox(); t.malla.geometry.computeBoundingSphere(); }
  }
  return n;
}
