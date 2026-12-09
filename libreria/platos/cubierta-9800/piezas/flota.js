// La flota de la historia (la comparten los platós mar, cubierta y abajo). Se importa con  import '../piezas/flota.js';
// y NO se registra otra vez. Cuatro piezas:
//   corbeta   barco escolta gris de la Segunda Guerra (18 m; proa a +X; se ve de costado desde +Z). LÍNEA DE FLOTACIÓN en
//             y = 0 (el casco rojo sigue hasta y = -1,2); cubierta a y = 2. `erizo: true` monta el erizo en la proa
//             (partes.erizo), `cargas: true` pone la rampa de barriles en la popa. `numero` va pintado en el costado.
//   erizo     el lanzador «Hedgehog»: base verde oliva (1,3 × 1,1 m, 0,5 de alto) con 24 bombitas en 4 filas que apuntan
//             hacia +X y arriba. partes.bombas (visible = false: ya disparadas). Alto total ~1,2 m.
//   bombita   una bomba del erizo suelta (0,6 m de largo; la punta hacia +X): para hacerla volar con alFotograma.
//   submarino submarino gris (14 m; proa a +X): `en` es el CENTRO del casco (el casco va de y-1,1 a y+1,1, la torre encima).
//   haz       el haz del sonar: cono translúcido cian con el vértice en el origen, abriéndose hacia +X (`largo` 14 m,
//             `radio` 4 m). partes.haz gira en Z (negativo = apunta más abajo); `inclina` en grados.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const GRIS = '#9aa8bc', GRIS_CLARO = '#e3e8ef', ROJO = '#d8342c', NEGRO = '#2b2d38', OLIVA = '#6f8a4a';

function bombas(p, o) {
  const b = p.parte('bombas', { en: [0, 0.5, 0] });
  for (let fila = 0; fila < 4; fila++) {
    for (let c = 0; c < 6; c++) {
      const x = -0.42 + fila * 0.28, z = -0.45 + c * 0.18, y = 0.05 + fila * 0.08;
      // vástago y bomba inclinados 35° hacia +X
      b.cilindro({ radio: 0.03, alto: 0.25, en: [x, y, z], gira: [0, 0, -35], color: NEGRO, lados: 6 });
      b.cilindro({ radio: 0.075, alto: 0.34, en: [x + 0.16, y + 0.2, z], gira: [0, 0, -35], color: o.bomba, lados: 10, centro: true, funde: true });
      b.cilindro({ radio: 0.077, alto: 0.06, en: [x + 0.2, y + 0.26, z], gira: [0, 0, -35], color: '#f2c230', lados: 10, centro: true, funde: true });
      b.esfera({ radio: 0.075, en: [x + 0.26, y + 0.34, z], color: o.bomba, lados: 10, funde: true });
    }
  }
}

registrar('erizo', {
  mundo: 'comun',
  desc: 'Lanzador antisubmarino «erizo» (Hedgehog): base verde oliva de 1,3 × 1,1 m con 24 bombitas en 4 filas inclinadas hacia +X. partes.bombas (ocúltalas para «ya disparado").',
  op: { color: OLIVA, bomba: '#4c5a3a', cargado: true },
}, (o) => {
  const p = new Pieza('erizo');
  p.caja({ tam: [1.3, 0.35, 1.25], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [1.15, 0.15, 1.1], en: [0, 0.35, 0], color: o.color, funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.9, 0.5, 0.08], en: [0, 0.2, s * 0.66], color: '#5b7239' });
  bombas(p, o);
  const g = p.fin();
  if (!o.cargado) g.userData.partes.bombas.visible = false;
  return g;
});

registrar('bombita', {
  mundo: 'comun',
  desc: 'Una bomba del erizo suelta (0,6 m; la punta hacia +X; el centro en el origen), con su anillo amarillo y aletas.',
  op: { color: '#4c5a3a' },
}, (o) => {
  const p = new Pieza('bombita');
  p.cilindro({ radio: 0.12, alto: 0.4, gira: [0, 0, -90], centro: true, color: o.color, lados: 12 });
  p.esfera({ radio: 0.12, en: [0.2, 0, 0], color: o.color, lados: 12, funde: true });
  p.cilindro({ radio: 0.125, alto: 0.07, gira: [0, 0, -90], centro: true, en: [0.06, 0, 0], color: '#f2c230', lados: 12, funde: true });
  p.cilindro({ radio: 0.05, alto: 0.25, gira: [0, 0, -90], centro: true, en: [-0.3, 0, 0], color: NEGRO, lados: 8 });
  for (const a of [0, 90]) p.caja({ tam: [0.18, 0.3, 0.03], centro: true, en: [-0.38, 0, 0], gira: [a, 0, 0], color: NEGRO, funde: true });
  return p.fin();
});

