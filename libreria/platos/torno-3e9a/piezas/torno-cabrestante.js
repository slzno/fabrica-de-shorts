// Torno / cabrestante de madera grande (plató torno). Bastidor de dos caballetes en z = ±0,95 y, entre ellos, un eje a lo
// largo de Z (a y = 0,9) con una rueda grande en el centro (la soga de los caballos, sale por arriba hacia −X) y dos
// carretes pequeños a los lados (los cables del puente, salen por arriba hacia +X, en z = ±0,6, a y ≈ 1,08).
// Unos 1,6 m de alto. partes.tambor gira despacio (anima; `vel` rad/s, positivo = lo de arriba va hacia −X).
import { Pieza, registrar, tex } from '../motor/src/motor.js';

const G = 180 / Math.PI;

registrar('torno_cabrestante', {
  mundo: 'comun',
  desc: 'Torno de madera de 1,6 m: eje a lo largo de Z (y = 0,9), rueda grande con soga en el centro y dos carretes con cable a z = ±0,6. partes.tambor gira (anima, `vel`).',
  op: { madera: '#b9773e', oscura: '#7a4a28', hierro: '#4a4a60', soga: '#e2c07a', cable: '#3f4254', pintura: '#c0392b', vel: 0.32 },
}, (o) => {
  const p = new Pieza('torno_cabrestante');
  const madera = tex.madera({ color: o.madera, metros: 1.2 });
  const oscura = tex.madera({ color: o.oscura, metros: 1.2, semilla: 3 });
  const YE = 0.9;

  // ---- bastidor ----
  for (const z of [-0.98, 0.98]) {
    p.caja({ tam: [2.3, 0.22, 0.24], en: [0, 0, z], textura: oscura });                       // durmiente
    const dx = 0.78, h = 1.62 - 0.22, L = Math.hypot(dx, h), a = Math.atan2(dx, h) * G;
    p.caja({ tam: [0.17, L, 0.17], en: [dx / 2, 0.22 + h / 2, z], centro: true, gira: [0, 0, a], textura: madera });
    p.caja({ tam: [0.17, L, 0.17], en: [-dx / 2, 0.22 + h / 2, z], centro: true, gira: [0, 0, -a], textura: madera });
    p.caja({ tam: [1.15, 0.12, 0.13], en: [0, 0.52, z], centro: true, textura: madera });       // riostra
    p.caja({ tam: [0.5, 0.26, 0.3], en: [0, YE, z], centro: true, textura: oscura });            // cojinete
    p.caja({ tam: [0.54, 0.05, 0.32], en: [0, YE + 0.13, z], centro: true, color: o.hierro });
    p.caja({ tam: [0.3, 0.16, 0.26], en: [0, 1.6, z], textura: oscura });                         // tope del caballete
    p.esfera({ radio: 0.09, en: [0, 1.8, z], lados: 10, color: o.pintura });
    // estacas que lo clavan al suelo
    for (const sx of [-1, 1]) p.cilindro({ radio: 0.06, radio2: 0.03, alto: 0.5, en: [sx * 1.3, 0, z], gira: [0, 0, -sx * 25], lados: 6, textura: oscura });
  }
  // travesaños largos entre los dos caballetes, abajo
  for (const sx of [-1, 1]) p.caja({ tam: [0.16, 0.16, 2.2], en: [sx * 0.95, 0.03, 0], textura: oscura });
  // trinquete (uña) junto a la rueda dentada del lado de la cámara
  p.caja({ tam: [0.42, 0.07, 0.07], en: [0.32, YE + 0.42, 1.14], centro: true, gira: [0, 0, -28], color: o.hierro });

  // ---- tambor (gira) ----
  const tb = p.parte('tambor', { en: [0, YE, 0] });
  tb.cilindro({ radio: 0.07, alto: 2.55, centro: true, gira: [90, 0, 0], lados: 10, color: o.hierro });                  // eje
  // rueda grande con la soga de los caballos
  tb.cilindro({ radio: 0.5, alto: 0.56, centro: true, gira: [90, 0, 0], lados: 20, textura: madera });
  for (const z of [-0.3, 0.3]) {
    tb.cilindro({ radio: 0.66, alto: 0.07, centro: true, en: [0, 0, z], gira: [90, 0, 0], lados: 20, textura: oscura });
    tb.cilindro({ radio: 0.675, alto: 0.04, centro: true, en: [0, 0, z], gira: [90, 0, 0], lados: 20, color: o.hierro, funde: true });
  }
  // brazos (palancas) que asoman de la rueda, con la punta pintada
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 360;
    const r0 = 0.6, r1 = 0.8, rm = (r0 + r1) / 2, ar = (a * Math.PI) / 180;
    tb.caja({ tam: [0.09, r1 - r0, 0.09], centro: true, en: [-Math.sin(ar) * rm, Math.cos(ar) * rm, 0.34], gira: [0, 0, a], textura: oscura });
    tb.caja({ tam: [0.1, 0.07, 0.1], centro: true, en: [-Math.sin(ar) * (r1 - 0.02), Math.cos(ar) * (r1 - 0.02), 0.34], gira: [0, 0, a], color: o.pintura });
  }
  // soga enrollada en la rueda (hélice de tres capas)
  const helice = (r, z0, z1, vueltas, radio, color, capa = 0) => {
    const pts = [], n = Math.round(vueltas * 14);
    for (let k = 0; k <= n; k++) { const t = k / n, a = t * vueltas * Math.PI * 2 + capa; pts.push([Math.cos(a) * r, Math.sin(a) * r, z0 + (z1 - z0) * t]); }
    tb.tubo({ puntos: pts, radio, lados: 6, color, tramos: n * 2, tapas: false });
  };
  helice(0.53, -0.24, 0.24, 5.5, 0.045, o.soga);
  helice(0.6, 0.22, -0.22, 5, 0.045, o.soga, 0.7);
  // carretes de los cables del puente (z = ±0,6)
  for (const s of [-1, 1]) {
    const zc = s * 0.62;
    tb.cilindro({ radio: 0.12, alto: 0.46, centro: true, en: [0, 0, zc], gira: [90, 0, 0], lados: 14, textura: madera });
    for (const z of [zc - 0.24, zc + 0.24]) tb.cilindro({ radio: 0.3, alto: 0.05, centro: true, en: [0, 0, z], gira: [90, 0, 0], lados: 16, textura: oscura });
    helice(0.15, zc - 0.2, zc + 0.2, 4.5, 0.03, o.cable);
    helice(0.19, zc + 0.19, zc - 0.19, 4, 0.03, o.cable, 0.5);
  }
  // rueda dentada de trinquete, fuera del bastidor del lado de la cámara
  tb.cilindro({ radio: 0.3, alto: 0.07, centro: true, en: [0, 0, 1.14], gira: [90, 0, 0], lados: 14, color: o.hierro });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 360, ar = (a * Math.PI) / 180;
    tb.caja({ tam: [0.08, 0.09, 0.07], centro: true, en: [-Math.sin(ar) * 0.33, Math.cos(ar) * 0.33, 1.14], gira: [0, 0, a + 20], color: o.hierro, funde: true });
  }
  // manivela del otro lado
  tb.caja({ tam: [0.08, 0.5, 0.06], en: [0, 0, -1.2], color: o.hierro });
  tb.cilindro({ radio: 0.045, alto: 0.25, en: [0, 0.48, -1.2], gira: [90, 0, 0], centro: true, lados: 8, textura: oscura });

  const g = p.fin();
  g.userData.anima.push((t, gr) => { const d = gr.userData.partes.tambor; if (d) d.rotation.z = t * o.vel; });
  return g;
});
