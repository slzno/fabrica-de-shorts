// Locomotora de vapor de dibujos (con un vagón opcional) que va a lo largo de Z, con el morro hacia +Z.
// Pieza del vídeo «dejo-hueco-entre-cada-riel». Sus ruedas son partes (rueda0..); `sobre` la sube a la cabeza del riel.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tren', {
  mundo: 'comun',
  desc: 'Locomotora de vapor (unos 5,5 m; ancho 1,8) con el morro hacia +Z: caldera, chimenea, cabina, faro que emite y quitapiedras rojo. `vagon: true` añade un vagón de pasajeros detrás (−Z). `sobre`: altura de la cabeza del riel (0,38 para la pieza «via»). partes.rueda0..N giran en X. El origen es el centro de la locomotora, a ras de riel.',
  op: { color: '#d62f2f', caldera: '#2f3a5a', oro: '#f2c230', vagon: true, colorVagon: '#2f8f6a', sobre: 0.38, ancho: 1.1, faro: true },
}, (o) => {
  const p = new Pieza('tren');
  const y0 = o.sobre, a2 = o.ancho / 2;
  // bastidor
  p.caja({ tam: [1.5, 0.3, 5.4], en: [0, y0 + 0.55, 0], color: '#22242e' });
  // caldera
  p.cilindro({ radio: 0.62, alto: 3.2, gira: [90, 0, 0], centro: true, en: [0, y0 + 1.5, 0.8], color: o.caldera, lados: 24 });
  for (const z of [-0.2, 0.8, 1.8]) p.cilindro({ radio: 0.65, alto: 0.12, gira: [90, 0, 0], centro: true, en: [0, y0 + 1.5, z], color: o.oro, lados: 24 });
  // frente de la caldera y faro
  p.cilindro({ radio: 0.66, alto: 0.2, gira: [90, 0, 0], centro: true, en: [0, y0 + 1.5, 2.45], color: '#22242e', lados: 24 });
  p.cilindro({ radio: 0.22, alto: 0.25, gira: [90, 0, 0], centro: true, en: [0, y0 + 2.25, 2.4], color: o.oro, lados: 16 });
  if (o.faro) p.cilindro({ radio: 0.16, alto: 0.05, gira: [90, 0, 0], centro: true, en: [0, y0 + 2.25, 2.54], color: '#fff6c8', emite: '#ffe9a0', fuerza: 2.2, lados: 16 });
  // chimenea y cúpula
  p.cilindro({ radio: 0.2, radio2: 0.42, alto: 1.1, en: [0, y0 + 1.95, 1.7], color: '#22242e', lados: 16 });
  p.cilindro({ radio: 0.46, alto: 0.14, en: [0, y0 + 3.05, 1.7], color: o.oro, lados: 16 });
  p.esfera({ radio: 0.32, media: true, en: [0, y0 + 2.05, 0.4], color: o.oro });
  // cabina
  p.caja({ tam: [1.8, 1.9, 1.6], en: [0, y0 + 0.7, -1.6], color: o.color });
  p.caja({ tam: [2.0, 0.16, 1.9], en: [0, y0 + 2.6, -1.6], color: '#22242e' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.02, 0.6, 0.8], en: [sx * 0.91, y0 + 1.8, -1.6], color: '#ffe9a0', emite: '#ffcf6a', fuerza: 0.6 });
  p.caja({ tam: [1.1, 0.6, 0.02], en: [0, y0 + 1.8, -0.79], color: '#ffe9a0', emite: '#ffcf6a', fuerza: 0.6 });
  // quitapiedras
  p.extrusion({ forma: [[-0.8, 0], [0.8, 0], [0, 0.7]], fondo: 0.45, en: [0, y0 + 0.08, 2.7], gira: [-90, 0, 0], color: '#e23b3b' });
  // ruedas (partes)
  let k = 0;
  for (const z of [1.7, 0.6, -0.5]) for (const sx of [-1, 1]) {
    const r = p.parte('rueda' + k++, { en: [sx * (a2 + 0.06), y0 + 0.45, z] });
    r.cilindro({ radio: 0.45, alto: 0.12, gira: [0, 0, 90], centro: true, color: o.color, lados: 20 });
    r.caja({ tam: [0.14, 0.7, 0.08], centro: true, en: [sx * 0.04, 0, 0], color: o.oro });
  }
  // biela
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, 0.1, 2.4], en: [sx * (a2 + 0.16), y0 + 0.4, 0.6], color: '#c9ced8' });
  if (o.vagon) {
    const zv = -5.0;
    p.caja({ tam: [1.4, 0.3, 4.2], en: [0, y0 + 0.5, zv], color: '#22242e' });
    p.caja({ tam: [1.9, 1.7, 4.0], en: [0, y0 + 0.8, zv], color: o.colorVagon });
    p.caja({ tam: [2.1, 0.18, 4.3], en: [0, y0 + 2.5, zv], color: '#bf4a38' });
    for (const sx of [-1, 1]) for (const dz of [-1.2, 0, 1.2]) p.caja({ tam: [0.02, 0.55, 0.75], en: [sx * 0.96, y0 + 1.6, zv + dz], color: '#ffe9a0', emite: '#ffcf6a', fuerza: 0.5 });
    for (const z of [zv + 1.3, zv - 1.3]) for (const sx of [-1, 1]) {
      const r = p.parte('rueda' + k++, { en: [sx * (a2 + 0.06), y0 + 0.32, z] });
      r.cilindro({ radio: 0.32, alto: 0.1, gira: [0, 0, 90], centro: true, color: '#22242e', lados: 16 });
    }
  }
  const g = p.fin();
  g.userData.ruedas = k;
  return g;
});