registrar('corbeta', {
  mundo: 'comun',
  desc: 'Corbeta escolta gris de la Segunda Guerra (18 × 3,2 m; flotación en y = 0, cubierta a y = 2; proa a +X): puente blanco, chimenea con franja, mástil, número en el costado. `erizo` monta el erizo en la proa (partes.erizo, en x = 5,6); `cargas` pone una rampa de barriles negros en la popa (partes.cargas).',
  op: { largo: 18, color: GRIS, franja: '#f2a516', numero: 'K-24', erizo: false, cargas: false, bandera: '#e23b3b' },
}, (o) => {
  const p = new Pieza('corbeta');
  const L = o.largo, h = L / 2;
  // casco: obra viva roja y obra muerta gris (perfil lateral extruido)
  p.extrusion({ forma: [[-h + 0.8, -1.2], [h - 2.2, -1.2], [h - 0.2, 0], [-h, 0]], fondo: 2.8, color: ROJO });
  p.extrusion({ forma: [[-h, 0], [h - 0.2, 0], [h + 0.7, 2.5], [h - 2, 2.1], [-h, 2.0]], fondo: 3.2, color: o.color, funde: true });
  p.extrusion({ forma: [[-h, 0.05], [h - 0.15, 0.05], [h - 0.05, 0.3], [-h, 0.3]], fondo: 3.24, color: NEGRO });
  p.cartel({ texto: o.numero, tam: [1.8, 0.75], en: [h - 3.2, 1.15, 1.63], fondo: o.color, colorTexto: '#1d2233', borde: o.color });
  // cubierta
  p.caja({ tam: [L - 0.6, 0.08, 3.0], en: [-0.2, 1.98, 0], textura: tex.tablones({ color: '#c49a62', tablas: 6, vertical: false, metros: 1.6 }) });
  // borda (barandilla baja)
  for (const s of [-1, 1]) p.caja({ tam: [L - 1, 0.45, 0.07], en: [-0.4, 2.05, s * 1.55], color: GRIS_CLARO });
  // puente
  p.caja({ tam: [3.6, 2.0, 2.6], en: [1.6, 2.05, 0], color: GRIS_CLARO });
  p.caja({ tam: [2.7, 1.3, 2.4], en: [1.8, 4.05, 0], color: GRIS_CLARO, funde: false });
  p.caja({ tam: [2.75, 0.4, 2.45], en: [1.8, 4.6, 0], color: '#1f3a5a', emite: '#7fd2ff', fuerza: 0.5 });
  p.caja({ tam: [3.0, 0.12, 2.7], en: [1.8, 5.35, 0], color: o.color });
  // chimenea
  p.cilindro({ radio: 0.75, radio2: 0.7, alto: 2.6, en: [-1.8, 2.05, 0], color: GRIS_CLARO, lados: 16 });
  p.cilindro({ radio: 0.76, alto: 0.45, en: [-1.8, 3.6, 0], color: o.franja, lados: 16, funde: true });
  p.cilindro({ radio: 0.77, alto: 0.35, en: [-1.8, 4.65, 0], color: NEGRO, lados: 16, funde: true });
  // mástil y bandera
  p.cilindro({ radio: 0.09, radio2: 0.06, alto: 5.5, en: [0.4, 5.4, 0], color: NEGRO, lados: 6 });
  p.cilindro({ radio: 0.05, alto: 2.2, centro: true, en: [0.4, 9.6, 0], gira: [90, 0, 0], color: NEGRO, lados: 6 });
  p.extrusion({ forma: [[0, 0], [1.1, 0.25], [0, 0.6]], fondo: 0.03, en: [-h + 0.4, 3.6, 0], color: o.bandera });
  p.cilindro({ radio: 0.05, alto: 1.7, en: [-h + 0.4, 2.0, 0], color: NEGRO, lados: 6 });
  // cañón de popa pequeño (para que se lea como buque de guerra)
  p.cilindro({ radio: 0.45, alto: 0.5, en: [-4.6, 2.05, 0], color: o.color, lados: 12 });
  p.cilindro({ radio: 0.09, alto: 1.6, en: [-5.2, 2.35, 0], gira: [0, 0, 80], color: NEGRO, lados: 8 });
  if (o.erizo) {
    const e = p.parte('erizo', { en: [h - 3.4, 2.02, 0] });
    e.caja({ tam: [1.3, 0.35, 1.25], color: OLIVA });
    e.caja({ tam: [1.15, 0.15, 1.1], en: [0, 0.35, 0], color: OLIVA, funde: true });
    bombas(e, { bomba: '#4c5a3a' });
  }
  if (o.cargas) {
    const c = p.parte('cargas', { en: [-h + 1.6, 2.02, 0] });
    c.caja({ tam: [2.4, 0.25, 1.4], en: [0, 0, 0], gira: [0, 0, -8], color: NEGRO });
    for (let i = 0; i < 4; i++) {
      c.cilindro({ radio: 0.32, alto: 0.75, en: [0.9 - i * 0.62, 0.3 + i * 0.08, 0], color: '#2e3442', lados: 14 });
      c.cilindro({ radio: 0.33, alto: 0.07, en: [0.9 - i * 0.62, 0.62 + i * 0.08, 0], color: '#f2c230', lados: 14, funde: true });
    }
  }
  return p.fin();
});

