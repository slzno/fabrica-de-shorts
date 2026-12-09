// Portal de entrada del puente del maestro, arrancado (plató rio). De cara a +Z; el origen es el centro de la base de los
// postes (y = 0). Dos postes rojos de 2,4 m a ±0,9 m con remates dorados, travesaño a 2,05 m, escarcha y carámbanos,
// cuerdas rotas colgando, terrones arrancados en los pies y la `medalla` compartida clavada delante del travesaño
// (dentro de la pieza, con su brillo y una luz dorada). partes.medalla (la medalla), partes.cuerda (la cuerda larga).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import '../piezas/medalla.js';

registrar('rio_portal', {
  mundo: 'comun',
  desc: 'Portal rojo arrancado del puente del maestro con la medalla clavada en el travesaño (2,4 m; postes a ±0,9). Mira a +Z.',
  op: { poste: '#c0392b', remate: '#f2c230', cuerda: '#8d84b8', madera: '#d9a066', hielo: '#dff4ff', radioMedalla: 0.3, luz: true },
}, (o) => {
  const p = new Pieza('rio_portal');
  const X = 0.9, H = 2.4, YT = 2.05;
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.15, radio2: 0.13, alto: H, lados: 10, en: [s * X, 0, 0], color: o.poste });
    p.cilindro({ radio: 0.165, alto: 0.08, lados: 10, en: [s * X, 1.55, 0], color: '#8e2418' });   // abrazadera
    p.esfera({ radio: 0.19, lados: 12, en: [s * X, H + 0.12, 0], color: o.remate, emite: '#ffc93a', fuerza: 0.35 });
    p.esfera({ radio: 0.12, lados: 10, achata: 0.45, en: [s * X - 0.03, H + 0.27, 0.02], color: o.hielo, funde: true });   // escarcha
    // terrón arrancado en el pie
    p.esfera({ radio: 0.34, lados: 7, achata: 0.7, plana: true, en: [s * X, 0.02, 0], color: '#6d5a4c' });
    p.esfera({ radio: 0.2, lados: 6, plana: true, en: [s * X + s * 0.22, 0.12, 0.12], color: '#8a8aa8', funde: true });
    p.cilindro({ radio: 0.025, radio2: 0.01, alto: 0.45, lados: 4, en: [s * X - s * 0.15, -0.05, -0.1], gira: [30, 0, s * 50], color: '#5a3f2c' });   // raíz
  }
  // travesaño con su escarcha y sus carámbanos
  p.caja({ tam: [2 * X + 0.55, 0.24, 0.24], en: [0, YT - 0.12, 0], color: o.poste });
  p.caja({ tam: [2 * X + 0.6, 0.06, 0.27], en: [0, YT + 0.12, 0], color: o.hielo, funde: true });
  const largos = [0.22, 0.36, 0.18, 0.3, 0.42, 0.2, 0.32];
  largos.forEach((l, i) => {
    const x = -1.05 + i * 0.35;
    if (Math.abs(x) < 0.32) return;   // la medalla va en el centro
    p.cilindro({ radio: 0.045, radio2: 0, alto: l, lados: 5, gira: [180, 0, 0], en: [x, YT - 0.12, 0.05], color: '#bfe6ff' });
  });
  // tablón del arranque del tablero, partido, con escarcha
  p.caja({ tam: [1.7, 0.08, 0.32], en: [0, 0.12, -0.35], gira: [14, 0, 4], color: o.madera });
  p.caja({ tam: [1.6, 0.03, 0.3], en: [0, 0.2, -0.36], gira: [14, 0, 4], color: o.hielo, funde: true });
  // cuerda rota que cuelga del poste izquierdo, con el extremo deshilachado
  const c = p.parte('cuerda', { en: [-X, 2.15, -0.12] });
  const pts = [[0, 0, 0], [-0.25, -0.45, -0.2], [-0.15, -0.95, -0.3], [-0.38, -1.35, -0.18], [-0.3, -1.6, -0.05]];
  c.tubo({ puntos: pts, radio: 0.045, lados: 6, color: o.cuerda, sombra: false });
  for (const [a, b] of [[-25, 0], [10, 20], [35, -15]]) c.cilindro({ radio: 0.02, radio2: 0.004, alto: 0.2, lados: 4, gira: [180 + b, 0, a], en: [-0.3, -1.6, -0.05], color: '#8f94b8' });
  c.cilindro({ radio: 0.03, radio2: 0, alto: 0.25, lados: 5, gira: [180, 0, 0], en: [-0.38, -1.38, -0.18], color: '#bfe6ff' });
  // trozo corto de la barandilla del lado derecho
  p.tubo({ puntos: [[X, 1.0, -0.1], [X + 0.35, 0.85, -0.25], [X + 0.55, 0.5, -0.15]], radio: 0.04, lados: 6, color: o.cuerda });
  for (const a of [-20, 15]) p.cilindro({ radio: 0.018, radio2: 0.004, alto: 0.16, lados: 4, gira: [180, 0, a], en: [X + 0.55, 0.5, -0.15], color: '#8f94b8' });

  // la medalla clavada delante del travesaño, con destellos y luz dorada
  const m = p.parte('medalla', { en: [0, YT, 0.18] });
  m.pon(hacer('medalla', { radio: o.radioMedalla }), { en: [0, 0, 0] });
  const R = o.radioMedalla;
  const estrella = (r, k) => { const f = []; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, rr = i % 2 ? r * k : r; f.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return f; };
  m.extrusion({ forma: estrella(0.13, 0.22), fondo: 0.01, en: [R * 0.75, R * 0.55, 0.06], color: '#fff6c8', emite: '#fff1a8', fuerza: 2.4, tinta: false, sombra: false });
  m.extrusion({ forma: estrella(0.09, 0.22), fondo: 0.01, en: [-R * 0.8, -R * 0.45, 0.06], color: '#fff6c8', emite: '#fff1a8', fuerza: 2.2, tinta: false, sombra: false });
  m.extrusion({ forma: estrella(0.06, 0.25), fondo: 0.01, en: [R * 0.2, -R * 1.05, 0.06], color: '#fff6c8', emite: '#fff1a8', fuerza: 2.0, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, YT, 0.9], color: '#ffc44a', fuerza: 1.6, alcance: 4.5 });
  return p.fin();
});
