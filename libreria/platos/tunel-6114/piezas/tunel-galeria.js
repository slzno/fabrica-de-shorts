// Piezas del plató «tunel»: la galería de mina de tierra, sus marcos de madera, la pared del frente, la contramina,
// montones de tierra y cestos. Todas con el prefijo tunel_.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const azar = (semilla) => { let s = semilla * 7919 + 13; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
const sinSombra = (g) => { g.traverse((m) => { if (m.isMesh) m.castShadow = false; }); return g; };

registrar('tunel_galeria', {
  mundo: 'comun',
  desc: 'Galería de mina de tierra a lo largo de Z (de `desde` a `hasta`): paredes laterales y techo de tierra con bultos, tablas en el techo y raíces colgando. El suelo lo pone el plató. Sin pared en los extremos; no arroja sombra.',
  op: { desde: -2, hasta: 14, ancho: 2.6, alto: 2.5, color: '#a0603a', semilla: 3, raices: true },
}, (o) => {
  const p = new Pieza('tunel_galeria', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho / 2;
  for (let z = o.desde; z < o.hasta - 0.01; z += 1) {
    const largo = Math.min(1, o.hasta - z);
    for (const sx of [-1, 1]) {
      const j = (r() - 0.5) * 0.12;
      const col = r() < 0.5 ? o.color : '#94563a';
      p.caja({ tam: [0.5, o.alto + 0.3, largo + 0.02], en: [sx * (W + 0.25 + j), 0, z + largo / 2], textura: tex.tierra({ color: col, semilla: (z + 20) * 3 + sx }), funde: true });
    }
    p.caja({ tam: [o.ancho + 1, 0.4, largo + 0.02], en: [0, o.alto + (r() - 0.5) * 0.06, z + largo / 2], textura: tex.tierra({ color: '#8a5034', semilla: z + 40 }), funde: true });
  }
  // bultos y piedras en las paredes
  for (let i = 0; i < Math.round((o.hasta - o.desde) * 1.6); i++) {
    const sx = r() < 0.5 ? -1 : 1;
    const z = o.desde + 0.3 + r() * (o.hasta - o.desde - 0.6);
    const y = 0.2 + r() * (o.alto - 0.5);
    const piedra = r() < 0.35;
    p.esfera({ radio: piedra ? 0.1 + r() * 0.08 : 0.16 + r() * 0.12, achata: 0.85, en: [sx * (W + (piedra ? 0.02 : 0.1)), y, z],
      color: piedra ? '#b0a290' : (r() < 0.5 ? '#b06c42' : '#8c5233'), plana: piedra });
  }
  // tablas del techo, a lo largo
  for (const x of [-0.75, 0, 0.75]) {
    p.caja({ tam: [0.32, 0.05, o.hasta - o.desde], en: [x + (r() - 0.5) * 0.1, o.alto - 0.05, (o.desde + o.hasta) / 2], textura: tex.madera({ color: '#7a5030', semilla: x * 10 + 5 }) });
  }
  // raíces que cuelgan entre las tablas
  if (o.raices) for (let i = 0; i < 7; i++) {
    const x = (r() < 0.5 ? -1 : 1) * (0.35 + r() * 0.15);
    const z = o.desde + 1 + r() * (o.hasta - o.desde - 2);
    const l = 0.25 + r() * 0.35;
    p.tubo({ puntos: [[x, o.alto - 0.02, z], [x + 0.06, o.alto - l * 0.5, z + 0.05], [x - 0.03, o.alto - l, z + 0.02]], radio: 0.018, color: '#5b3a22', curva: true });
  }
  return sinSombra(p.fin());
});

registrar('tunel_marco', {
  mundo: 'comun',
  desc: 'Marco de entibado de madera: dos postes y una viga con sus tornapuntas (ancho 2,6, alto 2,45), cruza el túnel a lo ancho (X).',
  op: { ancho: 2.6, alto: 2.45, color: '#7a4e2c' },
}, (o) => {
  const p = new Pieza('tunel_marco');
  const T = tex.madera({ color: o.color, semilla: 2 });
  const W = o.ancho / 2;
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.2, o.alto - 0.22, 0.2], en: [sx * (W - 0.12), 0, 0], textura: T });
    p.caja({ tam: [0.1, 0.5, 0.1], en: [sx * (W - 0.32), o.alto - 0.62, 0], gira: [0, 0, sx * 45], textura: T });
    p.cilindro({ radio: 0.04, alto: 0.03, gira: [0, 0, 0], en: [sx * (W - 0.12), 0.0, 0.11], color: '#3a2a20', sombra: false });
  }
  p.caja({ tam: [o.ancho - 0.02, 0.22, 0.24], en: [0, o.alto - 0.22, 0], textura: T });
  return sinSombra(p.fin());
});

