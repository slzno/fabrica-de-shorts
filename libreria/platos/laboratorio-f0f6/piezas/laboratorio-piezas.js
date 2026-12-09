// Piezas del plató «laboratorio»: monitor de constantes (pulso), cinta de correr y pie de constantes con cables.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const ecgTex = (semilla) => texturaPropia('laboratorio-ecg-' + semilla, null, [1024, 576], (g, w, h) => {
  g.fillStyle = '#06142c'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(80,255,170,0.10)'; g.lineWidth = 2;
  for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  // cabecera
  g.fillStyle = '#0d2a52'; g.fillRect(0, 0, w, 64);
  g.fillStyle = '#ffffff'; g.font = '900 40px sans-serif'; g.textBaseline = 'middle'; g.fillText('CONSTANTES', 24, 33);
  g.fillStyle = '#ff3b4f'; g.beginPath(); g.arc(w - 40, 32, 13, 0, 7); g.fill();
  // trazo del corazón (ancho)
  const traza = (y0, amp, col, lw, picos) => {
    g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
    const ancho = w - 300, paso = ancho / picos;
    g.moveTo(16, y0);
    for (let i = 0; i < picos; i++) {
      const x = 16 + i * paso;
      g.lineTo(x + paso * 0.30, y0); g.lineTo(x + paso * 0.36, y0 - amp * 0.12); g.lineTo(x + paso * 0.42, y0);
      g.lineTo(x + paso * 0.50, y0 + amp * 0.18); g.lineTo(x + paso * 0.56, y0 - amp); g.lineTo(x + paso * 0.62, y0 + amp * 0.35);
      g.lineTo(x + paso * 0.68, y0); g.lineTo(x + paso * 0.80, y0 - amp * 0.22); g.lineTo(x + paso * 0.90, y0); g.lineTo(x + paso, y0);
    }
    g.stroke();
  };
  traza(250, 150, '#3dff8a', 10, 4);
  // ondas secundarias (calor, agua)
  g.strokeStyle = '#ffb02e'; g.lineWidth = 7; g.beginPath();
  for (let x = 16; x < w - 284; x += 6) { const y = 410 - Math.sin(x / 70) * 22 - x * 0.04; x === 16 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  g.strokeStyle = '#4fc3ff'; g.lineWidth = 7; g.beginPath();
  for (let x = 16; x < w - 284; x += 6) { const y = 500 + Math.sin(x / 45) * 10 + x * 0.03; x === 16 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  // columna de lecturas
  const caja = (y, col, tit) => {
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(w - 268, y, 252, 150);
    g.fillStyle = col; g.fillRect(w - 268, y, 10, 150);
    g.font = '900 44px sans-serif'; g.fillText(tit, w - 244, y + 48);
    for (let i = 0; i < 3; i++) { g.fillRect(w - 244, y + 92 + i * 18, 60 + ((i * 53 + y) % 140), 9); }
  };
  caja(84, '#3dff8a', '♥ PULSO'); caja(250, '#ffb02e', 'CALOR'); caja(416, '#4fc3ff', 'AGUA');
  g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
}, semilla);

