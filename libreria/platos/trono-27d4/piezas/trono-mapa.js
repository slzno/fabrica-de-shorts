// Mapa del norte helado para la pared del salón del trono: mar azul, costas, banquisa blanca arriba, ruta y cruz roja.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function pintarMapa(g, w, h, r) {
  // pergamino de borde
  g.fillStyle = '#f1dfb4'; g.fillRect(0, 0, w, h);
  const m = 34;
  // mar
  const mar = g.createLinearGradient(0, m, 0, h - m);
  mar.addColorStop(0, '#5fb6f0'); mar.addColorStop(1, '#1f6fd0');
  g.fillStyle = mar; g.fillRect(m, m, w - 2 * m, h - 2 * m);
  // olitas
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 4;
  for (let i = 0; i < 26; i++) {
    const x = m + r.entre(40, w - 2 * m - 60), y = r.entre(h * 0.45, h - m - 30);
    g.beginPath(); g.arc(x, y, 12, Math.PI * 1.1, Math.PI * 1.9); g.arc(x + 22, y, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  }
  // banquisa: zona blanca arriba con borde dentado
  g.fillStyle = '#f7fbff'; g.strokeStyle = '#1b2440'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(m, m);
  g.lineTo(m, h * 0.42);
  const pasos = 16;
  for (let i = 0; i <= pasos; i++) {
    const x = m + (w - 2 * m) * i / pasos;
    const y = h * (0.36 + 0.06 * Math.sin(i * 1.7)) + (i % 2 ? 22 : -10);
    g.lineTo(x, y);
  }
  g.lineTo(w - m, m); g.closePath(); g.fill(); g.stroke();
  // grietas y témpanos azul claro
  g.strokeStyle = '#8fc6f0'; g.lineWidth = 5;
  for (let i = 0; i < 9; i++) {
    const x = r.entre(m + 40, w - m - 40), y = r.entre(m + 30, h * 0.3);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + r.entre(-50, 50), y + r.entre(20, 50)); g.lineTo(x + r.entre(-60, 60), y + r.entre(50, 80)); g.stroke();
  }
  g.fillStyle = '#e3f2ff';
  for (let i = 0; i < 7; i++) {
    const x = r.entre(m + 60, w - m - 60), y = h * r.entre(0.47, 0.55);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 28, y - 8); g.lineTo(x + 40, y + 12); g.lineTo(x + 6, y + 18); g.closePath(); g.fill();
    g.strokeStyle = '#1b2440'; g.lineWidth = 3; g.stroke();
  }
  // copos (para leer «hielo» de un vistazo)
  g.strokeStyle = '#5aa6e6'; g.lineWidth = 5;
  for (const [x, y] of [[w * 0.22, h * 0.16], [w * 0.5, h * 0.12], [w * 0.78, h * 0.18]]) {
    for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * 30, y - Math.sin(a) * 30); g.lineTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); g.stroke(); }
  }
  // costas: tierra abajo a la izquierda y a la derecha
  const costa = (pts, color) => {
    g.fillStyle = color; g.strokeStyle = '#1b2440'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.closePath(); g.fill(); g.stroke();
  };
  costa([[m, h - m], [m, h * 0.62], [w * 0.1, h * 0.6], [w * 0.17, h * 0.68], [w * 0.15, h * 0.76], [w * 0.26, h * 0.82], [w * 0.3, h - m]], '#6cc24a');
  costa([[w - m, h - m], [w - m, h * 0.58], [w * 0.86, h * 0.62], [w * 0.8, h * 0.72], [w * 0.84, h * 0.8], [w * 0.72, h * 0.88], [w * 0.68, h - m]], '#e8b860');
  // montañitas y un castillo en la costa izquierda (el reino)
  g.fillStyle = '#c0392b'; g.fillRect(w * 0.08, h * 0.74, 44, 40); g.fillStyle = '#1b2440';
  g.beginPath(); g.moveTo(w * 0.08 - 6, h * 0.74); g.lineTo(w * 0.08 + 22, h * 0.74 - 30); g.lineTo(w * 0.08 + 50, h * 0.74); g.fill();
  // ruta de puntos rojos hasta la cruz en el hielo
  g.strokeStyle = '#e0242c'; g.lineWidth = 9; g.setLineDash([22, 18]);
  g.beginPath(); g.moveTo(w * 0.2, h * 0.8); g.bezierCurveTo(w * 0.42, h * 0.78, w * 0.36, h * 0.52, w * 0.56, h * 0.3); g.stroke();
  g.setLineDash([]);
  const cx = w * 0.6, cy = h * 0.24;
  g.lineWidth = 16; g.beginPath(); g.moveTo(cx - 32, cy - 32); g.lineTo(cx + 32, cy + 32); g.moveTo(cx + 32, cy - 32); g.lineTo(cx - 32, cy + 32); g.stroke();
  // barquito en el mar
  const bx = w * 0.46, by = h * 0.68;
  g.fillStyle = '#8a5a33'; g.strokeStyle = '#1b2440'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(bx - 40, by); g.lineTo(bx + 40, by); g.lineTo(bx + 28, by + 20); g.lineTo(bx - 28, by + 20); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(bx, by - 4); g.lineTo(bx, by - 58); g.lineTo(bx + 30, by - 10); g.closePath(); g.fill(); g.stroke();
  // rosa de los vientos
  const rx = w * 0.88, ry = h * 0.84;
  g.fillStyle = '#f2c230'; g.strokeStyle = '#1b2440'; g.lineWidth = 4;
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2;
    g.beginPath(); g.moveTo(rx + Math.cos(a) * 52, ry + Math.sin(a) * 52); g.lineTo(rx + Math.cos(a + 0.6) * 14, ry + Math.sin(a + 0.6) * 14);
    g.lineTo(rx + Math.cos(a - 0.6) * 14, ry + Math.sin(a - 0.6) * 14); g.closePath(); g.fill(); g.stroke();
  }
  g.fillStyle = '#1b2440'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('N', rx, ry - 60);
  // marco de pergamino quemado
  g.strokeStyle = '#8a5a33'; g.lineWidth = 10; g.strokeRect(m - 5, m - 5, w - 2 * m + 10, h - 2 * m + 10);
}

registrar('trono_mapa', {
  mundo: 'medieval',
  desc: 'Mapa grande del norte helado enmarcado para la pared (2,4 × 1,7 m): mar azul, costas, banquisa blanca arriba, ruta y cruz roja. Trasera en z=0, origen en su centro.',
  op: { ancho: 2.4, alto: 1.7, marco: '#d9a62a' },
}, (o) => {
  const p = new Pieza('trono_mapa');
  const W = o.ancho, H = o.alto, g = 0.1;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.07], en: [0, 0, 0.035], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 0.7, H + g * 0.7, 0.02], en: [0, 0, 0.08], centro: true, color: '#9a6a1c', funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.092], textura: texturaPropia('trono-mapa-norte', null, [1024, 726], pintarMapa, 7), funde: true });
  // remates dorados en las esquinas de arriba
  for (const s of [-1, 1]) p.esfera({ radio: 0.09, en: [s * (W / 2 + g), H / 2 + g, 0.06], color: o.marco });
  return p.fin();
});
