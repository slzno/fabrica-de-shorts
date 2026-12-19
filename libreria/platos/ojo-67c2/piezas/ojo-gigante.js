// Plató «ojo» (planos 14 y 15): el ojo gigante de dibujos y la boquilla del tanque de oxígeno.
//  'ojo-gigante': esfera blanca de 3 m (radio 1,5) con el CENTRO en el origen de la pieza (ponla en [0, 2.2, 0]); mira a +Z.
//     partes: vena0..vena7 (venitas rojas, pivote en la raíz, en el borde: se encogen con scale),
//             chueca0..chueca7 (venas largas en zigzag hasta el iris; ocultas), grieta (raja negra; oculta),
//             nube (velo blanco azulado sobre el iris; oculto), gas (nube azul de oxígeno que envuelve el ojo; oculta,
//             pivote en el centro: escálala de 0,6 a 1 para que «llegue»).
//     Ayudante: venas(g, k, chuecas): k 0..1 escala las venitas (0 = encogidas); chuecas 0..1 las enseña y las estira.
//  'ojo-boquilla': tanque verde tumbado con su boquilla; la punta en el origen, apunta a +X (gíralo hacia el ojo).
import { Pieza, registrar } from '../motor/src/motor.js';

const R = 1.5;            // radio del ojo
const IRIS = 0.62;        // radio del iris
const VENA = '#e0303a';

// altura (z) de la superficie delantera del ojo en (x, y), contando el iris y la pupila
function sup(x, y) {
  const r = Math.hypot(x, y);
  let z = Math.sqrt(Math.max(0, R * R - r * r));
  if (r < IRIS) z = Math.max(z, R - 0.08 + 0.186 * Math.sqrt(1 - (r / IRIS) ** 2));
  if (r < 0.3) z = Math.max(z, R + 0.04 + 0.09 * Math.sqrt(1 - (r / 0.3) ** 2));
  return z;
}
// punto sobre la esfera en (theta desde +Z, phi alrededor), levantado `alto`
function enEsfera(th, ph, alto = 0.04) {
  const t = (th * Math.PI) / 180, f = (ph * Math.PI) / 180, rr = R + alto;
  return [Math.sin(t) * Math.cos(f) * rr, Math.sin(t) * Math.sin(f) * rr, Math.cos(t) * rr];
}
// punto en (x, y) pegado por fuera de la superficie (iris incluido)
function enCara(x, y, alto = 0.04) { return [x, y, sup(x, y) + alto]; }
const resta = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

