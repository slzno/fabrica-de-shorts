// Plató «sala»: los muebles de cocina modernos del vecino (encimera a 0,89 m, para acompañar al fregadero de `tuberia`).
//  'sala_cocina': tramo de muebles bajos (`largo` × 0,6 m) con encimera gris y tiradores; espalda en z = 0, mira a +Z.
//                 `nevera: true` le pone una nevera alta (0,75 m) en su extremo izquierdo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sala_cocina', {
  mundo: 'comun',
  desc: 'Muebles bajos de cocina moderna con encimera (largo × 0,6 m, 0,89 de alto); espalda en z = 0. `nevera` añade una nevera alta a la izquierda.',
  op: { largo: 1.5, color: '#f4f1ea', encimera: '#9aa6b5', tirador: '#5d6578', nevera: false, colorNevera: '#e9eef5' },
}, (o) => {
  const p = new Pieza('sala_cocina');
  const L = o.largo, F = 0.6;
  let x0 = -L / 2;
  if (o.nevera) {
    const w = 0.76;
    p.caja({ tam: [w, 1.95, 0.66], en: [x0 + w / 2, 0, 0.33], color: o.colorNevera });
    p.caja({ tam: [w - 0.04, 0.02, 0.01], en: [x0 + w / 2, 1.25, 0.665], color: '#c3cbd6', funde: true, tinta: false });
    p.caja({ tam: [0.04, 0.42, 0.05], en: [x0 + w - 0.1, 1.38, 0.69], color: o.tirador });
    p.caja({ tam: [0.04, 0.5, 0.05], en: [x0 + w - 0.1, 0.65, 0.69], color: o.tirador });
    x0 += w;
  }
  const resto = L / 2 - x0;
  const cx = x0 + resto / 2;
  p.caja({ tam: [resto, 0.1, F - 0.06], en: [cx, 0, F / 2 - 0.03], color: '#3a3d4a' });           // zócalo
  p.caja({ tam: [resto, 0.76, F], en: [cx, 0.1, F / 2], color: o.color, funde: true });
  const n = Math.max(1, Math.round(resto / 0.5));
  for (let i = 0; i < n; i++) {
    const x = x0 + (i + 0.5) * (resto / n);
    p.caja({ tam: [resto / n - 0.03, 0.66, 0.015], en: [x, 0.15, F + 0.005], color: '#fbf9f4', funde: true, tinta: false });
    p.caja({ tam: [0.22, 0.03, 0.04], centro: true, en: [x, 0.74, F + 0.03], color: o.tirador });
  }
  p.caja({ tam: [resto + 0.04, 0.05, F + 0.04], en: [cx, 0.86, F / 2 + 0.01], color: o.encimera });
  return p.fin();
});
