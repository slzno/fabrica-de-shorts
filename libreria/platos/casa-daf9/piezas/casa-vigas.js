// Plató «casa»: vigas del techo de la choza, con ristras de guindillas y una de ajos colgadas.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('casa_vigas', {
  mundo: 'comun',
  desc: 'Vigas de madera a lo largo de X bajo el techo (ancho × fondo de la sala; a `alto` m), con dos ristras de guindillas rojas y una de ajos colgando. Ponla en [0, 0, 0].',
  op: { ancho: 7, fondo: 6, alto: 2.78, n: 4, color: '#6e4a2c' },
}, (o) => {
  const p = new Pieza('casa_vigas');
  const zs = [];
  for (let i = 0; i < o.n; i++) zs.push(-o.fondo / 2 + (o.fondo / o.n) * (i + 0.5));
  zs.forEach((z, i) => p.caja({ tam: [o.ancho, 0.2, 0.22], en: [0, o.alto, z], textura: tex.madera({ color: o.color, semilla: i + 1 }) }));
  // larguero del fondo
  p.caja({ tam: [0.2, 0.16, o.fondo], en: [-o.ancho / 2 + 0.5, o.alto - 0.16, 0], textura: tex.madera({ color: o.color, semilla: 9 }) });
  // ristras
  const ristra = (x, z, largo, color, bola, sem) => {
    const y0 = o.alto;
    p.cilindro({ radio: 0.008, alto: largo, en: [x, y0 - largo, z], lados: 4, color: '#c9a86a', tinta: false });
    const n = Math.round(largo / 0.07);
    for (let k = 0; k < n; k++) {
      const y = y0 - 0.12 - k * (largo - 0.12) / n;
      const a = (k * 137 + sem * 50) * Math.PI / 180;
      if (bola) p.esfera({ radio: 0.05, achata: 0.85, en: [x + Math.cos(a) * 0.04, y, z + Math.sin(a) * 0.04], color, lados: 8 });
      else p.cilindro({ radio: 0.025, radio2: 0, alto: 0.16, en: [x + Math.cos(a) * 0.05, y, z + Math.sin(a) * 0.05], gira: [180 + Math.cos(a) * 30, 0, Math.sin(a) * 30], color, lados: 6 });
    }
  };
  ristra(-2.9, zs[1], 0.9, '#d8261e', false, 1);
  ristra(-2.55, zs[1], 0.7, '#e8392a', false, 2);
  ristra(3.05, zs[2], 0.6, '#f4ecd8', true, 3);
  return p.fin();
});
