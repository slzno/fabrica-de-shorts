import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texSonar(c) {
  return texturaPropia(`radio_sonar:${c}`, null, [256, 256], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const gr = g.createRadialGradient(128, 128, 10, 128, 128, 124); gr.addColorStop(0, '#2fbf6a'); gr.addColorStop(1, '#0a5a2c');
    g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
    g.strokeStyle = '#d8ffe4'; g.lineWidth = 4; g.globalAlpha = 0.85;
    for (const r of [40, 80, 118]) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke(); }
    g.beginPath(); g.moveTo(8, 128); g.lineTo(248, 128); g.moveTo(128, 8); g.lineTo(128, 248); g.stroke();
    g.globalAlpha = 1; g.fillStyle = c; g.beginPath(); g.arc(170, 92, 7, 0, 7); g.fill();
  });
}

// Consola de sonar de pared con pantalla circular verde y un barrido que gira (partes.barrido). Espalda en z = 0, base en y = 0.
registrar('radio_sonar', { mundo: 'actual', desc: 'Consola de sonar de 0,7 × 0,9 m con pantalla redonda verde y barrido que gira (partes.barrido). Espalda en z = 0.', op: { color: '#4d5a52', acento: '#6dff9c', luz: true, gira: 1.2 } }, (o) => {
  const p = new Pieza('radio_sonar');
  p.caja({ tam: [0.7, 0.9, 0.32], en: [0, 0, 0.16], color: o.color });
  p.caja({ tam: [0.74, 0.06, 0.36], en: [0, 0.9, 0.18], color: '#2f3530' });
  p.cilindro({ radio: 0.27, alto: 0.06, lados: 28, en: [0, 0.56, 0.33], gira: [90, 0, 0], color: '#20241f' });
  p.plano({ tam: [0.46, 0.46], en: [0, 0.56, 0.42], textura: texSonar(o.acento), emite: true, fuerza: 2.2, alfa: 0.5, funde: true });
  const b = p.parte('barrido', { en: [0, 0.56, 0.425] });
  b.caja({ tam: [0.22, 0.012, 0.004], en: [0.11, 0, 0], centro: true, emite: o.acento, fuerza: 2.4, tinta: false, sombra: false });
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.035, alto: 0.04, lados: 10, en: [-0.24 + i * 0.16, 0.14, 0.33], gira: [90, 0, 0], color: i === 3 ? '#d93a2b' : '#d8d2bf' });
  p.caja({ tam: [0.5, 0.06, 0.01], en: [0, 0.22, 0.325], emite: '#ffb347', fuerza: 1.2, tinta: false });
  if (o.luz) p.luz({ en: [0, 0.56, 0.9], color: '#7dffb0', fuerza: 1.2, alcance: 3 });
  p.anima((t, g) => { const r = g.userData.partes.barrido; if (r) r.rotation.z = -t * o.gira; });
  return p.fin();
});
