// Hielo del plató rio:
//   rio_placa   placa de hielo o escarcha pegada al suelo (o al agua): polígono irregular de `ancho` × `fondo` m, con
//               grietas claras. El origen es su centro, 1,5 cm por encima de donde se ponga.
//   rio_roca    roca mojada con su capa de escarcha encima y carámbanos cortos en el borde (`tam` m).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('rio_placa', {
  mundo: 'naturaleza',
  desc: 'Placa de hielo o escarcha irregular pegada al suelo (`ancho` × `fondo`), con grietas.',
  op: { ancho: 3, fondo: 1.6, color: '#cde9ff', grieta: '#f6fbff', semilla: 1 },
}, (o) => {
  const p = new Pieza('rio_placa', { tinta: 'suelo' });
  const r = util.azar(o.semilla);
  const n = 11, forma = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, k = 0.72 + 0.28 * r(); forma.push([Math.cos(a) * o.ancho / 2 * k, Math.sin(a) * o.fondo / 2 * k]); }
  p.extrusion({ forma, fondo: 0.02, gira: [90, 0, 0], en: [0, 0.015, 0], color: o.color, sombra: false, tinta: false });
  for (let i = 0; i < 4; i++) {
    const x = (r() - 0.5) * o.ancho * 0.6, z = (r() - 0.5) * o.fondo * 0.5;
    p.plano({ suelo: true, tam: [0.4 + r() * 0.7, 0.03], en: [x, 0.03, z], gira: [0, r() * 180, 0], color: o.grieta, tinta: false, sombra: false });
  }
  return p.fin();
});

registrar('rio_roca', {
  mundo: 'naturaleza',
  desc: 'Roca mojada con escarcha encima y carámbanos cortos (`tam` m).',
  op: { tam: 1, color: '#7f80b0', escarcha: '#e4f2ff', hielo: '#bfe6ff', semilla: 1 },
}, (o) => {
  const p = new Pieza('rio_roca');
  const r = util.azar(o.semilla);
  const T = o.tam;
  p.esfera({ radio: 0.56 * T, lados: 6, achata: 0.72, plana: true, en: [0, 0.3 * T, 0], gira: [r() * 12, r() * 360, r() * 10], color: o.color });
  p.esfera({ radio: 0.34 * T, lados: 5, plana: true, en: [0.32 * T, 0.18 * T, 0.18 * T], gira: [0, r() * 360, 0], color: o.color, funde: true });
  p.esfera({ radio: 0.36 * T, lados: 6, achata: 0.24, plana: true, en: [-0.04 * T, 0.64 * T, 0], gira: [0, r() * 360, 0], color: o.escarcha });
  for (let i = 0; i < 3; i++) {
    const a = r() * Math.PI * 2;
    p.cilindro({ radio: 0.04 * T + 0.01, radio2: 0, alto: (0.12 + r() * 0.15) * T, lados: 5, gira: [180, 0, 0], en: [Math.cos(a) * 0.4 * T, 0.5 * T, Math.sin(a) * 0.4 * T], color: o.hielo, tinta: false });
  }
  return p.fin();
});
