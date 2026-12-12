// Piezas del plató campamento (hospital de campaña).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('campamento_camilla', {
  mundo: 'comun',
  desc: 'Camilla de lona entre dos varas sobre caballetes bajos (2,1 m a lo largo de X; lona a 0,45 m). `mancha`: color de una mancha en la lona o null.',
  op: { color: '#efe6cf', madera: '#8a5a33', mancha: '#b3262e' },
}, (o) => {
  const p = new Pieza('campamento_camilla');
  for (const x of [-0.8, 0.8]) for (const z of [-0.3, 0.3]) p.cilindro({ radio: 0.03, alto: 0.4, en: [x, 0, z], lados: 6, color: o.madera });
  for (const z of [-0.32, 0.32]) p.cilindro({ radio: 0.035, alto: 2.2, gira: [0, 0, 90], centro: true, en: [0, 0.43, z], lados: 8, color: o.madera });
  p.caja({ tam: [1.8, 0.04, 0.6], en: [0, 0.41, 0], color: o.color });
  p.cilindro({ radio: 0.13, alto: 0.5, gira: [90, 0, 0], centro: true, en: [-0.72, 0.5, 0], lados: 10, color: '#ffffff' });
  if (o.mancha) p.cilindro({ radio: 0.16, alto: 0.01, en: [0.25, 0.45, 0.05], lados: 10, escala: [1.3, 1, 0.8], color: o.mancha, tinta: false });
  return p.fin();
});

registrar('campamento_puerta_luz', {
  mundo: 'comun',
  desc: 'El hueco de entrada de una tienda (pieza `tienda`) iluminado por dentro: trapecio que emite y luz cálida. Ponlo en la entrada de la tienda (z = radio + 0,02). `alto` = alto del hueco (1,38 en una tienda normal). partes.hueco.',
  op: { alto: 1.38, color: '#ffc56a', fuerza: 1.6, luz: true, alcance: 7, potencia: 2.2 },
}, (o) => {
  const p = new Pieza('campamento_puerta_luz');
  const h = p.parte('hueco', { en: [0, 0, 0] });
  h.extrusion({ forma: [[-0.46, 0.02], [0.46, 0.02], [0.09, o.alto - 0.04], [-0.09, o.alto - 0.04]], fondo: 0.02, color: o.color, emite: o.color, fuerza: o.fuerza, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, 0.9, 0.6], color: '#ffcf8a', fuerza: o.potencia, alcance: o.alcance });
  return p.fin();
});
