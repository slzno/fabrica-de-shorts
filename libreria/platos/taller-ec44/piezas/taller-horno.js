// Horno de fundir bronce de la forja (China Han): cúpula de adobe con boca encendida, chimenea, crisol al rojo y fuelle.
// Mira a +Z (la boca). ~2,3 m de ancho, cúpula a 2,2 m, chimenea hasta 4,2. Luz naranja fuerte que parpadea. partes.llama.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('taller_horno', {
  mundo: 'antiguo',
  desc: 'Horno de fundir de adobe con boca encendida, chimenea, crisol al rojo y fuelle (2,3 m; mira a +Z). partes.llama.',
  op: { color: '#b8693a', luz: true, fuerza: 3.2, alcance: 11 },
}, (o) => {
  const p = new Pieza('taller_horno');
  const adobe = tex.enlucido({ color: o.color, semilla: 3 });
  // zócalo de ladrillo
  p.cilindro({ radio: 1.15, alto: 0.7, lados: 18, textura: tex.ladrillo({ color: '#8f3f26' }) });
  // cúpula
  p.torno({ perfil: [[1.1, 0.7], [1.08, 1.2], [0.95, 1.65], [0.7, 2.0], [0.4, 2.2], [0.001, 2.25]], lados: 20, textura: adobe });
  // chimenea
  p.cilindro({ radio: 0.32, radio2: 0.26, alto: 2.1, en: [0, 2.1, -0.15], lados: 12, textura: adobe });
  p.cilindro({ radio: 0.34, alto: 0.12, en: [0, 4.15, -0.15], lados: 12, color: '#5a2c1a' });
  // boca encendida
  p.cilindro({ radio: 0.5, alto: 0.2, gira: [90, 0, 0], centro: true, en: [0, 1.15, 1.02], lados: 16, color: '#5a2c1a' });
  const llama = p.parte('llama', { en: [0, 1.15, 1.1] });
  llama.cilindro({ radio: 0.42, alto: 0.04, gira: [90, 0, 0], centro: true, lados: 16, color: '#ffb020', emite: '#ff8a1a', fuerza: 2.4, tinta: false });
  llama.esfera({ radio: 0.24, achata: 0.5, en: [0, -0.1, 0.04], lados: 10, color: '#fff2a0', emite: '#ffe070', fuerza: 2.6, tinta: false });
  // rendijas brillantes en el zócalo
  for (const x of [-0.55, 0, 0.55]) p.caja({ tam: [0.28, 0.12, 0.05], en: [x, 0.25, 1.13], color: '#ff9a2a', emite: '#ff7a10', fuerza: 2, tinta: false });
  // crisol al rojo sobre el borde de la boca
  p.cilindro({ radio: 0.2, radio2: 0.26, alto: 0.32, en: [0.75, 0.7, 0.5], lados: 12, color: '#6b3a24' });
  p.cilindro({ radio: 0.22, alto: 0.03, en: [0.75, 1.0, 0.5], lados: 12, color: '#ffcc40', emite: '#ffa020', fuerza: 2.2, tinta: false });
  // fuelle de cuero a un lado
  p.caja({ tam: [0.5, 0.35, 0.8], en: [-1.35, 0, 0.35], color: '#7a4a2a' });
  p.esfera({ radio: 0.32, achata: 0.55, en: [-1.35, 0.5, 0.35], lados: 12, color: '#a0582e' });
  p.tubo({ puntos: [[-1.35, 0.5, -0.05], [-1.15, 0.45, -0.1], [-0.95, 0.45, 0]], radio: 0.06, color: '#3b2a22' });
  p.caja({ tam: [0.08, 0.08, 0.9], en: [-1.35, 0.85, 0.5], color: '#6e4a2c' });
  if (o.luz) p.luz({ en: [0, 1.3, 1.9], color: '#ff8a2a', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.15 });
  p.anima((t, g) => { const s = 1 + 0.06 * Math.sin(t * 11) + 0.04 * Math.sin(t * 23.7); g.userData.partes.llama.scale.set(s, s, 1); });
  return p.fin();
});
