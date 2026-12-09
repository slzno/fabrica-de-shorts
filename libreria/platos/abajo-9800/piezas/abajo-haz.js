// abajo_haz: el haz del sonar TRANSLÚCIDO para el plató abajo (el `haz` de flota.js sale opaco y tapa el submarino).
// Misma forma y mismas opciones: vértice en el origen, se abre hacia +X; partes.haz gira en Z (negativo = más abajo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('abajo_haz', {
  mundo: 'comun',
  desc: 'Haz del sonar translúcido (cono cian, vértice en el origen, se abre hacia +X; `largo`, `radio`, `inclina` en grados). partes.haz gira en Z.',
  op: { largo: 14, radio: 4, inclina: -18, color: '#6ff2ff', opacidad: 0.34 },
}, (o) => {
  const p = new Pieza('abajo_haz');
  const hz = p.parte('haz', { en: [0, 0, 0], gira: [0, 0, o.inclina] });
  hz.cilindro({ radio: o.radio, radio2: 0.05, alto: o.largo, gira: [0, 0, 90], en: [o.largo, 0, 0], color: o.color, emite: o.color, fuerza: 0.9, cristal: o.opacidad, tinta: false, sombra: false, lados: 28, abierto: true });
  hz.cilindro({ radio: o.radio * 0.45, radio2: 0.03, alto: o.largo, gira: [0, 0, 90], en: [o.largo, 0, 0], color: '#d8ffff', emite: '#bfffff', fuerza: 1.2, cristal: o.opacidad * 0.6, tinta: false, sombra: false, lados: 20, abierto: true });
  return p.fin();
});
