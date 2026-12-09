// La tinaja de escucha: una tinaja gigante de barro con la boca tapada con cuero tenso y atado,
// enterrada en un pozo junto a la muralla (solo asoma el cuello). Y el fuelle de la contramina.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('tinaja_escucha', {
  mundo: 'comun',
  desc: 'Tinaja de barro de 1,6 m (panza de radio 0,75) con la boca tapada con cuero tenso atado con cuerda. `hundida` (m) la mete en un pozo: con 1,3 solo asoma el cuello entre un montón de tierra y un aro de piedras. partes.cuero (scale.y/ position.y para que vibre), partes.tinaja.',
  op: { hundida: 1.3, color: '#c8683a', cuero: '#e6c58f', tierra: '#7a5233', montones: true },
}, (o) => {
  const p = new Pieza('tinaja_escucha');
  const h = o.hundida;
  const t = p.parte('tinaja', { en: [0, -h, 0] });
  t.torno({ perfil: [[0.35, 0], [0.62, 0.25], [0.76, 0.7], [0.7, 1.1], [0.48, 1.38], [0.36, 1.48], [0.4, 1.56], [0.4, 1.6]],
    lados: 26, color: o.color });
  // franjas pintadas en la panza
  t.torno({ perfil: [[0.765, 0.78], [0.77, 0.86]], lados: 26, color: '#7a2f1c', funde: true });
  t.torno({ perfil: [[0.71, 1.06], [0.69, 1.12]], lados: 26, color: '#7a2f1c', funde: true });
  // el cuero tenso, un poco abombado, y su cuerda
  const c = p.parte('cuero', { en: [0, -h + 1.6, 0] });
  c.cilindro({ radio: 0.44, radio2: 0.44, alto: 0.06, lados: 26, color: o.cuero, textura: tex.tela({ color: o.cuero }) });
  c.esfera({ radio: 0.43, achata: 0.12, media: true, en: [0, 0.05, 0], color: o.cuero });
  t.cilindro({ radio: 0.43, alto: 0.05, en: [0, 1.5, 0], color: '#5b3a29', lados: 26 });
  if (h > 0.05) {
    // el pozo: un aro oscuro, un montón de tierra y piedras alrededor
    p.cilindro({ radio: 0.95, alto: 0.02, en: [0, 0.005, 0], color: '#2a1a14', lados: 28, tinta: false });
    if (o.montones) {
      p.torno({ perfil: [[0.92, 0], [1.05, 0.18], [1.3, 0.12], [1.55, 0]], lados: 28, textura: tex.tierra({ color: o.tierra }), tinta: 'suelo' });
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2 + 0.3;
        p.esfera({ radio: 0.12 + (i % 3) * 0.03, achata: 0.6, en: [Math.cos(a) * 1.25, 0.12, Math.sin(a) * 1.25], color: '#9c968c', plana: true });
      }
    }
  }
  return p.fin();
});

registrar('tinaja_fuelle', {
  mundo: 'comun',
  desc: 'Fuelle grande de herrero en el suelo (1,4 m; la boquilla apunta a +X a 0,4 m de alto). partes.tapa: rotation.z (0 abierto, -0.35 cerrado) para soplar.',
  op: { color: '#8a5a32', cuero: '#b5793f' },
}, (o) => {
  const p = new Pieza('tinaja_fuelle');
  p.caja({ tam: [1.1, 0.1, 0.7], en: [0, 0.2, 0], color: o.color, textura: tex.madera({ color: o.color }) });
  p.cilindro({ radio: 0.06, radio2: 0.03, alto: 0.6, gira: [0, 0, -90], en: [0.55, 0.3, 0], color: '#e0a030' });
  p.caja({ tam: [0.1, 0.2, 0.1], en: [-0.4, 0, 0.25], color: o.color });
  p.caja({ tam: [0.1, 0.2, 0.1], en: [-0.4, 0, -0.25], color: o.color });
  const tapa = p.parte('tapa', { en: [0.5, 0.3, 0] });
  tapa.caja({ tam: [1.1, 0.08, 0.7], en: [-0.55, 0.25, 0], color: o.color, textura: tex.madera({ color: o.color }) });
  tapa.caja({ tam: [0.5, 0.06, 0.12], en: [-1.3, 0.27, 0], color: o.color });
  // el cuero en acordeón entre las dos tablas
  p.caja({ tam: [0.95, 0.3, 0.62], en: [-0.05, 0.25, 0], color: o.cuero });
  for (const y of [0.3, 0.4]) p.caja({ tam: [0.97, 0.025, 0.64], en: [-0.05, y, 0], color: '#5b3216', funde: true });
  p.anima((tt, g) => { g.userData.partes.tapa.rotation.z = -0.12 - Math.sin(tt * 9) * 0.12; });
  return p.fin();
});
