// Piezas nuevas del vídeo (las escribe el director): el vaso de caldo con bacterias (el objeto del chiste),
// la bacteria en espiral (H. pylori, con flagelos y cara) y el endoscopio. Compartidas por varios platós:
// cada plató solo hace `import '../piezas/bacteria.js'` y NO las registra otra vez.
import { Pieza, registrar } from '../motor/src/motor.js';

// Puntos de una hélice a lo largo de X (el sacacorchos), centrada en el origen.
const helice = (largo, radio, vueltas, n = 40, fase = 0) => {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const k = i / n, a = fase + k * vueltas * Math.PI * 2;
    pts.push([(k - 0.5) * largo, Math.sin(a) * radio, Math.cos(a) * radio]);
  }
  return pts;
};

registrar('bacteria', {
  mundo: 'comun',
  desc: 'Bacteria en espiral (sacacorchos, H. pylori) de dibujos, verde lima, con 4 flagelos en la cola que se mueven solos y una carita (ojos y sonrisa pícara) que mira a +Z. Largo 0,6 m por defecto (usa `escala`); el centro de la hélice queda a `altura`. `burbuja: true` la mete en una esfera azul translúcida (su nube de amoniaco). partes.cuerpo se retuerce solo.',
  op: { largo: 0.6, radio: 0.07, grosor: 0.045, vueltas: 2.5, color: '#9be22d', flagelo: '#5fae1c', altura: 0.15, burbuja: false, colorBurbuja: '#7fd8ff', cara: true, semilla: 1 },
}, (o) => {
  const p = new Pieza('bacteria');
  const L = o.largo, fase = o.semilla * 1.7;
  const cuerpo = p.parte('cuerpo', { en: [0, o.altura, 0] });
  cuerpo.tubo({ puntos: helice(L, o.radio, o.vueltas, 48, fase), radio: o.grosor, lados: 10, tramos: 90, color: o.color });
  // flagelos: salen de la cola (−X)
  const cola = p.parte('cola', { en: [-L / 2 - 0.01, o.altura, 0] });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const dy = Math.sin(a) * 0.05, dz = Math.cos(a) * 0.05;
    cola.tubo({ puntos: [[0, 0, 0], [-0.08, dy * 1.5 + 0.02, dz], [-0.16, dy * 0.5 - 0.02, dz * 1.4], [-0.25, dy * 2, dz]], radio: 0.011, lados: 5, color: o.flagelo });
  }
  // cara en la cabeza (+X): una bola un poco más gorda con ojos
  const cab = p.parte('cabeza', { en: [L / 2, o.altura, 0] });
  cab.esfera({ radio: o.grosor * 1.9, color: o.color });
  if (o.cara) {
    const r = o.grosor * 1.9;
    cab.esfera({ radio: r * 0.32, en: [-r * 0.28, r * 0.25, r * 0.86], color: '#ffffff', funde: true });
    cab.esfera({ radio: r * 0.32, en: [r * 0.28, r * 0.25, r * 0.86], color: '#ffffff', funde: true });
    cab.esfera({ radio: r * 0.16, en: [-r * 0.22, r * 0.22, r * 1.12], color: '#1a1222', funde: true, tinta: false });
    cab.esfera({ radio: r * 0.16, en: [r * 0.34, r * 0.22, r * 1.12], color: '#1a1222', funde: true, tinta: false });
    cab.tubo({ puntos: [[-r * 0.35, -r * 0.28, r * 0.92], [0, -r * 0.45, r * 0.98], [r * 0.4, -r * 0.22, r * 0.92]], radio: r * 0.07, lados: 5, color: '#1a1222', tinta: false });
  }
  if (o.burbuja) {
    p.esfera({ radio: L * 0.85, en: [0, o.altura, 0], color: o.colorBurbuja, cristal: 0.28, tinta: false, sombra: false });
    p.esfera({ radio: L * 0.06, en: [-L * 0.4, o.altura + L * 0.5, L * 0.6], color: '#ffffff', emite: '#ffffff', fuerza: 0.6, tinta: false, sombra: false });
  }
  const s = o.semilla;
  p.anima((t, g) => {
    const pa = g.userData.partes;
    const w = t * 3 + s;
    if (pa.cuerpo) { pa.cuerpo.rotation.x = w * 1.6; pa.cuerpo.scale.x = 1 + Math.sin(w * 2) * 0.06; }
    if (pa.cola) pa.cola.rotation.x = w * 4;
    if (pa.cabeza) pa.cabeza.position.y = o.altura + Math.sin(w * 2) * 0.012;
  });
  return p.fin();
});

