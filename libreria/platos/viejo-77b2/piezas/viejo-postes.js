// Armazón de la tienda del viejo: mástiles de madera, viga de cumbrera y tirantes con la lona que cae (para el plató viejo).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('viejo_postes', {
  mundo: 'comun',
  desc: 'Armazón de tienda de campaña: dos mástiles de madera a ±largo/2 en X, viga de cumbrera entre ellos a `alto` y faldones de lona inclinados hacia las paredes. Centrado en el origen.',
  op: { largo: 5, alto: 3.4, ancho: 6, pared: 3.5, color: '#7a5230', lona: '#a8955c' },
}, (o) => {
  const p = new Pieza('viejo_postes');
  const mad = tex.madera({ color: o.color });
  for (const sx of [-1, 1]) {
    p.cilindro({ radio: 0.07, alto: o.alto + 0.1, lados: 10, en: [sx * o.largo / 2, 0, 0], textura: mad });
    p.cilindro({ radio: 0.12, alto: 0.08, lados: 10, en: [sx * o.largo / 2, 0, 0], color: '#5a3a22', funde: true });
  }
  p.caja({ tam: [o.largo + 0.3, 0.14, 0.14], en: [0, o.alto - 0.07, 0], textura: mad });
  // faldones del techo: dos planos inclinados de la cumbrera a lo alto de las paredes (a 2,6 m)
  const caida = o.alto - 2.6, mitad = o.ancho / 2, largoF = Math.hypot(caida, mitad);
  const ang = Math.atan2(caida, mitad) * 180 / Math.PI;
  for (const sz of [-1, 1]) {
    p.caja({ tam: [o.largo + 2.2, 0.03, largoF], centro: true, en: [0, o.alto - caida / 2 + 0.02, sz * mitad / 2], gira: [sz * ang, 0, 0],
      textura: tex.tela({ color: o.lona }), sombra: false });
  }
  // hastiales de lona que cierran el triángulo sobre las paredes laterales (en x = ±pared)
  for (const sx of [-1, 1]) p.extrusion({ forma: [[-mitad - 0.2, 2.55], [mitad + 0.2, 2.55], [0, o.alto + 0.05]], fondo: 0.04,
    en: [sx * (o.pared + 0.02), 0, 0], gira: [0, 90, 0], textura: tex.tela({ color: o.lona }), sombra: false });
  // cuerdas tirantes
  for (const sx of [-1, 1]) p.tubo({ puntos: [[sx * o.largo / 2, o.alto - 0.2, 0], [sx * (o.largo / 2 - 0.9), 2.55, -mitad + 0.05]], radio: 0.012, color: '#d8c79a' });
  return p.fin();
});
