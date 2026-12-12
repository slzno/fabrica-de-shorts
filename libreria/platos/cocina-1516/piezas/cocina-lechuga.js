// Plató «cocina»: lechuga entera (0,3 m) de hojas rizadas verde claro con el corazón pálido; y un bodegón de mesa.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_lechuga', { mundo: 'comun', desc: 'Lechuga entera de 0,3 m de ancho: hojas abiertas verdes y corazón verde pálido; origen en la base.', op: { color: '#4fb534', color2: '#a8e05a' } }, (o) => {
  const p = new Pieza('cocina_lechuga');
  p.esfera({ radio: 0.1, achata: 0.9, en: [0, 0.1, 0], color: o.color2, lados: 18 });
  for (let i = 0; i < 6; i++) { // corazón: hojas apretadas
    const a = (i / 6) * Math.PI * 2;
    p.esfera({ radio: 0.065, achata: 0.9, escala: [1, 1, 0.55], en: [Math.cos(a) * 0.05, 0.13, Math.sin(a) * 0.05], gira: [0, -a * 57.3 + 90, 0], color: i % 2 ? '#93d64c' : o.color2 });
  }
  for (let i = 0; i < 9; i++) { // hojas de fuera, abiertas hacia fuera
    const a = (i / 9) * Math.PI * 2 + 0.3;
    p.esfera({ radio: 0.095, escala: [1, 1.15, 0.3], en: [Math.cos(a) * 0.11, 0.1, Math.sin(a) * 0.11], gira: [0, -a * 57.3 + 90, 0], color: i % 3 === 0 ? '#4fae2e' : o.color });
    p.esfera({ radio: 0.035, escala: [1.6, 0.5, 1], en: [Math.cos(a) * 0.16, 0.135, Math.sin(a) * 0.16], gira: [0, -a * 57.3, 0], color: '#7fd040', funde: true });
  }
  return p.fin();
});

registrar('cocina_bodegon', { mundo: 'comun', desc: 'Tomates, una cebolla, una ensaladera azul y un salero para llenar una mesa (0,6 × 0,4 m).', op: {} }, () => {
  const p = new Pieza('cocina_bodegon');
  for (const [x, z, r] of [[0, 0, 0.045], [0.08, 0.04, 0.04], [0.04, -0.07, 0.042]]) {
    p.esfera({ radio: r, achata: 0.85, en: [x, r * 0.85, z], color: '#e8382c' });
    p.cilindro({ radio: 0.012, radio2: 0.002, alto: 0.02, en: [x, r * 1.65, z], color: '#3f8f2a', tinta: false });
  }
  p.esfera({ radio: 0.05, en: [-0.14, 0.05, 0.05], color: '#e9c48a' });
  p.cilindro({ radio: 0.006, radio2: 0, alto: 0.04, en: [-0.14, 0.095, 0.05], color: '#b98a55' });
  p.torno({ perfil: [[0.001, 0], [0.07, 0], [0.13, 0.04], [0.16, 0.1], [0.155, 0.105]], en: [-0.38, 0, -0.08], color: '#2f6fe0' });
  p.esfera({ radio: 0.14, achata: 0.25, en: [-0.38, 0.09, -0.08], color: '#6cc43c' });
  p.cilindro({ radio: 0.022, alto: 0.08, en: [0.2, 0, -0.1], color: '#f3efe6' });
  p.esfera({ radio: 0.022, media: true, en: [0.2, 0.08, -0.1], color: '#c0c6d0' });
  return p.fin();
});
