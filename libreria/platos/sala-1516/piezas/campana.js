import { Pieza, registrar } from '../motor/src/motor.js';
// Campanita de mano dorada (0,25 m) con mango de madera. El origen es la punta del mango (por donde se coge).
registrar('campana', { mundo: 'comun', desc: 'Campanita de mano dorada de 0,25 m con mango de madera; el origen es el mango.', op: { color: '#f2c230', mango: '#8a5a33' } }, (o) => {
  const p = new Pieza('campana');
  p.cilindro({ radio: 0.022, alto: 0.11, en: [0, -0.11, 0], color: o.mango, lados: 10 });
  p.esfera({ radio: 0.03, en: [0, -0.11, 0], color: o.mango });
  p.cilindro({ radio: 0.03, radio2: 0.075, alto: 0.12, en: [0, -0.24, 0], color: o.color, lados: 18, emite: '#5a3d00', fuerza: 0.2 });
  p.cilindro({ radio: 0.082, radio2: 0.082, alto: 0.02, en: [0, -0.255, 0], color: o.color, lados: 18 });
  p.esfera({ radio: 0.022, en: [0, -0.265, 0], color: '#7a5a1a' });
  return p.fin();
});
