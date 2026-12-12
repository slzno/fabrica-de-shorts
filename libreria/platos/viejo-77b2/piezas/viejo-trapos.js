// Cuerda tendida con trapos y vendas sucias colgando (para el plató viejo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('viejo_trapos', {
  mundo: 'comun',
  desc: 'Cuerda a lo largo de X (`largo` m) con `n` trapos y vendas manchadas colgando (0,3-0,6 m). El origen es un extremo de la cuerda; ponla alta.',
  op: { largo: 2.4, n: 6, semilla: 3 },
}, (o) => {
  const p = new Pieza('viejo_trapos');
  let s = o.semilla * 977 + 13; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const L = o.largo, caida = 0.18;
  const y = (x) => -caida * (1 - Math.pow((2 * x / L) - 1, 2));
  const pts = []; for (let i = 0; i <= 8; i++) { const x = (i / 8) * L; pts.push([x, y(x), 0]); }
  p.tubo({ puntos: pts, radio: 0.01, color: '#d8c79a', curva: true });
  const colores = ['#efe6cf', '#e8dcc0', '#d9c9a3', '#f4ecd8'];
  for (let i = 0; i < o.n; i++) {
    const x = ((i + 0.5) / o.n) * L + (r() - 0.5) * 0.1, alto = 0.3 + r() * 0.3, ancho = 0.12 + r() * 0.16;
    p.caja({ tam: [ancho, alto, 0.012], en: [x, y(x) - alto, 0], gira: [0, 0, (r() - 0.5) * 10], color: colores[i % 4] });
    if (r() < 0.7) p.esfera({ radio: ancho * 0.32, achata: 0.15, en: [x + (r() - 0.5) * ancho * 0.4, y(x) - alto * (0.3 + r() * 0.4), 0.008], gira: [90, 0, 0], color: r() < 0.5 ? '#8e2a22' : '#7a5a2a', tinta: false, sombra: false });
  }
  return p.fin();
});
