// Los dos barcos de la historia (los comparten los platós puerto, carrera y hielo). Se importan con
//   import '../piezas/barcos.js';
// y se ponen con ['sopera', { en, id: 'sopera' }] y ['navio', { en, id: 'navio' }]. NO se registran otra vez.
//
// Convenio de los dos: la proa a +X, se ven de costado desde +Z, y la LÍNEA DE FLOTACIÓN en y = 0 (el casco sigue por
// debajo hasta -calado: lo tapa el agua o el hielo). Por debajo de la flotación el casco es ROJO: cuando la sopera
// «sube», asoma la franja roja (se ve que sube).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

const MADERA_OSC = '#5b3a24';

// ---------------------------------------------------------------------------------------------------------------------
// LA SOPERA: el barco redondo del aprendiz. Casco de cuenco (9 m × 5,3 m), sin quilla, con dos asas de sopera en proa y
// popa, la caseta en forma de tapa con su pomo y un palo corto. Calado 1,25 m; borda a 1,25 m sobre el agua.
// ---------------------------------------------------------------------------------------------------------------------
registrar('sopera', {
  mundo: 'comun',
  desc: 'Barco redondo como una sopera (9 × 5,3 m): casco de cuenco sin quilla, crema con franja azul, fondo rojo bajo la flotación (y = 0), asas de sopera a proa (+X) y popa, caseta-tapa con pomo y un palo corto con vela y banderín naranja.',
  op: { color: '#f7efd9', banda: '#2a7fd4', fondo: '#d8342c', vela: '#fff3dc', banderin: '#ff8c1a', alargo: 1.7 },
}, (o) => {
  const p = new Pieza('sopera');
  const E = [o.alargo, 1, 1];
  // casco: la parte de abajo (roja, bajo la flotación) y la de arriba (crema)
  p.torno({ perfil: [[0.001, -1.25], [1.3, -1.16], [2.05, -0.82], [2.42, -0.36], [2.52, 0]], lados: 28, escala: E, color: o.fondo });
  p.torno({ perfil: [[2.52, 0], [2.63, 0.45], [2.64, 0.95], [2.56, 1.28]], lados: 28, escala: E, color: o.color, funde: true });
  // franja azul de la sopera
  p.torno({ perfil: [[2.66, 0.52], [2.67, 0.88]], lados: 28, escala: E, color: o.banda, funde: true });
  // borda (canto) y cubierta de tablas
  p.cilindro({ radio: 2.6, alto: 0.12, en: [0, 1.2, 0], escala: E, lados: 28, color: tono(o.color, 0.82) });
  p.cilindro({ radio: 2.45, alto: 0.04, en: [0, 1.3, 0], escala: E, lados: 28, textura: tex.tablones({ color: '#c08a52', tablas: 5, vertical: false, metros: 1.4 }) });
  // asas de sopera (proa y popa)
  const xa = 2.64 * o.alargo;
  for (const s of [1, -1]) p.tubo({ puntos: [[s * (xa - 0.1), 1.05, 0], [s * (xa + 0.55), 1.15, 0], [s * (xa + 0.7), 0.7, 0], [s * (xa + 0.45), 0.35, 0], [s * (xa - 0.08), 0.35, 0]], radio: 0.13, lados: 8, color: o.banda });
  // caseta: la tapa de la sopera, con su franja y su pomo
  const xt = -0.9;
  p.esfera({ radio: 1.35, media: true, en: [xt, 1.32, 0], escala: [1.35, 0.85, 1.05], lados: 24, color: o.color });
  p.cilindro({ radio: 1.37, alto: 0.2, en: [xt, 1.32, 0], escala: [1.35, 1, 1.05], lados: 24, color: o.banda, funde: true });
  p.cilindro({ radio: 0.12, alto: 0.25, en: [xt, 1.32 + 1.12, 0], lados: 10, color: o.banda });
  p.esfera({ radio: 0.3, en: [xt, 1.32 + 1.48, 0], lados: 14, color: o.banda });
  // ojos de buey en la tapa
  for (const dx of [-0.75, 0.75]) p.cilindro({ radio: 0.2, alto: 0.06, centro: true, en: [xt + dx, 1.85, 1.22], gira: [90, 0, 0], lados: 14, emite: '#ffe7a0', fuerza: 0.6, color: '#ffe7a0' });
  // palo corto, verga, vela y banderín
  const xm = 1.9, hm = 5.2, yb = 1.3;
  p.cilindro({ radio: 0.13, radio2: 0.09, alto: hm, en: [xm, yb, 0], lados: 8, color: MADERA_OSC });
  p.cilindro({ radio: 0.06, alto: 2.8, centro: true, en: [xm + 0.1, yb + hm - 0.6, 0], gira: [90, 0, 0], lados: 6, color: MADERA_OSC });
  p.caja({ tam: [0.05, 2.3, 2.6], centro: true, en: [xm + 0.14, yb + hm - 1.85, 0], textura: tex.tela({ color: o.vela, color2: o.banderin, rayas: 0, metros: 1.6 }) });
  p.extrusion({ forma: [[0, 0], [0.9, 0.2], [0, 0.42]], fondo: 0.03, en: [xm + 0.05, yb + hm - 0.05, 0], color: o.banderin });
  return p.fin();
});

