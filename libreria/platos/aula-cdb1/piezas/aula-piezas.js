// Piezas del plató «aula»: la pizarra de tiza de pared con «TROYA = MITO» y un globo terráqueo.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

function texTiza(texto, w, h) {
  return texturaPropia('aula-tiza-' + texto + w + 'x' + h, null, [w, h], (g, W, H, r) => {
    g.fillStyle = '#1d2b2a'; g.fillRect(0, 0, W, H);
    // borrones de tiza
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(230,240,235,${0.03 + r() * 0.05})`;
      g.beginPath(); g.ellipse(r() * W, r() * H, 40 + r() * 140, 12 + r() * 40, r() * 3, 0, 7); g.fill();
    }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    // el texto grande
    let tam = Math.floor(H * 0.42);
    g.font = `900 ${tam}px Nunito, sans-serif`;
    while (g.measureText(texto).width > W * 0.86 && tam > 20) { tam -= 4; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillText(texto, W / 2 + 4, H * 0.46 + 5);
    g.fillStyle = '#fbfbf2'; g.fillText(texto, W / 2, H * 0.46);
    // subrayado doble y garabatos
    g.strokeStyle = '#ffe36b'; g.lineWidth = 10; g.lineCap = 'round';
    for (const yy of [0.74, 0.8]) { g.beginPath(); g.moveTo(W * 0.14, H * yy); g.quadraticCurveTo(W * 0.5, H * (yy + 0.03), W * 0.86, H * (yy - 0.01)); g.stroke(); }
    g.strokeStyle = 'rgba(250,250,240,0.7)'; g.lineWidth = 5;
    g.font = `700 ${Math.floor(H * 0.09)}px Nunito, sans-serif`; g.fillStyle = 'rgba(250,250,240,0.75)';
    g.fillText('Homero: poesía', W * 0.2, H * 0.1); g.fillText('¡no historia!', W * 0.8, H * 0.1);
    g.fillText('1868', W * 0.08, H * 0.9);
    g.beginPath(); g.arc(W * 0.93, H * 0.88, H * 0.06, 0, 7); g.stroke();
  });
}

registrar('aula_pizarra', { mundo: 'comun', desc: 'Pizarra de tiza de pared (4,2 × 1,5 m) con marco de madera, repisa con tizas y borrador y un texto grande en tiza. Espalda en z = 0, origen en su borde inferior. Mira a +Z.', op: { ancho: 4.2, alto: 1.5, texto: 'TROYA = MITO', marco: '#7a4a28' } }, (o) => {
  const p = new Pieza('aula_pizarra');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.2, H + 0.2, 0.05], en: [0, -0.1, 0], textura: tex.madera({ color: o.marco }) });
  p.plano({ tam: [W, H], en: [0, H / 2, 0.055], textura: texTiza(o.texto, 1536, Math.round(1536 * H / W)), letrero: true, sombra: false });
  p.caja({ tam: [W + 0.1, 0.05, 0.12], en: [0, -0.12, 0.08], textura: tex.madera({ color: o.marco }) });
  p.caja({ tam: [0.22, 0.05, 0.07], en: [W * 0.3, -0.07, 0.09], color: '#f2e6c8' });
  p.caja({ tam: [0.1, 0.025, 0.025], en: [W * 0.18, -0.07, 0.1], color: '#ffffff' });
  p.caja({ tam: [0.1, 0.025, 0.025], en: [-W * 0.25, -0.07, 0.1], color: '#ffe36b' });
  return p.fin();
});

registrar('aula_globo', { mundo: 'comun', desc: 'Globo terráqueo de mesa (0,6 m) con pie dorado y meridiano.', op: { radio: 0.2, mar: '#3b8fd8', tierra: '#6fbf4a' } }, (o) => {
  const p = new Pieza('aula_globo');
  p.cilindro({ radio: 0.12, alto: 0.04, color: '#c9962f' });
  p.cilindro({ radio: 0.025, alto: 0.18, en: [0, 0.04, 0], color: '#c9962f' });
  const g = p.parte('bola', { en: [0, 0.22 + o.radio, 0], gira: [0, 0, 23] });
  g.esfera({ radio: o.radio, color: o.mar });
  g.esfera({ radio: o.radio * 0.5, en: [o.radio * 0.62, o.radio * 0.35, o.radio * 0.4], achata: 0.35, color: o.tierra, funde: true });
  g.esfera({ radio: o.radio * 0.45, en: [-o.radio * 0.3, -o.radio * 0.3, o.radio * 0.75], achata: 0.35, color: o.tierra, funde: true });
  g.tubo({ puntos: Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI; return [Math.cos(a) * (o.radio + 0.03), Math.sin(a) * (o.radio + 0.03), 0]; }), radio: 0.012, lados: 5, color: '#c9962f' });
  return p.fin();
});
