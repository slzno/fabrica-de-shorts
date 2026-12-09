// Pagoda de madera de cinco tejados con el tronco colgado por dentro (la torre del chico). La comparten plaza (y cualquier
// plató que la vea de lejos).
// En el plató:  import '../piezas/pagoda.js';   ['pagoda', { en: [6, 0, -6], id: 'pagoda' }]
// En un acto:   import { mece, construye } from '../piezas/pagoda.js';
//   alFotograma(_, { t, piezas }) { mece(piezas.pagoda, t, 0.35); }          // cada piso al revés del de abajo
//   alFotograma(tl, { piezas }) { construye(piezas.pagoda, tl / 2); }          // 0 → 1: salen los pisos uno a uno
//
// Partes: piso0..piso4 (cada piso con su tejado; pivote en el centro de su suelo), campana<i>_<k> (campanillas de las
// cuatro esquinas de cada tejado, pivote en la punta del alero), tronco (pivote arriba: rotation.z lo columpia; su punta
// queda a 0,15 m del suelo y se ve por la puerta abierta del piso de abajo), remate (la aguja de anillos).
// Mide unos 17 m de alto; la base de piedra mide 7 × 7 m.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const G = Math.PI / 180;
export const PISOS = 5;
const ANCHO = (i) => 5.0 - 0.55 * i;          // ancho del cuerpo de cada piso
const ALTO = (i) => (i === 0 ? 2.7 : 1.9 - 0.08 * i);
const VUELO = 1.35, ALTO_TEJADO = 0.95, ZOCALO = 0.7;
// y del suelo de cada piso
export const ALTURAS = (() => { const a = []; let y = ZOCALO; for (let i = 0; i < PISOS; i++) { a.push(y); y += ALTO(i) + ALTO_TEJADO * 0.55; } return a; })();

registrar('pagoda', {
  mundo: 'comun',
  desc: 'Pagoda de madera de cinco tejados (~17 m) con campanillas en los aleros y un tronco colgado por dentro que no toca el suelo (se ve por la puerta del piso bajo). partes.piso0..4, campana<i>_<k>, tronco, remate.',
  op: { madera: '#e0452f', pared: '#f6efe0', tejado: '#3f4a6e', oro: '#f2b632', piedra: '#bdb3a3', tronco: '#9a6535' },
}, (o) => {
  const p = new Pieza('pagoda', { tinta: 'edificio' });
  const tTej = tex.tejas({ color: o.tejado });
  const tPiedra = tex.sillares({ color: o.piedra, columnas: 4 });
  // zócalo de piedra con escalones delante
  p.caja({ tam: [7, ZOCALO, 7], textura: tPiedra });
  for (let k = 0; k < 3; k++) p.caja({ tam: [2.2, ZOCALO * (k + 1) / 3, 0.45], en: [0, 0, 3.5 + (2 - k) * 0.45 + 0.22], textura: tPiedra });

  for (let i = 0; i < PISOS; i++) {
    const w = ANCHO(i), h = ALTO(i), y = ALTURAS[i];
    const piso = p.parte('piso' + i, { en: [0, y, 0] });
    // cuerpo: paredes crema con pilares rojos; el piso de abajo con la puerta abierta delante
    if (i === 0) {
      piso.caja({ tam: [w - 0.4, 0.05, w - 0.4], en: [0, 0.01, 0], color: '#5a3b26' });                          // suelo de dentro
      piso.muro({ tam: [w, h, 0.22], en: [0, 0, w / 2 - 0.11], huecos: [{ x: 0, y: 0, ancho: 1.7, alto: 2.15 }], color: o.pared });
      piso.caja({ tam: [w, h, 0.22], en: [0, 0, -w / 2 + 0.11], color: '#3a2418' });                               // pared del fondo (oscura: se ve por la puerta)
      piso.caja({ tam: [0.22, h, w], en: [-w / 2 + 0.11, 0, 0], color: o.pared });
      piso.caja({ tam: [0.22, h, w], en: [w / 2 - 0.11, 0, 0], color: o.pared });
      piso.caja({ tam: [w - 0.5, 0.2, 0.02], en: [0, h - 0.25, -w / 2 + 0.23], color: '#2a1a12', tinta: false });
      // marco rojo de la puerta
      piso.caja({ tam: [0.16, 2.25, 0.3], en: [-0.93, 0, w / 2 - 0.05], color: o.madera });
      piso.caja({ tam: [0.16, 2.25, 0.3], en: [0.93, 0, w / 2 - 0.05], color: o.madera });
      piso.caja({ tam: [2.1, 0.18, 0.3], en: [0, 2.15, w / 2 - 0.05], color: o.madera });
    } else {
      piso.caja({ tam: [w, h, w], color: o.pared });
      // ventanas de celosía oscuras en las cuatro caras
      for (const [dx, dz, gy] of [[0, 1, 0], [0, -1, 180], [1, 0, 90], [-1, 0, -90]]) {
        piso.caja({ tam: [w * 0.34, h * 0.5, 0.06], en: [dx * (w / 2 + 0.02), h * 0.25, dz * (w / 2 + 0.02)], gira: gy, color: '#3a2418' });
      }
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) piso.caja({ tam: [0.28, h, 0.28], en: [sx * (w / 2), 0, sz * (w / 2)], color: o.madera });
    piso.caja({ tam: [w + 0.3, 0.22, w + 0.3], en: [0, h - 0.22, 0], color: o.madera });       // viga corrida
    if (i > 0) {                                                                                  // barandilla del balcón
      piso.caja({ tam: [w + 0.7, 0.12, w + 0.7], en: [0, 0, 0], color: o.madera });
      piso.caja({ tam: [w + 0.7, 0.08, w + 0.7], en: [0, 0.5, 0], color: o.madera });
    }
    // tejado: pirámide truncada de tejas con el alero levantado en las esquinas
    const R = (w / 2 + VUELO) * Math.SQRT2;
    piso.cilindro({ radio: R, radio2: R * 0.42, alto: ALTO_TEJADO, lados: 4, gira: 45, plana: true, en: [0, h, 0], textura: tTej });
    piso.cilindro({ radio: R * 1.03, radio2: R * 0.97, alto: 0.16, lados: 4, gira: 45, plana: true, en: [0, h - 0.06, 0], color: '#2c3350' });
    // esquinas del alero que se levantan (cuernos)
    const e = (w / 2 + VUELO) * 1.0;
    for (let k = 0; k < 4; k++) {
      const sx = k & 1 ? 1 : -1, sz = k & 2 ? 1 : -1;
      piso.cilindro({ radio: 0.13, radio2: 0.03, alto: 0.7, lados: 6, en: [sx * e, h + 0.02, sz * e], gira: [sz * 30, 0, -sx * 30], color: o.oro });
      // campanilla: pivote en la punta del alero, cuelga hacia abajo
      const c = piso.parte(`campana${i}_${k}`, { en: [sx * e * 1.02, h - 0.05, sz * e * 1.02] });
      c.cilindro({ radio: 0.015, alto: 0.25, en: [0, -0.25, 0], lados: 4, color: '#3a2418', tinta: false });
      c.cilindro({ radio: 0.2, radio2: 0.07, alto: 0.38, en: [0, -0.62, 0], lados: 10, color: o.oro });
      c.esfera({ radio: 0.06, en: [0, -0.66, 0], lados: 6, color: '#8a5a20' });
    }
    if (i === PISOS - 1) {
      const r = piso.parte('remate', { en: [0, h + ALTO_TEJADO, 0] });
      r.cilindro({ radio: 0.12, alto: 3.4, lados: 8, color: o.oro });
      for (let k = 0; k < 9; k++) r.cilindro({ radio: 0.42 - k * 0.025, alto: 0.09, en: [0, 0.5 + k * 0.28, 0], lados: 12, color: o.oro });
      r.esfera({ radio: 0.32, en: [0, 3.6, 0], lados: 12, color: o.oro });
    }
  }
  // el tronco colgado: pivote arriba (en el cuarto piso), cuelga hasta 0,15 m del suelo del piso bajo
  const yTop = ALTURAS[3] + 0.5, yPie = ALTURAS[0] + 0.15;
  const tr = p.parte('tronco', { en: [0, yTop, 0] });
  tr.cilindro({ radio: 0.42, radio2: 0.38, alto: yTop - yPie, en: [0, -(yTop - yPie), 0], lados: 12, textura: tex.madera({ color: o.tronco }) });
  tr.cilindro({ radio: 0.44, alto: 0.06, en: [0, -(yTop - yPie) + 0.4, 0], lados: 12, color: '#3b3b4a' });   // aro de hierro
  tr.cilindro({ radio: 0.44, alto: 0.06, en: [0, -(yTop - yPie) + 1.3, 0], lados: 12, color: '#3b3b4a' });
  return p.fin();
});