registrar('ojo-gigante', {
  mundo: 'comun',
  desc: 'Ojo gigante de dibujos (3 m) con venitas que se encogen, venas chuecas, grieta, velo y nube de oxígeno (partes).',
  op: { iris: '#9a5a2b', iris2: '#c98a4a' },
}, (o) => {
  const p = new Pieza('ojo-gigante');
  // el blanco y el iris
  p.esfera({ radio: R, lados: 48, color: '#fbfbff' });
  p.esfera({ radio: IRIS, achata: 0.3, gira: [90, 0, 0], en: [0, 0, R - 0.08], lados: 36, color: o.iris });
  // anillo claro dentro del iris (rayos cálidos)
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, r0 = 0.36, r1 = 0.55;
    p.tubo({ puntos: [enCara(Math.cos(a) * r0, Math.sin(a) * r0, 0.012), enCara(Math.cos(a + 0.12) * r1, Math.sin(a + 0.12) * r1, 0.012)], radio: 0.022, color: o.iris2, tinta: false, sombra: false });
  }
  p.esfera({ radio: 0.3, achata: 0.3, gira: [90, 0, 0], en: [0, 0, R + 0.04], lados: 28, color: '#0d0a14' });
  p.esfera({ radio: 0.085, en: [0.13, 0.13, R + 0.14], color: '#ffffff', emite: '#ffffff', fuerza: 1.2, tinta: false });
  p.esfera({ radio: 0.04, en: [-0.1, -0.11, R + 0.14], color: '#ffffff', emite: '#ffffff', fuerza: 1.0, tinta: false });

  // venitas: de la raíz (theta 82) hacia el iris (theta ~34), un poco ondulantes, con una rama
  const angulos = [12, 55, 98, 140, 185, 228, 272, 318];
  angulos.forEach((ph, i) => {
    const raiz = enEsfera(82, ph);
    const v = p.parte('vena' + i, { en: raiz });
    const largo = i % 2 ? 36 : 32;
    const pts = [];
    for (let s = 0; s <= 6; s++) pts.push(resta(enEsfera(82 - (s / 6) * (82 - largo), ph + Math.sin(s * 1.7 + i) * 4), raiz));
    v.tubo({ puntos: pts, radio: 0.045 - 0.0, color: VENA, tinta: false });
    const rama = [];
    for (let s = 0; s <= 3; s++) rama.push(resta(enEsfera(64 - s * 6, ph + (i % 2 ? 1 : -1) * s * 5), raiz));
    v.tubo({ puntos: rama, radio: 0.03, color: VENA, tinta: false });
  });

  // chuecas: largas, gruesas, en zigzag, entran en el iris
  angulos.forEach((ph, i) => {
    const raiz = enEsfera(86, ph + 3);
    const c = p.parte('chueca' + i, { en: raiz });
    const pts = [];
    const n = 7;
    for (let s = 0; s <= n; s++) {
      const th = 86 - (s / n) * (86 - (i % 2 ? 12 : 17));
      const f = ((ph + 3 + (s % 2 ? 5 : -5) * (s > 0 && s < n ? 1 : 0)) * Math.PI) / 180;
      const rr = Math.sin((th * Math.PI) / 180) * R;
      const x = Math.cos(f) * rr, y = Math.sin(f) * rr;
      pts.push(resta(enCara(x, y, 0.06), raiz));
    }
    c.tubo({ puntos: pts, radio: 0.058, color: '#c41a2a', curva: false, tinta: false });
    // ramitas puntiagudas
    for (const s of [2, 5]) {
      const a = pts[s], th = 86 - (s / n) * 70, f = ((ph + 3 + (s % 2 ? -22 : 22)) * Math.PI) / 180, rr = Math.sin(((th + 6) * Math.PI) / 180) * R;
      c.tubo({ puntos: [a, resta(enCara(Math.cos(f) * rr, Math.sin(f) * rr, 0.06), raiz)], radio: 0.04, color: '#c41a2a', curva: false, tinta: false });
    }
  });

  // grieta: zigzag negro que cruza iris y pupila
  const g = p.parte('grieta');
  const zz = [[-1.05, 0.85], [-0.6, 0.45], [-0.42, 0.62], [-0.1, 0.12], [0.08, 0.26], [0.3, -0.2], [0.18, -0.32], [0.62, -0.62], [1.0, -0.95]];
  const sobre = (x, y) => { const rr = Math.hypot(x, y), q = enCara(x, y, 0.05); if (rr < 0.8) q[2] = Math.max(q[2], R - 0.06 + 0.288 * Math.sqrt(1 - (rr / 0.8) ** 2) + 0.04); return q; };
  const gp = [];
  for (let i = 1; i < zz.length; i++) for (let s = 0; s < 5; s++) { const k = s / 5; gp.push(sobre(zz[i - 1][0] + (zz[i][0] - zz[i - 1][0]) * k, zz[i - 1][1] + (zz[i][1] - zz[i - 1][1]) * k, 0.05)); }
  gp.push(sobre(...zz[zz.length - 1]));
  g.tubo({ puntos: gp, radio: 0.045, color: '#0a0710', curva: false });
  g.tubo({ puntos: [sobre(-0.42, 0.62), sobre(-0.55, 0.9)], radio: 0.03, color: '#0a0710', curva: false });
  g.tubo({ puntos: [sobre(0.3, -0.2), sobre(0.62, -0.1)], radio: 0.03, color: '#0a0710', curva: false });

  // nube: velo lechoso sobre el iris (catarata)
  const nb = p.parte('nube');
  nb.esfera({ radio: 0.8, achata: 0.36, gira: [90, 0, 0], en: [0, 0, R - 0.06], lados: 32, color: '#e4f0ff', emite: '#cfe2ff', fuerza: 0.3, cristal: 0.5 });

  // gas: la nube azul de oxígeno que envuelve el ojo
  const gas = p.parte('gas');
  const bolas = [[-1.5, 1.0, 0.9, 0.8], [-0.4, 1.55, 0.8, 0.75], [0.9, 1.25, 0.9, 0.8], [1.6, 0.1, 0.8, 0.75], [1.1, -1.2, 0.9, 0.8],
    [-0.2, -1.6, 0.8, 0.75], [-1.4, -0.9, 0.9, 0.8], [-1.75, 0.1, 0.4, 0.6], [0.3, 0.2, 1.6, 0.55], [-0.7, -0.5, 1.5, 0.5]];
  for (const [x, y, z, r] of bolas) gas.esfera({ radio: r, en: [x, y, z], lados: 20, color: '#5fb0ff', emite: '#3b8cff', fuerza: 0.5, cristal: 0.42 });

  // ocultas en reposo
  const grupo = p.fin();
  const P = grupo.userData.partes;
  for (let i = 0; i < 8; i++) P['chueca' + i].visible = false;
  P.grieta.visible = false; P.nube.visible = false; P.gas.visible = false;
  return grupo;
});

