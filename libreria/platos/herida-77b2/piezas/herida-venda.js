// Techo de venda para el plató «herida»: tiras de tela blanca con trama, a 1,3 m, apoyadas en un reborde de piel al fondo y a la derecha.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('herida-venda', {
  mundo: 'comun',
  desc: 'Venda vista desde dentro a escala de bicho: techo de tiras de tela blanca con trama (`ancho` en X × `fondo` en Z) a `alto` m, cruzado con vueltas en diagonal; baja hasta el suelo por el fondo y por la derecha (+X), abierto por la izquierda (−X) y por delante (+Z) con hilos colgando. El origen es el centro del suelo cubierto.',
  op: { ancho: 6, fondo: 7, alto: 1.3, color: '#f6f3ec' },
}, (o) => {
  const p = new Pieza('herida-venda', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto;
  const tela = tex.tela({ color: o.color });
  const tela2 = tex.tela({ color: '#e9e4d8', semilla: 3 });
  // tiras a lo largo de X, con su panza (ondulan un poco en altura)
  const nT = 6;
  for (let i = 0; i < nT; i++) {
    const z = (i / (nT - 1) - 0.5) * (D - 1.1);
    const y = H + 0.08 + (i % 2) * 0.06;
    p.caja({ tam: [W + 0.4, 0.07, D / nT + 0.35], en: [0.2, y, z], gira: [0, (i % 2 ? 4 : -4), (i % 2 ? 1.2 : -1.2)], textura: i % 2 ? tela2 : tela });
  }
  // panzas de tela que cuelgan entre tira y tira (lo que se ve desde abajo)
  for (let i = 0; i < nT; i++) {
    const z = (i / (nT - 1) - 0.5) * (D - 1.1);
    p.cilindro({ radio: D / nT * 0.42, alto: W, lados: 16, gira: [0, 0, 90], centro: true, en: [0, H - 0.02, z], escala: [1, 1, 0.45], textura: i % 2 ? tela : tela2, funde: true });
  }
  // vueltas diagonales por encima
  for (let i = 0; i < 3; i++) p.caja({ tam: [1.0, 0.07, D * 1.15], en: [(i - 1) * W * 0.3, H + 0.2, 0], gira: [0, 28, 0], textura: tela2 });
  // bajada al fondo (−Z) y a la derecha (+X): faldones inclinados hasta el suelo
  p.caja({ tam: [W + 0.6, 0.08, H * 1.5], en: [0.2, H * 0.5, -D / 2 - H * 0.33], gira: [-55, 0, 0], centro: true, textura: tela });
  p.caja({ tam: [H * 1.5, 0.08, D + 0.4], en: [W / 2 + H * 0.4, H * 0.5, 0], gira: [0, 0, -55], centro: true, textura: tela });
  // borde delantero enrollado y borde izquierdo (los dos abiertos): un rollo gordo a cada lado
  p.cilindro({ radio: 0.13, alto: W + 0.4, lados: 12, gira: [0, 0, 90], centro: true, en: [0.2, H + 0.02, D / 2 - 0.1], textura: tela });
  p.cilindro({ radio: 0.11, alto: D, lados: 12, gira: [90, 0, 0], centro: true, en: [-W / 2 + 0.05, H + 0.02, 0], textura: tela2 });
  // hilos sueltos que cuelgan de los bordes abiertos
  let s = 5; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 9; i++) {
    const x = -W / 2 + 0.3 + r() * (W - 0.6), l = 0.3 + r() * 0.5;
    p.tubo({ puntos: [[x, H, D / 2 - 0.1], [x + 0.05, H - l * 0.5, D / 2 - 0.05], [x - 0.04, H - l, D / 2]], radio: 0.018, lados: 5, color: '#efe9dc' });
  }
  for (let i = 0; i < 6; i++) {
    const z = -D / 2 + 0.4 + r() * (D - 0.8), l = 0.3 + r() * 0.45;
    p.tubo({ puntos: [[-W / 2 + 0.05, H, z], [-W / 2 - 0.03, H - l * 0.5, z + 0.04], [-W / 2 + 0.02, H - l, z]], radio: 0.018, lados: 5, color: '#efe9dc' });
  }
  // postes de piel que sostienen el borde abierto (reborde de la herida)
  for (const [x, z] of [[-W / 2 + 0.1, D / 2 - 0.15], [-W / 2 + 0.1, -D / 2 + 0.3], [W / 2 - 0.2, D / 2 - 0.15]]) {
    p.cilindro({ radio: 0.28, radio2: 0.16, alto: H, lados: 12, en: [x, 0, z], color: '#e98a93' });
  }
  return p.fin();
});
