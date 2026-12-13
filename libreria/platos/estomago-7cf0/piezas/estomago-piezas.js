// Piezas del plató «estomago»: los pliegues de la pared, la zona inflamada, la capa de baba, el lago de ácido y
// los goterones de moco del techo. Todas con el prefijo estomago_.
import { Pieza, registrar } from '../motor/src/motor.js';

// azar determinista
const azar = (s) => { let x = (s * 9301 + 49297) % 233280; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };

registrar('estomago_pliegues', {
  mundo: 'comun',
  desc: 'Pliegues de la mucosa del estómago para cubrir una pared: `n` rodetes ondulados gordos a lo largo de X (ancho `ancho`), repartidos en `alto`. Espalda en z = 0, salen hacia +Z. Para el suelo, gira [-90,0,0].',
  op: { ancho: 8, alto: 5, n: 7, radio: 0.22, color: '#f0708a', color2: '#e05676', semilla: 1, onda: 0.25 },
}, (o) => {
  const p = new Pieza('estomago_pliegues', { tinta: 'edificio' });
  const r = azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const y0 = (i + 0.5) / o.n * o.alto, fase = r() * 6, rad = o.radio * (0.8 + r() * 0.5);
    const pts = [];
    for (let k = 0; k <= 16; k++) {
      const x = -o.ancho / 2 + (k / 16) * o.ancho;
      pts.push([x, y0 + Math.sin(fase + k * 0.9) * o.onda * o.alto / o.n * 1.4, rad * 0.55]);
    }
    p.tubo({ puntos: pts, radio: rad, lados: 10, tramos: 64, color: i % 2 ? o.color : o.color2, escala: [1, 1, 0.7] });
  }
  return p.fin();
});

registrar('estomago_inflamada', {
  mundo: 'comun',
  desc: 'Zona de pared inflamada: placa roja intensa, abultada, con manchas oscuras y llagas amarillentas (`ancho` × `alto`). Espalda en z = 0, mira a +Z; base en y = 0.',
  op: { ancho: 4, alto: 4.5, color: '#e3203f', mancha: '#9e0f2c', llaga: '#ffb347', semilla: 3 },
}, (o) => {
  const p = new Pieza('estomago_inflamada', { tinta: 'edificio' });
  const r = azar(o.semilla);
  p.esfera({ radio: 0.5, en: [0, o.alto / 2, 0], escala: [o.ancho, o.alto, 0.5], color: o.color });
  for (let i = 0; i < 14; i++) {
    const x = (r() - 0.5) * o.ancho * 0.8, y = o.alto * (0.12 + r() * 0.76);
    const rad = 0.12 + r() * 0.22;
    const zf = 0.25 * Math.sqrt(Math.max(0, 1 - (2 * x / o.ancho) ** 2 - ((y - o.alto / 2) / (o.alto / 2)) ** 2));
    p.esfera({ radio: rad, en: [x, y, zf - rad * 0.2], escala: [1, 0.8, 0.35], color: i % 4 === 0 ? o.llaga : o.mancha, funde: true });
  }
  return p.fin();
});

registrar('estomago_baba', {
  mundo: 'comun',
  desc: 'Capa de baba (moco) translúcida azul verdosa: losa abombada de `ancho` × `alto` × `grueso` pegada a una pared (espalda en z = 0, mira a +Z), con su lengua en el suelo y gotas que brillan.',
  op: { ancho: 4, alto: 4.2, grueso: 0.6, color: '#8fe8d8', opacidad: 0.42, semilla: 2 },
}, (o) => {
  const p = new Pieza('estomago_baba');
  const r = azar(o.semilla);
  p.esfera({ radio: 0.5, en: [0, o.alto / 2, 0], escala: [o.ancho, o.alto, o.grueso * 2], color: o.color, cristal: o.opacidad, tinta: false, sombra: false });
  // la lengua sobre el suelo
  p.esfera({ radio: 0.5, en: [0, 0.02, o.grueso * 0.6], escala: [o.ancho * 1.05, 0.35, 1.6], color: o.color, cristal: o.opacidad + 0.1, tinta: false, sombra: false });
  // gotas y brillos
  for (let i = 0; i < 9; i++) {
    const x = (r() - 0.5) * o.ancho * 0.8, y = 0.3 + r() * (o.alto - 0.6);
    p.esfera({ radio: 0.05 + r() * 0.05, en: [x, y, o.grueso * 0.95], color: '#e8fffb', emite: '#d8fff6', fuerza: 0.7, tinta: false, sombra: false });
  }
  return p.fin();
});

