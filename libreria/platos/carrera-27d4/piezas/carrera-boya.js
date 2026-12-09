// Boya de meta de la carrera (plató carrera): flotador rojo y blanco, mástil y bandera a cuadros (~3 m sobre el agua).
// La flotación en y = 0. partes.cuerpo se mece sola (anima); partes.bandera ondea un poco.
// `bandera: false` y otros colores la dejan como boya pequeña de balizar el recorrido.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const cuadros = () => texturaPropia('carrera-boya-cuadros', null, 256, (g, w, h) => {
  const n = 6, mx = w / n, my = h / 4;
  for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
    g.fillStyle = (i + j) % 2 ? '#15151d' : '#ffffff';
    g.fillRect(i * mx, j * my, mx + 1, my + 1);
  }
});

registrar('carrera_boya', {
  mundo: 'comun',
  desc: 'Boya de meta flotante (flotación y = 0): flotador rojo y blanco de 1,9 m de diámetro, mástil y bandera a cuadros arriba (~3 m). Se mece sola; partes.cuerpo y partes.bandera.',
  op: { color: '#e5262c', color2: '#ffffff', bandera: true, alto: 3.1, fase: 0 },
}, (o) => {
  const p = new Pieza('carrera_boya');
  // espuma alrededor, pegada al agua (el mar está a y = 0,03)
  p.cilindro({ radio: 1.35, alto: 0.015, en: [0, 0.045, 0], lados: 20, color: '#f4fbff', tinta: false, sombra: false });
  const c = p.parte('cuerpo', { en: [0, 0, 0] });
  c.torno({ perfil: [[0.001, -0.6], [0.62, -0.5], [0.92, -0.15], [0.96, 0.3]], lados: 22, color: o.color });
  c.torno({ perfil: [[0.96, 0.3], [0.84, 0.62]], lados: 22, color: o.color2, funde: true });
  c.torno({ perfil: [[0.84, 0.62], [0.5, 0.9], [0.001, 0.98]], lados: 22, color: o.color, funde: true });
  // jaula del mástil: tres patas y el palo
  const top = o.alto;
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.5;
    c.tubo({ puntos: [[Math.cos(a) * 0.45, 0.78, Math.sin(a) * 0.45], [Math.cos(a) * 0.12, 1.75, Math.sin(a) * 0.12]], radio: 0.045, lados: 6, color: o.color2 });
  }
  c.cilindro({ radio: 0.06, alto: top - 0.9, en: [0, 0.9, 0], lados: 8, color: '#3b3f52' });
  c.esfera({ radio: 0.13, en: [0, top + 0.02, 0], lados: 10, color: '#ffd23f', emite: '#ffd23f', fuerza: 0.7 });
  if (o.bandera) {
    const f = p.parte('bandera', { en: [0, 0, 0] });
    f.plano({ tam: [1.15, 0.8], en: [0.64, top - 0.48, 0], textura: cuadros(), dobleCara: true });
  }
  p.anima((t, g) => {
    const P = g.userData.partes, s = t + o.fase;
    const y = Math.sin(s * 1.7) * 0.07, rz = Math.sin(s * 1.25) * 0.07, rx = Math.sin(s * 1.05 + 1) * 0.05;
    P.cuerpo.position.y = y; P.cuerpo.rotation.z = rz; P.cuerpo.rotation.x = rx;
    if (P.bandera) { P.bandera.position.y = y; P.bandera.rotation.z = rz; P.bandera.rotation.x = rx; P.bandera.rotation.y = Math.sin(s * 3.1) * 0.12; }
  });
  return p.fin();
});
