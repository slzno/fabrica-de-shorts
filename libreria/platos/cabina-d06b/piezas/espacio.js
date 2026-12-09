// Las piezas del espacio (el kit no trae ninguna). Se importan con  import '../piezas/espacio.js';
// y NO se registran otra vez. Todas llevan el prefijo «espacio-».
//   espacio-nave   { tipo: 'gemini' | 'etapa' | 'gemini7', fuego: false }  morro hacia +X, de costado desde +Z.
//                  partes.llama (visible con fuego: true o desde alFotograma), partes.cuerpo.
//   espacio-tierra { radio: 60 }     la Tierra: el ORIGEN es lo más alto del planeta (pon en: [0, -2, 0] y queda debajo).
//   espacio-orbita { radio: 12, color }   aro brillante tumbado (en el plano XZ) alrededor de `en`.
//   espacio-embudo { }   embudo de los deseos (de 2,4 m de ancho, borde a 1,6 m) con una moneda que baja en espiral y
//                  gira más deprisa cuanto más baja (ciclo de 3,2 s, sola). partes.moneda.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('espacio-nave', {
  mundo: 'comun',
  desc: 'Nave: cápsula Gemini (5,6 m, negra con adaptador blanco), o la etapa vacía del cohete (8 m, plata con bandas) o la otra Gemini (azul). Morro a +X.',
  op: { tipo: 'gemini', fuego: false, retro: false },
}, (o) => {
  const p = new Pieza('espacio-nave');
  const c = p.parte('cuerpo', { en: [0, 0, 0], gira: [0, 0, -90] }); // el eje Y del cuerpo pasa a ser +X
  if (o.tipo === 'etapa') {
    c.cilindro({ radio: 1.5, alto: 8, en: [0, -4, 0], color: '#dfe4ee', lados: 24 });
    for (const y of [-3.2, 0, 3.0]) c.cilindro({ radio: 1.53, alto: 0.45, en: [0, y, 0], color: '#2b2f44', lados: 24, funde: true });
    c.cilindro({ radio: 0.5, radio2: 1.1, alto: 1.3, en: [0, -5.3, 0], color: '#6d7184', lados: 18 }); // tobera
    c.cilindro({ radio: 1.5, radio2: 1.2, alto: 0.4, en: [0, 4, 0], color: '#b8becc', lados: 24 });
    c.esfera({ radio: 0.22, en: [0, 4.2, 1.25], emite: '#ff3b3b', fuerza: 3 });
    c.esfera({ radio: 0.22, en: [0, -3.6, 1.45], emite: '#ffd23f', fuerza: 3 });
    const ll = p.parte('llama', { en: [-5.8, 0, 0] });
    ll.cilindro({ radio: 0.15, radio2: 0.9, alto: 1.6, centro: true, gira: [0, 0, -90], emite: '#9fd8ff', fuerza: 2.2, tinta: false, sombra: false });
  } else {
    const negro = o.tipo === 'gemini7' ? '#2f5fd0' : '#2a2c3c';
    c.cilindro({ radio: 1.5, radio2: 1.15, alto: 2.3, en: [0, 0, 0], color: '#f4f2ea', lados: 24 });   // adaptador blanco
    c.cilindro({ radio: 1.15, radio2: 0.5, alto: 1.8, en: [0, 2.3, 0], color: negro, lados: 24 });     // cápsula
    c.cilindro({ radio: 0.42, alto: 1.3, en: [0, 4.1, 0], color: negro, lados: 18 });                  // morro
    c.cilindro({ radio: 0.45, radio2: 0.3, alto: 0.2, en: [0, 5.4, 0], color: '#c9ced8', lados: 18 });
    // dos ventanas que brillan, mirando a +Z
    c.caja({ tam: [0.32, 0.45, 0.1], centro: true, en: [-0.25, 3.05, 0.86], gira: [-22, 0, 0], emite: '#9fe6ff', fuerza: 1.6, color: '#9fe6ff' });
    c.caja({ tam: [0.32, 0.45, 0.1], centro: true, en: [0.25, 3.05, 0.86], gira: [-22, 0, 0], emite: '#9fe6ff', fuerza: 1.6, color: '#9fe6ff' });
    // franja roja
    c.cilindro({ radio: 1.52, alto: 0.25, en: [0, 1.1, 0], color: o.tipo === 'gemini7' ? '#f2c230' : '#e23b3b', lados: 24, funde: true });
    const ll = p.parte('llama', { en: [-0.9, 0, 0] });
    ll.cilindro({ radio: 0.05, radio2: 0.7, alto: 1.8, centro: true, gira: [0, 0, -90], emite: '#ffb347', fuerza: 3, tinta: false, sombra: false });
    // retrocohete: chorro que sale por el MORRO (frena)
    const re = p.parte('retro', { en: [6.4, 0, 0] });
    re.cilindro({ radio: 0.05, radio2: 0.45, alto: 1.4, centro: true, gira: [0, 0, 90], emite: '#9fd8ff', fuerza: 3, tinta: false, sombra: false });
  }
  // llama y retro: visibles según las opciones (fuego, retro); desde alFotograma se pueden encender o apagar con
  // piezas.<id>.userData.partes.llama.visible = true/false (después de anima). Parpadean solas.
  p.anima((t, g) => {
    const P = g.userData.partes;
    P.llama.visible = !!o.fuego; P.llama.scale.set(1, 0.85 + 0.2 * Math.sin(t * 40), 1);
    if (P.retro) { P.retro.visible = !!o.retro; P.retro.scale.set(1, 0.85 + 0.2 * Math.sin(t * 37), 1); }
  });
  return p.fin();
});

