// abajo_superficie: la superficie del mar vista desde abajo (plano que mira hacia abajo, translúcido y con brillo) y
// unos rayos de luz que bajan de ella. `en` = altura de la superficie (y = 16 en el plató abajo).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('abajo_superficie', {
  mundo: 'comun',
  desc: 'Superficie del mar vista desde abajo: plano translúcido con ondas que brilla, mirando hacia abajo, y `rayos` de luz que bajan (cristal). `en` = nivel del agua.',
  op: { ancho: 260, fondo: 140, color: '#8fe6ff', brillo: '#4fc6ff', fuerza: 0.55, opacidad: 0.78, rayos: 9, largoRayo: 15, semilla: 3 },
}, (o) => {
  const p = new Pieza('abajo_superficie', { tinta: 'suelo' });
  // el plano visto desde abajo (gira 180 en X: la cara mira a -Y)
  p.plano({ tam: [o.ancho, o.fondo], gira: [90, 0, 0], textura: tex.agua({ color: o.color, semilla: o.semilla }), emite: o.brillo, fuerza: o.fuerza, cristal: o.opacidad, sombra: false, tinta: false });
  // una lámina más clara justo debajo para el reflejo
  p.plano({ tam: [o.ancho, o.fondo], en: [0, -0.06, 0], gira: [90, 0, 0], color: '#d6f7ff', emite: '#9fe8ff', fuerza: 0.35, cristal: 0.18, sombra: false, tinta: false });
  // rayos de luz
  let s = o.semilla * 9301 + 49297;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.rayos; i++) {
    const x = -o.ancho * 0.22 + (i / Math.max(1, o.rayos - 1)) * o.ancho * 0.44 + (r() - 0.5) * 8;
    const z = -6 - r() * 18;
    const ancho = 1.2 + r() * 2.2;
    p.caja({ tam: [ancho, o.largoRayo, 0.05], centro: true, en: [x, -o.largoRayo / 2 + 0.3, z], gira: [0, 0, 14 + r() * 6], color: '#d9fbff', emite: '#bff4ff', fuerza: 0.6, cristal: 0.1 + r() * 0.06, sombra: false, tinta: false });
  }
  return p.fin();
});
