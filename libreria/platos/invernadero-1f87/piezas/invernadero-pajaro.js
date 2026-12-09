// Pajarito redondo del plató «invernadero» (el que se posa en la copa de `flaco` y lo dobla).
// En el plató:  import '../piezas/invernadero-pajaro.js';   ['invernadero_pajaro', { en: [0, 0, 0], id: 'pajaro' }]
// En un acto:   import { bate } from '../piezas/invernadero-pajaro.js';
//   alFotograma(_, { t, piezas }) { bate(piezas.pajaro, t); }
//
// Mide `tam` (0,3 m) de la cola al pico; el origen está en sus patas (se apoya en y = 0: póngase en la punta de la copa).
// Mira a +X (de perfil a la cámara, el pico a la derecha); con `gira: 180` mira a la izquierda. Ojos en las dos caras.
// Partes: `alas` (pivote en los hombros) con `ala_cerca` (+Z) y `ala_lejos` (−Z): rotation.x las abre (bate() lo hace).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('invernadero_pajaro', {
  mundo: 'naturaleza',
  desc: 'Pajarito redondo de 0,3 m (azul celeste, pecho amarillo, pico naranja) de perfil mirando a +X, con el origen en las patas. partes.alas (ala_cerca, ala_lejos) para batir.',
  op: { tam: 0.3, color: '#2fb2ff', pecho: '#ffd23f', pico: '#ff8a1f', patas: '#ff9f43' },
}, (o) => {
  const k = o.tam / 0.3;
  const p = new Pieza('invernadero_pajaro');
  const S = (v) => v * k;
  const yc = S(0.15);                                   // centro del cuerpo
  // patas y deditos
  for (const dz of [-0.03, 0.03]) {
    p.cilindro({ radio: S(0.009), alto: S(0.06), lados: 6, en: [S(0.005), 0, S(dz)], color: o.patas });
    p.caja({ tam: [S(0.05), S(0.012), S(0.014)], en: [S(0.015), 0, S(dz)], color: o.patas, funde: true });
  }
  // cuerpo, pecho, cabeza
  p.esfera({ radio: S(0.1), en: [0, yc, 0], escala: [1.12, 0.95, 0.9], lados: 18, color: o.color });
  p.esfera({ radio: S(0.075), en: [S(0.045), yc - S(0.025), 0], escala: [1, 1, 1.05], lados: 16, color: o.pecho, funde: true });
  p.esfera({ radio: S(0.072), en: [S(0.065), yc + S(0.085), 0], lados: 16, color: o.color });
  // copete
  p.cilindro({ radio: S(0.02), radio2: 0, alto: S(0.06), lados: 6, en: [S(0.045), yc + S(0.145), 0], gira: [0, 0, 25], color: tono(o.color, 0.8), funde: true });
  // pico
  p.cilindro({ radio: S(0.026), radio2: 0, alto: S(0.065), lados: 8, en: [S(0.13), yc + S(0.075), 0], gira: [0, 0, -90], color: o.pico });
  // ojos (en las dos caras)
  for (const lado of [-1, 1]) {
    p.esfera({ radio: S(0.024), en: [S(0.09), yc + S(0.1), lado * S(0.052)], lados: 10, color: '#ffffff' });
    p.esfera({ radio: S(0.014), en: [S(0.1), yc + S(0.102), lado * S(0.068)], lados: 8, color: '#15101c', funde: true });
    p.esfera({ radio: S(0.005), en: [S(0.104), yc + S(0.108), lado * S(0.081)], lados: 6, color: '#ffffff', funde: true, tinta: false });
    // moflete
    p.esfera({ radio: S(0.014), en: [S(0.085), yc + S(0.062), lado * S(0.058)], escala: [1, 0.6, 0.4], lados: 8, color: '#ff7aa8', tinta: false, sombra: false });
  }
  // cola en abanico
  p.caja({ tam: [S(0.1), S(0.012), S(0.07)], en: [S(-0.13), yc + S(0.03), 0], gira: [0, 0, 28], centro: true, color: tono(o.color, 0.72) });
  // alas
  const alas = p.parte('alas', { en: [S(-0.005), yc + S(0.04), 0] });
  for (const [nombre, lado] of [['ala_cerca', 1], ['ala_lejos', -1]]) {
    const a = alas.parte(nombre, { en: [0, 0, lado * S(0.075)] });
    a.esfera({ radio: S(0.07), en: [S(-0.04), S(-0.02), lado * S(0.012)], escala: [1.25, 0.7, 0.28], gira: [0, 0, 18], lados: 12, color: tono(o.color, 0.82) });
  }
  return p.fin();
});

/** Bate las alas: `frec` aletazos por segundo con `t` en segundos (función pura de t); `amp` en grados. */
export function bate(g, t, frec = 9, amp = 70) {
  const P = g && g.userData && g.userData.partes; if (!P || !P.ala_cerca) return;
  const a = (0.5 + 0.5 * Math.sin(t * frec * 6.283)) * amp * Math.PI / 180;
  P.ala_cerca.rotation.x = -a;
  P.ala_lejos.rotation.x = a;
}
