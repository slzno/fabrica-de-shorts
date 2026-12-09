// Medalla de oro con su cinta (pieza compartida). De cara a +Z; `en` es el centro del disco. 0,5 m de diámetro por
// defecto (grande, para que se lea clavada en un poste). Brilla un poco.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('medalla', {
  mundo: 'comun',
  desc: 'Medalla de oro con estrella y cinta en V, de cara a +Z (`en` = centro del disco). `radio` 0,25 m.',
  op: { radio: 0.25, color: '#f6c32c', cinta: '#e23b3b', cinta2: '#2456c8' },
}, (o) => {
  const p = new Pieza('medalla');
  const R = o.radio;
  // cinta en V por encima del disco
  p.extrusion({ forma: [[-R * 0.75, R * 2.1], [-R * 0.25, R * 2.1], [R * 0.08, R * 0.6], [-R * 0.25, R * 0.6]], fondo: 0.02, en: [0, 0, -0.03], color: o.cinta });
  p.extrusion({ forma: [[R * 0.75, R * 2.1], [R * 0.25, R * 2.1], [-R * 0.08, R * 0.6], [R * 0.25, R * 0.6]], fondo: 0.02, en: [0, 0, -0.035], color: o.cinta2 });
  // disco
  p.cilindro({ radio: R, alto: 0.05, lados: 24, gira: [90, 0, 0], centro: true, en: [0, 0, 0], color: o.color, emite: '#ffb800', fuerza: 0.35 });
  p.cilindro({ radio: R * 0.78, alto: 0.02, lados: 24, gira: [90, 0, 0], centro: true, en: [0, 0, 0.03], color: '#ffd95a', funde: true });
  // estrella
  const est = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? R * 0.26 : R * 0.6; est.push([Math.cos(a) * r, Math.sin(a) * r]); }
  p.extrusion({ forma: est, fondo: 0.02, en: [0, 0, 0.04], color: '#e8a10c' });
  // clavo
  p.esfera({ radio: R * 0.09, lados: 8, en: [0, R * 2.0, 0.0], color: '#62647a' });
  return p.fin();
});