registrar('espacio-tierra', {
  mundo: 'comun',
  desc: 'La Tierra vista desde la órbita: esfera azul con continentes verdes y nubes. El origen es su punto más alto.',
  op: { radio: 60, luna: false },
}, (o) => {
  const p = new Pieza('espacio-tierra', { tinta: 'suelo' });
  const R = o.radio;
  if (o.luna) { // la Luna: gris con cráteres
    p.esfera({ radio: R, en: [0, -R, 0], color: '#c9c6cf', lados: 64 });
    const cr = [[0.0, 0.08, 0.05], [0.12, -0.05, 0.04], [-0.1, -0.12, 0.06], [0.2, 0.15, 0.035], [-0.2, 0.1, 0.05], [0.05, -0.22, 0.045], [-0.3, -0.3, 0.07], [0.32, -0.25, 0.05]];
    for (const [a, b, s] of cr) {
      const x = Math.sin(a) * R, z = Math.sin(b) * R, y = Math.sqrt(Math.max(0, R * R - x * x - z * z)) - R;
      p.esfera({ radio: s * R, achata: 0.12, en: [x, y + 0.02, z], color: '#a6a2b0', lados: 24, funde: true });
    }
    return p.fin();
  }
  p.esfera({ radio: R, en: [0, -R, 0], color: '#2f7fe0', lados: 64 });
  const manchas = [[0.2, 0.1, 0.32, '#4faa3c'], [-0.35, 0.25, 0.25, '#6cbf45'], [0.5, -0.3, 0.22, '#d9b46a'], [-0.1, -0.45, 0.28, '#4faa3c'], [0.75, 0.35, 0.18, '#58b046'], [-0.7, -0.15, 0.2, '#6cbf45']];
  for (const [a, b, s, col] of manchas) {
    const x = Math.sin(a) * R, z = Math.sin(b) * R, y = Math.sqrt(Math.max(0, R * R - x * x - z * z)) - R;
    p.esfera({ radio: s * R, achata: 0.06, en: [x * 0.995, y, z * 0.995], color: col, lados: 28, funde: true });
  }
  const nubes = [[0.05, 0.3, 0.12], [-0.25, -0.1, 0.1], [0.4, 0.05, 0.09], [0.15, -0.25, 0.11], [-0.5, 0.4, 0.1], [0.6, -0.5, 0.08]];
  for (const [a, b, s] of nubes) {
    const x = Math.sin(a) * R, z = Math.sin(b) * R, y = Math.sqrt(Math.max(0, R * R - x * x - z * z)) - R;
    p.esfera({ radio: s * R, achata: 0.05, en: [x, y + 0.5, z], color: '#ffffff', lados: 20, funde: true });
  }
  return p.fin();
});

registrar('espacio-orbita', {
  mundo: 'comun',
  desc: 'Aro de órbita que brilla, tumbado en el plano XZ alrededor de `en` (radio en m).',
  op: { radio: 12, color: '#ffd23f', grosor: 0.12 },
}, (o) => {
  const p = new Pieza('espacio-orbita');
  const pts = []; for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; pts.push([Math.cos(a) * o.radio, 0, Math.sin(a) * o.radio]); }
  p.tubo({ puntos: pts, cerrado: true, radio: o.grosor, lados: 6, tramos: 160, emite: o.color, fuerza: 2, color: o.color, sombra: false, tinta: false });
  return p.fin();
});

const yEmbudo = (r) => 0.95 + 0.65 * (1 - 0.09 / r); // superficie interior: r=1.15 → 1.55 ; r=0.09 → 0.95
registrar('espacio-embudo', {
  mundo: 'comun',
  desc: 'Embudo de los deseos (2,4 m de ancho, borde a 1,6 m) sobre su pie, con una moneda dorada que baja en espiral cada vez más rápido.',
  op: { color: '#3d7fd9', borde: '#f2c230' },
}, (o) => {
  const p = new Pieza('espacio-embudo');
  p.cilindro({ radio: 0.35, radio2: 0.2, alto: 0.95, color: '#5b3a29', lados: 16 });
  const per = [[0.12, 0.9], [0.6, 1.25], [1.1, 1.45], [1.22, 1.58], [1.22, 1.62]];
  for (let k = 0; k <= 14; k++) { const r = 1.16 - (k / 14) * (1.16 - 0.09); per.push([r, yEmbudo(r)]); }
  p.torno({ perfil: per, lados: 40, color: o.color });
  p.torno({ perfil: [[1.21, 1.56], [1.25, 1.6], [1.21, 1.64]], lados: 40, color: o.borde, funde: true });
  // espiral pintada (rayas) en la superficie
  const esp = []; for (let k = 0; k <= 80; k++) { const r = 1.12 - (k / 80) * 1.0; const a = k * 0.32; esp.push([Math.cos(a) * r, yEmbudo(r) + 0.015, Math.sin(a) * r]); }
  p.tubo({ puntos: esp, radio: 0.018, lados: 5, color: '#ffffff', tinta: false, sombra: false });
  const m = p.parte('moneda', { en: [0, 0, 0] });
  m.cilindro({ radio: 0.13, alto: 0.03, centro: true, color: '#f6c32c', emite: '#f6c32c', fuerza: 0.6, lados: 20 });
  p.anima((t, g) => {
    const k = (t % 3.2) / 3.2;
    const r = 1.1 - 1.0 * Math.pow(k, 1.6);
    const a = 2.2 / r + t * 0; // ángulo: crece cada vez más deprisa al bajar
    const mo = g.userData.partes.moneda;
    mo.position.set(Math.cos(a) * r, yEmbudo(r) + 0.09, Math.sin(a) * r);
    mo.rotation.set(Math.PI / 2, 0, -a); mo.rotateX(-0.35);
  });
  return p.fin();
});
