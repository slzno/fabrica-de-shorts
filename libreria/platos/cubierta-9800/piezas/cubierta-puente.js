// La superestructura del puente, a la izquierda de la cubierta de proa: un bloque gris muy claro cuya cara de proa (+X)
// queda en x = 0 de la pieza, con ojos de buey, puerta estanca, farol de mamparo (luz) y, encima, el puente acristalado,
// el mástil y la chimenea. Ocupa de x = -10 a 0 y de z = -1,8 a 6,6 (respecto a `en`).
import { Pieza, registrar } from '../motor/src/motor.js';

const NEGRO = '#2b2d38';

function ojoDeBuey(p, x, y, z) {
  p.cilindro({ radio: 0.24, alto: 0.08, en: [x, y, z], gira: [0, 0, 90], centro: true, color: '#56637a', lados: 18 });
  p.cilindro({ radio: 0.17, alto: 0.1, en: [x + 0.01, y, z], gira: [0, 0, 90], centro: true, color: '#20385c', emite: '#9fd4ff', fuerza: 0.35, lados: 18, funde: true });
}

registrar('cubierta_puente', {
  mundo: 'comun',
  desc: 'Superestructura del puente (cara de proa en x = 0 mirando a +X): ojos de buey, puerta estanca, farol, puente acristalado, mástil y chimenea.',
  op: { color: '#dfe5ec', gris: '#8e9cb2', franja: '#f2c230', luz: true },
}, (o) => {
  const p = new Pieza('cubierta_puente', { tinta: 'edificio' });
  // planta baja
  p.caja({ tam: [10, 2.7, 8.4], en: [-5, 0, 2.4], color: o.color });
  p.caja({ tam: [10.1, 0.14, 8.5], en: [-5, 2.7, 2.4], color: o.gris });
  // zócalo oscuro
  p.caja({ tam: [10.02, 0.3, 8.42], en: [-5, 0, 2.4], color: '#7b889c', funde: true });
  // puerta estanca (cara +X)
  p.caja({ tam: [0.06, 1.85, 0.95], en: [0.02, 0.32, 0.4], color: '#9aa8bc' });
  p.caja({ tam: [0.05, 1.65, 0.75], en: [0.06, 0.42, 0.4], color: '#b9c4d2', funde: true });
  for (const y of [0.75, 1.55]) p.caja({ tam: [0.08, 0.06, 0.6], en: [0.1, y, 0.4], color: NEGRO });
  p.cilindro({ radio: 0.05, alto: 0.12, en: [0.12, 1.15, 0.68], gira: [0, 0, 90], centro: true, color: NEGRO, lados: 8 });
  // ojos de buey en la cara de proa y en la de la cámara
  for (const z of [-1.0, 1.9, 3.2, 4.6]) ojoDeBuey(p, 0.02, 1.75, z);
  for (const x of [-1.4, -3.0, -4.6]) {
    p.cilindro({ radio: 0.24, alto: 0.08, en: [x, 1.75, 6.62], gira: [90, 0, 0], centro: true, color: '#56637a', lados: 18 });
    p.cilindro({ radio: 0.17, alto: 0.1, en: [x, 1.75, 6.63], gira: [90, 0, 0], centro: true, color: '#20385c', emite: '#9fd4ff', fuerza: 0.35, lados: 18, funde: true });
  }
  // farol de mamparo con su rejilla
  p.caja({ tam: [0.14, 0.34, 0.26], en: [0.07, 2.12, 1.2], color: NEGRO });
  p.esfera({ radio: 0.12, en: [0.2, 2.29, 1.2], color: '#fff2c0', emite: '#ffd27a', fuerza: 2.2, lados: 12 });
  if (o.luz) p.luz({ en: [0.7, 2.3, 1.2], color: '#ffcf86', fuerza: 2.4, alcance: 7 });
  // escala exterior al puente (contra la cara de proa)
  for (const s of [-1, 1]) p.caja({ tam: [0.06, 3.0, 0.06], en: [0.55, 0, 5.6 + s * 0.3], gira: [0, 0, 10], color: NEGRO });
  for (let i = 0; i < 8; i++) p.caja({ tam: [0.05, 0.04, 0.62], en: [0.5 - i * 0.045, 0.3 + i * 0.35, 5.6], color: NEGRO });
  // pasamanos en el techo de la planta baja
  for (let i = 0; i < 6; i++) p.cilindro({ radio: 0.03, alto: 0.95, en: [-0.1, 2.84, -1.6 + i * 1.6], color: NEGRO, lados: 6 });
  p.cilindro({ radio: 0.035, alto: 8.2, en: [-0.1, 3.75, 2.4], gira: [90, 0, 0], centro: true, color: NEGRO, lados: 6 });
  // puente acristalado
  p.caja({ tam: [4.6, 1.6, 5.6], en: [-3.4, 2.84, 2.4], color: o.color });
  p.caja({ tam: [4.64, 0.55, 5.64], en: [-3.4, 3.6, 2.4], color: '#1f3a5a', emite: '#7fd2ff', fuerza: 0.45, funde: true });
  p.caja({ tam: [5.0, 0.14, 6.0], en: [-3.4, 4.44, 2.4], color: o.gris });
  // proyector en el techo
  p.cilindro({ radio: 0.12, alto: 0.4, en: [-1.6, 4.58, 0.8], color: NEGRO, lados: 8 });
  p.cilindro({ radio: 0.28, alto: 0.5, en: [-1.45, 5.15, 0.8], gira: [0, 0, 90], centro: true, color: '#5b6577', lados: 14 });
  p.cilindro({ radio: 0.22, alto: 0.06, en: [-1.18, 5.15, 0.8], gira: [0, 0, 90], centro: true, color: '#fff7d8', emite: '#fff2c0', fuerza: 0.9, lados: 14, funde: true });
  // mástil con verga
  p.cilindro({ radio: 0.1, radio2: 0.06, alto: 7.5, en: [-4.2, 4.5, 2.4], color: NEGRO, lados: 6 });
  p.cilindro({ radio: 0.05, alto: 3.0, en: [-4.2, 10.2, 2.4], gira: [90, 0, 0], centro: true, color: NEGRO, lados: 6 });
  p.esfera({ radio: 0.12, en: [-4.2, 12.05, 2.4], color: '#ffffff', emite: '#fff2c0', fuerza: 1.2, lados: 10 });
  // chimenea
  p.cilindro({ radio: 1.0, radio2: 0.92, alto: 3.4, en: [-8.0, 2.84, 2.4], color: o.color, lados: 18 });
  p.cilindro({ radio: 1.01, alto: 0.55, en: [-8.0, 4.7, 2.4], color: o.franja, lados: 18, funde: true });
  p.cilindro({ radio: 0.94, alto: 0.4, en: [-8.0, 5.85, 2.4], color: NEGRO, lados: 18, funde: true });
  return p.fin();
});
