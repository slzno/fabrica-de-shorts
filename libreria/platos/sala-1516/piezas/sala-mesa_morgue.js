import { Pieza, tex, registrar } from '../motor/src/motor.js';
// Mesa de disección de piedra gris: losa de 2,2 x 0,95 m sobre dos pedestales, tablero a 0,86 m, con canalillo y desagüe.
registrar('sala_mesa_morgue', { mundo: 'comun', desc: 'Mesa de piedra de la morgue (2,2 x 0,95 m; tablero a 0,86) a lo largo de X.', op: { largo: 2.2, ancho: 0.95, color: '#a7a9b4' } }, (o) => {
  const p = new Pieza('sala_mesa_morgue');
  const t = tex.roca({ color: o.color });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.42, 0.72, 0.5], en: [s * o.largo * 0.3, 0, 0], textura: t });
    p.caja({ tam: [0.56, 0.08, 0.64], en: [s * o.largo * 0.3, 0, 0], color: '#7d7f8c', funde: true });
  }
  p.caja({ tam: [o.largo, 0.14, o.ancho], en: [0, 0.72, 0], textura: t });
  p.caja({ tam: [o.largo - 0.16, 0.012, o.ancho - 0.16], en: [0, 0.862, 0], color: '#8d8f9c', tinta: false, funde: true });
  p.cilindro({ radio: 0.05, alto: 0.3, lados: 8, en: [o.largo / 2 - 0.15, 0.42, 0], color: '#5d6070' });
  return p.fin();
});
