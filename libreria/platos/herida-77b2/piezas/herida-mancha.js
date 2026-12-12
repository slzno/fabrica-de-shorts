// Tejido muerto a escala de bicho para el plató «herida»: charco irregular morado con el corazón negro, bultos de carne, pelos, venas.
import { Pieza, registrar } from '../motor/src/motor.js';

const azar = (sem) => { let s = sem * 7717 + 31; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };

registrar('herida-mancha', {
  mundo: 'comun',
  desc: 'Charco de tejido muerto (radio 1,5 m): borde irregular morado y corazón negro abultado, brillos húmedos. `negra` 0..1 = tamaño del corazón negro (partes.negra se escala; partes.morada es el borde).',
  op: { radio: 1.5, color: '#6b2a55', negro: '#2a1a26', negra: 0.65, semilla: 1 },
}, (o) => {
  const p = new Pieza('herida-mancha', { tinta: 'suelo' });
  const r = azar(o.semilla), R = o.radio;
  const mor = p.parte('morada', { en: [0, 0, 0] });
  mor.cilindro({ radio: R * 0.82, alto: 0.04, lados: 22, en: [0, 0.012, 0], color: o.color, sombra: false });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + r() * 0.5, d = R * (0.55 + r() * 0.25);
    mor.cilindro({ radio: R * (0.22 + r() * 0.18), alto: 0.035 + r() * 0.02, lados: 14, en: [Math.cos(a) * d, 0.012, Math.sin(a) * d], color: i % 3 ? o.color : '#7d3366', escala: [1, 1, 0.6 + r() * 0.6], gira: [0, r() * 180, 0], sombra: false, funde: true });
  }
  for (let i = 0; i < 7; i++) { // grumos morados
    const a = r() * Math.PI * 2, d = R * (0.4 + r() * 0.5);
    mor.esfera({ radio: R * (0.06 + r() * 0.06), en: [Math.cos(a) * d, 0.04, Math.sin(a) * d], achata: 0.45, lados: 10, color: '#8a3c74' });
  }
  const neg = p.parte('negra', { en: [0, 0, 0] });
  const k = Math.max(0.05, o.negra) / 0.65;
  neg.cilindro({ radio: R * 0.55 * k, alto: 0.07, lados: 20, en: [0, 0.03, 0], color: o.negro, escala: [1, 1, 0.8], sombra: false });
  for (let i = 0; i < 6; i++) {
    const a = r() * Math.PI * 2, d = R * r() * 0.4 * k;
    neg.esfera({ radio: R * (0.12 + r() * 0.1) * k, en: [Math.cos(a) * d, 0.08, Math.sin(a) * d], achata: 0.35, lados: 12, color: i % 2 ? o.negro : '#3b2233', funde: true });
  }
  for (let i = 0; i < 6; i++) { // brillo húmedo
    const a = r() * Math.PI * 2, d = R * r() * 0.45 * k;
    neg.esfera({ radio: R * 0.04, en: [Math.cos(a) * d, 0.13, Math.sin(a) * d], achata: 0.3, lados: 8, color: '#9a7ab0', emite: '#5a3a6a', fuerza: 0.4, tinta: false });
  }
  return p.fin();
});

registrar('herida-bulto', {
  mundo: 'comun',
  desc: 'Bulto de carne viva (0,4 m de ancho): una cúpula rosada aplastada con otra menor encima. Para sembrar el suelo de la herida.',
  op: { tam: 0.4, color: '#f7a1ab' },
}, (o) => {
  const p = new Pieza('herida-bulto', { tinta: 'suelo' });
  p.esfera({ radio: o.tam * 0.5, en: [0, 0, 0], achata: 0.35, lados: 12, color: o.color, sombra: false });
  p.esfera({ radio: o.tam * 0.22, en: [o.tam * 0.12, o.tam * 0.12, -o.tam * 0.05], achata: 0.5, lados: 10, color: '#ffc0c6', tinta: false, sombra: false });
  return p.fin();
});

registrar('herida-pelo', {
  mundo: 'comun',
  desc: 'Pelo de la piel a escala de bicho: tronco oscuro curvado de `alto` m que sale de un poro rosado.',
  op: { alto: 4, color: '#3a2418', curva: 1, semilla: 1 },
}, (o) => {
  const p = new Pieza('herida-pelo');
  const r = azar(o.semilla), H = o.alto, c = o.curva * (r() > 0.5 ? 1 : -1);
  p.cilindro({ radio: 0.32, radio2: 0.2, alto: 0.12, lados: 12, en: [0, 0, 0], color: '#d9707f' });
  p.tubo({ puntos: [[0, 0.05, 0], [c * H * 0.06, H * 0.35, 0], [c * H * 0.2, H * 0.7, H * 0.04], [c * H * 0.42, H * 0.95, H * 0.08]], radio: 0.11, lados: 8, color: o.color });
  return p.fin();
});

registrar('herida-vena', {
  mundo: 'comun',
  desc: 'Vena o capilar a ras de suelo, a lo largo de X (`largo` m): tubo rojo-violeta serpenteante medio hundido, con ramitas.',
  op: { largo: 4, radio: 0.06, color: '#b8324a', semilla: 1 },
}, (o) => {
  const p = new Pieza('herida-vena', { tinta: 'suelo' });
  const r = azar(o.semilla), L = o.largo, pts = [];
  for (let i = 0; i <= 6; i++) pts.push([(i / 6 - 0.5) * L, o.radio * 0.4, (r() - 0.5) * L * 0.18]);
  p.tubo({ puntos: pts, radio: o.radio, lados: 8, color: o.color, sombra: false });
  for (let i = 1; i < 6; i += 2) {
    const [x, y, z] = pts[i], s = r() > 0.5 ? 1 : -1;
    p.tubo({ puntos: [[x, y, z], [x + L * 0.06, y, z + s * L * 0.08], [x + L * 0.05, y * 0.8, z + s * L * 0.16]], radio: o.radio * 0.55, lados: 6, color: o.color, sombra: false });
  }
  return p.fin();
});

registrar('herida-gota', {
  mundo: 'comun',
  desc: 'Gota de pus o suero amarilla y brillante (0,25 m) posada en el suelo.',
  op: { tam: 0.25, color: '#f6d55a' },
}, (o) => {
  const p = new Pieza('herida-gota');
  p.esfera({ radio: o.tam * 0.5, en: [0, o.tam * 0.18, 0], achata: 0.6, lados: 12, color: o.color });
  p.esfera({ radio: o.tam * 0.12, en: [-o.tam * 0.14, o.tam * 0.38, o.tam * 0.2], lados: 8, color: '#fffbe0', tinta: false, funde: true });
  return p.fin();
});
