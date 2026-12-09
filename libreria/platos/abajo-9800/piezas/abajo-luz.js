// abajo_luz: un charco de luz suelto (sin cuerpo), para teñir el agua alrededor del haz del sonar o bajo la superficie.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('abajo_luz', {
  mundo: 'comun',
  desc: 'Luz puntual sola, sin cuerpo (`color`, `fuerza`, `alcance`).',
  op: { color: '#6ff2ff', fuerza: 2, alcance: 12 },
}, (o) => {
  const p = new Pieza('abajo_luz');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
