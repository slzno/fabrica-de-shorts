// Piezas propias del plató «control» (sala de control de Houston, 1965). Nombres con el prefijo «control-».
//   control-orbita       pantalla grande de pared con la Tierra, un aro de órbita y dos puntos (espalda en z = 0, base en y = 0).
//   control-combustible  panel de pared «FUEL 58%» con barra de nivel: partes.nivel (scale.x 1 = 58 %; pivote a la izquierda).
//   control-consola      consola de 1965 (1,8 m, pupitre inclinado con dos pantallitas y un botón rojo grande: partes.boton).
import { Pieza, registrar, tex, texturaPropia } from '../motor/src/motor.js';

const texOrbita = () => texturaPropia('control-orbita-v1', null, [768, 400], (g, w, h) => {
  g.fillStyle = '#06143a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(92,242,194,0.18)'; g.lineWidth = 2;
  for (let x = 0; x <= w; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const cx = w / 2, cy = h / 2 + 14;
  // aro de órbita
  g.strokeStyle = '#5cf2c2'; g.lineWidth = 7; g.setLineDash([22, 12]);
  g.beginPath(); g.ellipse(cx, cy, 300, 140, -0.12, 0, 7); g.stroke(); g.setLineDash([]);
  // la Tierra
  g.fillStyle = '#2f7fe0'; g.beginPath(); g.arc(cx, cy, 78, 0, 7); g.fill();
  g.fillStyle = '#4fc25a';
  g.beginPath(); g.ellipse(cx - 24, cy - 18, 30, 20, 0.5, 0, 7); g.fill();
  g.beginPath(); g.ellipse(cx + 30, cy + 24, 22, 30, -0.3, 0, 7); g.fill();
  g.strokeStyle = '#bfe4ff'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 78, 0, 7); g.stroke();
  // dos puntos sobre el aro
  const punto = (a, col) => { const x = cx + Math.cos(a) * 300 * Math.cos(-0.12) - Math.sin(a) * 140 * Math.sin(-0.12); const y = cy + Math.cos(a) * 300 * Math.sin(-0.12) + Math.sin(a) * 140 * Math.cos(-0.12);
    g.fillStyle = col; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.stroke(); };
  punto(-2.2, '#ffd23f'); punto(-1.2, '#ff5d6c');
  g.fillStyle = '#ffffff'; g.font = '900 46px Nunito, sans-serif'; g.textBaseline = 'top'; g.fillText('ORBIT', 26, 18);
  g.fillStyle = '#ffd23f'; g.font = '900 30px Nunito, sans-serif'; g.fillText('GT-4', w - 120, 24);
});

registrar('control-orbita', { mundo: 'comun', desc: 'Pantalla grande de pared con la Tierra, un aro de órbita y dos puntos. Espalda en z = 0, base en y = 0.', op: { ancho: 4.4, alto: 2.3, luz: true, colorLuz: '#7fc8ff', fuerza: 2.2 } }, (o) => {
  const p = new Pieza('control-orbita');
  p.caja({ tam: [o.ancho + 0.24, o.alto + 0.24, 0.12], en: [0, -0.12, 0.0], color: '#1c1e27' });
  p.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0.125], textura: texOrbita(), emite: true, fuerza: 1.7 });
  if (o.luz) p.luz({ en: [0, o.alto / 2, 1.6], color: o.colorLuz, fuerza: o.fuerza, alcance: 8 });
  return p.fin();
});

