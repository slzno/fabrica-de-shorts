// La cubierta de proa del barco del capitán: tablones gris-miel a y = 0, casco gris hasta el agua (y = -2,6), borda gris
// claro por el fondo (z = -2,6) que se cierra en la proa (+X, punta en x = 18, z = 2,7) y asta de bandera en la roda.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const CONTORNO = [[-16, -2.6], [6, -2.6], [12.5, -1.5], [18, 2.7], [12.5, 6.9], [6, 8], [-16, 8]];

registrar('cubierta_casco', {
  mundo: 'comun',
  desc: 'Cubierta de proa de buque gris: tablones a y = 0, casco hasta y = -2,6, borda de 1 m alrededor (proa a +X).',
  op: { color: '#8e9cb2', borda: '#c9d3df', tablas: '#c6a978', franja: '#2b2d38' },
}, (o) => {
  const p = new Pieza('cubierta_casco');
  // casco (gris) y cubierta (tablones): la silueta en XZ, tumbada
  p.extrusion({ forma: CONTORNO, fondo: 2.5, gira: [90, 0, 0], en: [0, -1.35, 0], color: o.color });
  p.extrusion({ forma: CONTORNO, fondo: 0.1, gira: [90, 0, 0], en: [0, -0.05, 0], textura: tex.tablones({ color: o.tablas, tablas: 8, vertical: false, metros: 2.4, junta: '#5a4a3a' }), funde: true });
  // borda: tramos de 1 m de alto por el contorno (menos el lado de la cámara y la popa)
  const tramos = [[-16, -2.6, 6, -2.6], [6, -2.6, 12.5, -1.5], [12.5, -1.5, 18, 2.7], [18, 2.7, 12.5, 6.9], [12.5, 6.9, 6, 8]];
  for (const [x0, z0, x1, z1] of tramos) {
    const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx) * 180 / Math.PI;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    // hacia dentro (normal a la izquierda del sentido de avance en planta)
    const nx = -dz / L * 0.06, nz = dx / L * 0.06;
    p.caja({ tam: [L + 0.1, 1.0, 0.12], en: [cx + nx, 0, cz + nz], gira: [0, a, 0], color: o.borda });
    p.caja({ tam: [L + 0.14, 0.08, 0.22], en: [cx + nx, 1.0, cz + nz], gira: [0, a, 0], color: '#eef2f7', funde: true });
    // cartelas por dentro cada 1,6 m
    const n = Math.max(1, Math.floor(L / 1.6));
    for (let i = 1; i < n; i++) {
      const k = i / n, x = x0 + dx * k + nx * 2.4, z = z0 + dz * k + nz * 2.4;
      p.caja({ tam: [0.07, 0.8, 0.22], en: [x, 0, z], gira: [0, a, 0], color: '#aebbcb' });
    }
  }
  // franja oscura de la flotación (se ve en los planos hacia la proa)
  p.extrusion({ forma: CONTORNO, fondo: 0.25, gira: [90, 0, 0], en: [0, -2.35, 0], escala: [1.004, 1.004, 1], color: o.franja, tinta: false });
  // asta de bandera de proa
  p.cilindro({ radio: 0.05, alto: 3.2, en: [17.2, 0.9, 2.7], color: '#2b2d38', lados: 6 });
  p.extrusion({ forma: [[0, 0], [1.1, 0], [1.1, 0.7], [0, 0.7]], fondo: 0.03, en: [17.25, 3.3, 2.7], color: '#e23b3b' });
  p.extrusion({ forma: [[0, 0.28], [1.1, 0.28], [1.1, 0.42], [0, 0.42]], fondo: 0.04, en: [17.25, 3.3, 2.7], color: '#f6f3ea', funde: true });
  // escotilla y tapas de registro pegadas a la cubierta
  p.caja({ tam: [1.6, 0.18, 1.2], en: [-1.0, 0, 4.6], color: '#7d8aa0' });
  p.caja({ tam: [1.4, 0.04, 1.0], en: [-1.0, 0.18, 4.6], color: '#68768c', funde: true });
  for (const [x, z] of [[4.2, 1.2], [8.6, 4.8]]) p.cilindro({ radio: 0.32, alto: 0.03, en: [x, 0.01, z], color: '#68768c', lados: 18 });
  return p.fin();
});
