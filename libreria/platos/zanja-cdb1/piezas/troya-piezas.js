// Piezas compartidas de este vídeo (las escribe el director; los platós las importan y NO las registran otra vez).
//   troya_capas  — la colina de Hisarlik en corte: nueve capas (Troya I abajo … IX arriba) y la zanja que la atraviesa.
//   troya_caballo — el caballo de madera con ruedas (de perfil, la cabeza hacia +X).
//   troya_cesto  — cesto de ropa sucia abierto por delante, con la ropa en capas (la de hoy arriba, roja).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const TIERRAS = ['#7a4a30', '#b0703c', '#8e5a3a', '#c48a50', '#9a6440', '#d0563c', '#a87048', '#c99a60', '#8c6a48'];

registrar('troya_capas', {
  mundo: 'comun',
  desc: 'Colina en corte (ancho × alto × fondo; por defecto 24 × 13,5 × 16 m) con 9 capas de tierra de colores, muros de sillares asomando en cada una, ceniza negra entre capas y hierba arriba. La cara del corte mira a +Z. `zanja`: un canal de `anchoZanja` m a lo largo de Z en x = 0 que baja hasta el techo de la capa 2 (el fondo de la zanja en y = 2·alto/9). `oro`: tesoro que brilla en el fondo de la zanja (partes.oro). partes.brillo1..brillo9: marco que emite alrededor de cada capa en la cara del corte, OCULTOS en reposo (visible = true desde el plano). La capa 6 (Troya VI, la de Aquiles) va algo más roja.',
  op: { ancho: 24, alto: 13.5, fondo: 16, zanja: true, anchoZanja: 5, oro: true, hierba: '#58a83a', semilla: 3 },
}, (o) => {
  const p = new Pieza('troya_capas', { tinta: 'edificio' });
  const h = o.alto / 9, W = o.ancho, D = o.fondo, zw = o.zanja ? o.anchoZanja : 0;
  let s = o.semilla * 9301;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 9; i++) {
    const y = i * h, col = TIERRAS[i];
    const partida = o.zanja && i >= 2;
    const tramos = partida ? [[-W / 2, -zw / 2], [zw / 2, W / 2]] : [[-W / 2, W / 2]];
    for (const [x0, x1] of tramos) {
      const cx = (x0 + x1) / 2, w = x1 - x0;
      p.caja({ tam: [w, h, D], en: [cx, y, 0], textura: tex.tierra({ color: col, semilla: i + 1 }) });
      // ceniza de la ciudad quemada, arriba de la capa
      if (i < 8) p.caja({ tam: [w + 0.04, 0.12, D + 0.04], en: [cx, y + h - 0.12, 0], color: '#2a2230', funde: true });
      // muros de sillares que asoman en la cara del corte
      const n = Math.max(1, Math.round(w / 6));
      for (let k = 0; k < n; k++) {
        const mx = x0 + (k + 0.25 + r() * 0.5) * (w / n), mw = 1.2 + r() * 1.6, mh = h * (0.45 + r() * 0.35);
        if (mx - mw / 2 < x0 + 0.3 || mx + mw / 2 > x1 - 0.3) continue;
        p.caja({ tam: [mw, mh, 0.25], en: [mx, y + 0.15, D / 2], textura: tex.sillares({ color: i === 5 ? '#e2d6be' : '#cbbfa8' }) });
      }
      // muros también en las paredes de la zanja (las ven las cámaras que bajan por ella)
      if (partida) {
        const xz = x0 < 0 ? x1 : x0, sx = x0 < 0 ? 1 : -1;
        for (let k = 0; k < 2; k++) {
          const mz = -D / 2 + (k + 0.3 + r() * 0.4) * (D / 2), ml = 1.4 + r() * 1.4;
          p.caja({ tam: [0.25, h * (0.5 + r() * 0.3), ml], en: [xz + sx * 0.12, y + 0.15, mz], textura: tex.sillares({ color: i === 5 ? '#e2d6be' : '#cbbfa8' }) });
        }
      }
    }
    // marco que brilla (oculto en reposo)
    const b = p.parte('brillo' + (i + 1), { en: [0, y, D / 2 + 0.06] });
    const em = i === 5 ? '#ffb347' : (i === 1 ? '#ffe066' : '#9fe8ff');
    b.caja({ tam: [W, 0.14, 0.06], en: [0, 0.02, 0], color: em, emite: em, fuerza: 2.2, tinta: false });
    b.caja({ tam: [W, 0.14, 0.06], en: [0, h - 0.16, 0], color: em, emite: em, fuerza: 2.2, tinta: false });
    b.caja({ tam: [0.14, h, 0.06], en: [-W / 2 + 0.07, 0, 0], color: em, emite: em, fuerza: 2.2, tinta: false });
    b.caja({ tam: [0.14, h, 0.06], en: [W / 2 - 0.07, 0, 0], color: em, emite: em, fuerza: 2.2, tinta: false });
  }
  // hierba encima (dos tramos si hay zanja)
  const top = 9 * h;
  const trs = o.zanja ? [[-W / 2, -zw / 2], [zw / 2, W / 2]] : [[-W / 2, W / 2]];
  for (const [x0, x1] of trs) p.caja({ tam: [x1 - x0, 0.3, D], en: [(x0 + x1) / 2, top, 0], color: o.hierba, funde: true });
  if (o.zanja) {
    // fondo de la zanja: tierra apisonada
    p.caja({ tam: [zw, 0.05, D], en: [0, 2 * h, 0], textura: tex.tierra({ color: '#9c6a44', semilla: 11 }), funde: true });
  }
  if (o.oro) {
    const g = p.parte('oro', { en: [0, 2 * h + 0.05, 0] });
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4, rr = 0.25 + (k % 3) * 0.18;
      g.caja({ tam: [0.32, 0.12, 0.2], en: [Math.cos(a) * rr, (k % 3) * 0.1, Math.sin(a) * rr], color: '#f6c32c', emite: '#ffcf3a', fuerza: 1.5 });
    }
    g.cilindro({ radio: 0.12, radio2: 0.2, alto: 0.4, en: [0.55, 0, 0.2], color: '#f2c230', emite: '#ffcf3a', fuerza: 1.4, lados: 12 });
    g.cilindro({ radio: 0.42, alto: 0.08, en: [-0.5, 0, 0.3], color: '#f2c230', emite: '#ffcf3a', fuerza: 1.4, lados: 16, abierto: true });
  }
  const grupo = p.fin();
  for (let i = 1; i <= 9; i++) grupo.userData.partes['brillo' + i].visible = false;
  return grupo;
});

