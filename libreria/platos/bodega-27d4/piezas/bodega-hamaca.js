// Hamaca de marinero (plató «bodega»): lona en artesa que se comba a lo largo de Z (`largo`), con su manta enrollada,
// las crucetas de los extremos y los cabos que suben a dos ganchos. El origen está en el suelo bajo el centro; los
// extremos de la lona a `alto` m y los ganchos 0,5 m más arriba y 0,3 m más afuera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bodega_hamaca', {
  mundo: 'comun',
  desc: 'Hamaca de lona colgada a lo largo de Z (largo 1,9 m) con manta roja enrollada y cabos a dos ganchos.',
  op: { largo: 1.9, ancho: 0.8, alto: 1.75, comba: 0.32, color: '#efe0bd', manta: '#d63a35', cabo: '#c9a165' },
}, (o) => {
  const p = new Pieza('bodega_hamaca');
  const L = o.largo, w = o.ancho / 2, hd = 0.2, n = 14;
  const sag = (z) => o.alto - o.comba * (1 - (2 * z / L) ** 2);
  // sección: media luna
  const ext = [], int = [];
  for (let i = 0; i <= 10; i++) { const a = Math.PI + 0.2 + (i / 10) * (Math.PI - 0.4); ext.push([w * Math.cos(a), hd + hd * Math.sin(a)]); int.push([(w - 0.03) * Math.cos(a), hd + 0.025 + (hd - 0.03) * Math.sin(a)]); }
  const forma = ext.concat(int.reverse());
  for (let j = 0; j < n; j++) {
    const z0 = -L / 2 + (j / n) * L, z1 = z0 + L / n, zc = (z0 + z1) / 2;
    const pend = (sag(z1) - sag(z0)) / (z1 - z0);
    p.extrusion({ forma, fondo: L / n + 0.012, en: [0, sag(zc), zc], gira: [(Math.atan(pend) * 180) / Math.PI, 0, 0], color: o.color, funde: j > 0 });
  }
  // manta enrollada dentro
  const pts = []; for (let j = 0; j <= 8; j++) { const z = -L * 0.4 + (j / 8) * L * 0.8; pts.push([0.05, sag(z) + 0.1, z]); }
  p.tubo({ puntos: pts, radio: 0.1, lados: 10, color: o.manta });
  // crucetas y cabos
  for (const s of [-1, 1]) {
    const ze = s * (L / 2 + 0.03), ye = o.alto + 0.04, gancho = [0, o.alto + 0.5, s * (L / 2 + 0.32)];
    p.cilindro({ radio: 0.025, alto: o.ancho + 0.08, centro: true, en: [0, ye, ze], gira: [0, 0, 90], lados: 6, color: '#7a4a28' });
    for (const x of [-w, -w / 3, w / 3, w]) p.tubo({ puntos: [[x, ye, ze], gancho], curva: false, radio: 0.01, lados: 5, color: o.cabo, funde: x !== -w });
    p.esfera({ radio: 0.04, en: gancho, color: '#2e2a36' });
  }
  return p.fin();
});
