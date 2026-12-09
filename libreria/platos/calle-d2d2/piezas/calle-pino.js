// Pino nevado: tronco, tres pisos de conos verde azulado con su capa de nieve encima.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_pino', { mundo: 'comun', desc: 'Pino nevado de dibujos (alto 5 m) con nieve en cada piso.', op: { alto: 5, color: '#2f8a72', nieve: '#f4f8ff', tronco: '#7a4e2e' } }, (o) => {
  const p = new Pieza('calle_pino');
  const H = o.alto;
  p.cilindro({ radio: H * 0.045, radio2: H * 0.03, alto: H * 0.3, lados: 8, color: o.tronco });
  for (let i = 0; i < 3; i++) {
    const k = i / 3, R = H * (0.27 - k * 0.14), y = H * (0.2 + k * 0.52), h = H * 0.36;
    p.cilindro({ radio: R, radio2: 0.01, alto: h, lados: 9, en: [0, y, 0], gira: i * 40, color: o.color });
    p.cilindro({ radio: R * 0.62, radio2: 0.01, alto: h * 0.62, lados: 9, en: [0, y + h * 0.4, 0], gira: i * 40, color: o.nieve, funde: true });
  }
  return p.fin();
});
