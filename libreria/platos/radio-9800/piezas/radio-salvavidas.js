import { Pieza, registrar } from '../motor/src/motor.js';

// Salvavidas blanco con franjas rojas, colgado de la pared. Trasera en z = 0, origen en el centro.
registrar('radio_salvavidas', { mundo: 'actual', desc: 'Salvavidas de 0,7 m blanco con 4 franjas rojas, de pared. Trasera en z = 0, origen en el centro.', op: { radio: 0.3, color: '#f6f3ea', franja: '#d93a2b' } }, (o) => {
  const p = new Pieza('radio_salvavidas');
  const R = o.radio, g = R * 0.3;
  const perfil = []; for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2; perfil.push([R + Math.cos(a) * g, Math.sin(a) * g]); }
  p.torno({ perfil, lados: 24, en: [0, 0, g + 0.01], gira: [90, 0, 0], color: o.color });
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; p.caja({ tam: [g * 2.3, R * 0.32, g * 2.3], en: [Math.cos(a) * R, Math.sin(a) * R, g + 0.01], centro: true, gira: [0, 0, a * 180 / Math.PI], color: o.franja, tinta: false }); }
  return p.fin();
});