const P = (g) => (g && g.userData && g.userData.partes) || null;

/** Mece la pagoda: cada piso al revés del de abajo (la «danza de la serpiente»), el tronco en contra y las campanillas.
 *  `amp` en metros (el piso de arriba se mueve eso; los de abajo, menos). `vel`: oscilaciones por segundo. */
export function mece(g, t, amp = 0.3, vel = 1.6) {
  const p = P(g); if (!p) return;
  const w = 2 * Math.PI * vel;
  for (let i = 0; i < PISOS; i++) {
    const s = (i % 2 ? -1 : 1) * Math.sin(w * t + i * 0.35);
    const a = amp * (0.35 + 0.65 * (i / (PISOS - 1)));
    p['piso' + i].position.x += a * s;
    p['piso' + i].rotation.z += -s * a * 0.03;
    for (let k = 0; k < 4; k++) { const c = p[`campana${i}_${k}`]; if (c) c.rotation.z += Math.sin(w * t * 1.7 + k + i) * Math.min(0.9, amp * 1.6); }
  }
  if (p.tronco) p.tronco.rotation.z += -Math.sin(w * t + 0.9) * amp * 0.025;
}

/** Construcción: k de 0 a 1 saca los pisos uno a uno (cada uno con un pequeño bote al llegar). */
export function construye(g, k) {
  const p = P(g); if (!p) return;
  const n = k * PISOS;
  for (let i = 0; i < PISOS; i++) {
    const v = n - i;
    const piso = p['piso' + i];
    if (v <= 0) { piso.visible = false; continue; }
    const f = Math.min(1, v * 3);
    piso.position.y += (1 - f) * 1.2;
  }
  if (p.tronco) p.tronco.visible = k >= 1;
}

/** Columpia solo el tronco: `angulo` en grados (positivo, la punta hacia la derecha de la pantalla). */
export function columpia(g, angulo) { const p = P(g); if (p && p.tronco) p.tronco.rotation.z += angulo * G; }
