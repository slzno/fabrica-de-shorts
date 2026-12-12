import { Pieza, tex, registrar } from '../motor/src/motor.js';
// El cuarto de la morgue, pegado a la pared izquierda de la sala: suelo de losas y dos muros de piedra gris (fondo e izquierda),
// sin techo y abierto al frente. `en` = el centro del suelo. Además, vigas de madera a la altura del techo.
registrar('sala_morgue', { mundo: 'comun', desc: 'Cuarto de piedra sin techo (ancho x fondo, alto): suelo de losas, muro del fondo y muro izquierdo.', op: { ancho: 7.75, fondo: 8.5, alto: 4.5, color: '#8f93a3', suelo: '#7a7e8c' } }, (o) => {
  const p = new Pieza('sala_morgue', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, G = 0.25;
  p.plano({ suelo: true, tam: [W, D], en: [0, 0.004, 0], textura: tex.baldosa({ color: o.suelo }), sombra: false });
  const piedra = tex.sillares({ color: o.color });
  p.caja({ tam: [W + G, H, G], en: [-G / 2, 0, -D / 2 + 0.25 - G / 2], textura: piedra });
  p.caja({ tam: [G, H, D], en: [-W / 2 - G / 2, 0, 0.25], textura: piedra });
  p.caja({ tam: [W + G, 0.5, G + 0.04], en: [-G / 2, 0, -D / 2 + 0.25 - G / 2], color: '#4c4f5e', funde: true });
  return p.fin();
});
registrar('sala_viga', { mundo: 'comun', desc: 'Viga de madera a lo largo de X (largo, 0,25 x 0,3), para colgar lámparas sin techo.', op: { largo: 18, color: '#6e4a2c' } }, (o) => {
  const p = new Pieza('sala_viga', { tinta: 'edificio' });
  p.caja({ tam: [o.largo, 0.3, 0.25], en: [0, -0.3, 0], textura: tex.madera({ color: o.color }) });
  return p.fin();
});
registrar('sala_marco', { mundo: 'comun', desc: 'Marco de puerta sin hoja (jambas y dintel) para un hueco de ancho x alto; centrado en el eje del muro, mira a +Z.', op: { ancho: 1.4, alto: 2.4, grosor: 0.34, color: '#5b3a29' } }, (o) => {
  const p = new Pieza('sala_marco');
  const t = tex.madera({ color: o.color });
  for (const s of [-1, 1]) p.caja({ tam: [0.12, o.alto, o.grosor], en: [s * (o.ancho / 2 + 0.06), 0, 0], textura: t });
  p.caja({ tam: [o.ancho + 0.36, 0.16, o.grosor + 0.02], en: [0, o.alto, 0], textura: t });
  return p.fin();
});
