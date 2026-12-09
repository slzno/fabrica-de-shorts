// Caballo de tiro de dibujos (plató torno). De perfil a lo largo de X, mirando a −X, inclinado hacia delante tirando.
// Unos 2,3 m de largo y 1,6 m a la cruz. Las patas andan tirando (anima pura de t, desfase por `semilla`).
// partes: cuerpo (tronco, cuello, cabeza, crin, collera), pata_di, pata_dd, pata_ti, pata_td, cola.
import { Pieza, registrar } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

const { tono, mezclaColor } = util;
const G = Math.PI / 180;
const PELAJES = {
  marron: { pelo: '#a5582a', crin: '#3a2116', hocico: '#d9a27a' },
  blanco: { pelo: '#f4efe4', crin: '#c9c3d6', hocico: '#f7d9cf' },
  negro: { pelo: '#3a3346', crin: '#17131d', hocico: '#6b5f78' },
  ruano: { pelo: '#c47a62', crin: '#4b2a22', hocico: '#ecc2ae' },
};

registrar('torno_caballo', {
  mundo: 'comun',
  desc: 'Caballo de tiro de dibujos (2,3 m de largo, 1,6 a la cruz), de perfil mirando a −X, tirando: las patas andan solas (anima, desfase por semilla). color: marron | blanco | negro | ruano. partes.cuerpo, pata_*, cola.',
  op: { color: 'marron', manta: '#2fa866', collera: '#8a3a1c', herraje: '#f2c230', semilla: 1, inclina: 7, paso: 1.15, tira: true, calcetines: false },
}, (o) => {
  const pel = PELAJES[o.color] || PELAJES.marron;
  const pelo = pel.pelo, crin = pel.crin, hocico = pel.hocico, casco = '#2a2230', TINTA = '#120d18';
  const p = new Pieza('torno_caballo');
  const YP = 1.0;                       // altura de los pivotes de las patas
  const HOOF = 0.12;

  // ---- patas (cada una su parte con el pivote arriba; la pata cuelga hacia −Y) ----
  const patas = [
    ['pata_di', -0.5, 0.19, true], ['pata_dd', -0.5, -0.19, true],
    ['pata_ti', 0.5, 0.19, false], ['pata_td', 0.5, -0.19, false],
  ];
  const Lp = YP - 0.0;                  // largo de pivote a suelo
  for (const [nom, x, z, delante] of patas) {
    const pt = p.parte(nom, { en: [x, YP, z] });
    const c = z > 0 ? pelo : tono(pelo, 0.86);
    if (delante) pt.esfera({ radio: 0.15, en: [0, -0.05, 0], escala: [1, 1.25, 0.9], color: c });
    else pt.esfera({ radio: 0.2, en: [0.02, 0.0, 0], escala: [1.1, 1.3, 0.85], color: c });
    pt.cilindro({ radio: 0.085, radio2: 0.11, alto: Lp - HOOF - 0.05, en: [0, -(Lp - 0.05), 0], lados: 10, color: c, funde: true });
    if (o.calcetines) pt.cilindro({ radio: 0.095, alto: 0.2, en: [0, -Lp + HOOF, 0], lados: 10, color: '#f6f2ea' });
    pt.cilindro({ radio: 0.105, radio2: 0.09, alto: HOOF, en: [0, -Lp, 0], lados: 10, color: casco });
  }

  // ---- el cuerpo (inclinado hacia delante: la cabeza abajo; pivote sobre las patas) ----
  const cu = p.parte('cuerpo', { en: [0, 0.95, 0] });
  const Y = (y) => y - 0.95;             // alturas de modelado → locales de la parte
  cu.esfera({ radio: 0.4, en: [0, Y(1.22), 0], escala: [1.78, 1.04, 0.9], lados: 22, color: pelo });
  // grupa y pecho, para que no sea un huevo
  cu.esfera({ radio: 0.33, en: [0.42, Y(1.27), 0], escala: [1, 1, 1.05], lados: 16, color: pelo, funde: true });
  cu.esfera({ radio: 0.3, en: [-0.5, Y(1.2), 0], escala: [1, 1.05, 1.08], lados: 16, color: pelo, funde: true });
  // cuello
  cu.cilindro({ radio: 0.22, radio2: 0.17, alto: 0.72, en: [-0.66, Y(1.3), 0], gira: [0, 0, 42], lados: 14, color: pelo, funde: true });
  // cabeza grande y simpática
  const hx = -1.18, hy = 1.86;
  cu.esfera({ radio: 0.27, en: [hx, hy - 0.95 + 0, 0], escala: [1.1, 1, 0.92], lados: 18, color: pelo });
  cu.esfera({ radio: 0.24, en: [hx - 0.32, hy - 0.95 - 0.12, 0], escala: [1.15, 0.92, 0.95], lados: 16, color: hocico, funde: true });
  for (const s of [-1, 1]) {
    // ollares
    cu.esfera({ radio: 0.045, en: [hx - 0.55, hy - 0.95 - 0.08, s * 0.1], escala: [0.6, 1, 1], lados: 8, color: tono(hocico, 0.45), tinta: false });
    // ojos: blanco grande y niña negra mirando adelante
    cu.esfera({ radio: 0.095, en: [hx - 0.02, hy - 0.95 + 0.08, s * 0.2], escala: [1, 1.1, 0.7], lados: 12, color: '#ffffff' });
    cu.esfera({ radio: 0.052, en: [hx - 0.06, hy - 0.95 + 0.08, s * 0.255], escala: [1, 1.2, 0.6], lados: 10, color: TINTA, tinta: false });
    cu.esfera({ radio: 0.016, en: [hx - 0.08, hy - 0.95 + 0.11, s * 0.285], lados: 6, color: '#ffffff', tinta: false });
    // orejas
    cu.cilindro({ radio: 0.07, radio2: 0.0, alto: 0.24, en: [hx + 0.1, hy - 0.95 + 0.2, s * 0.11], gira: [s * -14, 0, -20], lados: 8, color: pelo });
    // boca: raya
  }
  cu.tubo({ puntos: [[hx - 0.58, hy - 0.95 - 0.2, 0.12], [hx - 0.42, hy - 0.95 - 0.24, 0.18], [hx - 0.3, hy - 0.95 - 0.2, 0.2]], radio: 0.014, lados: 4, color: TINTA, tinta: false });
  cu.tubo({ puntos: [[hx - 0.58, hy - 0.95 - 0.2, -0.12], [hx - 0.42, hy - 0.95 - 0.24, -0.18], [hx - 0.3, hy - 0.95 - 0.2, -0.2]], radio: 0.014, lados: 4, color: TINTA, tinta: false });
  // crin: bolas a lo largo del cuello, del tupé a la cruz
  const crinPts = [[hx + 0.06, hy + 0.2], [hx + 0.2, hy + 0.12], [-0.86, 1.78], [-0.72, 1.68], [-0.58, 1.58], [-0.44, 1.5], [-0.3, 1.44]];
  crinPts.forEach(([x, y], i) => cu.esfera({ radio: i === 0 ? 0.1 : 0.12 - i * 0.004, en: [x + 0.04, y - 0.95 + 0.04, (i % 2 ? 0.03 : -0.03)], escala: [1, 1.15, 0.7], lados: 10, color: crin, funde: i > 0 }));
  // collera: aro de cuero alrededor del arranque del cuello, con sus herrajes dorados
  {
    const cx = -0.74, cy = 1.47, a = 42 * G;
    const u = [Math.cos(a), Math.sin(a), 0], w = [0, 0, 1], pts = [];
    for (let k = 0; k < 16; k++) { const t = (k / 16) * Math.PI * 2, rr = 0.25; pts.push([cx + rr * Math.cos(t) * u[0], cy - 0.95 + rr * Math.cos(t) * u[1], rr * Math.sin(t) * 1.05]); }
    cu.tubo({ puntos: pts, cerrado: true, radio: 0.075, lados: 8, color: o.collera });
    for (const s of [-1, 1]) cu.esfera({ radio: 0.055, en: [cx + 0.2 * u[0] + 0.03, cy - 0.95 + 0.2 * u[1] + 0.06, s * 0.12], lados: 8, color: o.herraje });
  }
  // manta de color sobre el lomo y cincha
  cu.cilindro({ radio: 1, alto: 0.62, arco: 180, en: [0.05, Y(1.22), 0], centro: true, escala: [0.445, 1, 0.385], gira: [0, 0, 90], lados: 18, color: o.manta });
  cu.cilindro({ radio: 1, alto: 0.07, arco: 180, en: [-0.27, Y(1.22), 0], centro: true, escala: [0.455, 1, 0.395], gira: [0, 0, 90], lados: 18, color: o.herraje, funde: true });
  cu.cilindro({ radio: 1, alto: 0.07, arco: 180, en: [0.37, Y(1.22), 0], centro: true, escala: [0.455, 1, 0.395], gira: [0, 0, 90], lados: 18, color: o.herraje, funde: true });
  {
    const pts = []; for (let k = 0; k < 14; k++) { const t = (k / 14) * Math.PI * 2; pts.push([-0.42, Y(1.2) + Math.cos(t) * 0.405, Math.sin(t) * 0.35]); }
    cu.tubo({ puntos: pts, cerrado: true, radio: 0.035, lados: 6, color: '#4a2a1a' });
  }

  // ---- cola (parte: se mece) ----
  const co = p.parte('cola', { en: [0.72, 1.38, 0] });
  co.tubo({ puntos: [[0, 0, 0], [0.18, -0.08, 0], [0.3, -0.3, 0.02], [0.34, -0.6, 0]], radio: 0.085, lados: 8, color: crin });
  co.esfera({ radio: 0.12, en: [0.34, -0.66, 0], escala: [0.9, 1.4, 0.8], lados: 10, color: crin, funde: true });

  const g = p.fin();

  // ---- andar tirando ----
  const f = o.paso, fase0 = ((o.semilla * 0.37) % 1 + 1) % 1, inc = o.inclina * G;
  const fases = { pata_ti: 0, pata_di: 0.25, pata_td: 0.5, pata_dd: 0.75 };
  const base = { pata_di: -8, pata_dd: -8, pata_ti: 14, pata_td: 14 };
  const amp = o.tira ? 17 : 0;
  g.userData.anima.push((t, gr) => {
    const ps = gr.userData.partes;
    for (const nom of Object.keys(fases)) {
      const pt = ps[nom]; if (!pt) continue;
      const ph = (((f * t + fases[nom] + fase0) % 1) + 1) % 1;
      let k, alza = 0;                  // k: −1 delante … +1 atrás
      if (ph < 0.72) k = -1 + (2 * ph) / 0.72;                       // apoyo: el casco empuja hacia atrás
      else { const q = (ph - 0.72) / 0.28; k = 1 - 2 * (q * q * (3 - 2 * q)); alza = Math.sin(q * Math.PI); }   // vuelo
      const th = (base[nom] + amp * k) * G;
      pt.rotation.z = th;
      const L = (YP - 0.012) / Math.cos(th);
      pt.scale.y = (L / YP) * (1 - 0.16 * alza);
    }
    const cuerpo = ps.cuerpo;
    if (cuerpo) {
      cuerpo.rotation.z = inc + 0.025 * Math.sin(2 * Math.PI * (2 * f * t + fase0));
      cuerpo.position.y = 0.95 + 0.022 * Math.sin(2 * Math.PI * (2 * f * t + fase0) + 1.2);
    }
    if (ps.cola) ps.cola.rotation.z = -0.35 + 0.18 * Math.sin(2 * Math.PI * (f * t + fase0) + 0.6);
  });
  return g;
});
