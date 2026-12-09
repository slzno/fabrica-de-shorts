// Ropa tendida con pinzas (camisa, calzones a rayas y dos calcetines) colgada de la cuerda de barandilla DELANTERA del
// puente del aprendiz (puenteA). La cuerda baja con la curva del puente, así que cada prenda sigue su inclinación.
//
// `en` es el punto de la cuerda en x = `x` (en coordenadas del puente: su centro en x = 0); úsalo con `barandillaY(x)`:
//   ['barranco_ropa', { id: 'ropa', x: -12.3, en: [-12.3, barandillaY(-12.3), 5.65] }]
// partes: camisa, calzones, calcetin1, calcetin2 (pivote en su pinza, sobre la cuerda); se mecen solas un poco.
import { Pieza, registrar, tex } from '../motor/src/motor.js';
import { barandillaY } from './barranco-geo.js';

registrar('barranco_ropa', {
  mundo: 'comun',
  desc: 'Ropa tendida con pinzas sobre la barandilla de un puente colgante (camisa, calzones a rayas, dos calcetines). partes: camisa, calzones, calcetin1, calcetin2.',
  op: { x: -12.3, flecha: 8, largo: 30, barandilla: 1.0, mece: 1 },
}, (o) => {
  const p = new Pieza('barranco_ropa');
  const yB = (x) => barandillaY(x, o);
  const y0 = yB(o.x);
  const pinza = '#d9a066';
  // cada prenda: silueta con el borde de arriba en y = 0 (x a lo largo de la cuerda); se cuelga cizallándola con la cuerda
  const prendas = [
    { nom: 'camisa', x: -13.0, forma: [[-0.22, 0], [-0.08, 0], [0, -0.09], [0.08, 0], [0.22, 0], [0.43, -0.13], [0.35, -0.32], [0.24, -0.25], [0.24, -0.74], [-0.24, -0.74], [-0.24, -0.25], [-0.35, -0.32], [-0.43, -0.13]], color: '#7cc7ff', pinzas: [-0.18, 0.18] },
    { nom: 'calzones', x: -12.15, forma: [[-0.28, 0], [0.28, 0], [0.31, -0.56], [0.05, -0.56], [0, -0.3], [-0.05, -0.56], [-0.31, -0.56]], textura: tex.tela({ color: '#ffffff', color2: '#e23b3b', rayas: 3, metros: 0.6 }), pinzas: [-0.22, 0.22] },
    { nom: 'calcetin1', x: -11.62, forma: [[-0.07, 0], [0.07, 0], [0.07, -0.32], [0.18, -0.36], [0.18, -0.45], [-0.07, -0.45]], color: '#ffd23f', pinzas: [0] },
    { nom: 'calcetin2', x: -11.35, forma: [[-0.07, 0], [0.07, 0], [0.07, -0.34], [0.18, -0.38], [0.18, -0.47], [-0.07, -0.47]], color: '#3fae4a', pinzas: [0] },
  ];
  prendas.forEach((pr, i) => {
    const yp = yB(pr.x) - y0;
    const parte = p.parte(pr.nom, { en: [pr.x - o.x, yp, 0] });
    const baja = 0.03;   // la prenda empieza justo por debajo de la cuerda
    const forma = pr.forma.map(([x, y]) => [x, y - baja + (yB(pr.x + x) - yB(pr.x))]);
    parte.extrusion({ forma, fondo: 0.025, textura: pr.textura, color: pr.color });
    if (pr.nom === 'camisa') { // botones y bolsillo
      for (let b = 0; b < 3; b++) { const bx = 0.0, by = -0.2 - b * 0.16 + (yB(pr.x + bx) - yB(pr.x)); parte.esfera({ radio: 0.022, lados: 6, en: [bx, by, 0.018], color: '#2456c8' }); }
      const px = 0.12, py = -0.3 + (yB(pr.x + px) - yB(pr.x));
      parte.caja({ tam: [0.11, 0.1, 0.012], centro: true, en: [px, py, 0.016], color: '#5fb0f0' });
    }
    if (pr.nom.startsWith('calcetin')) { // la franja del puño
      const yf = -0.08 + (yB(pr.x) - yB(pr.x));
      parte.caja({ tam: [0.15, 0.05, 0.03], centro: true, en: [0, yf, 0], color: '#ffffff', funde: true });
    }
    for (const dx of pr.pinzas) {
      const yy = yB(pr.x + dx) - yB(pr.x);
      parte.caja({ tam: [0.035, 0.11, 0.075], centro: true, en: [dx, yy - 0.02, 0], color: pinza });
    }
  });
  p.anima((t, g) => {
    const ps = g.userData.partes;
    prendas.forEach((pr, i) => { const q = ps[pr.nom]; if (q) { q.rotation.x = o.mece * (0.12 * Math.sin(t * 2.3 + i * 1.3) + 0.05); } });
  });
  return p.fin();
});