registrar('control-combustible', { mundo: 'comun', desc: 'Panel de pared «FUEL 58%» con barra de nivel (partes.nivel, scale.x = fracción de 58 %). Espalda en z = 0, base en y = 0.', op: { ancho: 1.6, alto: 2.0, texto: 'FUEL 58%', luz: true } }, (o) => {
  const p = new Pieza('control-combustible');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.2, H + 0.2, 0.12], en: [0, -0.1, 0], color: '#1c1e27' });
  const [l1, l2] = String(o.texto).split(' ');
  p.pantalla({ tam: [W - 0.06, H * 0.3], en: [0, H * 0.82, 0.125], tipo: 'texto', texto: l1, acento: '#ffb000', fondo: '#1a0d08', fuerza: 1.8 });
  p.pantalla({ tam: [W - 0.06, H * 0.36], en: [0, H * 0.48, 0.125], tipo: 'texto', texto: l2 || '', acento: '#ffd23f', fondo: '#1a0d08', fuerza: 1.9 });
  // barra: fondo y nivel
  const bw = W - 0.3, bh = H * 0.14, by = H * 0.2;
  p.caja({ tam: [bw + 0.08, bh + 0.08, 0.02], en: [0, by - bh / 2 - 0.04, 0.12], color: '#3a3d4a', funde: true });
  const lleno = bw * 0.58;
  const n = p.parte('nivel', { en: [-bw / 2, by, 0.135] });
  n.caja({ tam: [lleno, bh, 0.02], en: [lleno / 2, -bh / 2, 0], emite: '#ff8a1f', fuerza: 2.2, funde: true, sombra: false });
  for (let k = 1; k < 10; k++) p.caja({ tam: [0.015, bh, 0.01], en: [-bw / 2 + (bw * k) / 10, by - bh / 2, 0.15], color: '#0d0a12', tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, H / 2, 1.4], color: '#ffb35c', fuerza: 1.8, alcance: 6 });
  return p.fin();
});

registrar('control-consola', { mundo: 'comun', desc: 'Consola de control de 1965 (1,8 × 0,9 m, 1,3 de alto) con pupitre inclinado, dos pantallitas, pilotos y un botón rojo grande (partes.boton). Mira a +Z.', op: { ancho: 1.8, color: '#b9c1c9', luz: true } }, (o) => {
  const p = new Pieza('control-consola');
  const W = o.ancho;
  p.caja({ tam: [W, 0.78, 0.9], en: [0, 0, 0], color: o.color });                          // cuerpo
  p.caja({ tam: [W + 0.04, 0.06, 0.3], en: [0, 0.78, 0.35], color: '#3a3d4a' });           // repisa
  p.caja({ tam: [W, 0.55, 0.35], en: [0, 0.78, -0.27], color: o.color });                  // lomo
  const pu = p.parte('pupitre', { en: [0, 1.06, -0.12], gira: [-32, 0, 0] });
  pu.caja({ tam: [W - 0.08, 0.56, 0.04], centro: true, en: [0, 0, 0], color: '#5d6578' });
  pu.pantalla({ tam: [0.42, 0.3], en: [-0.48, 0.04, 0.025], tipo: 'grafica', acento: '#7dff6a', fondo: '#082010', semilla: 3 });
  pu.pantalla({ tam: [0.42, 0.3], en: [0.08, 0.04, 0.025], tipo: 'tabla', acento: '#5cf2c2', fondo: '#06143a', semilla: 9 });
  const cols = ['#ff5d6c', '#ffd23f', '#7dff6a', '#4db8ff'];
  for (let i = 0; i < 8; i++) pu.caja({ tam: [0.05, 0.04, 0.02], centro: true, en: [-0.68 + i * 0.12, -0.21, 0.03], emite: cols[i % 4], fuerza: 2.4, funde: true, sombra: false });
  const b = p.parte('boton', { en: [0.62, 0.82, 0.32] });
  b.cilindro({ radio: 0.11, alto: 0.03, color: '#2b2f3c' });
  b.cilindro({ radio: 0.08, alto: 0.07, en: [0, 0.03, 0], emite: '#ff2d3b', fuerza: 2.0 });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.28, 0.03, 0.08], en: [-0.7 + i * 0.32, 0.78, 0.36], color: ['#f2c230', '#f6f3ea', '#4db8ff', '#f6f3ea'][i] });
  p.caja({ tam: [W - 0.2, 0.36, 0.01], en: [0, 0.22, 0.455], color: '#8d96a3' });          // panel frontal
  if (o.luz) p.luz({ en: [0, 1.4, 0.6], color: '#9fd0ff', fuerza: 1.3, alcance: 3.5 });
  return p.fin();
});
