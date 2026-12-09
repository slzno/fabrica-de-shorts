// Piezas del plató «cabina» (Gemini 4, 1965). Todas con el prefijo «cabina-».
//   cabina-panel    consola de mandos bajo la ventana (2,8 m de ancho, 1,08 de alto, 0,6 de fondo): pilotos, interruptores,
//                   relojes y tres pantallitas; frente a +Z. partes.palanca (la palanca de mando, rotation.x la inclina).
//   cabina-techo    panel de techo con interruptores y una luz fría (el origen es el punto del techo; cuelga 0,12 m).
//   cabina-asiento  asiento eyectable vacío (0,7 m de ancho, 1,25 de alto), mira a +Z.
//   cabina-tubos    mazos de cables y tubos por las paredes (para una sala de 3,4 × 3 × 2,4).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const COLS = ['#ff3b3b', '#3dff8a', '#ffd23f', '#4dc8ff', '#ff8a3d', '#3dff8a', '#ff3b3b'];
const azar = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

registrar('cabina-panel', {
  mundo: 'comun',
  desc: 'Consola de mandos de cápsula de 1965 (2,8 × 1,08 × 0,6 m) con pilotos, interruptores, relojes y pantallitas. Frente a +Z. partes.palanca.',
  op: { ancho: 2.8, color: '#5a6788', cara: '#2a3148', luz: true, semilla: 7 },
}, (o) => {
  const p = new Pieza('cabina-panel');
  const r = azar(o.semilla * 9973 + 1);
  const W = o.ancho, H = 0.78, D = 0.6;
  // cuerpo bajo y frente
  p.caja({ tam: [W, H, D], en: [0, 0, 0], textura: tex.chapa({ color: o.color }) });
  // tablero inclinado de arriba
  p.caja({ tam: [W, 0.42, 0.08], centro: true, en: [0, H + 0.17, 0.08], gira: [-28, 0, 0], color: o.cara, funde: true });
  p.caja({ tam: [W + 0.06, 0.05, 0.62], en: [0, H + 0.33, -0.02], color: '#7b88a8' }); // borde de arriba
  // pantallitas del tablero inclinado
  const zT = 0.08, yT = H + 0.17, a = (-28 * Math.PI) / 180;
  const ca = Math.cos(a), sa = Math.sin(a);
  const enTablero = (x, v, sale = 0.045) => [x, yT + ca * v - sa * sale, zT + sa * v + ca * sale];
  const pantallas = [[-0.85, 'grafica', '#4dc8ff'], [0.0, 'tabla', '#3dff8a'], [0.85, 'barras', '#ffd23f']];
  for (const [x, tipo, ac] of pantallas) {
    p.caja({ tam: [0.5, 0.3, 0.04], centro: true, en: enTablero(x, 0.02, 0.03), gira: [-28, 0, 0], color: '#14182a', funde: true });
    p.pantalla({ tam: [0.42, 0.24], en: enTablero(x, 0.02, 0.056), gira: [-28, 0, 0], tipo, acento: ac, fondo: '#071226', fuerza: 1.9, semilla: Math.round(x * 10 + 20) });
  }
  // pilotos en el tablero (fila de arriba)
  for (let i = 0; i < 22; i++) {
    const x = -W / 2 + 0.15 + i * ((W - 0.3) / 21);
    p.esfera({ radio: 0.022, en: enTablero(x, 0.17, 0.05), emite: COLS[i % COLS.length], fuerza: 2.4, tinta: false, sombra: false });
  }
  // frente: tres filas de pilotos e interruptores
  for (let fila = 0; fila < 3; fila++) {
    const y = H - 0.12 - fila * 0.13;
    for (let i = 0; i < 16; i++) {
      const x = -W / 2 + 0.18 + i * ((W - 0.36) / 15);
      if (Math.abs(x + 0.55) < 0.2 && fila > 0) continue; // sitio de la palanca
      if (r() < 0.55) p.esfera({ radio: 0.025, en: [x, y, D / 2 + 0.012], emite: COLS[Math.floor(r() * COLS.length)], fuerza: 2.2, tinta: false, sombra: false });
      else {
        p.caja({ tam: [0.05, 0.035, 0.02], centro: true, en: [x, y, D / 2 + 0.01], color: '#c9ced8', funde: true });
        p.cilindro({ radio: 0.008, alto: 0.07, en: [x, y, D / 2 + 0.02], gira: [r() < 0.5 ? 60 : 120, 0, 0], color: '#eef0f4', tinta: false });
      }
    }
  }
  // relojes redondos del frente
  for (const x of [-1.05, 0.25, 0.75, 1.15]) {
    p.cilindro({ radio: 0.09, alto: 0.03, en: [x, 0.3, D / 2], gira: [90, 0, 0], centro: true, color: '#1b1f2e' });
    p.cilindro({ radio: 0.075, alto: 0.012, en: [x, 0.3, D / 2 + 0.018], gira: [90, 0, 0], centro: true, color: '#f4f2ea', funde: true });
    p.caja({ tam: [0.008, 0.065, 0.006], en: [x, 0.3, D / 2 + 0.027], gira: [0, 0, -40 + x * 60], color: '#e23b3b', tinta: false });
  }
  // rótulos
  p.cartel({ texto: 'RCS', tam: [0.24, 0.07], en: [-0.55, 0.62, D / 2 + 0.012], fondo: '#14182a', colorTexto: '#ffd23f', borde: '#14182a' });
  p.cartel({ texto: 'ABORT', tam: [0.3, 0.08], en: [1.15, 0.47, D / 2 + 0.012], fondo: '#b3202c', colorTexto: '#ffffff', borde: '#14182a' });
  // palanca de mando (la que aprieta el piloto)
  const pal = p.parte('palanca', { en: [-0.55, 0.42, D / 2 + 0.02] });
  pal.cilindro({ radio: 0.07, alto: 0.05, gira: [90, 0, 0], centro: true, en: [0, 0, 0], color: '#1b1f2e' });
  pal.cilindro({ radio: 0.022, alto: 0.26, en: [0, 0, 0.03], color: '#c9ced8' });
  pal.caja({ tam: [0.07, 0.14, 0.07], en: [0, 0.24, 0.03], color: '#22242e' });
  pal.esfera({ radio: 0.02, en: [0, 0.4, 0.03], emite: '#ff3b3b', fuerza: 2.5, tinta: false });
  if (o.luz) p.luz({ en: [0, H + 0.5, 0.6], color: '#6fd0ff', fuerza: 1.6, alcance: 3.2 });
  return p.fin();
});

