// Cuaderna de la bodega (plató «bodega»): dos costillas curvas pegadas a las paredes laterales (x = ±ancho/2) y el bao
// que cruza bajo el techo, con sus dos curvas (escuadras) en las esquinas. Mira a +Z; el origen, en el suelo, en el centro.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('bodega_cuaderna', {
  mundo: 'comun',
  desc: 'Cuaderna de barco: costillas curvas en las dos paredes (x = ±ancho/2) y bao bajo el techo (alto).',
  op: { ancho: 6, alto: 3, color: '#6a3c20', grueso: 0.18 },
}, (o) => {
  const p = new Pieza('bodega_cuaderna');
  const t = tex.madera({ color: o.color, metros: 1.1, semilla: 7 });
  const W = o.ancho / 2, H = o.alto, g = o.grueso / 2;
  // la línea de la costilla (de abajo arriba): se mete un poco hacia dentro abajo, como el casco
  const linea = [[W - 0.26, 0], [W - 0.14, 0.5], [W - 0.08, 1.1], [W - 0.06, 1.8], [W - 0.09, 2.4], [W - 0.17, H - 0.2]];
  for (const s of [-1, 1]) {
    const dentro = linea.map(([x, y]) => [s * (x - g), y]);
    const fuera = linea.map(([x, y]) => [s * (x + g), y]).reverse();
    const forma = dentro.concat(fuera);
    p.extrusion({ forma: s < 0 ? forma.reverse() : forma, fondo: 0.2, textura: t });
    p.extrusion({ forma: [[s * (W - 0.2), H - 0.2], [s * (W - 0.75), H - 0.2], [s * (W - 0.2), H - 0.72]].map((q, i, a) => (s < 0 ? a[a.length - 1 - i] : q)), fondo: 0.14, textura: t });
  }
  p.caja({ tam: [o.ancho - 0.1, 0.2, 0.22], en: [0, H - 0.2, 0], textura: t });
  return p.fin();
});
