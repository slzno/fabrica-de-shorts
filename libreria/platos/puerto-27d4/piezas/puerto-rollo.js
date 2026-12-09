// Plató puerto: rollo de cabo en el suelo (0,9 m de ancho).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('puerto_rollo', {
  mundo: 'comun',
  desc: 'Rollo de cabo enrollado en el suelo (`radio` 0,45 m, unas vueltas apiladas).',
  op: { radio: 0.45, vueltas: 4, color: '#ecd9a6' },
}, (o) => {
  const p = new Pieza('puerto_rollo');
  const r = 0.05;
  for (let i = 0; i < o.vueltas; i++) {
    const R = o.radio * (1 - i * 0.07), y = r + i * r * 1.6, pts = [];
    for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + i; pts.push([Math.cos(a) * R, y, Math.sin(a) * R]); }
    p.tubo({ puntos: pts, cerrado: true, radio: r, lados: 6, color: o.color, funde: i > 0 });
  }
  p.cilindro({ radio: o.radio * 0.6, alto: 0.02, en: [0, 0.01, 0], lados: 14, color: '#5b4632', tinta: false });
  // el chicote que se escapa
  p.tubo({ puntos: [[o.radio * 0.8, r * (o.vueltas * 1.6), 0], [o.radio * 1.3, 0.12, 0.3], [o.radio * 1.9, r, 0.2]], radio: r, lados: 6, color: o.color });
  return p.fin();
});
