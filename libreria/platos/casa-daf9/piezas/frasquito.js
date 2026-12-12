// El objeto del chiste: el frasquito de porcelana de la abuela (donde guarda las costras) y el tubito de plata.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('frasquito', { mundo: 'comun', desc: 'Frasquito de porcelana blanca y azul con tapón rojo y cordón (0,22 m; usa `escala` para detalles). `abierto` quita el tapón y enseña polvo gris dentro. partes.tapon.', op: { abierto: false, color: '#f4f1ea', azul: '#2f5fd0', tapon: '#d0342c' } }, (o) => {
  const p = new Pieza('frasquito');
  p.torno({ perfil: [[0, 0], [0.065, 0], [0.085, 0.04], [0.09, 0.09], [0.07, 0.14], [0.03, 0.17], [0.028, 0.19], [0, 0.19]], color: o.color, lados: 20 });
  p.cilindro({ radio: 0.092, alto: 0.025, en: [0, 0.06, 0], color: o.azul, lados: 20, funde: true });
  p.cilindro({ radio: 0.074, alto: 0.018, en: [0, 0.12, 0], color: o.azul, lados: 20, funde: true });
  p.tubo({ puntos: [[-0.03, 0.18, 0], [-0.12, 0.26, 0.02], [0.0, 0.33, 0.03], [0.12, 0.26, 0.02], [0.03, 0.18, 0]], radio: 0.006, color: '#c0392b', curva: true });
  if (!o.abierto) {
    const t = p.parte('tapon', { en: [0, 0.19, 0] });
    t.cilindro({ radio: 0.033, radio2: 0.028, alto: 0.045, color: o.tapon, lados: 14 });
  } else {
    p.cilindro({ radio: 0.026, alto: 0.004, en: [0, 0.188, 0], color: '#8d8579', lados: 14, tinta: false });
  }
  return p.fin();
});

registrar('tubito', { mundo: 'comun', desc: 'Tubito de plata para soplar (0,32 m a lo largo de X, centrado), con boquilla ancha en −X y punta fina en +X que brilla.', op: { largo: 0.32, color: '#dfe6ef' } }, (o) => {
  const p = new Pieza('tubito');
  const L = o.largo;
  p.cilindro({ radio: 0.016, radio2: 0.009, alto: L, gira: [0, 0, -90], en: [-L / 2, 0, 0], color: o.color, lados: 12, emite: '#ffffff', fuerza: 0.25 });
  p.cilindro({ radio: 0.022, alto: 0.03, gira: [0, 0, -90], en: [-L / 2 - 0.01, 0, 0], color: '#b7c2d0', lados: 12, funde: true });
  p.cilindro({ radio: 0.012, alto: 0.02, gira: [0, 0, -90], en: [L / 2 - 0.02, 0, 0], color: '#f6d77a', lados: 10, funde: true });
  return p.fin();
});
