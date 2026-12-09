// Piezas propias del plató «mit» (despacho del Doctor Rendezvous).
import { Pieza, registrar, texturaPropia, tex } from '../motor/src/motor.js';

// Pizarra de tiza verde con «RENDEZVOUS», la Tierra (bola) y dos aros (órbitas) dibujados.
const texRdv = () => texturaPropia('mit-pizarra-rdv', null, [1024, 560], (g, w, h) => {
  g.fillStyle = '#24533f'; g.fillRect(0, 0, w, h);
  g.globalAlpha = 0.12; g.fillStyle = '#ffffff';
  for (let i = 0; i < 9; i++) g.fillRect(40 + i * 110, 30 + (i % 3) * 140, 120, 60);
  g.globalAlpha = 1;
  g.strokeStyle = '#f4f1e6'; g.fillStyle = '#f4f1e6'; g.lineCap = 'round';
  g.font = '900 104px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('RENDEZVOUS', w / 2, 92);
  const cx = w * 0.5, cy = h * 0.6;
  g.lineWidth = 9; g.strokeStyle = '#ffe27a';
  g.beginPath(); g.ellipse(cx, cy, 330, 140, 0, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#8fd8ff';
  g.beginPath(); g.ellipse(cx, cy, 220, 92, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#5fa8ff'; g.beginPath(); g.arc(cx, cy, 58, 0, Math.PI * 2); g.fill();
  g.lineWidth = 6; g.strokeStyle = '#f4f1e6'; g.stroke();
  // las dos naves (puntos) y la flecha
  g.fillStyle = '#ff7a6b'; g.beginPath(); g.arc(cx + 210, cy - 30, 16, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f4f1e6'; g.beginPath(); g.arc(cx - 300, cy - 58, 16, 0, Math.PI * 2); g.fill();
  g.lineWidth = 6; g.strokeStyle = '#f4f1e6';
  g.beginPath(); g.moveTo(cx + 250, cy - 70); g.quadraticCurveTo(cx + 120, cy - 200, cx - 250, cy - 140); g.stroke();
  g.beginPath(); g.moveTo(cx - 250, cy - 140); g.lineTo(cx - 215, cy - 168); g.moveTo(cx - 250, cy - 140); g.lineTo(cx - 212, cy - 118); g.stroke();
  g.font = '800 44px Nunito, sans-serif'; g.fillStyle = '#f4f1e6';
  g.fillText('v = √(GM/r)', w * 0.86, h * 0.92);
});

registrar('mit-pizarra', {
  mundo: 'comun', desc: 'Pizarra de tiza de pared (2,4 × 1,3 m) con RENDEZVOUS, una bola y dos aros. Trasera en z=0, origen en su borde inferior.',
  op: { ancho: 2.4, alto: 1.3, marco: '#9a6a3c' },
}, (o) => {
  const p = new Pieza('mit-pizarra');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.14, H + 0.14, 0.05], en: [0, -0.07, 0], textura: tex.madera({ color: o.marco }) });
  p.plano({ tam: [W, H], en: [0, H / 2, 0.052], textura: texRdv() });
  p.caja({ tam: [W * 0.8, 0.035, 0.1], en: [0, -0.07, 0.05], color: o.marco });
  p.caja({ tam: [0.11, 0.025, 0.025], en: [W * 0.15, -0.035, 0.07], color: '#ffffff' });
  p.caja({ tam: [0.14, 0.05, 0.06], en: [-W * 0.2, -0.035, 0.07], color: '#3a3d4a' });
  return p.fin();
});

// Torre de papel de la tesis: resmas y carpetas blancas apiladas, algo torcidas (alto total `alto`).
registrar('mit-tesis', {
  mundo: 'comun', desc: 'Torre de papel de la tesis (0,45 × 0,34 m de planta y 1,9 m de alto), resmas blancas torcidas con alguna carpeta.',
  op: { alto: 1.9, ancho: 0.45, fondo: 0.34 },
}, (o) => {
  const p = new Pieza('mit-tesis');
  const papel = '#f7f3e6';
  let y = 0, k = 0;
  while (y < o.alto - 0.01) {
    const h = Math.min(0.09 + ((k * 37) % 5) * 0.012, o.alto - y);
    const dx = Math.sin(k * 1.7) * 0.035, dz = Math.cos(k * 2.3) * 0.025, g = Math.sin(k * 0.9) * 7;
    const carpeta = k % 5 === 3;
    p.caja({ tam: [o.ancho + (carpeta ? 0.03 : 0), h, o.fondo + (carpeta ? 0.02 : 0)], en: [dx, y, dz], gira: [0, g, 0],
      ...(carpeta ? { color: k % 10 === 3 ? '#f2c230' : '#e9e2cf' } : { color: papel }), funde: k % 2 === 1 });
    if (k % 4 === 1) p.caja({ tam: [o.ancho * 0.9, 0.012, 0.03], en: [dx, y + h * 0.5, dz + o.fondo / 2], gira: [0, g, 0], color: '#d6453a', tinta: false });
    y += h; k++;
  }
  // hoja suelta asomando arriba
  p.caja({ tam: [0.3, 0.006, 0.22], en: [0.12, o.alto, 0.06], gira: [0, 25, 6], color: papel });
  return p.fin();
});

// Maqueta de cohete de sobremesa (0,6 m).
registrar('mit-cohete', {
  mundo: 'comun', desc: 'Maqueta de cohete blanco y rojo sobre peana (0,6 m).', op: { alto: 0.6 },
}, (o) => {
  const p = new Pieza('mit-cohete');
  const s = o.alto / 0.6;
  p.cilindro({ radio: 0.09 * s, alto: 0.03 * s, color: '#3a3d4a', lados: 16 });
  p.cilindro({ radio: 0.05 * s, alto: 0.38 * s, en: [0, 0.03 * s, 0], color: '#f4f1e6', lados: 14 });
  p.cilindro({ radio: 0.05 * s, radio2: 0, alto: 0.17 * s, en: [0, 0.41 * s, 0], color: '#e23b3b', lados: 14 });
  for (let i = 0; i < 3; i++) { const a = i * 2.094; p.caja({ tam: [0.012 * s, 0.1 * s, 0.07 * s], en: [Math.cos(a) * 0.07 * s, 0.03 * s, Math.sin(a) * 0.07 * s], gira: [0, -a * 57.3, 0], color: '#e23b3b' }); }
  return p.fin();
});