registrar('estomago_lago', {
  mundo: 'comun',
  desc: 'Lago de ácido del estómago: óvalo amarillo verdoso que brilla (`ancho` × `fondo`) con su orilla de carne y burbujas que suben y revientan solas (partes.burbujas). Pegado al suelo. `luz` añade un charco de luz verdosa.',
  op: { ancho: 4.4, fondo: 3, color: '#c8e83a', orilla: '#c7405e', luz: true, n: 16, semilla: 5 },
}, (o) => {
  const p = new Pieza('estomago_lago', { tinta: 'suelo' });
  p.torno({ perfil: [[0.5, 0], [0.53, 0.08], [0.5, 0.12], [0.46, 0.1]], lados: 28, escala: [o.ancho, 1, o.fondo], color: o.orilla });
  p.cilindro({ radio: 0.48, alto: 0.09, lados: 28, en: [0, 0, 0], escala: [o.ancho, 1, o.fondo], color: o.color, emite: o.color, fuerza: 0.9, sombra: false });
  p.cilindro({ radio: 0.5, alto: 0.004, lados: 16, en: [-o.ancho * 0.12, 0.092, -o.fondo * 0.12], escala: [o.ancho * 0.4, 1, o.fondo * 0.22], color: '#f4ffb0', emite: '#f4ffb0', fuerza: 1.1, sombra: false, tinta: false });
  const r = azar(o.semilla);
  const b = p.parte('burbujas', { en: [0, 0.09, 0] });
  const datos = [];
  for (let i = 0; i < o.n; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * 0.42;
    const x = Math.cos(a) * d * o.ancho, z = Math.sin(a) * d * o.fondo, rad = 0.05 + r() * 0.08;
    b.esfera({ radio: rad, en: [x, 0, z], color: '#e6ff7a', emite: '#dcff5a', fuerza: 0.6, tinta: i % 3 === 0 });
    datos.push({ fase: r(), vel: 0.6 + r() * 0.8 });
  }
  if (o.luz) p.luz({ en: [0, 0.8, 0], color: '#d8ff6a', fuerza: 1.6, alcance: 5 });
  p.anima((t, g) => {
    const bb = g.userData.partes.burbujas;
    if (!bb) return;
    bb.children.forEach((m, i) => {
      const d = datos[i % datos.length];
      const k = (t * d.vel + d.fase) % 1;
      const s = k < 0.85 ? 0.3 + k : (1 - k) * 7;
      m.scale.setScalar(Math.max(0.01, s));
      m.position.y = k * 0.06;
    });
  });
  return p.fin();
});

registrar('estomago_moco', {
  mundo: 'comun',
  desc: 'Goterón de moco que cuelga del techo (`largo` m hacia abajo desde y = 0 de la pieza: ponla en la altura del techo), translúcido y con la gota gorda abajo.',
  op: { largo: 0.9, color: '#ffb8c8', grosor: 0.07 },
}, (o) => {
  const p = new Pieza('estomago_moco');
  p.cilindro({ radio: o.grosor * 1.6, radio2: o.grosor * 0.6, alto: o.largo, en: [0, -o.largo, 0], color: o.color, cristal: 0.6, tinta: false, sombra: false });
  p.esfera({ radio: o.grosor * 1.4, en: [0, -o.largo, 0], color: o.color, cristal: 0.7, sombra: false });
  return p.fin();
});

registrar('estomago_esfinter', {
  mundo: 'comun',
  desc: 'La entrada de arriba del estómago (cardias): rodete de carne fruncido de 1,4 m con el agujero oscuro en medio. Se pone en el techo; mira hacia abajo.',
  op: { radio: 0.7, color: '#d9466a' },
}, (o) => {
  const p = new Pieza('estomago_esfinter');
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    p.esfera({ radio: o.radio * 0.42, en: [Math.cos(a) * o.radio * 0.75, 0, Math.sin(a) * o.radio * 0.75], escala: [1, 0.55, 1], color: o.color });
  }
  p.cilindro({ radio: o.radio * 0.45, alto: 0.02, en: [0, -0.05, 0], color: '#3a0a18', tinta: false });
  return p.fin();
});