registrar('cabina-techo', {
  mundo: 'comun',
  desc: 'Panel de techo de cápsula con interruptores, pilotos y una luz fría. El origen es el punto del techo.',
  op: { ancho: 1.6, fondo: 0.9, luz: true },
}, (o) => {
  const p = new Pieza('cabina-techo');
  p.caja({ tam: [o.ancho, 0.1, o.fondo], en: [0, -0.1, 0], color: '#3a4462' });
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) {
    const x = -o.ancho / 2 + 0.15 + i * ((o.ancho - 0.3) / 8), z = -o.fondo / 2 + 0.2 + j * ((o.fondo - 0.4) / 2);
    if ((i + j) % 3 === 0) p.esfera({ radio: 0.02, en: [x, -0.11, z], emite: COLS[(i * 3 + j) % COLS.length], fuerza: 2.2, tinta: false, sombra: false });
    else p.cilindro({ radio: 0.008, alto: 0.06, en: [x, -0.16, z], color: '#eef0f4', tinta: false });
  }
  p.caja({ tam: [0.5, 0.03, 0.14], en: [0, -0.13, o.fondo / 2 - 0.1], emite: '#dff4ff', fuerza: 2.2, color: '#dff4ff', tinta: false });
  if (o.luz) p.luz({ en: [0, -0.35, o.fondo / 2], color: '#cfe6ff', fuerza: 1.4, alcance: 3.5 });
  return p.fin();
});

registrar('cabina-asiento', {
  mundo: 'comun',
  desc: 'Asiento eyectable vacío de cápsula (0,7 × 1,25 m) con arneses amarillos. Mira a +Z.',
  op: { color: '#3b4256' },
}, (o) => {
  const p = new Pieza('cabina-asiento');
  p.caja({ tam: [0.7, 0.45, 0.6], en: [0, 0, 0], color: '#2a2f40' });
  p.caja({ tam: [0.62, 0.1, 0.55], en: [0, 0.45, 0.02], color: o.color });
  p.caja({ tam: [0.62, 0.8, 0.12], en: [0, 0.45, -0.26], gira: [-10, 0, 0], color: o.color });
  p.caja({ tam: [0.36, 0.22, 0.14], en: [0, 1.2, -0.33], gira: [-10, 0, 0], color: '#2a2f40' });
  for (const x of [-0.16, 0.16]) p.caja({ tam: [0.07, 0.72, 0.02], en: [x, 0.52, -0.18], gira: [-10, 0, 0], color: '#f2c230', funde: true });
  p.caja({ tam: [0.08, 0.3, 0.5], en: [-0.35, 0.45, 0], color: '#2a2f40' });
  p.caja({ tam: [0.08, 0.3, 0.5], en: [0.35, 0.45, 0], color: '#2a2f40' });
  p.cilindro({ radio: 0.04, alto: 0.18, en: [0, 0.45, 0.25], color: '#ffd23f' }); // anilla de eyección
  return p.fin();
});

registrar('cabina-tubos', {
  mundo: 'comun',
  desc: 'Mazos de cables y tubos de colores por las paredes y el techo de la cabina (sala 3,4 × 3 × 2,4).',
  op: {},
}, () => {
  const p = new Pieza('cabina-tubos');
  // por la pared izquierda
  p.tubo({ puntos: [[-1.66, 2.2, -1.4], [-1.66, 2.1, -0.4], [-1.64, 1.6, 0.3], [-1.66, 1.5, 1.4]], radio: 0.04, color: '#c9ced8' });
  p.tubo({ puntos: [[-1.62, 2.3, -1.4], [-1.6, 2.25, 0], [-1.62, 2.3, 1.4]], radio: 0.03, color: '#e23b3b' });
  // por la pared derecha
  p.tubo({ puntos: [[1.66, 2.2, -1.4], [1.66, 1.9, -0.2], [1.64, 1.95, 1.4]], radio: 0.045, color: '#c9ced8' });
  p.tubo({ puntos: [[1.62, 0.25, -1.4], [1.6, 0.3, 0.2], [1.62, 0.2, 1.4]], radio: 0.035, color: '#f2c230' });
  // cable que cuelga del techo en primer término (rompe las rectas)
  p.tubo({ puntos: [[-1.0, 2.39, 1.0], [-0.85, 1.95, 1.15], [-0.6, 2.1, 1.2], [-0.4, 2.39, 1.1]], radio: 0.025, color: '#2a2f40' });
  p.tubo({ puntos: [[1.6, 1.4, 0.8], [1.3, 1.05, 0.95], [1.1, 1.25, 1.1]], radio: 0.022, color: '#3dbbe0' });
  for (const z of [-0.9, 0, 0.9]) {
    p.caja({ tam: [0.06, 0.12, 0.08], en: [-1.66, 2.02, z], color: '#7b88a8' });
    p.caja({ tam: [0.06, 0.12, 0.08], en: [1.66, 1.88, z], color: '#7b88a8' });
  }
  return p.fin();
});
