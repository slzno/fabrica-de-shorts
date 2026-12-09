// Arbolito de vivero que se dobla, se parte y engorda (lo comparten patio, patio_verano, invernadero, plaza y malecón).
// En el plató:  import '../piezas/arbolito.js';   ['arbolito', { en: [0, 0, 0], alto: 2, grosor: 0.05, id: 'heroe' }]
// En un acto:   import { dobla, parte, engorda, mece } from '../piezas/arbolito.js';
//   alFotograma(_, { t, piezas }) { mece(piezas.heroe, t, 30, 2.5); }
//
// Partes (grupo.userData.partes): `planta` (pivote en la base del tronco, dentro de la maceta si la hay), `arriba`
// (pivote en el punto de rotura, a `rotura` del tronco) y `copa` (dentro de `arriba`). Todas vuelven solas a su reposo.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, mezclaColor, azar } from '../motor/src/util.js';

const G = Math.PI / 180;

registrar('arbolito', {
  mundo: 'naturaleza',
  desc: 'Arbolito de vivero (alto total `alto` m, tronco de radio `grosor`, copa de bolas de radio `copa`), con maceta opcional. partes.planta (base), partes.arriba (rotura), partes.copa.',
  op: { alto: 2, grosor: 0.05, copa: 0.55, color: '#4faa3c', tronco: '#8a5a33', maceta: null, rotura: 0.5, semilla: 1 },
}, (o) => {
  const p = new Pieza('arbolito');
  const r = azar(o.semilla);
  let y0 = 0;
  if (o.maceta) {
    const hp = Math.min(0.45, 0.2 + o.alto * 0.05), rp = Math.max(0.16, Math.min(0.34, o.grosor * 2.2 + 0.12));
    p.torno({ perfil: [[rp * 0.72, 0], [rp, hp * 0.86], [rp * 1.08, hp * 0.88], [rp * 1.08, hp], [0.001, hp]], lados: 14, color: o.maceta });
    p.cilindro({ radio: rp * 0.98, alto: 0.02, en: [0, hp - 0.01, 0], lados: 14, color: '#6b4428', funde: true });
    y0 = hp;
  }
  const H = o.alto - y0;
  const ht = Math.max(H * 0.3, H - o.copa * 1.5);   // alto del tronco hasta la copa
  const yr = ht * o.rotura;
  const g = o.grosor;

  const planta = p.parte('planta', { en: [0, y0, 0] });
  planta.torno({ perfil: [[g * 1.7, 0], [g * 1.15, Math.min(0.12, yr * 0.3)], [g * 1.02, yr]], lados: 9, color: o.tronco });

  const arriba = planta.parte('arriba', { en: [0, yr, 0] });
  arriba.cilindro({ radio: g, radio2: g * 0.7, alto: ht - yr + o.copa * 0.4, lados: 9, en: [0, 0, 0], color: o.tronco });
  if (o.alto > 2.5) {   // dos ramitas en los altos y flacos
    arriba.cilindro({ radio: g * 0.45, radio2: g * 0.25, alto: o.copa * 0.9, lados: 6, en: [0, (ht - yr) * 0.55, 0], gira: [0, 0, -38], color: o.tronco });
    arriba.cilindro({ radio: g * 0.45, radio2: g * 0.25, alto: o.copa * 0.8, lados: 6, en: [0, (ht - yr) * 0.35, 0], gira: [0, 0, 40], color: o.tronco });
  }

  const R = o.copa;
  const copa = arriba.parte('copa', { en: [0, ht - yr + R * 0.55, 0] });
  copa.esfera({ radio: R, en: [0, 0, 0], lados: 12, color: o.color });
  const n = 5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + r.entre(-0.3, 0.3);
    copa.esfera({ radio: R * r.entre(0.55, 0.72), en: [Math.cos(a) * R * 0.78, R * r.entre(-0.25, 0.3), Math.sin(a) * R * 0.7], lados: 10, color: tono(o.color, r.entre(0.86, 1.04)) });
  }
  copa.esfera({ radio: R * 0.62, en: [r.entre(-0.15, 0.15) * R, R * 0.72, 0.05], lados: 10, color: mezclaColor(o.color, '#eaff8a', 0.18) });
  return p.fin();
});

const partes = (g) => (g && g.userData && g.userData.partes) || null;

/** Dobla el arbolito `grados` hacia la derecha de la pantalla (+X; negativo, a la izquierda): curva repartida en dos tramos. */
export function dobla(g, grados) {
  const P = partes(g); if (!P) return;
  P.planta.rotation.z = -grados * 0.42 * G;
  P.arriba.rotation.z = -grados * 0.58 * G;
}

/** Lo mece: `amp` grados, `frec` vaivenes por segundo, con `t` en segundos (función pura de t). */
export function mece(g, t, amp = 20, frec = 2, fase = 0) {
  dobla(g, amp * Math.sin((t * frec + fase) * 6.283));
}

/** Lo parte por la rotura: k de 0 (entero) a 1 (la mitad de arriba caída 100° hacia `sentido` (1 = derecha, −1 = izquierda)). */
export function parte(g, k, sentido = 1) {
  const P = partes(g); if (!P) return;
  const kk = Math.max(0, Math.min(1, k));
  P.arriba.rotation.z += -sentido * kk * kk * 100 * G;
  P.arriba.position.x += sentido * kk * 0.12;
}

/** Engorda el tronco `f` veces (1 = como está) y lo achata un poco; la copa conserva su tamaño. */
export function engorda(g, f) {
  const P = partes(g); if (!P) return;
  const baja = 1 / (1 + (f - 1) * 0.12);
  P.planta.scale.set(f, baja, f);
  P.copa.scale.set(1 / f, 1 / baja, 1 / f);
}