registrar('troya_caballo', {
  mundo: 'antiguo',
  desc: 'Caballo de madera de Troya sobre plataforma con 4 ruedas (unos 6 m de largo y 6 de alto). De perfil: la cabeza hacia +X, se ve de costado desde +Z.',
  op: { escala: 1, color: '#b07a44', color2: '#7a4f2a' },
}, (o) => {
  const p = new Pieza('troya_caballo');
  const T = (c) => tex.tablones({ color: c });
  p.caja({ tam: [5.6, 0.5, 2.2], en: [0, 0.6, 0], textura: T(o.color2) });
  for (const x of [-2.1, 2.1]) for (const z of [-1.15, 1.15]) p.cilindro({ radio: 0.6, alto: 0.25, en: [x, 0.6, z], gira: [90, 0, 0], centro: true, color: '#6a4426', lados: 14 });
  for (const x of [-1.7, 1.5]) for (const z of [-0.6, 0.6]) p.caja({ tam: [0.45, 1.9, 0.45], en: [x, 1.1, z], textura: T(o.color) });
  p.caja({ tam: [4.4, 1.7, 1.7], en: [0, 3.0, 0], textura: T(o.color) });                                  // tronco
  p.caja({ tam: [1.0, 2.2, 1.0], en: [2.2, 4.0, 0], gira: [0, 0, -28], textura: T(o.color) });               // cuello
  p.caja({ tam: [1.7, 0.9, 0.9], en: [3.0, 5.7, 0], gira: [0, 0, -12], textura: T(o.color) });               // cabeza
  p.caja({ tam: [0.2, 0.45, 0.25], en: [2.55, 6.3, 0.25], color: o.color2 });                                // orejas
  p.caja({ tam: [0.2, 0.45, 0.25], en: [2.55, 6.3, -0.25], color: o.color2 });
  p.caja({ tam: [0.6, 1.4, 0.2], en: [1.9, 4.9, 0], gira: [0, 0, -28], color: '#5a3a20', funde: true });     // crin
  p.esfera({ radio: 0.12, en: [3.5, 6.05, 0.46], color: '#1a1420' });                                         // ojo
  p.tubo({ puntos: [[-2.2, 3.9, 0], [-2.8, 3.4, 0], [-3.0, 2.4, 0]], radio: 0.16, color: '#5a3a20' });         // cola
  p.caja({ tam: [0.9, 0.9, 0.05], en: [-0.4, 2.7, 0.87], color: '#3a2618' });                                // trampilla
  return p.fin();
});

registrar('troya_cesto', {
  mundo: 'comun',
  desc: 'Cesto de ropa sucia gigante de mimbre (1,6 m de ancho, 1,5 de alto, 1 de fondo) ABIERTO por delante (+Z) para ver la ropa apilada en capas de colores: abajo lo viejo y gris, arriba una camiseta roja (partes.hoy).',
  op: { color: '#d8b060' },
}, (o) => {
  const p = new Pieza('troya_cesto');
  const M = tex.paja({ color: o.color });
  p.caja({ tam: [1.6, 0.1, 1.0], en: [0, 0, 0], textura: M });
  p.caja({ tam: [1.6, 1.5, 0.1], en: [0, 0, -0.45], textura: M });
  p.caja({ tam: [0.1, 1.5, 1.0], en: [-0.75, 0, 0], textura: M });
  p.caja({ tam: [0.1, 1.5, 1.0], en: [0.75, 0, 0], textura: M });
  p.caja({ tam: [1.6, 0.25, 0.1], en: [0, 0, 0.45], textura: M });
  const ropa = ['#6f6a78', '#7d7088', '#8a6f5a', '#4f6fa8', '#5aa05a', '#e0b030'];
  for (let i = 0; i < ropa.length; i++) {
    p.caja({ tam: [1.38 - (i % 2) * 0.08, 0.17, 0.78], en: [(i % 2 ? 0.04 : -0.03), 0.1 + i * 0.18, 0], color: ropa[i] });
  }
  const hoy = p.parte('hoy', { en: [0, 0.1 + ropa.length * 0.18, 0] });
  hoy.caja({ tam: [1.1, 0.2, 0.7], en: [0, 0, 0], color: '#e8323a' });
  hoy.caja({ tam: [0.3, 0.18, 0.5], en: [-0.62, 0, 0], gira: [0, 0, -20], color: '#e8323a' });
  return p.fin();
});