// ---------------------------------------------------------------------------------------------------------------------
// EL NAVÍO: el barco del maestro. Alto, estrecho, afilado y de costados RECTOS (11 m de eslora, 2,7 de manga, borda a
// 2,4 m sobre el agua, calado 1,6). Dos mitades con su pivote en la cuaderna maestra (x = 0, y = 0) para partirlo:
//   partes.proa.rotation.z = +0.4 (la proa se levanta)  ·  partes.popa.rotation.z = -0.4 (la popa se levanta)
// La opción `roto` (0..1) lo deja ya partido.
// ---------------------------------------------------------------------------------------------------------------------
registrar('navio', {
  mundo: 'comun',
  desc: 'Navío alto, estrecho y afilado de costados rectos (11 × 2,7 m; borda a 2,4 m sobre la flotación y = 0), de roble oscuro con franja azul y fondo rojo, dos palos altos con velas blancas, bauprés a proa (+X). partes.proa / partes.popa giran en Z para partirlo por la mitad; `roto` 0..1.',
  op: { color: '#8a5530', banda: '#2456c8', fondo: '#d8342c', vela: '#fbf6ea', banderin: '#2456c8', roto: 0 },
}, (o) => {
  const p = new Pieza('navio');
  const madera = tex.tablones({ color: o.color, tablas: 6, vertical: false, metros: 1.6 });
  const cubierta = tex.tablones({ color: '#c79a62', tablas: 4, vertical: false, metros: 1.2 });
  const B = 1.35, H = 2.4, C = 1.6;
  const mitad = (q, forma, formaFondo) => {
    q.extrusion({ forma: formaFondo, fondo: C, en: [0, -C / 2, 0], gira: [-90, 0, 0], color: o.fondo });
    q.extrusion({ forma, fondo: H, en: [0, H / 2, 0], gira: [-90, 0, 0], textura: madera, funde: true });
    const banda = forma.map(([x, z]) => [x * 1.01, z * 1.04]);
    q.extrusion({ forma: banda, fondo: 0.32, en: [0, H - 0.55, 0], gira: [-90, 0, 0], color: o.banda });
    q.extrusion({ forma: forma.map(([x, z]) => [x * 0.97, z * 0.9]), fondo: 0.03, en: [0, H + 0.01, 0], gira: [-90, 0, 0], textura: cubierta });
  };
  const ang = o.roto * 0.4;
  // PROA (x > 0): afilada
  const proa = p.parte('proa', { en: [0, 0, 0], gira: [0, 0, ang * 57.3] });
  mitad(proa, [[0, -B], [2.6, -B], [5.6, 0], [2.6, B], [0, B]], [[0, -B * 0.85], [2.4, -B * 0.85], [5.2, 0], [2.4, B * 0.85], [0, B * 0.85]]);
  // roda afilada: la proa se ve de punta también de costado
  proa.extrusion({ forma: [[4.9, -C], [5.6, -C], [6.4, 0.4], [7.3, H + 0.7], [5.4, H]], fondo: 0.5, color: o.color, textura: madera });
  proa.tubo({ puntos: [[5.2, H, 0], [6.6, H + 0.8, 0], [7.8, H + 1.5, 0]], radio: 0.1, lados: 6, color: MADERA_OSC });
  const xf = 2.3, hf = 8.4;
  proa.cilindro({ radio: 0.14, radio2: 0.09, alto: hf, en: [xf, H, 0], lados: 8, color: MADERA_OSC });
  for (const [y, w, h] of [[H + 2.4, 3.0, 2.3], [H + 5.0, 2.4, 1.9]]) {
    proa.cilindro({ radio: 0.06, alto: w + 0.4, centro: true, en: [xf + 0.1, y + h + 0.1, 0], gira: [90, 0, 0], lados: 6, color: MADERA_OSC });
    proa.caja({ tam: [0.05, h, w], en: [xf + 0.14, y, 0], textura: tex.tela({ color: o.vela, color2: o.vela, rayas: 0, metros: 1.6 }) });
  }
  // POPA (x < 0): recta, con su castillo
  const popa = p.parte('popa', { en: [0, 0, 0], gira: [0, 0, -ang * 57.3] });
  mitad(popa, [[-5.4, -B * 0.9], [0, -B], [0, B], [-5.4, B * 0.9]], [[-5.0, -B * 0.75], [0, -B * 0.85], [0, B * 0.85], [-5.0, B * 0.75]]);
  popa.caja({ tam: [2.2, 1.3, B * 1.8], en: [-4.2, H, 0], textura: madera });
  popa.caja({ tam: [2.3, 0.12, B * 1.9], en: [-4.2, H + 1.3, 0], color: o.banda });
  for (const dz of [0.6, -0.6]) popa.cilindro({ radio: 0.16, alto: 0.05, centro: true, en: [-4.2 + dz, H + 0.7, B * 0.91], gira: [90, 0, 0], lados: 12, emite: '#ffe7a0', fuerza: 0.6, color: '#ffe7a0' });
  const xm = -1.8, hm = 10.5;
  popa.cilindro({ radio: 0.16, radio2: 0.1, alto: hm, en: [xm, H, 0], lados: 8, color: MADERA_OSC });
  for (const [y, w, h] of [[H + 2.6, 3.4, 2.8], [H + 5.8, 2.8, 2.3], [H + 8.4, 2.0, 1.4]]) {
    popa.cilindro({ radio: 0.06, alto: w + 0.4, centro: true, en: [xm + 0.1, y + h + 0.1, 0], gira: [90, 0, 0], lados: 6, color: MADERA_OSC });
    popa.caja({ tam: [0.05, h, w], en: [xm + 0.15, y, 0], textura: tex.tela({ color: o.vela, color2: o.vela, rayas: 0, metros: 1.6 }) });
  }
  popa.extrusion({ forma: [[0, 0], [1.3, 0.25], [0, 0.5]], fondo: 0.03, en: [xm + 0.05, H + hm - 0.05, 0], color: o.banderin });
  return p.fin();
});
