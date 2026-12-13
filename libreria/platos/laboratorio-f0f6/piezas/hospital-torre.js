// Piezas del plató «hospital»: la TORRE de cajas de pastillas (cada caja es una parte suelta) y el vaso de leche.
import { Pieza, registrar } from '../motor/src/motor.js';

const FRANJAS = ['#e8553d', '#2f8fe0', '#f2c230', '#3cc46a', '#b04fd9', '#ff7fb0'];

registrar('hospital_torre', {
  mundo: 'actual',
  desc: 'Torre de cajitas de medicamentos (blancas con franja de color y cruz) apiladas un poco torcidas, ~3 m con 20 cajas. Cada caja es una parte suelta: partes.caja0 (abajo) .. cajaN-1 (arriba), con su pivote en el centro de la base de la caja (para derrumbarla caja a caja). La cara con la franja mira a +Z.',
  op: { n: 20, alto: 0.15, ancho: 0.38, fondo: 0.26, semilla: 3 },
}, (o) => {
  const p = new Pieza('hospital_torre');
  let s = o.semilla * 9301 + 49297;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  // peana: una caja grande de cartón abajo
  for (let i = 0; i < o.n; i++) {
    const w = o.ancho * (0.85 + r() * 0.3), h = o.alto * (0.85 + r() * 0.3), d = o.fondo * (0.9 + r() * 0.2);
    const y = i * o.alto;
    const dx = (r() - 0.5) * 0.07 + Math.sin(i * 0.55) * 0.03, dz = (r() - 0.5) * 0.05;
    const c = p.parte('caja' + i, { en: [dx, y, dz], gira: (r() - 0.5) * 16 });
    const col = FRANJAS[Math.floor(r() * FRANJAS.length)];
    c.caja({ tam: [w, h * 0.98, d], color: '#f7f8fb' });
    c.caja({ tam: [w + 0.006, h * 0.3, d + 0.006], en: [0, h * 0.34, 0], color: col, funde: true });
    // cruz de farmacia en la cara delantera
    c.caja({ tam: [0.05, 0.014, 0.004], centro: true, en: [-w * 0.28, h * 0.2, d / 2 + 0.004], color: col, funde: true, tinta: false });
    c.caja({ tam: [0.014, 0.05, 0.004], centro: true, en: [-w * 0.28, h * 0.2, d / 2 + 0.004], color: col, funde: true, tinta: false });
  }
  return p.fin();
});

registrar('hospital_vaso', {
  mundo: 'comun',
  desc: 'Vaso de leche (0,14 m): cristal con leche blanca hasta arriba. Apoya en y = 0.',
  op: { alto: 0.14, radio: 0.045 },
}, (o) => {
  const p = new Pieza('hospital_vaso');
  p.cilindro({ radio: o.radio * 0.92, radio2: o.radio, alto: o.alto * 0.9, color: '#ffffff', lados: 18 });
  p.cilindro({ radio: o.radio * 1.0, radio2: o.radio * 1.08, alto: o.alto, abierto: true, color: '#e8f6ff', cristal: 0.3, lados: 18, funde: true });
  return p.fin();
});
