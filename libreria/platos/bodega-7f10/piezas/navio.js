// La pieza nueva de este vídeo: el velero del cuento, partido en dos mitades (partes.popa y partes.proa, con su pivote en
// la quilla, en x = 0), con el casco de madera o forrado de cobre (`forro`), y con los agujeros de la broma (`agujeros`).
// `tabla: true` da solo un trozo de casco visto de cerca (2 × 1,4 m, de pie, mira a +Z) con sus agujeros y gusanos.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

const MADERA_OSC = '#6e4a2c', GUSANO = '#f3e3c4', HUECO = '#24140c';

// recorta un polígono [[x, z], ...] por x = 0 y se queda con el lado `s` (1: x >= 0, -1: x <= 0)
function mitad(poly, s) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ina = a[0] * s >= 0, inb = b[0] * s >= 0;
    if (ina) out.push(a);
    if (ina !== inb) { const k = a[0] / (a[0] - b[0]); out.push([0, a[1] + (b[1] - a[1]) * k]); }
  }
  return out;
}

function agujeros(q, { x0, x1, y0, y1, z, n, semilla, gusanos }) {
  let r = semilla * 9301 + 49297;
  const az = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * az(), y = y0 + (y1 - y0) * az(), rad = 0.05 + 0.07 * az();
    q.cilindro({ radio: rad, alto: 0.02, centro: true, en: [x, y, z], gira: [90, 0, 0], lados: 10, color: HUECO, tinta: false });
    if (gusanos && az() < 0.45) q.esfera({ radio: rad * 0.7, achata: 0.8, en: [x, y + rad * 0.15, z + 0.02], lados: 8, color: GUSANO });
  }
}

registrar('navio', { mundo: 'medieval', desc: 'Velero del cuento (7 m; proa a +X; de costado desde +Z) en dos mitades: partes.popa y partes.proa giran en Z sobre la quilla (x = 0) para partirlo. `forro`: color del casco forrado (null = madera). `agujeros`: casco agujereado. `tabla: true`: solo un trozo de casco de cerca.', op: { largo: 7, manga: 2.3, color: '#9a6535', forro: null, vela: '#f6eedb', color2: '#c0392b', calado: 0.35, agujeros: false, tabla: false, semilla: 1 } }, (o) => {
  const p = new Pieza('navio');
  if (o.tabla) {
    p.caja({ tam: [2, 1.4, 0.16], en: [0, 0, 0], textura: tex.tablones({ color: o.color, tablas: 5, vertical: false, metros: 1.4 }) });
    agujeros(p, { x0: -0.85, x1: 0.85, y0: 0.12, y1: 1.28, z: 0.09, n: o.agujeros ? 26 : 0, semilla: o.semilla, gusanos: true });
    return p.fin();
  }
  const L = o.largo, B = o.manga, y0 = -o.calado;
  const planta = (k, kb) => [[-L / 2 * k, -B / 2 * 0.55 * kb], [-L / 2 * 0.62 * k, -B / 2 * kb], [L / 2 * 0.25 * k, -B / 2 * kb], [L / 2 * k, 0], [L / 2 * 0.25 * k, B / 2 * kb], [-L / 2 * 0.62 * k, B / 2 * kb], [-L / 2 * k, B / 2 * 0.55 * kb]];
  const casco = o.forro ? tex.chapa({ color: o.forro }) : tex.tablones({ color: o.color, tablas: 4, vertical: false, metros: 1.2 });
  const bajo = o.forro ? tono(o.forro, 0.8) : tono(o.color, 0.7);
  const madera = tex.tablones({ color: o.color, tablas: 4, vertical: false, metros: 1.2 });
  const yc = y0 + 1.37;
  for (const [nombre, s] of [['popa', -1], ['proa', 1]]) {
    const q = p.parte(nombre, { en: [0, y0, 0] });
    const Y = (y) => y - y0;   // dentro de la parte, la quilla es y = 0
    q.extrusion({ forma: mitad(planta(0.88, 0.74), s), fondo: 0.6, en: [0, Y(y0 + 0.3), 0], gira: [-90, 0, 0], color: bajo });
    q.extrusion({ forma: mitad(planta(1, 1), s), fondo: 0.72, en: [0, Y(y0 + 0.96), 0], gira: [-90, 0, 0], textura: casco });
    q.extrusion({ forma: mitad(planta(1.03, 1.05), s), fondo: 0.1, en: [0, Y(y0 + 1.32), 0], gira: [-90, 0, 0], color: tono(o.color, 0.78) });
    q.extrusion({ forma: mitad(planta(0.93, 0.86), s), fondo: 0.04, en: [0, Y(y0 + 1.375), 0], gira: [-90, 0, 0], color: tono(o.color, 1.25) });
    if (o.agujeros) agujeros(q, { x0: s > 0 ? 0.1 : -L * 0.3, x1: s > 0 ? L * 0.12 : -0.1, y0: Y(y0 + 0.45), y1: Y(y0 + 1.2), z: B / 2 + 0.02, n: 14, semilla: o.semilla + (s > 0 ? 3 : 0), gusanos: false });
    if (s < 0) {
      q.caja({ tam: [L * 0.2, 0.62, B * 0.84], en: [-L * 0.36, Y(yc), 0], textura: madera });
      q.caja({ tam: [L * 0.22, 0.07, B * 0.9], en: [-L * 0.36, Y(yc + 0.62), 0], color: tono(o.color, 0.78) });
      q.tubo({ puntos: [[-L * 0.47, Y(y0 + 0.9), 0], [-L * 0.5, Y(yc + 0.5), 0], [-L * 0.53, Y(yc + 1.05), 0]], radio: 0.07, lados: 6, color: tono(o.color, 0.72) });
    } else {
      q.tubo({ puntos: [[L * 0.44, Y(y0 + 0.7), 0], [L * 0.5, Y(yc + 0.1), 0], [L * 0.56, Y(yc + 0.75), 0], [L * 0.5, Y(yc + 1.15), 0]], radio: 0.08, lados: 6, color: tono(o.color, 0.72) });
      const xm = L * 0.12, hm = 5.2, giro = 68;
      q.cilindro({ radio: 0.1, radio2: 0.07, alto: hm, en: [xm, Y(yc), 0], lados: 8, color: MADERA_OSC });
      q.cilindro({ radio: 0.05, alto: 3.5, centro: true, en: [xm + 0.12, Y(yc + hm - 0.75), 0], gira: [90, giro, 0], lados: 6, color: MADERA_OSC });
      q.caja({ tam: [3.2, 3.3, 0.05], centro: true, en: [xm + 0.16, Y(yc + hm - 2.45), 0], gira: giro - 90, textura: tex.tela({ color: o.vela, color2: o.color2, rayas: 2, metros: 1.6 }) });
      q.extrusion({ forma: [[0, 0], [0.8, 0.17], [0, 0.36]], fondo: 0.02, en: [xm + 0.05, Y(yc + hm - 0.3), 0], color: o.color2 });
    }
  }
  return p.fin();
});
