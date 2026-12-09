// Entrada del vivero: dos postes, un letrero arriba y una cancela de estacas que se abre hacia fuera (−Z).
// partes.hoja: la cancela (bisagra en el poste de la derecha, +X); rotation.y negativa la abre hacia fuera.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

const G = Math.PI / 180;

registrar('patio-porton', {
  mundo: 'comun',
  desc: 'Entrada de vivero: postes a ±ancho/2, letrero arriba (texto a las dos caras) y cancela de estacas (partes.hoja; `abierta` en grados, hacia −Z).',
  op: { ancho: 1.5, alto: 2.6, texto: 'VIVERO', fondo: '#c0392b', colorTexto: '#fff6dc', poste: '#8a5a33', cancela: '#f3f0e6', abierta: 75 },
}, (o) => {
  const p = new Pieza('patio-porton');
  const W = o.ancho, H = o.alto;
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.16, H, 0.16], en: [sx * W / 2, 0, 0], color: o.poste });
    p.esfera({ radio: 0.11, en: [sx * W / 2, H + 0.06, 0], lados: 10, color: tono(o.poste, 0.85) });
    // enredadera con flores en cada poste
    for (let i = 0; i < 5; i++) {
      const y = 0.3 + i * 0.42, dx = (i % 2 ? 0.1 : -0.1);
      p.esfera({ radio: 0.14, en: [sx * W / 2 + dx, y, 0.06], lados: 7, color: i % 2 ? '#3f9a3a' : '#4fb043', funde: true });
      if (i % 2 === 0) p.esfera({ radio: 0.055, en: [sx * W / 2 + dx * 1.4, y + 0.06, 0.18], lados: 6, color: i === 2 ? '#ffffff' : '#ff5d8f', funde: true });
    }
  }
  // travesaño y letrero
  const yl = H - 0.42, wl = W + 0.7, hl = 0.48;
  p.caja({ tam: [W + 0.3, 0.12, 0.12], en: [0, H - 0.08, 0], color: o.poste });
  p.caja({ tam: [wl + 0.1, hl + 0.1, 0.06], en: [0, yl, 0.0], centro: true, color: tono(o.fondo, 0.55) });
  p.cartel({ texto: o.texto, tam: [wl, hl], en: [0, yl, 0.034], fondo: o.fondo, colorTexto: o.colorTexto, borde: tono(o.fondo, 0.55) });
  p.cartel({ texto: o.texto, tam: [wl, hl], en: [0, yl, -0.034], gira: 180, fondo: o.fondo, colorTexto: o.colorTexto, borde: tono(o.fondo, 0.55), funde: true });
  // cancela: bisagra en el poste derecho, la hoja se extiende hacia −X
  const L = W - 0.2;
  const hoja = p.parte('hoja', { en: [W / 2 - 0.09, 0, 0] });
  for (const y of [0.3, 0.8]) hoja.caja({ tam: [L, 0.08, 0.03], en: [-L / 2, y, -0.03], color: tono(o.cancela, 0.9) });
  const n = 7;
  for (let i = 0; i < n; i++) {
    const x = -L + (i + 0.5) * (L / n);
    hoja.extrusion({ forma: [[-0.06, 0.05], [0.06, 0.05], [0.06, 1.0], [0, 1.1], [-0.06, 1.0]], fondo: 0.03, en: [x, 0, 0], color: o.cancela });
  }
  const g = p.fin();
  g.userData.partes.hoja.rotation.y = -o.abierta * G;
  return g;
});
