import { Pieza, registrar } from '../motor/src/motor.js';

// Cascos de radio antiguos dejados sobre la mesa (diadema y dos auriculares), con su cable.
registrar('radio_auriculares', { mundo: 'actual', desc: 'Cascos de radio antiguos de 25 cm tumbados sobre una mesa, con cable hacia −Z.', op: { color: '#2a2d33', copa: '#7a4a2a' } }, (o) => {
  const p = new Pieza('radio_auriculares');
  for (const s of [-1, 1]) p.cilindro({ radio: 0.055, alto: 0.04, lados: 14, en: [s * 0.11, 0, 0], color: o.copa });
  const arco = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; arco.push([-Math.cos(a) * 0.11, 0.04 + Math.sin(a) * 0.02, -Math.sin(a) * 0.09]); }
  p.tubo({ puntos: arco, radio: 0.008, lados: 6, color: o.color });
  p.tubo({ puntos: [[0.11, 0.01, -0.04], [0.15, 0.01, -0.15], [0.05, 0.01, -0.25]], radio: 0.006, lados: 5, color: '#141414' });
  return p.fin();
});
