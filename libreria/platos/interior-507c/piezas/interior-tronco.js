// Piezas del plató «interior» (dentro de la pagoda). Tres registros, todos con el prefijo del plató:
//
//   'interior-tronco'    el tronco gigante (radio 0,4; de y = 0,15 a y = 10,3) colgado de dos cadenas de hierro que suben
//                        hasta el gancho de la viga maestra (y = 13,7). Ponlo en [0, 0, 0].
//                        partes.tronco: pivote en el gancho [0, 13.7, 0] -> rotation.z lo columpia (positivo = la punta
//                        hacia la izquierda de la pantalla); position.y lo sube.
//   'interior-pisos'     el pozo: cuatro pisos de vigas rojas que dejan un hueco central de 2 × 2 m (de x, z = −1 a 1), con
//                        galería de tablones (fondo y lados) y barandilla, los pilares rojos de las paredes y la viga maestra
//                        de arriba. Ponlo en [0, 0, 0]. partes.viga1..viga4 (pivote en el centro de cada piso, y = 3,2 / 6,2
//                        / 9,2 / 12,2: lo alto de la viga, donde se pisa la galería es + 0,12).
//   'interior-farolillo' farolillo de papel rojo colgado (el origen es el punto de donde cuelga; cuelga `alto` m), con luz.
//
// En un acto:   import { baja, columpia, meceVigas, Y_PISOS, Y_GANCHO } from '../piezas/interior-tronco.js';
//   alFotograma(tl, { piezas }) { baja(piezas.tronco, suave(tl, 0.2, 2)); }          // plano 8: 0 = arriba, 1 = en su sitio
//   alFotograma(tl, { piezas }) { columpia(piezas.tronco, 3 * Math.sin(tl * 4)); }    // grados
//   alFotograma(tl, { piezas }) { meceVigas(piezas.pisos, tl, 0.1); }                 // plano 16: cada piso al revés del de abajo
//   (choque: las vigas del hueco están a 1,0 m del eje; el tronco toca la viga del piso 1 con unos 3,2° de columpio.)
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const G = Math.PI / 180;
export const Y_GANCHO = 13.7;                 // pivote del tronco
export const Y_PUNTA = 0.15;                  // la punta, a un palmo del suelo
export const Y_CABEZA = 10.3;                 // donde acaba el tronco y empiezan las cadenas
export const Y_PISOS = [3.2, 6.2, 9.2, 12.2]; // lo alto de las vigas de cada piso (viga1..viga4)
export const HUECO = 1.0;                     // medio lado del hueco central
export const SUBE = 8;                        // cuánto sube el tronco con baja(g, 0)
const SALA = 6.4;                             // ancho y fondo interiores de la sala
const HIERRO = '#33333f';

registrar('interior-tronco', {
  mundo: 'medieval',
  desc: 'Tronco gigante (10 m, radio 0,4) colgado de dos cadenas hasta un gancho a 13,7 m; su punta queda a 0,15 m del suelo. partes.tronco (pivote en el gancho).',
  op: { color: '#b07a45', hierro: HIERRO },
}, (o) => {
  const p = new Pieza('interior-tronco');
  const tr = p.parte('tronco', { en: [0, Y_GANCHO, 0] });
  const largo = Y_CABEZA - Y_PUNTA, base = Y_PUNTA - Y_GANCHO;   // y local de la punta
  const mad = tex.madera({ color: o.color, semilla: 3 });
  tr.cilindro({ radio: 0.4, radio2: 0.37, alto: largo, en: [0, base, 0], lados: 16, textura: mad });
  // la punta: corte claro con sus anillos (un disco apenas por encima de la cara de abajo, por dentro del radio)
  tr.cilindro({ radio: 0.3, alto: 0.012, en: [0, base - 0.006, 0], lados: 16, color: '#e8c48a', tinta: false, sombra: false });
  tr.cilindro({ radio: 0.16, alto: 0.014, en: [0, base - 0.008, 0], lados: 14, color: '#c99a5e', tinta: false, sombra: false });
  // aros de hierro
  for (const y of [0.35, 1.4, 4.5, 7.6, largo - 0.45]) tr.cilindro({ radio: 0.415, alto: 0.09, en: [0, base + y, 0], lados: 16, color: o.hierro });
  // nudos (rompen la línea recta del fuste)
  tr.esfera({ radio: 0.12, en: [0.36, base + 2.6, 0.12], achata: 0.7, color: '#8a5a33' });
  tr.esfera({ radio: 0.1, en: [-0.3, base + 5.8, 0.22], achata: 0.7, color: '#8a5a33' });
  // cabeza: argolla de hierro y las dos cadenas que suben al gancho
  const yc = Y_CABEZA - Y_GANCHO;
  tr.cilindro({ radio: 0.39, alto: 0.12, en: [0, yc - 0.06, 0], lados: 16, color: o.hierro });
  for (const s of [-1, 1]) {
    const x0 = s * 0.26, x1 = s * 0.06, n = 24;
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n, x = x0 + (x1 - x0) * k, y = yc + (0 - yc) * k;
      const inclina = Math.atan2(x1 - x0, -yc) / G;
      tr.caja({ tam: i % 2 ? [0.035, 0.17, 0.11] : [0.11, 0.17, 0.035], centro: true, en: [x, y, 0], gira: [0, 0, -inclina], color: o.hierro, funde: i > 0 });
    }
  }
  tr.esfera({ radio: 0.13, en: [0, -0.02, 0], color: o.hierro });   // el gancho
  return p.fin();
});

