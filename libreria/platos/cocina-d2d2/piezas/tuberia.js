// Pieza nueva del vídeo «el Llorón»: todo lo del agua. Una sola pieza, `tuberia`, con `tipo`.
//  'fregadero': mueble con pila y llave de cuello de cisne (mueble 0,9 m; caño a ~1,3 m). Mira a +Z. `flujo`: gota|hilito|chorro|nada
//     (lo que sale montado). partes.gota (cae en bucle, `ritmo` gotas/s), partes.hilito, partes.chorro (visibles sí/no),
//     partes.llave (la manija: rotation.z). `cubeta: true` pone un cubo con agua en la pila, bajo el caño.
//  'medidor': contador de agua de pared (esfera de 0,5 m) con visor `texto`. Trasera en z=0, origen en su centro.
//  'termometro': termómetro de ventana (0,32 × 1,1 m) con cartel. partes.c5 / c15 / c30 (visibles sí/no; `grados` elige el
//     montado) y partes.columna (escala y). Trasera en z=0, origen en su centro.
//  'tubos': tubos de cobre en la pared (2,4 × 2 m, origen abajo al centro, trasera en z=0); `escarcha` los blanquea.
//     partes.todo (para sacudir), partes.grieta (oculta: una raja negra en la pared con gotas).
//  'radiador': radiador de pared (1,1 × 0,75 m, apoyado en el suelo, trasera en z=0); partes.calor (rojo que emite, oculta)
//     y partes.perilla (rotation.z).
//  'estallido': chorro congelado que sale de la pared hacia +Z (origen en la pared, ~2,6 m de largo, ~2,2 de ancho):
//     carámbanos y bloques de hielo azul; partes.hielo (escálalo de 0 a 1); `copa: true` mete una copa dorada dentro.
//  'copa': copa dorada de trofeo (0,6 m) con peana negra.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const METAL = '#c9d3df', AGUA = '#5bb8ff', HIELO = '#aee3ff', ORO = '#f6c32c';

function copa(p, en, s = 1) {
  const [x, y, z] = en;
  p.caja({ tam: [0.3 * s, 0.12 * s, 0.3 * s], en: [x, y, z], color: '#2a2433' });
  p.cilindro({ radio: 0.05 * s, alto: 0.16 * s, en: [x, y + 0.12 * s, z], color: ORO, lados: 10 });
  p.torno({ perfil: [[0.02 * s, 0], [0.12 * s, 0.04 * s], [0.2 * s, 0.16 * s], [0.22 * s, 0.32 * s], [0.2 * s, 0.33 * s]], en: [x, y + 0.27 * s, z], color: ORO, emite: '#ffcf3a', fuerza: 0.35 });
  for (const sx of [-1, 1]) p.tubo({ puntos: [[x + sx * 0.2 * s, y + 0.54 * s, z], [x + sx * 0.32 * s, y + 0.5 * s, z], [x + sx * 0.2 * s, y + 0.38 * s, z]], radio: 0.022 * s, curva: true, color: ORO });
}

