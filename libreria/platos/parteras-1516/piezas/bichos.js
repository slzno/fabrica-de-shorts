// La pieza nueva de este vídeo: los animales del pabellón y el detector de humo de la cocina.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('pab_rata', { mundo: 'comun', desc: 'Rata gris de dibujos (0,35 m de hocico a culo, cola aparte), a cuatro patas; mira a +X. partes.cabeza.', op: { color: '#8d8a9c' } }, (o) => {
  const p = new Pieza('pab_rata');
  p.esfera({ radio: 0.11, achata: 0.75, en: [0, 0.09, 0], escala: [1.6, 1, 1], color: o.color });
  const c = p.parte('cabeza', { en: [0.17, 0.11, 0] });
  c.cilindro({ radio: 0.07, radio2: 0.012, alto: 0.16, gira: [0, 0, -90], centro: true, en: [0.06, 0, 0], color: o.color });
  c.esfera({ radio: 0.018, en: [0.14, 0, 0], color: '#ff8fb0' });
  c.esfera({ radio: 0.045, en: [-0.01, 0.07, 0.04], achata: 0.4, color: '#ffb3c8' });
  c.esfera({ radio: 0.045, en: [-0.01, 0.07, -0.04], achata: 0.4, color: '#ffb3c8' });
  c.esfera({ radio: 0.014, en: [0.06, 0.035, 0.045], color: '#16121c' });
  p.tubo({ puntos: [[-0.16, 0.08, 0], [-0.3, 0.05, 0.05], [-0.42, 0.09, 0.02], [-0.5, 0.15, 0.06]], radio: 0.012, color: '#e9a3b6' });
  for (const [x, z] of [[0.09, 0.06], [0.09, -0.06], [-0.09, 0.06], [-0.09, -0.06]]) p.cilindro({ radio: 0.018, alto: 0.04, en: [x, 0, z], color: '#ffb3c8' });
  p.anima((t, g) => { g.userData.partes.cabeza.rotation.z = Math.sin(t * 9) * 0.12; });
  return p.fin();
});

registrar('pab_gato', { mundo: 'comun', desc: 'Gato naranja sentado (0,5 m de alto), mira a +Z, mueve la cola. partes.cola.', op: { color: '#f29a2e' } }, (o) => {
  const p = new Pieza('pab_gato');
  p.esfera({ radio: 0.17, en: [0, 0.17, 0], escala: [1, 1.15, 0.9], color: o.color });
  p.esfera({ radio: 0.13, en: [0, 0.42, 0.03], color: o.color });
  p.cilindro({ radio: 0.05, radio2: 0, alto: 0.11, en: [-0.075, 0.5, 0.02], color: o.color });
  p.cilindro({ radio: 0.05, radio2: 0, alto: 0.11, en: [0.075, 0.5, 0.02], color: o.color });
  p.esfera({ radio: 0.022, en: [-0.045, 0.44, 0.13], color: '#1a7a3a' });
  p.esfera({ radio: 0.022, en: [0.045, 0.44, 0.13], color: '#1a7a3a' });
  p.esfera({ radio: 0.016, en: [0, 0.405, 0.15], color: '#ff6f91' });
  p.esfera({ radio: 0.09, en: [0, 0.2, 0.1], escala: [1, 1.3, 0.6], color: '#fff1dc' });
  const cola = p.parte('cola', { en: [0.1, 0.06, -0.12] });
  cola.tubo({ puntos: [[0, 0, 0], [0.18, 0.05, -0.05], [0.24, 0.22, -0.02], [0.2, 0.34, 0.02]], radio: 0.03, color: o.color });
  p.anima((t, g) => { g.userData.partes.cola.rotation.y = Math.sin(t * 3) * 0.35; });
  return p.fin();
});

registrar('coc_detector', { mundo: 'comun', desc: 'Detector de humo de techo (disco blanco de 0,3 m) DESCONECTADO: tapa colgando de su cable y piloto apagado. Origen = punto del techo; cuelga hacia abajo.', op: {} }, (o) => {
  const p = new Pieza('coc_detector');
  p.cilindro({ radio: 0.16, alto: 0.05, en: [0, -0.05, 0], color: '#f4f4f0' });
  p.esfera({ radio: 0.025, en: [0.08, -0.06, 0.08], color: '#5a2a2a' });
  p.tubo({ puntos: [[0, -0.05, 0], [0.05, -0.35, 0.05], [0.02, -0.6, 0.12]], radio: 0.012, color: '#d62f2f' });
  p.tubo({ puntos: [[-0.03, -0.05, 0], [-0.08, -0.4, 0.02], [-0.06, -0.62, 0.1]], radio: 0.012, color: '#2f3340' });
  p.caja({ tam: [0.1, 0.06, 0.03], en: [0.02, -0.66, 0.12], centro: true, color: '#3a3d4a' });
  return p.fin();
});
