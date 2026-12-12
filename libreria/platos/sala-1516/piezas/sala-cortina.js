import { Pieza, registrar } from '../motor/src/motor.js';
// Biombo de hospital: barra sobre dos postes de hierro y una cortina que corre a lo largo de X (ancho 2,2 x alto 2,1 m).
// La tela es partes.pano, con el pivote en el poste izquierdo: scale.x = 0,15 recogida (abierta) y 1 corrida (cerrada).
// `cierre` es el estado de montaje (0,15 por defecto). Trasera en z = 0; mira a +Z.
registrar('sala_cortina', { mundo: 'comun', desc: 'Biombo de hospital con cortina que se corre: partes.pano.scale.x de 0,15 (abierta) a 1 (cerrada). Pivote en el poste izquierdo.', op: { ancho: 2.2, alto: 2.1, color: '#8ea4c8', hierro: '#3d4352', cierre: 0.15 } }, (o) => {
  const p = new Pieza('sala_cortina');
  const W = o.ancho, H = o.alto;
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.022, alto: H, lados: 8, en: [s * W / 2, 0, 0], color: o.hierro });
    p.cilindro({ radio: 0.09, radio2: 0.05, alto: 0.04, lados: 10, en: [s * W / 2, 0, 0], color: o.hierro, funde: true });
    p.esfera({ radio: 0.04, en: [s * W / 2, H + 0.02, 0], color: o.hierro, funde: true });
  }
  p.cilindro({ radio: 0.018, alto: W, lados: 8, centro: true, en: [0, H - 0.04, 0], gira: [0, 0, 90], color: o.hierro });
  const pano = p.parte('pano', { en: [-W / 2 + 0.03, 0, 0] });
  const L = W - 0.06, Hc = H - 0.26, n = Math.round(L / 0.14), a = [], b = [];
  for (let i = 0; i <= n; i++) { const x = (L * i) / n, z = 0.05 + (i % 2 ? 0.05 : 0); a.push([x, z]); b.push([x, z - 0.03]); }
  pano.extrusion({ forma: [...a, ...b.reverse()], fondo: Hc, en: [0, 0.16 + Hc / 2, -0.05], gira: [90, 0, 0], color: o.color });
  pano.caja({ tam: [L, 0.07, 0.11], en: [L / 2, 0.12, 0.01], color: '#6c7fa6', funde: true });
  const g = p.fin();
  g.userData.partes.pano.scale.x = o.cierre;
  return g;
});