registrar('tuberia', {
  mundo: 'comun',
  desc: 'Lo del agua: fregadero con llave (gota/hilito/chorro), medidor, termómetro, tubos, radiador, estallido de hielo, copa (tipo).',
  op: { tipo: 'fregadero', flujo: 'gota', ritmo: 1.2, cubeta: false, color: '#e8e2d4', encimera: '#9aa6b5', texto: '0', grados: -5, escarcha: false, copa: true },
}, (o) => {
  if (o.tipo === 'copa') { const p = new Pieza('copa'); copa(p, [0, 0, 0], 1); return p.fin(); }

  if (o.tipo === 'medidor') {
    const p = new Pieza('medidor');
    p.cilindro({ radio: 0.25, alto: 0.12, centro: true, en: [0, 0, 0.06], gira: [90, 0, 0], lados: 24, color: '#3d7fd9' });
    p.cilindro({ radio: 0.2, alto: 0.02, centro: true, en: [0, 0, 0.125], gira: [90, 0, 0], lados: 24, color: '#fffaf0', funde: true });
    p.cartel({ texto: o.texto, tam: [0.3, 0.12], fondo: '#14161f', colorTexto: '#7dffb0', en: [0, 0.03, 0.14] });
    p.tubo({ puntos: [[-0.5, -0.05, 0.06], [-0.25, -0.05, 0.06]], radio: 0.03, color: '#c9783e' });
    p.tubo({ puntos: [[0.25, -0.05, 0.06], [0.5, -0.05, 0.06]], radio: 0.03, color: '#c9783e' });
    return p.fin();
  }

  if (o.tipo === 'termometro') {
    const p = new Pieza('termometro');
    p.caja({ tam: [0.32, 1.1, 0.05], centro: true, en: [0, 0, 0.025], color: '#f6f3ea' });
    p.cilindro({ radio: 0.035, alto: 0.85, en: [0, -0.4, 0.07], lados: 10, color: '#ffffff' });
    p.esfera({ radio: 0.07, en: [0, -0.43, 0.08], color: '#e23b3b', emite: '#ff3b2b', fuerza: 0.4 });
    const col = p.parte('columna', { en: [0, -0.4, 0.09] });
    const alto = { '-5': 0.45, '-15': 0.28, '-30': 0.1 }[String(o.grados)] ?? 0.3;
    col.caja({ tam: [0.035, alto, 0.02], en: [0, 0, 0], color: '#e23b3b', emite: '#ff3b2b', fuerza: 0.3 });
    for (let i = 0; i < 7; i++) p.caja({ tam: [0.08, 0.012, 0.01], centro: true, en: [-0.09, -0.3 + i * 0.11, 0.055], color: '#2a2433', tinta: false });
    for (const g of [5, 15, 30]) {
      const c = p.parte('c' + g, { en: [0, 0.72, 0.06] });
      c.cartel({ texto: '−' + g + ' °C', tam: [0.62, 0.3], fondo: g === 30 ? '#1f4fd0' : g === 15 ? '#3d7fd9' : '#7db8ff', colorTexto: '#ffffff' });
    }
    p.anima((t, g) => { const P = g.userData.partes; for (const v of [5, 15, 30]) if (P['c' + v]) P['c' + v].visible = -v === o.grados; });
    return p.fin();
  }

  if (o.tipo === 'tubos') {
    const p = new Pieza('tubos');
    const todo = p.parte('todo', { en: [0, 0, 0] });
    const cu = o.escarcha ? '#d9ecff' : '#d9823e';
    const r = 0.06, z = 0.1;
    todo.tubo({ puntos: [[-1.2, 0.3, z], [0.6, 0.3, z]], radio: r, color: cu });
    todo.tubo({ puntos: [[0.6, 0.3, z], [0.6, 1.9, z]], radio: r, color: cu });
    todo.tubo({ puntos: [[-1.2, 1.2, z], [1.2, 1.2, z]], radio: r, color: cu });
    todo.tubo({ puntos: [[-0.6, 0, z], [-0.6, 2.0, z]], radio: r, color: cu });
    for (const [x, y] of [[0.6, 0.3], [0.6, 1.2], [-0.6, 1.2], [-0.6, 0.3]]) todo.esfera({ radio: 0.1, en: [x, y, z], color: o.escarcha ? '#eef7ff' : '#b8692f' });
    for (const [x, y] of [[-1.0, 1.2], [0.3, 1.2], [0.9, 1.2], [-0.9, 0.3], [0.2, 0.3], [-0.6, 0.7], [-0.6, 1.7], [0.6, 1.6]]) todo.caja({ tam: [0.05, 0.18, 0.08], centro: true, en: [x, y, 0.04], color: '#8a93a3' });
    if (o.escarcha) for (let i = 0; i < 9; i++) todo.cilindro({ radio: 0.025, radio2: 0, alto: 0.16 + (i % 3) * 0.06, en: [-1.1 + i * 0.27, 1.12 - (0.16 + (i % 3) * 0.06), z], gira: [180, 0, 0], color: '#e8f6ff', lados: 6 });
    const gr = p.parte('grieta', { en: [0.2, 1.2, 0.02] });
    gr.extrusion({ forma: [[-0.05, 0.6], [0.06, 0.25], [-0.03, 0.05], [0.08, -0.3], [-0.02, -0.6], [-0.08, -0.25], [0.0, -0.02], [-0.1, 0.3]], fondo: 0.02, color: '#141019' });
    p.anima((t, g) => { g.userData.partes.grieta.visible = false; });   // el acto la enseña en alFotograma
    return p.fin();
  }

  if (o.tipo === 'radiador') {
    const p = new Pieza('radiador');
    for (let i = 0; i < 8; i++) p.caja({ tam: [0.11, 0.62, 0.14], en: [-0.48 + i * 0.137, 0.1, 0.09], color: '#f2f2f6' });
    p.caja({ tam: [1.1, 0.06, 0.1], en: [0, 0.68, 0.09], color: '#e6e6ee', funde: true });
    p.caja({ tam: [1.1, 0.06, 0.1], en: [0, 0.12, 0.09], color: '#e6e6ee', funde: true });
    for (const x of [-0.5, 0.5]) p.caja({ tam: [0.06, 0.12, 0.06], en: [x, 0, 0.09], color: '#9aa4b2' });
    const per = p.parte('perilla', { en: [0.62, 0.55, 0.12] });
    per.cilindro({ radio: 0.08, alto: 0.08, centro: true, gira: [0, 0, 90], lados: 12, color: '#e23b3b' });
    per.caja({ tam: [0.02, 0.1, 0.03], centro: true, en: [0.045, 0, 0], color: '#fff6dc' });
    const cal = p.parte('calor', { en: [0, 0, 0] });
    for (let i = 0; i < 8; i++) cal.caja({ tam: [0.115, 0.6, 0.145], en: [-0.48 + i * 0.137, 0.11, 0.092], color: '#ff5a2a', emite: '#ff4a1a', fuerza: 1.6, funde: true });
    p.anima((t, g) => { g.userData.partes.calor.visible = false; });    // el acto la enciende en alFotograma
    return p.fin();
  }

  if (o.tipo === 'estallido') {
    const p = new Pieza('estallido');
    const h = p.parte('hielo', { en: [0, 0, 0] });
    // el chorro: un abanico de carámbanos y bloques que salen de la pared hacia +Z y caen hacia el suelo
    const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
    for (let i = 0; i < 26; i++) {
      const a = (rnd(i) - 0.5) * 1.6, L = 0.9 + rnd(i + 40) * 1.8, el = (rnd(i + 80) - 0.6) * 0.9;
      const fin = [Math.sin(a) * L, Math.sin(el) * L * 0.8, Math.cos(a) * L];
      h.cilindro({ radio: 0.14 + rnd(i + 7) * 0.12, radio2: 0.02, alto: L, en: [0, 0, 0],
        gira: [90 - el * 57.3, a * 57.3, 0], color: i % 3 ? HIELO : '#d6f3ff', emite: '#9fe0ff', fuerza: 0.25, lados: 6, plana: true });
      if (i % 2) h.caja({ tam: [0.28, 0.28, 0.28], centro: true, en: fin, gira: [rnd(i) * 90, rnd(i + 3) * 90, 0], color: '#c9efff', emite: '#9fe0ff', fuerza: 0.2, plana: true });
    }
    // el grueso del chorro y un charco helado debajo
    h.cilindro({ radio: 0.55, radio2: 0.3, alto: 1.6, en: [0, 0, 0], gira: [80, 0, 0], color: HIELO, emite: '#9fe0ff', fuerza: 0.3, lados: 8, plana: true });
    h.cilindro({ radio: 1.4, alto: 0.06, en: [0, -0.98, 1.3], color: '#d6f3ff', lados: 10, plana: true });
    if (o.copa) copa(h, [0.05, -0.15, 1.05], 1.1);
    // la boca rota en la pared
    p.extrusion({ forma: [[-0.5, 0.1], [-0.2, 0.5], [0.15, 0.35], [0.55, 0.55], [0.45, 0.05], [0.6, -0.35], [0.1, -0.5], [-0.35, -0.4]], fondo: 0.03, en: [0, 0, 0.0], color: '#141019' });
    return p.fin();
  }

  // el fregadero
  const p = new Pieza('fregadero');
  p.caja({ tam: [1.2, 0.86, 0.6], en: [0, 0, 0], color: o.color });
  for (const x of [-0.3, 0.3]) p.caja({ tam: [0.56, 0.7, 0.02], en: [x, 0.08, 0.3], color: '#f6f1e4', funde: true });
  p.caja({ tam: [1.26, 0.06, 0.66], en: [0, 0.86, 0], color: o.encimera });
  p.caja({ tam: [0.62, 0.04, 0.42], en: [0, 0.905, 0.02], color: '#5d6578', funde: true, tinta: false });
  // la llave: cuello de cisne que sale de atrás y cae hacia la pila
  p.tubo({ puntos: [[0, 0.92, -0.24], [0, 1.4, -0.24], [0, 1.52, -0.1], [0, 1.42, 0.06], [0, 1.32, 0.06]], radio: 0.035, curva: true, color: METAL });
  const llave = p.parte('llave', { en: [0.16, 1.02, -0.24] });
  llave.cilindro({ radio: 0.05, alto: 0.06, centro: true, lados: 10, color: METAL });
  llave.caja({ tam: [0.2, 0.04, 0.05], centro: true, en: [0, 0.05, 0], color: '#3d7fd9' });
  if (o.cubeta) {
    p.cilindro({ radio: 0.2, radio2: 0.16, alto: 0.3, en: [0, 0.92, 0.06], color: '#9aa4b2', lados: 14 });
    p.cilindro({ radio: 0.15, alto: 0.01, en: [0, 1.205, 0.06], color: '#7fd0ff', emite: '#5bb8ff', fuerza: 0.6, lados: 14, funde: true, tinta: false });
  }
  const yfondo = o.cubeta ? 1.2 : 0.92;
  const gota = p.parte('gota', { en: [0, 1.3, 0.06] });
  gota.esfera({ radio: 0.045, achata: 0.8, color: AGUA, emite: '#5bb8ff', fuerza: 0.4 });
  const hil = p.parte('hilito', { en: [0, 1.3, 0.06] });
  hil.cilindro({ radio: 0.012, alto: 1.3 - yfondo, en: [0, -(1.3 - yfondo), 0], color: AGUA, emite: '#5bb8ff', fuerza: 0.4, lados: 6, tinta: false });
  const cho = p.parte('chorro', { en: [0, 1.3, 0.06] });
  cho.cilindro({ radio: 0.04, radio2: 0.03, alto: 1.3 - yfondo, en: [0, -(1.3 - yfondo), 0], color: AGUA, emite: '#5bb8ff', fuerza: 0.5, lados: 8 });
  cho.esfera({ radio: 0.12, achata: 0.35, en: [0, -(1.3 - yfondo) + 0.02, 0], color: '#bfe6ff' });
  const caer = 1.3 - yfondo;
  p.anima((t, g) => {
    const P = g.userData.partes;
    P.gota.visible = o.flujo === 'gota'; P.hilito.visible = o.flujo === 'hilito'; P.chorro.visible = o.flujo === 'chorro';
    const k = (t * o.ritmo) % 1;
    const s = k < 0.55 ? 0.6 + k * 0.7 : 1;              // la gota se hincha en el caño
    const y = k < 0.55 ? 0 : -caer * Math.pow((k - 0.55) / 0.45, 2);
    P.gota.position.y = 1.3 + y; P.gota.scale.setScalar(s);
    P.chorro.scale.x = P.chorro.scale.z = 1 + 0.12 * Math.sin(t * 40);
  });
  return p.fin();
});