registrar('vaso_caldo', {
  mundo: 'comun',
  desc: 'El vaso de caldo con bacterias vivas (el objeto del chiste): vaso de cristal de 0,24 m lleno de caldo verde brillante con burbujas y 3 bacterias en espiral que se retuercen dentro. `medalla: true` le cuelga una medalla de oro con cinta roja delante (+Z). `lleno` (0..1) baja el nivel del caldo (0 = vacío). Mira a +Z; apoya en y = 0.',
  op: { alto: 0.24, radio: 0.08, caldo: '#7be04a', lleno: 0.85, medalla: false, luz: false },
}, (o) => {
  const p = new Pieza('vaso_caldo');
  const H = o.alto, R = o.radio;
  // el vaso: base gruesa y pared translúcida
  p.cilindro({ radio: R * 0.92, radio2: R * 0.95, alto: H * 0.08, color: '#d8f2ff' });
  p.cilindro({ radio: R * 0.92, radio2: R, alto: H, abierto: true, color: '#e8f6ff', cristal: 0.33, lados: 24 });
  p.torno({ perfil: [[R * 0.995, H - 0.004], [R * 1.03, H], [R * 0.995, H + 0.004]], color: '#ffffff', lados: 24 });
  // el caldo: cilindro que emite un poco
  const nivel = Math.max(0.001, H * 0.92 * o.lleno);
  if (o.lleno > 0.02) {
    const c = p.parte('caldo', { en: [0, H * 0.08, 0] });
    c.cilindro({ radio: R * 0.9, radio2: R * 0.93, alto: nivel, color: o.caldo, emite: o.caldo, fuerza: 0.55, funde: true });
    // bacterias dentro (pequeñas espirales oscuras que asoman por la pared)
    for (let i = 0; i < 4; i++) {
      const y = nivel * (0.2 + 0.2 * i), dx = (i % 2 ? 0.12 : -0.12) * R;
      const pts = helice(R * 1.1, R * 0.16, 2.2, 28, i).map(([x, yy, z]) => [x + dx, y + yy, R * 0.72 + z * 0.3]);
      c.tubo({ puntos: pts, radio: R * 0.11, lados: 8, color: '#1d6a08' });
      c.esfera({ radio: R * 0.16, en: [pts[pts.length - 1][0], y, R * 0.75], color: '#1d6a08', funde: true });
    }
    // burbujas en la superficie
    for (let i = 0; i < 5; i++) c.esfera({ radio: R * (0.1 + 0.05 * (i % 2)), en: [Math.cos(i * 1.3) * R * 0.55, nivel, Math.sin(i * 1.3) * R * 0.55], color: '#c9ff9e', funde: true, tinta: false });
  }
  if (o.medalla) {
    const m = p.parte('medalla', { en: [0, H * 0.45, R * 1.05] });
    m.tubo({ puntos: [[-R * 0.9, H * 0.5, -R * 0.3], [-R * 0.3, H * 0.05, 0], [0, 0, 0.01]], radio: 0.012, lados: 5, color: '#e0263a', tinta: false });
    m.tubo({ puntos: [[R * 0.9, H * 0.5, -R * 0.3], [R * 0.3, H * 0.05, 0], [0, 0, 0.01]], radio: 0.012, lados: 5, color: '#e0263a', tinta: false });
    m.cilindro({ radio: R * 0.62, alto: 0.02, gira: [90, 0, 0], centro: true, en: [0, -R * 0.55, 0.02], color: '#f6c32c', emite: '#ffcf3a', fuerza: 0.5 });
    m.cilindro({ radio: R * 0.4, alto: 0.024, gira: [90, 0, 0], centro: true, en: [0, -R * 0.55, 0.024], color: '#ffe27a', funde: true });
  }
  if (o.luz) p.luz({ en: [0, H * 0.6, 0.3], color: '#9dff6a', fuerza: 0.8, alcance: 1.6 });
  p.anima((t, g) => {
    const c = g.userData.partes.caldo;
    if (c) c.rotation.y = Math.sin(t * 2.3) * 0.25;
  });
  return p.fin();
});

registrar('endoscopio', {
  mundo: 'comun',
  desc: 'Endoscopio: tubo negro flexible que sigue `puntos` (por defecto cuelga 1,5 m en curva) con la punta (el último punto) que brilla blanca con un anillo plateado. Para metérselo por la boca a alguien o bajar por el estómago.',
  op: { puntos: null, radio: 0.025, color: '#1e1f2a', luz: false },
}, (o) => {
  const p = new Pieza('endoscopio');
  const pts = o.puntos || [[0, 1.5, 0], [0.2, 1.0, 0.1], [0.1, 0.5, 0.2], [0, 0.1, 0.2]];
  p.tubo({ puntos: pts, radio: o.radio, lados: 8, color: o.color });
  const f = pts[pts.length - 1];
  p.cilindro({ radio: o.radio * 1.35, alto: o.radio * 3, centro: true, en: f, color: '#c9cfdb' });
  p.esfera({ radio: o.radio * 1.1, en: [f[0], f[1] - o.radio * 1.6, f[2]], color: '#ffffff', emite: '#fffbe0', fuerza: 3, tinta: false });
  if (o.luz) p.luz({ en: [f[0], f[1] - 0.2, f[2] + 0.2], color: '#fff4d0', fuerza: 1.6, alcance: 4 });
  return p.fin();
});
