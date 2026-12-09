import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texMar() {
  return texturaPropia('radio_ojo_mar', null, [256, 256], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.save(); g.beginPath(); g.arc(128, 128, 124, 0, 7); g.clip();
    const c = g.createLinearGradient(0, 0, 0, 140); c.addColorStop(0, '#5fb6ff'); c.addColorStop(1, '#bfe6ff'); g.fillStyle = c; g.fillRect(0, 0, w, 140);
    const m = g.createLinearGradient(0, 140, 0, h); m.addColorStop(0, '#1c7fd6'); m.addColorStop(1, '#0b3f8f'); g.fillStyle = m; g.fillRect(0, 140, w, h);
    g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 9; i++) g.fillRect(20 + ((i * 71) % 200), 152 + i * 9, 30, 3);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(80, 70, 50, 14, -0.5, 0, 7); g.fill();
    g.restore();
  });
}

// Ojo de buey de latón con el mar azul al otro lado. Trasera en z = 0, origen en su centro.
registrar('radio_ojo', { mundo: 'actual', desc: 'Ojo de buey de latón (0,5 m) con mar y cielo pintados detrás del cristal. Trasera en z = 0, origen en el centro.', op: { radio: 0.25, color: '#d4a63a' } }, (o) => {
  const p = new Pieza('radio_ojo');
  const R = o.radio;
  p.cilindro({ radio: R * 1.3, alto: 0.04, lados: 28, en: [0, 0, 0.02], gira: [90, 0, 0], centro: true, color: o.color });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; p.esfera({ radio: 0.018, en: [Math.cos(a) * R * 1.17, Math.sin(a) * R * 1.17, 0.045], color: '#8a6a22', tinta: false }); }
  p.plano({ tam: [R * 2, R * 2], en: [0, 0, 0.043], textura: texMar(), emite: true, fuerza: 1.1, alfa: 0.5, funde: true });
  return p.fin();
});
