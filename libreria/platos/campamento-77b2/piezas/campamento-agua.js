// Piezas del plató campamento inundado: el agua, los islotes secos, la pizarra de tiza, lo que flota y el tendedero.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('campamento_agua', {
  mundo: 'comun',
  desc: 'Lámina de agua de inundación (plano de `ancho`×`fondo` m) a la altura de `en` (ponla a y ≈ 0,45: rodillas). Sin tinta.',
  op: { ancho: 100, fondo: 90, color: '#5f8fa3' },
}, (o) => {
  const p = new Pieza('campamento_agua', { tinta: 'suelo' });
  p.plano({ tam: [o.ancho, o.fondo], suelo: true, textura: tex.agua({ color: o.color, metros: 5, semilla: 3 }), sombra: false });
  return p.fin();
});

registrar('campamento_islote', {
  mundo: 'comun',
  desc: 'Montículo seco de tierra con la cima plana de hierba (`radio` m, `alto` m): la cima queda en y = alto. Para zonas secas que sobresalen del agua.',
  op: { radio: 4.5, alto: 0.7, tierra: '#9a6a3e', hierba: '#6fb03c' },
}, (o) => {
  const p = new Pieza('campamento_islote', { tinta: 'edificio' });
  p.cilindro({ radio: o.radio, radio2: o.radio - 0.5, alto: o.alto, lados: 22, textura: tex.tierra({ color: o.tierra }) });
  p.cilindro({ radio: o.radio - 0.55, alto: 0.02, lados: 22, en: [0, o.alto, 0], textura: tex.hierba({ color: o.hierba }), funde: true, sombra: false });
  return p.fin();
});

registrar('campamento_pizarra', {
  mundo: 'comun',
  desc: 'Pizarra de tiza verde (2,2 × 1,4 m) en caballete de madera, con dos líneas de texto escritas en tiza. La tabla va de y = 0,9 a 2,3. Mira a +Z. partes.linea1 / partes.linea2 (visible = false para que la segunda aparezca después).',
  op: { linea1: 'AGUA SOLA → SE VA', linea2: 'SAL + AZÚCAR → SE QUEDA', color: '#24553a', madera: '#8a5a33', tiza1: '#ffffff', tiza2: '#ffe45c' },
}, (o) => {
  const p = new Pieza('campamento_pizarra');
  const W = 2.2, H = 1.4, y0 = 0.9;
  for (const s of [-1, 1]) p.caja({ tam: [0.07, y0 + H + 0.15, 0.07], en: [s * (W / 2 - 0.15), 0, 0.12], gira: [-6, 0, 0], color: o.madera });
  p.caja({ tam: [0.07, y0 + H, 0.07], en: [0, 0, -0.45], gira: [14, 0, 0], color: o.madera });
  p.caja({ tam: [W + 0.12, H + 0.12, 0.06], en: [0, y0 - 0.06, 0.2], color: o.madera });
  p.caja({ tam: [W, H, 0.02], en: [0, y0, 0.24], color: o.color, funde: true });
  p.caja({ tam: [W * 0.9, 0.04, 0.12], en: [0, y0 - 0.1, 0.28], color: o.madera });
  p.caja({ tam: [0.1, 0.03, 0.03], en: [0.5, y0 - 0.06, 0.3], color: '#ffffff' });
  const l1 = p.parte('linea1', { en: [0, y0 + H * 0.72, 0.265] });
  l1.cartel({ texto: o.linea1, tam: [W - 0.12, 0.52], fondo: o.color, colorTexto: o.tiza1, borde: o.color });
  const l2 = p.parte('linea2', { en: [0, y0 + H * 0.27, 0.265] });
  l2.cartel({ texto: o.linea2, tam: [W - 0.12, 0.52], fondo: o.color, colorTexto: o.tiza2, borde: o.color });
  return p.fin();
});

registrar('campamento_sombrerito', {
  mundo: 'comun',
  desc: 'Sombrerito de paja de niño (ala de 0,42 m) flotando: pon `en` a la altura del agua. partes.sombrero.',
  op: { color: '#f2c94c', cinta: '#d6455a' },
}, (o) => {
  const p = new Pieza('campamento_sombrerito');
  const s = p.parte('sombrero', { en: [0, 0, 0], gira: [8, 0, -6] });
  s.cilindro({ radio: 0.21, alto: 0.025, lados: 16, en: [0, -0.005, 0], color: o.color });
  s.cilindro({ radio: 0.11, radio2: 0.095, alto: 0.1, lados: 14, en: [0, 0.02, 0], color: o.color });
  s.cilindro({ radio: 0.113, alto: 0.03, lados: 14, en: [0, 0.025, 0], color: o.cinta });
  return p.fin();
});

registrar('campamento_trapo', {
  mundo: 'comun',
  desc: 'Trapo o camiseta flotando, plano y arrugado (0,6 m). Pon `en` 1 cm por encima del agua.',
  op: { color: '#4fb0d8' },
}, (o) => {
  const p = new Pieza('campamento_trapo');
  p.extrusion({ forma: [[-0.3, -0.2], [-0.1, -0.24], [0.25, -0.18], [0.32, 0.05], [0.18, 0.22], [-0.2, 0.2], [-0.34, 0.02]], fondo: 0.02, gira: [-90, 0, 0], en: [0, 0, 0], color: o.color, sombra: false });
  return p.fin();
});

registrar('campamento_tendedero', {
  mundo: 'comun',
  desc: 'Tendedero de cuerda entre dos palos (`largo` m a lo largo de X, 2,2 de alto) con ropa de colores colgada. Mira a +Z.',
  op: { largo: 4, alto: 2.2, ropa: ['#e8434b', '#f2c230', '#3fa0e0', '#7ac74f', '#b55fd0', '#ffffff'] },
}, (o) => {
  const p = new Pieza('campamento_tendedero');
  const L = o.largo, H = o.alto;
  for (const s of [-1, 1]) p.cilindro({ radio: 0.045, alto: H, lados: 6, en: [s * L / 2, 0, 0], color: '#7a5030' });
  p.tubo({ puntos: [[-L / 2, H - 0.12, 0], [0, H - 0.32, 0], [L / 2, H - 0.12, 0]], radio: 0.012, curva: true, color: '#efe6cf' });
  const n = Math.max(3, Math.round(L / 0.75));
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n, x = -L / 2 + k * L, ya = H - 0.12 - 0.2 * (1 - Math.pow(2 * k - 1, 2)) - 0.02;
    const w = 0.4 + (i % 2) * 0.12, h = 0.5 + (i % 3) * 0.1;
    p.caja({ tam: [w, h, 0.02], en: [x, ya - h, 0.02], color: o.ropa[i % o.ropa.length] });
  }
  return p.fin();
});
