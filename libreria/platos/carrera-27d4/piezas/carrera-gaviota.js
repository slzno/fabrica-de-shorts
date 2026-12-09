// Gaviota de dibujos (plató carrera): tarjeta sencilla que vuela en círculo y bate las alas (función pura de t).
// `en` es el centro del vuelo (ponlo a 5-14 m de alto); `vuelta` el radio; `fase` la desfasa de las demás.
import { Pieza, registrar } from '../motor/src/motor.js';

const ALA = [[0, 0], [0.22, 0.1], [0.45, 0.13], [0.72, 0.02], [0.7, -0.03], [0.42, 0.04], [0.2, -0.03], [0, -0.09]];
const PUNTA = [[0.56, 0.08], [0.72, 0.02], [0.7, -0.03], [0.55, 0.02]];

registrar('carrera_gaviota', {
  mundo: 'comun',
  desc: 'Gaviota en vuelo (1,4 m de envergadura), tarjeta de cara a +Z que da vueltas alrededor de `en` y bate las alas.',
  op: { vuelta: 3, fase: 0, vel: 0.35, color: '#ffffff', punta: '#2b2f3d' },
}, (o) => {
  const p = new Pieza('carrera_gaviota');
  const c = p.parte('cuerpo', { en: [0, 0, 0] });
  c.esfera({ radio: 0.12, en: [0, 0, 0], escala: [1, 0.8, 1], lados: 10, color: o.color, sombra: false });
  c.cilindro({ radio: 0.035, radio2: 0, alto: 0.1, en: [0, -0.05, 0.1], gira: [80, 0, 0], lados: 6, color: '#ffb52e', sombra: false });
  for (const sg of [1, -1]) {
    const ala = c.parte('ala_' + (sg > 0 ? 'der' : 'izq'), { en: [sg * 0.08, 0.02, 0] });
    const f = (pts) => pts.map(([x, y]) => [sg * x, y]);
    ala.extrusion({ forma: f(ALA), fondo: 0.03, color: o.color, sombra: false });
    ala.extrusion({ forma: f(PUNTA), fondo: 0.04, color: o.punta, sombra: false, funde: true });
  }
  p.anima((t, g) => {
    const P = g.userData.partes, s = t + o.fase, a = s * o.vel * Math.PI * 2 / 3;
    P.cuerpo.position.set(Math.cos(a) * o.vuelta, Math.sin(s * 1.3) * 0.25, Math.sin(a) * o.vuelta * 0.4);
    P.cuerpo.rotation.z = Math.sin(a) * 0.2;
    const b = Math.sin(s * 7) * 0.45;
    if (P.ala_der) P.ala_der.rotation.z = b;
    if (P.ala_izq) P.ala_izq.rotation.z = -b;
  });
  return p.fin();
});
