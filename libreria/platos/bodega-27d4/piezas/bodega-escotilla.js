// Escotilla del techo de la bodega (plató «bodega»): el origen es el centro del hueco EN EL TECHO (y = alto de la sala).
// Marco con carámbanos, rejilla, cielo helado que emite, haz de luz fría translúcido hasta el suelo, nieve caída y
// charco de luz azulada en el suelo (a `alto` m por debajo), y una luz puntual fría.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bodega_escotilla', {
  mundo: 'comun',
  desc: 'Escotilla de techo (origen en el techo) con luz de luna fría: marco, carámbanos, haz translúcido, nieve y charco de luz en el suelo. `invierno: false` quita carámbanos y nieve.',
  op: { ancho: 0.9, fondo: 0.7, alto: 3, color: '#4e2c18', cielo: '#cdeeff', luz: true, fuerza: 2.2, alcance: 6, invierno: true },
}, (o) => {
  const p = new Pieza('bodega_escotilla');
  const a = o.ancho / 2, b = o.fondo / 2, m = 0.12;
  // cielo helado (mira hacia abajo)
  p.plano({ suelo: true, gira: [180, 0, 0], tam: [o.ancho, o.fondo], en: [0, -0.006, 0], color: o.cielo, emite: '#bfe6ff', fuerza: 1.9, sombra: false });
  // marco
  p.caja({ tam: [o.ancho + 2 * m, 0.14, m], en: [0, -0.14, b + m / 2], color: o.color });
  p.caja({ tam: [o.ancho + 2 * m, 0.14, m], en: [0, -0.14, -b - m / 2], color: o.color, funde: true });
  p.caja({ tam: [m, 0.14, o.fondo], en: [a + m / 2, -0.14, 0], color: o.color, funde: true });
  p.caja({ tam: [m, 0.14, o.fondo], en: [-a - m / 2, -0.14, 0], color: o.color, funde: true });
  // rejilla
  for (const x of [-a / 2, 0, a / 2]) p.caja({ tam: [0.04, 0.05, o.fondo], en: [x, -0.07, 0], color: '#2e2a36', funde: x !== -a / 2 });
  // carámbanos colgando del marco
  const car = [[-0.4, 0.42, 0.2], [-0.2, 0.42, 0.13], [0.05, 0.42, 0.24], [0.3, 0.42, 0.15], [0.48, 0.1, 0.18], [0.48, -0.2, 0.12], [-0.48, -0.05, 0.16], [-0.3, -0.42, 0.14], [0.15, -0.42, 0.2]];
  if (o.invierno) car.forEach(([x, z, l], i) => p.cilindro({ radio: 0.004, radio2: 0.035, alto: l, en: [x, -0.14 - l, z], lados: 6, color: '#e6f8ff', emite: '#bfe9ff', fuerza: 0.5, funde: i > 0 }));
  // haz de luz fría
  p.caja({ tam: [o.ancho * 0.95, o.alto - 0.16, o.fondo * 0.95], en: [0, -o.alto + 0.02, 0], color: '#d6f0ff', cristal: 0.09, sombra: false });
  // charco de luz y nieve caída
  p.plano({ suelo: true, tam: [o.ancho * 1.5, o.fondo * 1.5], en: [0, -o.alto + 0.012, 0], color: '#e2f5ff', cristal: 0.42, sombra: false });
  if (o.invierno) {
  p.esfera({ radio: 0.34, media: true, escala: [1.25, 0.42, 1], en: [0.05, -o.alto, 0.02], color: '#f4fbff' });
  p.esfera({ radio: 0.14, media: true, escala: [1.2, 0.5, 1], en: [-0.38, -o.alto, 0.25], color: '#f4fbff' });
  p.esfera({ radio: 0.1, media: true, escala: [1.2, 0.5, 1], en: [0.4, -o.alto, -0.28], color: '#f4fbff' });
  }
  if (o.luz) p.luz({ en: [0, -1.1, 0], color: '#9fd0ff', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
