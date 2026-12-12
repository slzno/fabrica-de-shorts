// Piezas del plató espacio (las escribe el constructor del plató espacio).
//   espacio_sol       el Sol: bola amarilla que emite con dos coronas naranjas translúcidas (en = su centro).
//   espacio_estrellas telón de estrellas que emite (un plano enorme que mira a +Z; en = su centro) + nebulosas.
//   espacio_sombra    cono de sombra de la Tierra: sale de `en` hacia +X, `largo` m, de `radio` a `radio2`. Translúcido.
//   espacio_polvo     estrellas cercanas en 3D (bolitas que emiten) repartidas en una caja, para que la cámara note el viaje.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

registrar('espacio_sol', {
  mundo: 'comun',
  desc: 'El Sol de dibujos (en = su centro, `radio` m): bola amarilla que emite con resplandor y dos coronas translúcidas.',
  op: { radio: 10, color: '#ffd23a', corona: '#ff8a1e' },
}, (o) => {
  const R = o.radio;
  const p = new Pieza('espacio_sol');
  p.esfera({ radio: R, lados: 40, color: o.color, emite: o.color, fuerza: 2.2, sombra: false, tinta: false });
  p.esfera({ radio: R * 1.12, lados: 40, color: o.corona, emite: o.corona, fuerza: 1.6, cristal: 0.45, sombra: false });
  p.esfera({ radio: R * 1.3, lados: 40, color: o.corona, emite: o.corona, fuerza: 1.4, cristal: 0.18, sombra: false });
  return p.fin();
});

const CIELO = texturaPropia('espacio-estrellas', 320, 1024, (g, w, h, r) => {
  g.fillStyle = '#060a22'; g.fillRect(0, 0, w, h);
  for (const [c, n] of [['rgba(120,60,190,0.16)', 4], ['rgba(40,90,200,0.14)', 4], ['rgba(200,70,140,0.08)', 2]]) {
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = r() * h, rad = w * (0.12 + r() * 0.2);
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
        gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      }
    }
  }
  for (let i = 0; i < 1400; i++) {
    const x = r() * w, y = r() * h, k = r();
    const rr = k > 0.97 ? 2.6 : k > 0.85 ? 1.7 : 1.0;
    const col = k > 0.93 ? (r() > 0.5 ? '#ffe9b0' : '#b8d4ff') : '#ffffff';
    g.globalAlpha = 0.45 + r() * 0.55; g.fillStyle = col;
    g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill();
    if (k > 0.985) { g.globalAlpha = 0.5; g.fillRect(x - 6, y - 0.6, 12, 1.2); g.fillRect(x - 0.6, y - 6, 1.2, 12); }
  }
  g.globalAlpha = 1;
}, 11);

registrar('espacio_estrellas', {
  mundo: 'comun',
  desc: 'Telón de estrellas y nebulosas que emite (plano de `ancho` × `alto` m que mira a +Z; en = su centro).',
  op: { ancho: 4000, alto: 4000, fuerza: 1.0 },
}, (o) => {
  const p = new Pieza('espacio_estrellas');
  p.plano({ tam: [o.ancho, o.alto], textura: CIELO, emite: true, fuerza: o.fuerza, tinta: false, sombra: false });
  return p.fin();
});

registrar('espacio_sombra', {
  mundo: 'comun',
  desc: 'Cono de sombra translúcido que sale de `en` hacia +X (`largo` m, de `radio` a `radio2`).',
  op: { largo: 30, radio: 4.9, radio2: 2.2, color: '#02040e', opacidad: 0.62 },
}, (o) => {
  const p = new Pieza('espacio_sombra');
  p.cilindro({ radio: o.radio, radio2: o.radio2, alto: o.largo, lados: 40, gira: [0, 0, -90], color: o.color, cristal: o.opacidad, sombra: false });
  p.cilindro({ radio: o.radio * 0.8, radio2: o.radio2 * 0.75, alto: o.largo * 0.95, lados: 40, gira: [0, 0, -90], color: o.color, cristal: o.opacidad * 0.6, sombra: false });
  return p.fin();
});

registrar('espacio_polvo', {
  mundo: 'comun',
  desc: 'Estrellas cercanas en 3D (bolitas que emiten) repartidas en la caja `zona` [x0, y0, z0, x1, y1, z1].',
  op: { n: 60, zona: [-80, -40, -90, 70, 50, -30], semilla: 3 },
}, (o) => {
  const p = new Pieza('espacio_polvo');
  let s = o.semilla * 9301 + 49297;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const [x0, y0, z0, x1, y1, z1] = o.zona;
  for (let i = 0; i < o.n; i++) {
    const c = r() > 0.8 ? '#ffe0a0' : r() > 0.6 ? '#a8c8ff' : '#ffffff';
    p.esfera({ radio: 0.12 + r() * 0.25, lados: 6, en: [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), z0 + r() * (z1 - z0)], color: c, emite: c, fuerza: 1.6, tinta: false, sombra: false });
  }
  return p.fin();
});
