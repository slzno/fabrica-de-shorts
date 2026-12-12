// Plató «cocina»: pollo crudo entero de supermercado (rosa pálido, con sus dos muslos hacia +Z) y bandeja amarilla vacía.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_pollo', { mundo: 'comun', desc: 'Pollo crudo entero desplumado (0,36 × 0,2 m), rosa pálido, muslos hacia +Z; origen en la base.', op: { color: '#f7c4b8', color2: '#f09a92' } }, (o) => {
  const p = new Pieza('cocina_pollo');
  // cuerpo (pechuga redonda)
  p.esfera({ radio: 0.14, achata: 0.62, escala: [1.25, 1, 1], en: [0, 0.088, -0.01], color: o.color, lados: 22 });
  p.esfera({ radio: 0.09, achata: 0.7, escala: [1.3, 1, 1], en: [0, 0.13, -0.03], color: '#fbd3c8', funde: true });
  // rabadilla y cuello
  p.esfera({ radio: 0.04, en: [0, 0.1, -0.16], color: o.color2 });
  p.esfera({ radio: 0.045, achata: 0.7, en: [0, 0.075, 0.15], color: '#e98b86' });
  // alas pegadas a los lados
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.06, achata: 0.5, escala: [0.7, 1, 1.5], en: [s * 0.175, 0.06, -0.04], gira: [0, 0, s * -20], color: o.color });
    p.esfera({ radio: 0.03, en: [s * 0.2, 0.04, 0.05], color: o.color2 });
  }
  // muslos: contramuslo gordo, hueso hacia delante y arriba, nudillo blanco
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.07, escala: [1, 0.8, 1.35], en: [s * 0.095, 0.1, 0.09], gira: [-15, s * 10, 0], color: o.color });
    p.tubo({ puntos: [[s * 0.095, 0.11, 0.15], [s * 0.085, 0.15, 0.24], [s * 0.07, 0.19, 0.3]], radio: 0.032, color: o.color2 });
    p.esfera({ radio: 0.024, en: [s * 0.068, 0.2, 0.315], color: '#fff6ea' });
  }
  return p.fin();
});

registrar('cocina_bandeja', { mundo: 'comun', desc: 'Bandeja de corcho blanco amarilla de supermercado (0,42 × 0,3 m) con etiqueta de precio; vacía.', op: { color: '#f4d23c' } }, (o) => {
  const p = new Pieza('cocina_bandeja');
  p.caja({ tam: [0.42, 0.012, 0.3], color: o.color });
  for (const [x, z, w, d] of [[0, 0.143, 0.42, 0.014], [0, -0.143, 0.42, 0.014], [0.203, 0, 0.014, 0.3], [-0.203, 0, 0.014, 0.3]]) p.caja({ tam: [w, 0.035, d], en: [x, 0, z], color: o.color, funde: true });
  p.cartel({ texto: '3,49 €', tam: [0.14, 0.06], fondo: '#ffffff', colorTexto: '#d2332b', en: [0.08, 0.014, 0.03], gira: [-90, 0, 0] });
  return p.fin();
});
