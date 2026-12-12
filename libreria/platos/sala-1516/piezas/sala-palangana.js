import { Pieza, registrar } from '../motor/src/motor.js';
// Palangana de loza esmaltada (0,7 m de diámetro, 0,2 de alto) llena de agua con cloro. El origen es su base.
registrar('sala_palangana', { mundo: 'comun', desc: 'Palangana esmaltada ancha y baja (0,7 m) con agua; el origen es su base.', op: { color: '#e4ebf2', borde: '#2f5f9a', agua: '#9ff0dc' } }, (o) => {
  const p = new Pieza('sala_palangana');
  p.cilindro({ radio: 0.2, radio2: 0.35, alto: 0.18, lados: 20, color: o.color });
  p.cilindro({ radio: 0.37, alto: 0.035, lados: 20, en: [0, 0.17, 0], color: o.borde });
  p.cilindro({ radio: 0.34, alto: 0.008, lados: 20, en: [0, 0.206, 0], color: o.agua, emite: '#2a8f7a', fuerza: 0.25, tinta: false, sombra: false });
  return p.fin();
});
