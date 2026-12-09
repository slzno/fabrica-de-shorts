// Pancarta de fiesta de la plaza: tela alta de dos líneas entre dos mástiles con bola dorada, con una tira de
// banderines colgando debajo. Pensada para leerse en un plano medio vertical (más alta que ancha la letra).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('plaza_pancarta', {
  mundo: 'comun',
  desc: 'Pancarta de fiesta de dos líneas (ancho × altoTela) entre dos mástiles de `alto` m; la tela cuelga con su borde de arriba a `alto` − 0,15. Mira a +Z.',
  op: { texto: '¡UN SOLO\nPUENTE!', ancho: 3.2, altoTela: 1.5, alto: 4.7, fondo: '#fff1b8', colorTexto: '#d42a2a', borde: '#1f7a4a', mastil: '#7a4a28' },
}, (o) => {
  const p = new Pieza('plaza_pancarta');
  const W = o.ancho, H = o.alto, h = o.altoTela, yc = H - 0.15 - h / 2;
  for (const sx of [-1, 1]) {
    p.cilindro({ radio: 0.07, alto: H, lados: 10, en: [sx * (W / 2 + 0.12), 0, 0], color: o.mastil });
    p.esfera({ radio: 0.12, en: [sx * (W / 2 + 0.12), H + 0.1, 0], lados: 10, color: '#f6c32c' });
    p.cilindro({ radio: 0.16, alto: 0.12, lados: 10, en: [sx * (W / 2 + 0.12), 0, 0], color: '#5b3a29' });
  }
  // barra de arriba y la tela (con su ribete)
  p.cilindro({ radio: 0.04, alto: W + 0.24, lados: 8, centro: true, en: [0, H - 0.12, 0.02], gira: [0, 0, 90], color: o.mastil });
  p.caja({ tam: [W, h + 0.1, 0.03], en: [0, yc, 0], centro: true, color: o.borde });
  const t = tex.cartel({ texto: o.texto, color: o.colorTexto, fondo: o.fondo, borde: o.borde, ancho: 1024, alto: Math.round((1024 * h) / W), marco: 22 });
  p.plano({ en: [0, yc, 0.018], tam: [W - 0.08, h], textura: t, letrero: true, sombra: false, funde: true });
  p.plano({ en: [0, yc, -0.018], gira: [0, 180, 0], tam: [W - 0.08, h], textura: t, letrero: true, sombra: false, funde: true });
  // flecos de banderines bajo la tela
  const n = 9, cols = ['#e23b3b', '#f6c32c', '#2f8fd8', '#4faa3c'];
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + ((i + 0.5) * W) / n, w = (W / n) * 0.4;
    p.extrusion({ forma: [[-w, 0], [w, 0], [0, -w * 2.2]], fondo: 0.012, en: [x, yc - h / 2 - 0.04, 0.03], color: cols[i % cols.length] });
  }
  return p.fin();
});
