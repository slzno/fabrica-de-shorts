import { Pieza, tex, registrar } from '../motor/src/motor.js';
// Fachada de hospital antiguo de ciudad: muro de sillares claros de dos plantas, pórtico de cuatro columnas sobre un rellano
// de 0,9 m (la escalinata va aparte, delante), hueco de puerta en arco en el centro, rótulo HOSPITAL sobre el pórtico,
// ventanas, cornisa y tejado. Origen: pie de la fachada en el centro; la cara de la fachada en z = 0, el rellano de z = 0 a
// z = rellano. La puerta (pieza «puerta») va en [0, 0.9, -0.3] con ancho 2.4 y alto 3.4.
registrar('calle_hospital', {
  mundo: 'comun',
  desc: 'Fachada de hospital antiguo (17 × 9,5 m) con pórtico, rellano a 0,9 m, hueco de puerta en arco y rótulo. Mira a +Z.',
  op: { ancho: 17, alto: 9.5, rellano: 1.6, color: '#efe2c4', tejado: '#b8453a', rotulo: 'HOSPITAL', fondoRotulo: '#1f4f8f', colorRotulo: '#ffffff', ventana: '#3f6fb0' },
}, (o) => {
  const p = new Pieza('calle_hospital', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, R = o.rellano, yr = 0.9;
  const piedra = tex.sillares({ color: o.color, metros: 3 });
  const oscuro = '#c9b896';
  // muro de fachada con el hueco de la puerta y el cuerpo detrás
  p.muro({ tam: [W, H, 0.6], en: [0, 0, -0.3], huecos: [{ x: 0, y: yr, ancho: 2.4, alto: 3.4, arco: true }], textura: piedra });
  p.caja({ tam: [W - 0.2, H - 0.1, 6], en: [0, 0, -3.65], color: oscuro });
  p.caja({ tam: [2.5, 3.5, 0.05], en: [0, yr, -0.62], color: '#2a1d2c', tinta: false });
  // zócalo
  p.caja({ tam: [W + 0.1, 1.0, 0.2], en: [0, 0, 0.05], color: '#b7a684' });
  // rellano del pórtico
  p.caja({ tam: [9.2, yr, R], en: [0, 0, R / 2], textura: tex.sillares({ color: '#d8cbb0', metros: 2 }) });
  p.caja({ tam: [9.3, 0.08, R + 0.06], en: [0, yr - 0.04, R / 2 + 0.01], color: '#e8dcc3', funde: true });
  // columnas del pórtico
  for (const x of [-3.7, -1.9, 1.9, 3.7]) {
    p.caja({ tam: [0.7, 0.25, 0.7], en: [x, yr, 0.45], color: '#e0d3b6' });
    p.cilindro({ radio: 0.27, radio2: 0.23, alto: 3.55, lados: 14, en: [x, yr + 0.25, 0.45], color: '#fbf4e4' });
    p.caja({ tam: [0.72, 0.28, 0.72], en: [x, yr + 3.8, 0.45], color: '#e0d3b6' });
  }
  p.caja({ tam: [8.6, 0.5, 0.95], en: [0, yr + 4.08, 0.42], color: '#e6d8ba' });
  p.caja({ tam: [8.9, 0.14, 1.05], en: [0, yr + 4.58, 0.42], color: '#c9b896' });
  // marco de la puerta (dovelas) y rótulo
  p.caja({ tam: [3.0, 0.3, 0.12], en: [0, yr + 3.45, 0.04], color: '#d6c39c' });
  p.cartel({ texto: o.rotulo, tam: [6.4, 1.15], en: [0, 6.45, 0.06], fondo: o.fondoRotulo, colorTexto: o.colorRotulo, borde: '#0f2a52' });
  p.caja({ tam: [6.8, 1.5, 0.05], en: [0, 5.7, 0.02], color: '#c7a24a' });
  // ventanas: planta baja y alta
  const ventana = (x, y, w, h) => {
    p.caja({ tam: [w + 0.3, h + 0.3, 0.1], en: [x, y - 0.15, 0.04], color: '#d6c39c' });
    p.caja({ tam: [w, h, 0.1], en: [x, y, 0.08], color: o.ventana, funde: true });
    p.caja({ tam: [0.07, h, 0.04], en: [x, y, 0.14], color: '#f3ead7', funde: true });
    p.caja({ tam: [w, 0.07, 0.04], en: [x, y + h * 0.55, 0.14], color: '#f3ead7', funde: true });
    p.caja({ tam: [w + 0.4, 0.12, 0.3], en: [x, y - 0.27, 0.12], color: '#c9b896' });
  };
  for (const s of [-1, 1]) {
    ventana(s * 6.5, 1.5, 1.2, 2.1);
    ventana(s * 3.9, 7.1, 1.0, 1.6);
    ventana(s * 6.5, 7.1, 1.0, 1.6);
  }
  // cornisas y tejado
  p.caja({ tam: [W + 0.2, 0.22, 0.35], en: [0, 5.0, 0.12], color: '#d6c39c' });
  p.caja({ tam: [W + 0.6, 0.45, 0.8], en: [0, H, -0.2], color: '#d6c39c' });
  p.tejado({ tam: [W + 0.6, 2.4, 6.8], en: [0, H + 0.45, -3.2], color: o.tejado });
  // frontón pequeño con reloj encima del rótulo
  p.cilindro({ radio: 0.55, alto: 0.1, lados: 24, en: [0, 8.3, 0.05], gira: [90, 0, 0], color: '#fff6e0' });
  p.cilindro({ radio: 0.62, alto: 0.06, lados: 24, en: [0, 8.3, 0.0], gira: [90, 0, 0], color: '#2b3558' });
  p.caja({ tam: [0.05, 0.4, 0.03], en: [0, 8.3, 0.12], color: '#2b3558', funde: true });
  p.caja({ tam: [0.3, 0.05, 0.03], en: [0.13, 8.3, 0.12], color: '#2b3558', funde: true });
  return p.fin();
});
