// Plató «pajar»: armazón de madera del granero por dentro (postes junto a las paredes, tirantes y jabalcones).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('pajar-vigas', {
  mundo: 'comun',
  desc: 'Armazón de vigas de un granero por dentro: postes junto a las paredes laterales, tirantes a lo ancho y jabalcones en diagonal.',
  op: { ancho: 8, alto: 4.5, zs: [-2.6, -0.4, 1.8], color: '#7a4a2a' },
}, (o) => {
  const p = new Pieza('pajar-vigas', { tinta: 'edificio' });
  const mad = tex.madera({ color: o.color, metros: 1.5 });
  const xp = o.ancho / 2 - 0.2, yt = o.alto - 0.55;
  for (const z of o.zs) {
    for (const s of [-1, 1]) {
      p.caja({ tam: [0.2, o.alto, 0.2], en: [s * xp, 0, z], textura: mad });
      // jabalcón del poste al tirante
      p.caja({ tam: [0.12, 1.4, 0.12], centro: true, en: [s * (xp - 0.5), yt - 0.45, z], gira: [0, 0, s * 45], textura: mad });
    }
    p.caja({ tam: [o.ancho - 0.1, 0.22, 0.2], en: [0, yt, z], textura: mad });
  }
  return p.fin();
});
