// Puesto de vivero: mostrador de tablas, toldo de rayas verdes, rótulo VIVERO y macetas con plantas y flores encima.
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

const MADERA = '#a9703c', OSC = '#6e4a2c';

registrar('plaza_puesto', {
  mundo: 'comun',
  desc: 'Puesto de vivero (2,6 × 1,3 m; alto 2,5): mostrador, toldo de rayas, rótulo y plantas en maceta. Se compra por +Z; el frente del toldo (faldón) en z = fondo/2 + 0,33, de y 1,76 a 2,0.',
  op: { ancho: 2.6, fondo: 1.3, color: '#2e9e4f', color2: '#f6eedb', rotulo: 'VIVERO', semilla: 3 },
}, (o) => {
  const p = new Pieza('plaza_puesto');
  const W = o.ancho, D = o.fondo, r = azar(o.semilla), hm = 0.86, G = 180 / Math.PI;
  p.caja({ tam: [W, hm, D * 0.62], en: [0, 0, 0.08], textura: tex.tablones({ color: MADERA, tablas: 5, metros: 1.1 }) });
  p.caja({ tam: [W + 0.12, 0.06, D * 0.72], en: [0, hm, 0.08], color: tono(MADERA, 1.15) });
  for (const sx of [-1, 1]) {
    p.cilindro({ radio: 0.045, alto: 2.0, en: [sx * (W / 2 + 0.02), 0, D / 2], lados: 6, color: OSC });
    p.cilindro({ radio: 0.045, alto: 2.45, en: [sx * (W / 2 + 0.02), 0, -D / 2], lados: 6, color: OSC });
  }
  const tela = tex.tela({ color: o.color, color2: o.color2, rayas: 2, metros: (W + 0.5) / 3 });
  const fi = Math.atan2(0.45, D), Lt = (D + 0.6) / Math.cos(fi);
  p.caja({ tam: [W + 0.5, 0.05, Lt], centro: true, en: [0, 2.24, 0.06], gira: [fi * G, 0, 0], textura: tela });
  p.caja({ tam: [W + 0.5, 0.24, 0.035], en: [0, 1.76, D / 2 + 0.33], textura: tela });
  // rótulo sobre el toldo
  p.caja({ tam: [1.3, 0.36, 0.05], en: [0, 2.5, -0.1], color: OSC });
  p.cartel({ texto: o.rotulo, tam: [1.22, 0.3], en: [0, 2.68, -0.07], fondo: '#fff3d6', colorTexto: '#2a7a3c', borde: OSC });
  for (const sx of [-1, 1]) p.cilindro({ radio: 0.025, alto: 0.3, lados: 5, en: [sx * 0.5, 2.25, -0.1], color: OSC });
  // plantas en maceta sobre el mostrador
  const ym = hm + 0.06, flores = ['#ff5d73', '#ffd23f', '#ffffff', '#ff8ad8', '#e23b3b'];
  for (let i = 0; i < 6; i++) {
    const x = -W * 0.4 + (i * W * 0.8) / 5, z = 0.08 + (i % 2 ? -0.16 : 0.12), rp = 0.11 + r.entre(0, 0.03);
    p.cilindro({ radio: rp * 0.75, radio2: rp, alto: 0.2, lados: 10, en: [x, ym, z], color: tono('#c9683f', r.entre(0.9, 1.1)) });
    if (i % 2 === 0) {
      p.esfera({ radio: 0.17, en: [x, ym + 0.32, z], lados: 9, color: tono('#4faa3c', r.entre(0.9, 1.1)) });
      p.esfera({ radio: 0.11, en: [x + 0.08, ym + 0.44, z + 0.03], lados: 8, color: tono('#5cc04a', r.entre(0.9, 1.1)), funde: true });
    } else {
      p.esfera({ radio: 0.14, achata: 0.7, en: [x, ym + 0.26, z], lados: 9, color: '#3f9a3a' });
      for (let k = 0; k < 5; k++) {
        const a = k * 1.256 + r.entre(-0.2, 0.2);
        p.esfera({ radio: 0.055, en: [x + Math.cos(a) * 0.1, ym + 0.33 + r.entre(-0.03, 0.04), z + Math.sin(a) * 0.08 + 0.03], lados: 6, color: flores[(i + k) % flores.length], funde: true });
      }
    }
  }
  // una regadera en una esquina
  p.pon(hacer('cubo', { alto: 0.28, color: '#3d7fd9', agua: null }), { en: [W * 0.46, ym, -0.2] });
  return p.fin();
});
