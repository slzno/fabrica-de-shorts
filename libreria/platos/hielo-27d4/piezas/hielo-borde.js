// El borde cortado de un agujero en el hielo, para medir su GROSOR (planos 11 y 12 del plató «hielo»).
//   ['hielo_borde', { en: 'borde', id: 'borde', grosor: 0.2 }]
//
// CÓMO SE ANIMA: el grosor es la escala Y de la PARED, no de la pieza entera.
//   piezas.borde.userData.partes.pared.scale.y = 2.0     // metros: 0,2 = un palmo (reposo), 2,0 = más alto que el chico
// La pared mide 1 m a escala 1 y tiene su pivote en la base (y = 0), así que escala hacia arriba sin despegarse. El agua,
// el labio roto y los témpanos van fuera de la pared y no se deforman. (No escales la pieza entera: aplastaría el agua.)
//
// Disposición (origen = marca `borde`): la pared es un bloque de hielo de 6 × 3 m cuya cara cortada mira a +Z (a la
// cámara) en z = 0, de x = −3,2 a +2,8. Al pie de la cara, a la izquierda (x de −3,2 a +0,3), el agua oscura del agujero
// hasta z = +2,4; a la derecha (x > +0,5) el hielo firme donde se arrodilla el chico (marca `chico_borde` = [+1, 0, +1]).
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';
import { poligono, texturaHielo } from './hielo-bloques.js';

// la cara cortada: capas de hielo (blanco arriba, azul cada vez más hondo abajo), burbujas y grietas finas.
// Se repite cada 2 m de ancho y 1 m de alto: con la pared a escala 1 m, una capa entera de arriba abajo.
const caraHielo = () => texturaPropia('hielo-borde-cara', [2, 1], [512, 256], (g, w, h, r) => {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#f6fbff'); grad.addColorStop(0.14, '#e4f1fe'); grad.addColorStop(0.45, '#aed6f7'); grad.addColorStop(1, '#5a9de0');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  // capas horizontales onduladas
  for (let i = 0; i < 7; i++) {
    const y0 = h * (0.12 + i * 0.125) + r.entre(-6, 6);
    g.strokeStyle = `rgba(${i < 2 ? '255,255,255' : '214,236,255'},${0.55 - i * 0.04})`; g.lineWidth = r.entre(3, 8);
    g.beginPath();
    for (let x = 0; x <= w; x += 16) g.lineTo(x, y0 + Math.sin((x / w) * Math.PI * 2 * (1 + (i % 3)) + i) * 4);
    g.stroke();
  }
  // burbujas atrapadas
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${r.entre(0.35, 0.8)})`; g.beginPath(); g.arc(r() * w, h * r.entre(0.2, 0.95), r.entre(1.5, 4), 0, 7); g.fill(); }
  // grietas finas verticales
  g.strokeStyle = 'rgba(40,90,170,0.45)'; g.lineWidth = 2;
  for (let i = 0; i < 6; i++) { let x = r() * w, y = h * r.entre(0, 0.4); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += r.entre(-14, 14); y += r.entre(14, 40); g.lineTo(x, y); } g.stroke(); }
}, 7);

registrar('hielo_borde', {
  mundo: 'comun',
  desc: 'Borde cortado de un agujero en el hielo: bloque de hielo (6 × 3 m) con la cara de capas azules y blancas a +Z y el agua oscura del agujero a su pie (a la izquierda). partes.pared.scale.y = grosor en metros (0,2 un palmo; 2 más alto que una persona).',
  op: { grosor: 0.2, ancho: 6, fondo: 3, agua: '#123f78', semilla: 3 },
}, (o) => {
  const p = new Pieza('hielo_borde');
  const r = util.azar(o.semilla * 4.7 + 9);
  const x0 = -3.2, x1 = x0 + o.ancho;
  // PARED (1 m de alto a escala 1): silueta frontal con el canto de arriba algo roto y los lados irregulares
  const pared = p.parte('pared', { en: [0, 0, 0] });
  const frente = [[x0, 0], [x1, 0], [x1 + 0.12, 0.35], [x1 - 0.1, 0.7], [x1 + 0.05, 1]];
  for (let i = 1; i < 12; i++) frente.push([x1 - (o.ancho * i) / 12 + r.entre(-0.1, 0.1), 1 + r.entre(-0.06, 0.03)]);
  frente.push([x0, 0.98], [x0 - 0.1, 0.6], [x0 + 0.08, 0.3]);
  pared.extrusion({ forma: frente, fondo: o.fondo, en: [0, 0, -o.fondo / 2], textura: caraHielo() });
  // nieve encima (fina: a escala 0,2 apenas 1 cm; a 2 m, 10 cm)
  pared.extrusion({ forma: [[x0 + 0.05, 0], [x1 - 0.05, 0], [x1 - 0.15, 0.04], [x0 + 0.2, 0.05]], fondo: o.fondo - 0.1, en: [0, 0.995, -o.fondo / 2 - 0.02], textura: texturaHielo(), tinte: '#f6faff', funde: true });

  // AGUA del agujero al pie de la cara, a la izquierda (no se escala)
  const pts = [[x0 - 0.2, 0.02], [0.3, 0.02], [0.55, 0.7], [0.25, 1.5], [-0.4, 2.2], [-1.4, 2.45], [-2.5, 2.3], [x0 - 0.3, 1.6], [x0 - 0.5, 0.8]];
  p.extrusion({ forma: pts.map(([x, z]) => [x, -z]), fondo: 0.02, en: [0, 0.012, 0], gira: [-90, 0, 0], textura: tex.agua({ color: o.agua, metros: 3 }), sombra: false });
  // labio roto alrededor del agua (por fuera de la pared) y témpanos dentro
  for (const [x, z] of [[0.45, 0.9], [0.4, 1.6], [-0.2, 2.3], [-1.0, 2.55], [-2.0, 2.5], [-2.9, 2.0], [x0 - 0.45, 1.2], [x0 - 0.5, 0.4]]) {
    p.extrusion({ forma: poligono(r, 6, r.entre(0.3, 0.45)), fondo: r.entre(0.08, 0.14), en: [x, 0.02, z], gira: [-90 + r.entre(-7, 7), r() * 360, 0], color: r.elige(['#f3f9ff', '#d3e8fc']), plana: true });
  }
  for (const [x, z, t] of [[-1.2, 1.0, 0.4], [-2.4, 1.5, 0.3], [-0.4, 1.7, 0.25]]) {
    p.extrusion({ forma: poligono(r, 6, t), fondo: 0.12, en: [x, 0.03, z], gira: [-90, r() * 360, 0], color: '#e8f3ff', plana: true });
  }
  // dos trozos cortados, apoyados en el hielo firme detrás del agua (escala: un bloque serrado de 0,6 m)
  p.caja({ tam: [0.7, 0.35, 0.5], en: [x1 + 0.7, 0, 0.6], gira: [0, 24, 0], textura: caraHielo() });
  p.caja({ tam: [0.6, 0.3, 0.45], en: [x1 + 0.95, 0.35, 0.55], gira: [0, -10, 6], textura: caraHielo() });
  const g = p.fin();
  g.userData.partes.pared.scale.y = o.grosor;
  return g;
});
