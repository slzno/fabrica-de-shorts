// Lluvia de tormenta: trazos finos inclinados que caen solos (función pura de t), dentro de una caja del mundo.
// En el plató:  import '../piezas/malecon-lluvia.js';
//   ['malecon_lluvia', { id: 'lluvia', zona: [-16, -8, 18, 0.3], alto: 12, n: 900 }]
// `zona` = [x0, z0, x1, z1] relativa a `en`; las gotas van de y = 0 a y = `alto`. `viento` > 0 las inclina hacia +X.
// No lleva tinta ni sombra. Para ocultarla en un plano: piezas.lluvia.visible = false (vuelve sola al siguiente).
import * as THREE from '../motor/src/tres.js';
import { Pieza, registrar } from '../motor/src/motor.js';
import { CAPA } from '../motor/src/materiales.js';
import { azar } from '../motor/src/util.js';

registrar('malecon_lluvia', {
  mundo: 'comun',
  desc: 'Lluvia: `n` trazos inclinados que caen solos dentro de `zona` [x0, z0, x1, z1] (de y = 0 a `alto`). Sin tinta.',
  op: { zona: [-15, -8, 15, 0], alto: 12, n: 900, largo: 0.75, ancho: 0.022, velocidad: 15, viento: 0.32, color: '#d6e4ff', opacidad: 0.5, semilla: 11 },
}, (o) => {
  const p = new Pieza('malecon_lluvia');
  const [x0, z0, x1, z1] = o.zona, W = x1 - x0, H = o.alto, N = o.n;
  const r = azar(o.semilla);
  const gx = new Float32Array(N), gz = new Float32Array(N), fase = new Float32Array(N), vel = new Float32Array(N), lar = new Float32Array(N);
  for (let i = 0; i < N; i++) { gx[i] = r(); gz[i] = z0 + r() * (z1 - z0); fase[i] = r(); vel[i] = o.velocidad * r.entre(0.85, 1.15); lar[i] = o.largo * r.entre(0.7, 1.3); }
  const pos = new Float32Array(N * 4 * 3), idx = new Uint32Array(N * 6);
  for (let i = 0; i < N; i++) { const v = i * 4; idx.set([v, v + 1, v + 2, v, v + 2, v + 3], i * 6); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const mat = new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity: o.opacidad, depthWrite: false, side: THREE.DoubleSide, fog: true });
  const malla = new THREE.Mesh(geo, mat);
  malla.frustumCulled = false; malla.castShadow = false; malla.receiveShadow = false;
  malla.layers.set(CAPA.SIN_TINTA); malla.renderOrder = 6;
  const dl = Math.hypot(o.viento, 1), dx = o.viento / dl, dy = -1 / dl;   // dirección de caída
  const nx = -dy * o.ancho * 0.5, ny = dx * o.ancho * 0.5;                 // medio ancho, perpendicular
  const coloca = (t) => {
    for (let i = 0; i < N; i++) {
      const k = (((t * vel[i]) / H + fase[i]) % 1 + 1) % 1;                  // 0 arriba → 1 abajo
      const y = H * (1 - k);
      const x = x0 + ((((gx[i] + (o.viento * H * k) / W) % 1) + 1) % 1) * W;
      const l = lar[i], z = gz[i], b = i * 12;
      const ax = x, ay = y, bx = x + dx * l, by = y + dy * l;
      pos[b] = ax - nx; pos[b + 1] = ay - ny; pos[b + 2] = z;
      pos[b + 3] = ax + nx; pos[b + 4] = ay + ny; pos[b + 5] = z;
      pos[b + 6] = bx + nx; pos[b + 7] = by + ny; pos[b + 8] = z;
      pos[b + 9] = bx - nx; pos[b + 10] = by - ny; pos[b + 11] = z;
    }
    geo.attributes.position.needsUpdate = true;
  };
  coloca(0);
  p.pon(malla);
  p.anima((t) => coloca(t));
  return p.fin();
});