registrar('submarino', {
  mundo: 'comun',
  desc: 'Submarino gris oscuro (14 m; proa a +X; `en` = centro del casco, radio 1,1) con torre, periscopio y franja.',
  op: { color: '#6a7686', torre: '#57616f' },
}, (o) => {
  const p = new Pieza('submarino');
  p.cilindro({ radio: 1.1, alto: 10, gira: [0, 0, 90], centro: true, color: o.color, lados: 20 });
  p.esfera({ radio: 1.1, en: [5, 0, 0], escala: [2.0, 1, 1], color: o.color, lados: 20, funde: true });
  p.cilindro({ radio: 1.1, radio2: 0.15, alto: 3.2, gira: [0, 0, 90], en: [-5, 0, 0], color: o.color, lados: 20, funde: true });
  p.caja({ tam: [2.8, 1.7, 1.1], en: [0.8, 0.8, 0], color: o.torre });
  p.cilindro({ radio: 0.07, alto: 1.6, en: [1.4, 2.4, 0], color: NEGRO, lados: 6 });
  p.cilindro({ radio: 1.12, alto: 0.35, gira: [0, 0, 90], centro: true, en: [-2.5, 0, 0], color: '#c94a3a', lados: 20 });
  p.caja({ tam: [0.15, 1.6, 0.1], centro: true, en: [-7.6, 0, 0], color: NEGRO });
  for (const x of [3, 1.5, -1, -2.8]) p.cilindro({ radio: 0.15, alto: 0.05, centro: true, en: [x, 0.35, 1.08], gira: [90, 0, 0], color: '#f6e7a0', emite: '#ffe7a0', fuerza: 0.8, lados: 10 });
  return p.fin();
});

registrar('haz', {
  mundo: 'comun',
  desc: 'Haz del sonar: cono translúcido cian (vértice en el origen, se abre hacia +X; `largo` 14, `radio` 4). partes.haz gira en Z (negativo = más abajo).',
  op: { largo: 14, radio: 4, inclina: -18, color: '#6ff2ff' },
}, (o) => {
  const p = new Pieza('haz');
  const hz = p.parte('haz', { en: [0, 0, 0], gira: [0, 0, o.inclina] });
  hz.cilindro({ radio: o.radio, radio2: 0.05, alto: o.largo, gira: [0, 0, 90], en: [o.largo, 0, 0], color: o.color, emite: o.color, fuerza: 0.7, alfa: 0.32, tinta: false, sombra: false, lados: 28, abierto: true });
  return p.fin();
});