registrar('ojo-boquilla', {
  mundo: 'comun',
  desc: 'Tanque de oxígeno verde tumbado con su boquilla; la punta en el origen, apunta a +X.',
  op: { color: '#2fb36a' },
}, (o) => {
  const p = new Pieza('ojo-boquilla');
  // cuerpo del tanque (eje X), hacia -X desde la punta
  p.cilindro({ radio: 0.34, alto: 1.6, gira: [0, 0, 90], centro: true, en: [-1.25, 0, 0], lados: 24, color: o.color });
  p.esfera({ radio: 0.34, en: [-0.45, 0, 0], lados: 24, color: o.color, funde: true });
  p.cilindro({ radio: 0.345, alto: 0.12, gira: [0, 0, 90], centro: true, en: [-1.5, 0, 0], lados: 24, color: '#f2f2ea' });
  // cuello, válvula y boquilla cónica
  p.cilindro({ radio: 0.09, alto: 0.3, gira: [0, 0, 90], centro: true, en: [-0.18, 0, 0], color: '#c9d3df' });
  p.cilindro({ radio: 0.16, alto: 0.08, gira: [0, 0, 90], centro: true, en: [-0.25, 0, 0], color: '#c9d3df' });
  p.cilindro({ radio: 0.05, radio2: 0.13, alto: 0.2, gira: [0, 0, 90], centro: true, en: [-0.03, 0, 0], color: '#9aa6b5' });
  // rueda de la válvula y manómetro
  p.cilindro({ radio: 0.03, alto: 0.2, en: [-0.25, 0.1, 0], color: '#9aa6b5' });
  p.cilindro({ radio: 0.14, alto: 0.04, en: [-0.25, 0.3, 0], color: '#e23b3b', lados: 16 });
  p.cilindro({ radio: 0.14, alto: 0.05, gira: [90, 0, 0], centro: true, en: [-0.7, 0.3, 0.12], color: '#f2f2ea' });
  p.cilindro({ radio: 0.03, alto: 0.12, en: [-0.7, 0.2, 0.12], color: '#9aa6b5' });
  p.caja({ tam: [0.015, 0.1, 0.01], centro: true, en: [-0.68, 0.33, 0.18], gira: [0, 0, -40], color: '#e23b3b', tinta: false });
  // etiqueta O2
  p.cartel({ texto: 'O₂', tam: [0.42, 0.3], fondo: '#ffffff', colorTexto: '#1f7a45', en: [-1.15, 0, 0.36] });
  return p.fin();
});

/** k 0..1 escala las venitas (0 = encogidas); chuecas 0..1 enseña las chuecas y las estira desde su raíz. */
export function venas(g, k, chuecas = 0) {
  const P = g.userData.partes;
  const kk = Math.max(0.001, Math.min(1, k)), c = Math.max(0, Math.min(1, chuecas));
  for (let i = 0; i < 8; i++) {
    P['vena' + i].scale.setScalar(kk);
    P['vena' + i].visible = k > 0.02;
    const ch = P['chueca' + i];
    ch.visible = c > 0.001;
    ch.scale.setScalar(Math.max(0.001, c));
  }
}

registrar('ojo-brillo', { mundo: 'comun', desc: 'Destello de cuatro puntas que brilla (0,4 m).', op: { color: '#fff2b8' } }, (o) => {
  const p = new Pieza('ojo-brillo');
  const f = [];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.05 : 0.2; f.push([Math.cos(a) * r, Math.sin(a) * r]); }
  p.extrusion({ forma: f, fondo: 0.02, color: o.color, emite: o.color, fuerza: 1.6, tinta: false, sombra: false });
  return p.fin();
});

registrar('ojo-burbuja', { mundo: 'comun', desc: 'Burbuja translúcida azul con su brillo.', op: { radio: 0.18, color: '#8fd0ff' } }, (o) => {
  const p = new Pieza('ojo-burbuja');
  p.esfera({ radio: o.radio, lados: 16, color: o.color, emite: '#4aa0ff', fuerza: 0.3, cristal: 0.35 });
  p.esfera({ radio: o.radio * 0.22, en: [-o.radio * 0.4, o.radio * 0.4, o.radio * 0.75], color: '#ffffff', emite: '#ffffff', fuerza: 1.0, tinta: false, sombra: false });
  return p.fin();
});