registrar('tunel_pared', {
  mundo: 'comun',
  desc: 'Frente de excavación: muro de tierra que cierra el túnel (2,8 × 2,6 m, 0,3 de grueso, centrado en z = 0) con marcas de pico y terrones. Se oculta entero con visible = false. partes.terrones (los bultos de delante).',
  op: { ancho: 2.8, alto: 2.6, color: '#b26a3e', semilla: 7 },
}, (o) => {
  const p = new Pieza('tunel_pared', { tinta: 'edificio' });
  const r = azar(o.semilla);
  p.caja({ tam: [o.ancho, o.alto, 0.3], en: [0, 0, 0], textura: tex.tierra({ color: o.color, semilla: 11 }) });
  const t = p.parte('terrones', { en: [0, 0, 0.15] });
  for (let i = 0; i < 14; i++) {
    t.esfera({ radio: 0.1 + r() * 0.12, achata: 0.85, plana: true, en: [(r() - 0.5) * 2.2, 0.3 + r() * 1.9, -0.04], color: r() < 0.5 ? '#c27848' : '#9a5a36' });
  }
  // marcas de pico: tajos oscuros
  for (let i = 0; i < 9; i++) {
    t.caja({ tam: [0.05, 0.28 + r() * 0.2, 0.03], en: [(r() - 0.5) * 1.8, 0.5 + r() * 1.5, 0.01], gira: [0, 0, (r() - 0.5) * 60], color: '#5a3220', tinta: false });
  }
  return sinSombra(p.fin());
});

registrar('tunel_camara', {
  mundo: 'comun',
  desc: 'Contramina: cámara pequeña de tierra cerrada por detrás y por los lados (ancho 3,6 × fondo 3,8 × alto 2,4), abierta por delante (+Z) salvo dos machones que dejan un hueco de 2,6 m. `en` = el centro de su boca.',
  op: { ancho: 3.6, fondo: 3.8, alto: 2.4, hueco: 2.6, color: '#8a5236' },
}, (o) => {
  const p = new Pieza('tunel_camara', { tinta: 'edificio' });
  const T = tex.tierra({ color: o.color, semilla: 21 });
  const W = o.ancho / 2, D = o.fondo;
  p.caja({ tam: [o.ancho + 1, o.alto + 0.3, 0.5], en: [0, 0, -D - 0.25], textura: T });
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.5, o.alto + 0.3, D], en: [sx * (W + 0.25), 0, -D / 2], textura: T });
    const m = (o.ancho - o.hueco) / 2;
    p.caja({ tam: [m + 0.5, o.alto + 0.4, 0.3], en: [sx * (o.hueco / 2 + (m + 0.5) / 2), 0, -0.15], textura: T });
  }
  p.caja({ tam: [o.ancho + 1, 0.4, D + 0.3], en: [0, o.alto, -D / 2], textura: tex.tierra({ color: '#6e4030', semilla: 22 }) });
  // una viga que sujeta el techo y piedras en la pared
  p.caja({ tam: [o.ancho, 0.22, 0.24], en: [0, o.alto - 0.22, -D * 0.55], textura: tex.madera({ color: '#7a4e2c' }) });
  for (const sx of [-1, 1]) p.caja({ tam: [0.2, o.alto - 0.22, 0.2], en: [sx * (W - 0.12), 0, -D * 0.55], textura: tex.madera({ color: '#7a4e2c' }) });
  for (let i = 0; i < 6; i++) p.esfera({ radio: 0.14 + (i % 3) * 0.05, achata: 0.5, en: [-1.4 + i * 0.55, 0.4 + ((i * 7) % 5) * 0.35, -D + 0.02], color: '#b0a290', plana: true });
  return sinSombra(p.fin());
});

registrar('tunel_monton', {
  mundo: 'comun',
  desc: 'Montón de tierra suelta con terrones (radio 0,6, alto 0,45).',
  op: { radio: 0.6, alto: 0.45, color: '#a8643c', semilla: 1 },
}, (o) => {
  const p = new Pieza('tunel_monton', { tinta: 'suelo' });
  const r = azar(o.semilla);
  const R = o.radio, H = o.alto;
  p.torno({ perfil: [[R, 0], [R * 0.8, H * 0.35], [R * 0.45, H * 0.8], [0.0, H]], lados: 14, textura: tex.tierra({ color: o.color, semilla: o.semilla }), plana: true });
  for (let i = 0; i < 5; i++) {
    const a = r() * 6.28;
    p.esfera({ radio: 0.07 + r() * 0.06, achata: 0.6, en: [Math.cos(a) * R * 0.9, 0.03, Math.sin(a) * R * 0.9], color: '#8c5233', plana: true });
  }
  return p.fin();
});

registrar('tunel_cesto', {
  mundo: 'comun',
  desc: 'Cesto de mimbre (alto 0,5, radio 0,3) lleno de tierra, con dos asas.',
  op: { alto: 0.5, radio: 0.3, color: '#d1a05a', tierra: '#9a5a36' },
}, (o) => {
  const p = new Pieza('tunel_cesto');
  p.torno({ perfil: [[o.radio * 0.75, 0], [o.radio, o.alto * 0.7], [o.radio * 1.05, o.alto]], lados: 16, textura: tex.paja({ color: o.color }) });
  for (const y of [0.15, 0.32]) p.torno({ perfil: [[o.radio * 0.82 + y * 0.32, o.alto * y * 2], [o.radio * 0.85 + y * 0.32, o.alto * y * 2 + 0.03]], lados: 16, color: '#8a5a30', funde: true });
  p.esfera({ radio: o.radio * 0.98, achata: 0.35, media: true, en: [0, o.alto - 0.02, 0], textura: tex.tierra({ color: o.tierra }) });
  for (const sx of [-1, 1]) p.tubo({ puntos: [[sx * o.radio, o.alto, -0.08], [sx * (o.radio + 0.06), o.alto + 0.08, 0], [sx * o.radio, o.alto, 0.08]], radio: 0.015, color: '#8a5a30', curva: true });
  return p.fin();
});
