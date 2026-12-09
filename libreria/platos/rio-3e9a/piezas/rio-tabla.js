// Tabla suelta del puente del maestro (plató rio): tablón partido de 1,3 m con escarcha, clavos y un cabo de péndola.
// Tumbada en el suelo (o sobre el agua del río): el origen es el centro de su cara de abajo. A lo largo de X.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('rio_tabla', {
  mundo: 'comun',
  desc: 'Tablón suelto y partido (1,3 × 0,3 m) con escarcha y un cabo de cuerda, tumbado (origen en su cara de abajo). A lo largo de X.',
  op: { largo: 1.3, ancho: 0.3, color: '#d9a066', hielo: '#e6f6ff', cuerda: '#6a6f96', semilla: 1 },
}, (o) => {
  const p = new Pieza('rio_tabla');
  const L = o.largo, W = o.ancho, T = 0.08;
  const s = (o.semilla % 3) / 3;
  // silueta vista desde arriba con el extremo derecho astillado
  const forma = [[-L / 2, -W / 2], [L / 2 - 0.1, -W / 2], [L / 2 + 0.05, -W / 4], [L / 2 - 0.12 + s * 0.05, 0], [L / 2 + 0.1, W / 5], [L / 2 - 0.05, W / 2], [-L / 2, W / 2]];
  p.extrusion({ forma, fondo: T, gira: [90, 0, 0], en: [0, T / 2, 0], color: o.color });
  p.extrusion({ forma: forma.map(([x, y]) => [x * 0.86, y * 0.8]), fondo: 0.02, gira: [90, 0, 0], en: [-0.04, T + 0.005, 0], color: o.hielo, funde: true });
  for (const x of [-L / 2 + 0.12, L / 2 - 0.3]) p.cilindro({ radio: 0.025, alto: 0.02, lados: 6, en: [x, T + 0.01, 0], color: '#4a4a60' });
  p.tubo({ puntos: [[-L / 2 + 0.1, T, -W / 2 + 0.02], [-L / 2 - 0.15, 0.06, -W / 2 - 0.15], [-L / 2 - 0.35, 0.03, -W / 2 - 0.1]], radio: 0.025, lados: 5, color: o.cuerda });
  return p.fin();
});