registrar('interior-pisos', {
  mundo: 'medieval',
  desc: 'Pozo de la pagoda: cuatro pisos de vigas rojas con hueco central de 2 × 2 m, galerías, barandillas, pilares y viga maestra. partes.viga1..viga4.',
  op: { rojo: '#d8352a', tablas: '#b98a55', oro: '#f2b632' },
}, (o) => {
  const p = new Pieza('interior-pisos', { tinta: 'edificio' });
  const L = SALA / 2 - 0.04;                 // hasta dónde llegan (sin meterse en la pared)
  const tTab = tex.tablones({ color: o.tablas });
  const mRoja = tex.madera({ color: o.rojo, semilla: 7 });
  // pilares rojos pegados a las paredes (esquinas y centro de cada lateral y del fondo)
  const pil = [[-L + 0.2, -L + 0.2], [L - 0.2, -L + 0.2], [-L + 0.2, 1.2], [L - 0.2, 1.2], [-L + 0.2, -1.6], [L - 0.2, -1.6], [-L + 0.2, L - 0.2], [L - 0.2, L - 0.2]];
  for (const [x, z] of pil) {
    p.cilindro({ radio: 0.2, alto: 14.5, en: [x, 0, z], lados: 12, textura: mRoja });
    p.cilindro({ radio: 0.27, alto: 0.3, en: [x, 0, z], lados: 12, color: '#bdb3a3' });   // basa de piedra
  }
  // viga maestra (de ella cuelga el gancho del tronco) y su cruce
  p.caja({ tam: [SALA - 0.1, 0.5, 0.5], en: [0, Y_GANCHO + 0.1, 0], textura: mRoja });
  p.caja({ tam: [0.4, 0.4, SALA - 0.1], en: [0, Y_GANCHO + 0.2, 0], textura: mRoja });
  p.caja({ tam: [0.6, 0.12, 0.6], en: [0, Y_GANCHO + 0.02, 0], color: o.oro });

  Y_PISOS.forEach((y, i) => {
    const v = p.parte('viga' + (i + 1), { en: [0, y, 0] });
    const H = 0.42, A = 0.3;   // canto y ancho de las vigas
    // las cuatro vigas del hueco (cruzan de pared a pared)
    for (const s of [-1, 1]) {
      v.caja({ tam: [2 * L, H, A], en: [0, -H, s * (HUECO + A / 2)], textura: mRoja });
      v.caja({ tam: [A, H - 0.02, 2 * L], en: [s * (HUECO + A / 2), -H + 0.01, 0], textura: mRoja, funde: true });
    }
    // cabezas doradas en los cruces
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) v.caja({ tam: [A + 0.06, 0.1, A + 0.06], en: [sx * (HUECO + A / 2), -H - 0.05, sz * (HUECO + A / 2)], color: o.oro });
    // galería de tablones: fondo y los dos lados (delante se deja abierto para ver el pozo desde abajo)
    const g0 = HUECO + A;
    v.caja({ tam: [2 * L, 0.12, L - g0], en: [0, 0, -(g0 + L) / 2], textura: tTab });
    for (const s of [-1, 1]) v.caja({ tam: [L - g0, 0.12, L + g0], en: [s * (g0 + L) / 2, 0, (L - g0) / 2 - g0 + g0], textura: tTab, funde: true });
    // vigas de apoyo bajo la galería (dan ritmo al techo visto desde abajo)
    for (const x of [-2.2, 2.2]) v.caja({ tam: [0.2, 0.26, 2 * L], en: [x, -0.26, 0], color: '#8f2a22' });
    // barandilla sobre el borde del hueco (fondo y lados)
    const yb = 0.12;
    v.caja({ tam: [2 * g0, 0.08, 0.08], en: [0, yb + 0.85, -g0 + 0.05], textura: mRoja });
    for (const s of [-1, 1]) v.caja({ tam: [0.08, 0.08, 2 * g0], en: [s * (g0 - 0.05), yb + 0.85, 0], textura: mRoja });
    for (let k = 0; k <= 4; k++) {
      const c = -g0 + 0.05 + k * (2 * g0 - 0.1) / 4;
      v.caja({ tam: [0.07, 0.85, 0.07], en: [c, yb, -g0 + 0.05], textura: mRoja });
      for (const s of [-1, 1]) if (k > 0) v.caja({ tam: [0.07, 0.85, 0.07], en: [s * (g0 - 0.05), yb, c], textura: mRoja });
    }
  });
  return p.fin();
});

