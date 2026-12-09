// Acantilado de un barranco (plató torno): un bloque de tierra con tapa de hierba en y = 0 cuya cara de roca, en estratos
// de colores con repisas y matas, cae hasta y = −hondo. `cara`: +1 = el borde (x = 0) da a +X; −1 = da a −X.
// El bloque se extiende `ancho` m tierra adentro y `fondo` m a lo largo de Z (centrado). Cerca de z = 0 (±`recto` m) el
// borde es recto en x = 0, para que el puente apoye.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';

const { azar, tono } = util;

registrar('torno_acantilado', {
  mundo: 'comun',
  desc: 'Acantilado: tierra con hierba en y = 0 y cara de roca en estratos hasta y = −hondo, borde en x = 0 (cara +1 → +X).',
  op: { ancho: 180, fondo: 900, hondo: 22, cara: 1, recto: 4, curva: 0.012, maxCurva: 25, hierba: '#6cbf3f', estratos: ['#c98a5a', '#e2b06a', '#b9728a', '#d79563', '#a8708c', '#c68650'], mata: '#3f9a3a', semilla: 1 },
}, (o) => {
  const p = new Pieza('torno_acantilado', { tinta: 'edificio' });
  const r = azar(o.semilla), c = o.cara, H = o.hondo;
  const nE = o.estratos.length;
  // ids de tinta fijos por capa (hierba 1, tierra 2, estratos 3…): sin costuras entre tramos, solo en los escalones
  p._tid = nE + 3;
  const TID = { hierba: 1, tierra: 2, estrato: (i) => 3 + i };
  // espesores de los estratos (de arriba abajo), sumando H − 0,5 (la capa de hierba y tierra arriba)
  const esp = []; let s = 0; for (let i = 0; i < nE; i++) { const e = 0.7 + r() * 0.8; esp.push(e); s += e; }
  for (let i = 0; i < nE; i++) esp[i] *= (H - 0.5) / s;
  const texs = o.estratos.map((col, i) => tex.roca({ color: col, metros: 3, semilla: o.semilla * 7 + i }));
  const hierba = tex.hierba({ color: o.hierba, metros: 4, semilla: o.semilla });
  const tierra = tex.tierra({ color: '#8a5a3a', metros: 3 });

  // tramos a lo largo de Z: estrechos cerca del centro, anchos lejos
  const zs = [-o.fondo / 2];
  let z = -o.fondo / 2;
  while (z < o.fondo / 2) { const d = Math.abs(z); const paso = d < 30 ? 3 + r() * 3 : d < 90 ? 8 + r() * 6 : 30; z = Math.min(o.fondo / 2, z + paso); zs.push(z); }
  // asegura un corte en ±recto
  const W = o.ancho;
  const bordes = [];
  for (let k = 0; k < zs.length - 1; k++) {
    const z0 = zs[k], z1 = zs[k + 1], zc = (z0 + z1) / 2, dz = z1 - z0;
    const cerca = Math.abs(zc) < o.recto + 3;
    // capa de hierba y tierra arriba
    const off0 = cerca ? 0 : (r() - 0.5) * 1.2;
    const xe = off0 - Math.min(o.maxCurva, o.curva * Math.max(0, Math.abs(zc) - o.recto) ** 2);   // el borde se retira lejos del puente
    bordes.push([c * xe, z0, z1]);
    p.caja({ tam: [W, 0.25, dz + 0.02], en: [-c * W / 2 + c * (xe - 0.1), -0.55, zc], textura: tierra, tid: TID.tierra });
    // estratos
    let y = -0.55;
    for (let i = 0; i < nE; i++) {
      const h = esp[i] * (0.9 + r() * 0.2);
      const salida = cerca && i === 0 ? -0.15 : (r() - 0.55) * 1.6 - i * 0.12;   // repisas y entrantes
      const x = xe + salida;
      p.caja({ tam: [W, h + 0.02, dz + 0.02], en: [-c * W / 2 + c * x, y - h, zc], textura: texs[i], tid: TID.estrato(i) });
      // peñascos que asoman de la pared
      if (Math.abs(zc) < 80 && r() < 0.45) {
        const rr = 0.7 + r() * 1.1;
        p.esfera({ radio: rr, en: [c * (x + rr * 0.1), y - h * (0.3 + r() * 0.4), zc + (r() - 0.5) * dz * 0.7], escala: [0.75, 0.8 + r() * 0.5, 1.1 + r() * 0.5], lados: 6, plana: true, color: tono(o.estratos[i], 0.82 + r() * 0.2) });
      }
      // matas en algunas repisas
      if (!cerca && r() < 0.35 && salida > -0.4) {
        for (let m = 0; m < 2; m++) p.esfera({ radio: 0.6 + r() * 0.6, en: [c * (x - 0.3), y - 0.1, zc + (r() - 0.5) * dz * 0.6], escala: [1, 0.6, 1], lados: 10, color: tono(o.mata, 0.9 + r() * 0.25) });
      }
      y -= h;
    }
    // hiedra que cuelga del borde
    if (Math.abs(zc) > 2.5 && Math.abs(zc) < 80 && r() < 0.45) {
      const zh = zc + (r() - 0.5) * dz * 0.6, largo = 3 + r() * 6;
      for (let k = 0; k < largo / 0.55; k++) p.esfera({ radio: 0.42 - k * 0.012, en: [c * (xe + 0.1 + 0.08 * Math.sin(k)), -0.4 - k * 0.55, zh + 0.25 * Math.sin(k * 1.7)], escala: [0.6, 1, 1], lados: 8, color: tono(o.mata, 0.95 + 0.12 * Math.sin(k * 2.3)), funde: k > 0 });
    }
    // pie de la pared, hasta el fondo
    if (y > -H - 1) p.caja({ tam: [W, y + H + 1, dz + 0.02], en: [-c * W / 2 + c * (xe + 0.4), -H - 1, zc], textura: texs[nE - 1] });
  }
  // la tapa de hierba: una sola losa (extrusión de la planta con su borde en escalones), sin costuras
  const planta = [[-c * W, zs[0]]];
  for (const [x, z0, z1] of bordes) planta.push([x, z0], [x, z1]);
  planta.push([-c * W, zs[zs.length - 1]]);
  p.extrusion({ forma: planta.map(([x, z]) => [x, -z]), fondo: 0.3, en: [0, -0.15, 0], gira: [-90, 0, 0], textura: hierba, tid: TID.hierba });
  return p.fin();
});
