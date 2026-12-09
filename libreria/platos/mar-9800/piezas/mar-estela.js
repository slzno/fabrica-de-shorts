// Espuma de un barco en marcha: el bigote de la proa, la espuma a lo largo del casco y la estela en V detrás de la popa.
// `en` = el centro del barco (como la corbeta, proa a +X). `eslora` la del barco (18; un mercante escalado 1,2 → 21,6).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mar_estela', {
  mundo: 'comun',
  desc: 'Espuma de un barco en marcha (proa a +X; `en` = centro del barco): bigote de proa, espuma del costado y estela en V de `largo` m detrás de la popa.',
  op: { eslora: 18, manga: 3.2, largo: 26, espuma: '#f4fbff', claro: '#8fd0ff' },
}, (o) => {
  const p = new Pieza('mar_estela');
  const h = o.eslora / 2, m = o.manga / 2 + 0.15;
  // estela: banda clara turbia y dos brazos de espuma que se abren
  p.esfera({ radio: 1, media: true, escala: [o.largo / 2, 0.03, m + 0.4], en: [-h - o.largo / 2 + 1, 0.02, 0], color: o.claro, lados: 18, tinta: false, sombra: false });
  const n = Math.round(o.largo / 1.0);
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1), x = -h - 0.5 - k * o.largo, r = 0.32 - k * 0.14;
    for (const s of [-1, 1]) p.esfera({ radio: 1, media: true, escala: [r * 1.8, 0.14, r], en: [x, 0.03, s * (m + k * o.largo * 0.28)], color: o.espuma, lados: 10, sombra: false, funde: true });
    if (i < n * 0.6) p.esfera({ radio: 1, media: true, escala: [0.5, 0.08, 0.25 + k * 0.4], en: [x - 0.6, 0.03, 0], color: o.espuma, lados: 10, sombra: false, funde: true });
  }
  // espuma del costado
  for (let x = -h + 0.5; x < h - 1; x += 0.9) for (const s of [-1, 1]) p.esfera({ radio: 1, media: true, escala: [0.5, 0.12, 0.22], en: [x, 0.03, s * m], color: o.espuma, lados: 10, sombra: false, funde: true });
  // bigote de proa
  for (const s of [-1, 1]) {
    p.esfera({ radio: 1, media: true, escala: [1.1, 0.45, 0.6], en: [h - 0.4, 0.02, s * (m - 0.3)], color: o.espuma, lados: 12, funde: true });
    p.esfera({ radio: 1, media: true, escala: [1.4, 0.22, 0.5], en: [h - 2.2, 0.02, s * (m + 0.35)], color: o.espuma, lados: 12, funde: true });
  }
  return p.fin();
});
