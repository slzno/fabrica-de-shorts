// Rollo de cabo (plató «bodega»): tres vueltas de cuerda apiladas en el suelo y un chicote suelto.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bodega_rollo', {
  mundo: 'comun',
  desc: 'Rollo de cabo en el suelo (0,7 m de diámetro, 3 vueltas) con un chicote suelto hacia +X.',
  op: { radio: 0.32, grueso: 0.045, vueltas: 3, color: '#d4a95a' },
}, (o) => {
  const p = new Pieza('bodega_rollo');
  for (let v = 0; v < o.vueltas; v++) {
    const r = o.radio - v * 0.05, y = o.grueso + v * o.grueso * 1.7, pts = [];
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
    p.tubo({ puntos: pts, cerrado: true, radio: o.grueso, lados: 8, color: o.color, funde: v > 0 });
  }
  p.tubo({ puntos: [[o.radio, o.grueso, 0], [o.radio + 0.25, o.grueso, 0.12], [o.radio + 0.45, o.grueso, -0.05], [o.radio + 0.6, o.grueso, 0.1]], radio: o.grueso, lados: 8, color: o.color });
  return p.fin();
});
