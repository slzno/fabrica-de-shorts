// Mobiliario del malecón: barandilla de hierro sobre su albardilla de piedra (a lo largo de X, centrada en `en`),
// salvavidas en su soporte, bolardo, alcorque (con montón de tierra y pala opcionales).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('malecon_barandilla', {
  mundo: 'comun',
  desc: 'Barandilla de hierro de `largo` m a lo largo de X (alto 1,05) sobre una albardilla de piedra; postes cada `paso` m.',
  op: { largo: 80, paso: 1.6, color: '#f2f4f7', piedra: '#d8cfbd' },
}, (o) => {
  const p = new Pieza('malecon_barandilla');
  const L = o.largo, h0 = 0.22;
  p.caja({ tam: [L, h0, 0.55], en: [0, 0, 0], textura: tex.sillares({ color: o.piedra }) });
  const n = Math.round(L / o.paso);
  for (let i = 0; i <= n; i++) {
    const x = -L / 2 + i * o.paso;
    p.cilindro({ radio: 0.04, alto: 1.05, lados: 8, en: [x, h0, 0], color: o.color });
    p.esfera({ radio: 0.065, lados: 8, en: [x, h0 + 1.07, 0], color: o.color, funde: true });
  }
  for (const [y, r] of [[1.02, 0.05], [0.68, 0.028], [0.36, 0.028]]) p.cilindro({ radio: r, alto: L, lados: 8, en: [0, h0 + y, 0], gira: [0, 0, 90], centro: true, color: o.color });
  return p.fin();
});

registrar('malecon_salvavidas', {
  mundo: 'comun',
  desc: 'Salvavidas rojo y blanco (0,7 m) colgado de un soporte de madera con su poste (1,5 m). Mira a +Z.',
  op: { color: '#e5303a', color2: '#ffffff' },
}, (o) => {
  const p = new Pieza('malecon_salvavidas');
  p.caja({ tam: [0.12, 1.55, 0.12], color: '#8a5a33' });
  p.caja({ tam: [0.9, 1.0, 0.06], en: [0, 0.55, 0.08], color: '#f2f4f7' });
  const R = 0.3, r = 0.09, perfil = [];
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2 - Math.PI / 2; perfil.push([R + Math.cos(a) * r, Math.sin(a) * r]); }
  p.torno({ perfil, lados: 24, en: [0, 1.05, 0.2], gira: [90, 0, 0], color: o.color });
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
    p.cilindro({ radio: r * 1.06, alto: 0.12, lados: 10, centro: true, en: [Math.cos(a) * R, 1.05 + Math.sin(a) * R, 0.2], gira: [0, 0, (a * 180) / Math.PI], color: o.color2, funde: true });
  }
  return p.fin();
});

registrar('malecon_bolardo', {
  mundo: 'comun',
  desc: 'Bolardo de fundición (0,8 m) con su anillo dorado.',
  op: { color: '#2b3043', anillo: '#e0b23a' },
}, (o) => {
  const p = new Pieza('malecon_bolardo');
  p.torno({ perfil: [[0.13, 0], [0.12, 0.06], [0.1, 0.12], [0.1, 0.62], [0.12, 0.66], [0.1, 0.74], [0.05, 0.8], [0.001, 0.81]], lados: 12, color: o.color });
  p.cilindro({ radio: 0.108, alto: 0.05, lados: 12, en: [0, 0.52, 0], color: o.anillo, funde: true });
  return p.fin();
});

registrar('malecon_alcorque', {
  mundo: 'comun',
  desc: 'Alcorque a ras de suelo: círculo de tierra de `radio` con su anillo de piedra. `monton` añade un montón de tierra al lado; `pala` clava una pala.',
  op: { radio: 0.6, tierra: '#7a4c2c', piedra: '#ddd4c2', monton: false, pala: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('malecon_alcorque', { tinta: 'suelo' });
  const R = o.radio;
  p.cilindro({ radio: R + 0.1, alto: 0.03, lados: 28, en: [0, 0, 0], color: o.piedra, sombra: false });
  p.cilindro({ radio: R, alto: 0.02, lados: 28, en: [0, 0.022, 0], textura: tex.tierra({ color: o.tierra, metros: 1.2, piedras: 14 }), sombra: false });
  const r = azar(o.semilla);
  if (o.monton) {
    for (let i = 0; i < 4; i++) p.esfera({ radio: r.entre(0.22, 0.34), media: true, achata: 0.55, lados: 10, en: [R * 0.25 + r.entre(-0.2, 0.25), 0.03, r.entre(-0.25, 0.2)], color: tono(o.tierra, r.entre(0.95, 1.15)) });
  }
  if (o.pala) {
    const q = new Pieza('pala');
    q.cilindro({ radio: 0.022, alto: 1.0, lados: 6, en: [0, 0.18, 0], color: '#a9703c' });
    q.caja({ tam: [0.2, 0.04, 0.03], en: [0, 1.16, 0], color: '#2f3340' });
    q.extrusion({ forma: [[-0.13, 0.2], [0.13, 0.2], [0.12, -0.05], [0, -0.12], [-0.12, -0.05]], fondo: 0.02, color: '#9aa4b2' });
    p.pon(q.fin(), { en: [-R * 0.35, 0.05, 0.1], gira: [8, 20, -14] });
  }
  return p.fin();
});