registrar('laboratorio_ecg', { mundo: 'actual', desc: 'Monitor de pared con el electrocardiograma (pulso), calor y agua; barra de barrido que corre sola (partes.barrido) y piloto que late (partes.latido). Espalda en z = 0, base en y = 0.', op: { ancho: 2.3, alto: 1.3, color: '#1c1e27', luz: true, colorLuz: '#7fe8ff', fuerza: 1.8, semilla: 1 } }, (o) => {
  const p = new Pieza('laboratorio_ecg');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W * 0.3, H * 0.4, 0.05], en: [0, H * 0.3, 0.025], color: '#3a3d4a' });
  p.caja({ tam: [W + 0.08, H + 0.08, 0.06], en: [0, -0.04, 0.08], color: o.color });
  p.plano({ tam: [W - 0.04, H - 0.04], en: [0, H / 2, 0.112], textura: ecgTex(o.semilla), emite: true, fuerza: 1.6 });
  const sw = p.parte('barrido', { en: [0, H / 2, 0.118] });
  sw.caja({ tam: [0.05, H * 0.62, 0.006], centro: true, en: [0, -H * 0.12, 0], emite: '#d9ffe9', fuerza: 2.2, tinta: false, sombra: false });
  const la = p.parte('latido', { en: [W / 2 - 0.13, H - 0.08, 0.118] });
  la.esfera({ radio: 0.04, emite: '#ff3b4f', fuerza: 2.4, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, H / 2, 1.2], color: o.colorLuz, fuerza: o.fuerza, alcance: 6 });
  const x0 = -W / 2 + 0.05, x1 = W / 2 - W * 0.3;
  p.anima((t, g) => {
    const pa = g.userData.partes;
    if (pa.barrido) pa.barrido.position.x = x0 + ((t * 0.45) % 1) * (x1 - x0);
    if (pa.latido) { const f = (t * 1.6) % 1; pa.latido.scale.setScalar(f < 0.15 ? 1.5 : 1); }
  });
  return p.fin();
});

registrar('laboratorio_cinta', { mundo: 'actual', desc: 'Cinta de correr de laboratorio (2 × 0,8 m a lo largo de Z, frente con consola hacia −Z), barandillas y consola que emite.', op: { color: '#e9ecf2', banda: '#2a2d38', acento: '#ff6b3d' } }, (o) => {
  const p = new Pieza('laboratorio_cinta');
  p.caja({ tam: [0.8, 0.16, 2.0], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.6, 0.02, 1.9], en: [0, 0.16, 0.02], color: o.banda, funde: true });
  for (const s of [-1, 1]) {
    p.tubo({ puntos: [[s * 0.38, 0.16, -0.85], [s * 0.38, 1.05, -0.95], [s * 0.38, 1.05, -0.3]], radio: 0.025, color: '#9aa3b2' });
    p.caja({ tam: [0.06, 0.1, 0.4], en: [s * 0.38, 0, 0.8], color: o.acento });
  }
  p.caja({ tam: [0.7, 0.32, 0.12], en: [0, 1.0, -0.98], gira: [-25, 0, 0], color: '#2e3140' });
  p.pantalla({ tam: [0.5, 0.2], en: [0, 1.18, -0.9], gira: [-25, 0, 0], tipo: 'grafica', acento: '#ffb02e', semilla: 3 });
  return p.fin();
});

registrar('laboratorio_soporte', { mundo: 'actual', desc: 'Pie con ruedas y monitor pequeño de constantes (1,7 m), con cables que caen hacia +X. Pantalla a +Z.', op: { acento: '#3dff8a' } }, (o) => {
  const p = new Pieza('laboratorio_soporte');
  for (let i = 0; i < 5; i++) { const a = i * 1.2566; p.caja({ tam: [0.32, 0.04, 0.05], en: [Math.cos(a) * 0.15, 0.06, Math.sin(a) * 0.15], gira: [0, -a * 57.3, 0], color: '#3a3d4a' }); p.esfera({ radio: 0.035, en: [Math.cos(a) * 0.3, 0.035, Math.sin(a) * 0.3], color: '#22242e' }); }
  p.cilindro({ radio: 0.025, alto: 1.3, en: [0, 0.08, 0], color: '#c9ced8' });
  p.caja({ tam: [0.5, 0.36, 0.14], en: [0, 1.32, 0], color: '#e9ecf2' });
  p.pantalla({ tam: [0.42, 0.28], en: [0, 1.5, 0.072], tipo: 'grafica', acento: o.acento, semilla: 8 });
  p.tubo({ puntos: [[0.2, 1.36, 0.05], [0.45, 1.0, 0.25], [0.55, 0.6, 0.35], [0.6, 0.4, 0.4]], radio: 0.012, color: '#f2c230', curva: true });
  p.tubo({ puntos: [[0.15, 1.36, 0.06], [0.35, 0.9, 0.3], [0.5, 0.75, 0.45]], radio: 0.012, color: '#e23b3b', curva: true });
  return p.fin();
});
