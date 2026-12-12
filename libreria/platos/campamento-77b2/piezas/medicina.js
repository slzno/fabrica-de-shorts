// Piezas del vídeo de los gusanos (escritas a mano, puerta 5.1). Las comparten los platós viejo, elegante, campamento y herida.
import { Pieza, registrar } from '../motor/src/motor.js';

// Un gusano (larva de mosca): cuerpo de segmentos color crema, la punta más fina, se retuerce con el tiempo.
function gusano(p, nombre, { en, largo = 0.03, gira = 0, fase = 0 }) {
  const g = p.parte(nombre, { en, gira: [0, gira, 0] });
  const n = 5, r = largo * 0.22;
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1);
    g.esfera({ radio: r * (1 - k * 0.45), en: [(k - 0.5) * largo, r * 0.9, 0], achata: 0.8, lados: 8, color: i % 2 ? '#f4e7c3' : '#fbf1d6' });
  }
  g.esfera({ radio: r * 0.35, en: [-0.5 * largo - r * 0.2, r * 0.9, 0], lados: 6, color: '#3a2a2a', tinta: false });
  g.userData = g.userData || {};
  return { g, fase };
}

registrar('med-herida', {
  mundo: 'comun',
  desc: 'Herida abierta vista desde arriba, plana en el suelo (radio 0,12 m): borde rosado, carne roja y manchas oscuras de tejido podrido; `gusanos` larvas que se retuercen encima. `podrida` 0..1 = cuánto oscuro; `limpia: true` = rosada y limpia, sin manchas. partes.g0, g1... (los gusanos).',
  op: { radio: 0.12, gusanos: 8, podrida: 0.5, limpia: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('med-herida');
  const R = o.radio;
  let s = o.semilla * 9301 + 49297; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  p.cilindro({ radio: R, alto: 0.004, lados: 20, en: [0, 0.002, 0], color: '#f3a6a6', escala: [1, 1, 0.7], sombra: false });
  p.cilindro({ radio: R * 0.78, alto: 0.006, lados: 18, en: [0, 0.004, 0], color: o.limpia ? '#ff8fa3' : '#d8333f', escala: [1, 1, 0.7], sombra: false, funde: true });
  if (!o.limpia) {
    const n = Math.round(3 + o.podrida * 5);
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, d = r() * R * 0.55;
      p.cilindro({ radio: R * (0.12 + r() * 0.16), alto: 0.008, lados: 10, en: [Math.cos(a) * d, 0.005, Math.sin(a) * d * 0.7], color: r() < o.podrida ? '#2a1a26' : '#6b2a55', sombra: false, funde: true, tinta: false });
    }
  }
  const gs = [];
  for (let i = 0; i < o.gusanos; i++) {
    const a = r() * Math.PI * 2, d = r() * R * 0.7;
    gs.push(gusano(p, 'g' + i, { en: [Math.cos(a) * d, 0.008, Math.sin(a) * d * 0.7], largo: R * 0.32, gira: r() * 360, fase: r() * 6.28 }));
  }
  p.anima((t, g) => {
    gs.forEach((x, i) => {
      const parte = g.userData.partes['g' + i]; if (!parte) return;
      parte.rotation.y += Math.sin(t * 5 + x.fase) * 0.35;
      parte.scale.x = 1 + Math.sin(t * 7 + x.fase) * 0.15;
    });
  });
  return p.fin();
});

registrar('med-frasco', {
  mundo: 'comun',
  desc: 'Frasco de cristal con tapón de corcho y un puñado de gusanos color crema dentro (0,2 m de alto).',
  op: { alto: 0.2, gusanos: 9, tapon: true },
}, (o) => {
  const p = new Pieza('med-frasco');
  const H = o.alto, R = H * 0.33;
  p.cilindro({ radio: R * 0.95, alto: H * 0.04, lados: 14, en: [0, 0, 0], color: '#b9e3e8' });
  let s = 7; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.gusanos; i++) {
    gusano(p, 'g' + i, { en: [(r() - 0.5) * R * 1.2, H * 0.04 + (i % 3) * R * 0.25, (r() - 0.5) * R * 0.9], largo: R * 0.7, gira: r() * 360 });
  }
  p.cilindro({ radio: R, alto: H * 0.85, lados: 16, en: [0, H * 0.04, 0], color: '#cdeef2', cristal: 0.28, sombra: false });
  p.cilindro({ radio: R * 0.75, alto: H * 0.08, lados: 14, en: [0, H * 0.89, 0], color: '#cdeef2' });
  if (o.tapon) p.cilindro({ radio: R * 0.62, alto: H * 0.14, lados: 12, en: [0, H * 0.94, 0], color: '#b07a45' });
  return p.fin();
});

registrar('med-venda', {
  mundo: 'comun',
  desc: 'Pierna vendada: rollo de venda blanca muy apretada, a lo largo de X (largo 0,45 m, radio 0,07), con sus vueltas. `mancha`: color de una mancha que se filtra (null = limpia).',
  op: { largo: 0.45, radio: 0.07, mancha: null, color: '#ffffff' },
}, (o) => {
  const p = new Pieza('med-venda');
  p.cilindro({ radio: o.radio, alto: o.largo, lados: 14, gira: [0, 0, 90], centro: true, en: [0, o.radio, 0], color: o.color });
  const n = 7;
  for (let i = 0; i < n; i++) p.cilindro({ radio: o.radio * 1.06, alto: o.largo * 0.05, lados: 14, gira: [0, 0, 90 + 12], centro: true, en: [(i / (n - 1) - 0.5) * o.largo * 0.9, o.radio, 0], color: '#e9eef5', funde: true });
  if (o.mancha) p.esfera({ radio: o.radio * 0.6, achata: 0.35, en: [0, o.radio * 1.9, 0.0], lados: 10, color: o.mancha, tinta: false });
  return p.fin();
});

registrar('med-serrucho', {
  mundo: 'comun',
  desc: 'Serrucho de cirujano: hoja de acero con dientes y mango de madera (0,6 m a lo largo de X, el mango a −X).',
  op: { largo: 0.6 },
}, (o) => {
  const p = new Pieza('med-serrucho');
  const L = o.largo;
  p.extrusion({ forma: [[-L * 0.3, 0], [L * 0.5, 0.02], [L * 0.5, 0.06], [-L * 0.3, 0.12]], fondo: 0.008, color: '#c9d3df', en: [0, 0, 0] });
  for (let i = 0; i < 10; i++) { const x = -L * 0.28 + i * L * 0.075; p.extrusion({ forma: [[x, 0], [x + L * 0.035, -0.02], [x + L * 0.07, 0]], fondo: 0.008, color: '#aab6c4', funde: true, tinta: false }); }
  p.caja({ tam: [L * 0.22, 0.14, 0.04], en: [-L * 0.41, -0.01, 0], color: '#8a5a33' });
  return p.fin();
});

registrar('med-bota', {
  mundo: 'comun',
  desc: 'Bota militar de cuero (0,3 m de alto), la puntera hacia +X.',
  op: { color: '#5a3a22' },
}, (o) => {
  const p = new Pieza('med-bota');
  p.caja({ tam: [0.12, 0.26, 0.1], en: [-0.03, 0.04, 0], color: o.color });
  p.caja({ tam: [0.26, 0.08, 0.11], en: [0.03, 0, 0], color: o.color });
  p.caja({ tam: [0.28, 0.03, 0.12], en: [0.03, 0, 0], color: '#2a1a12' });
  return p.fin();
});
