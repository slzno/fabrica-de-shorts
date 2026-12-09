// Piezas pequeñas del plató «muralla»: la manta de cuadros de Tu y el hoyo (pozo vacío / boca de la contramina).
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const cuadros = (color, color2) => texturaPropia(`muralla-manta:${color}:${color2}`, null, [256, 256], (g, w, h) => {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  g.globalAlpha = 0.55; g.fillStyle = color2;
  for (let i = 0; i < 6; i++) { g.fillRect(i * w / 6 + w / 24, 0, w / 14, h); g.fillRect(0, i * h / 6 + h / 24, w, h / 14); }
  g.globalAlpha = 0.9; g.fillStyle = '#f6eedb';
  for (let i = 0; i < 6; i++) { g.fillRect(i * w / 6 + w / 9, 0, w / 60, h); g.fillRect(0, i * h / 6 + h / 9, w, h / 60); }
});

registrar('muralla_manta', {
  mundo: 'comun',
  desc: 'Manta de cuadros tirada en el suelo, medio arrugada (1,2 × 0,85 m; 0,2 de alto con el rollo). partes.manta para arrancarla.',
  op: { color: '#2f8f5b', color2: '#c8302c' },
}, (o) => {
  const p = new Pieza('muralla_manta');
  const m = p.parte('manta', { en: [0, 0, 0] });
  const t = cuadros(o.color, o.color2);
  m.caja({ tam: [1.2, 0.05, 0.85], en: [0, 0.01, 0], textura: t, gira: [0, 8, 0] });
  m.cilindro({ radio: 0.11, alto: 0.95, lados: 12, gira: [90, 8, 0], centro: true, en: [-0.05, 0.13, -0.38], textura: t, funde: true });
  m.esfera({ radio: 0.28, achata: 0.35, en: [0.38, 0.07, 0.15], textura: t, funde: true });
  return p.fin();
});

registrar('muralla_hoyo', {
  mundo: 'comun',
  desc: 'Hoyo en la tierra: boca oscura de `radio` con borde de piedras y, con `monton`, un montón de tierra detrás (−Z). Pegado al suelo.',
  op: { radio: 0.9, piedras: true, monton: false, tierra: '#7a5233' },
}, (o) => {
  const p = new Pieza('muralla_hoyo', { tinta: 'suelo' });
  const R = o.radio;
  p.cilindro({ radio: R, alto: 0.02, en: [0, 0.012, 0], color: '#140c0a', lados: 28, tinta: false });
  p.torno({ perfil: [[R * 0.75, 0.0], [R * 0.82, 0.03], [R, 0.03], [R * 1.05, 0.0]], lados: 28, color: '#0a0605', tinta: false });
  p.torno({ perfil: [[R, 0], [R + 0.12, 0.1], [R + 0.3, 0.07], [R + 0.5, 0]], lados: 28, textura: tex.tierra({ color: o.tierra }) });
  if (o.piedras) for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + 0.2;
    p.esfera({ radio: 0.11 + (i % 3) * 0.03, achata: 0.6, en: [Math.cos(a) * (R + 0.18), 0.09, Math.sin(a) * (R + 0.18)], color: '#9c968c', plana: true });
  }
  if (o.monton) {
    p.esfera({ radio: 1.3, achata: 0.5, media: true, en: [R * 0.6, 0, -R - 0.9], textura: tex.tierra({ color: o.tierra }), plana: true });
    p.esfera({ radio: 0.8, achata: 0.55, media: true, en: [R * 1.4, 0, -R - 0.3], textura: tex.tierra({ color: '#6b4529' }), plana: true });
  }
  return p.fin();
});