registrar('interior-farolillo', {
  mundo: 'medieval',
  desc: 'Farolillo de papel rojo colgado de su cordel (el origen es el punto de donde cuelga). Emite y da luz cálida.',
  op: { alto: 0.8, color: '#ff5a3a', luz: true, fuerza: 1.8, alcance: 6.5, colorLuz: '#ffc888' },
}, (o) => {
  const p = new Pieza('interior-farolillo');
  const h = o.alto;
  p.cilindro({ radio: 0.012, alto: h - 0.3, en: [0, -(h - 0.3), 0], lados: 5, color: HIERRO, tinta: false });
  p.cilindro({ radio: 0.12, alto: 0.06, en: [0, -h + 0.24, 0], lados: 12, color: '#2a2230' });
  p.esfera({ radio: 0.24, achata: 1.15, en: [0, -h, 0], lados: 16, color: o.color, emite: o.color, fuerza: 1.5 });
  p.cilindro({ radio: 0.12, alto: 0.06, en: [0, -h - 0.33, 0], lados: 12, color: '#2a2230' });
  p.cilindro({ radio: 0.015, alto: 0.18, en: [0, -h - 0.5, 0], lados: 5, color: '#f2b632', tinta: false });
  if (o.luz) p.luz({ en: [0, -h, 0.05], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});

const P = (g) => (g && g.userData && g.userData.partes) || null;

/** Baja el tronco: k = 0 lo deja SUBE m más arriba (asomando por lo alto del pozo), k = 1 en su sitio (punta a 0,15 m). */
export function baja(g, k) {
  const p = P(g); if (!p || !p.tronco) return;
  const c = Math.max(0, Math.min(1, k));
  p.tronco.position.y += (1 - c) * SUBE;
}

/** Columpia el tronco desde el gancho: `angulo` en grados (positivo, la punta hacia la izquierda de la pantalla). */
export function columpia(g, angulo) { const p = P(g); if (p && p.tronco) p.tronco.rotation.z += angulo * G; }

/** Mece las vigas de cada piso, cada una al revés de la de abajo. `amp` en metros (el piso de arriba; los de abajo menos);
 *  `vel` en oscilaciones por segundo. Para que «el tronco las devuelva», multiplica `amp` por algo que caiga a 0. */
export function meceVigas(g, t, amp = 0.1, vel = 1.4) {
  const p = P(g); if (!p) return;
  const w = 2 * Math.PI * vel;
  for (let i = 0; i < Y_PISOS.length; i++) {
    const v = p['viga' + (i + 1)]; if (!v) continue;
    const s = (i % 2 ? -1 : 1) * Math.sin(w * t + i * 0.4);
    const a = amp * (0.5 + 0.5 * i / (Y_PISOS.length - 1));
    v.position.x += a * s;
    v.rotation.z += -s * a * 0.04;
  }
}
