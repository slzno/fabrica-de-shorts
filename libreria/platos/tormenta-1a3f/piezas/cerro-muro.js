// El objeto del chiste: el muro de contención del cerro (pieza compartida por los platós `cerro` y `tormenta`).
// Dos versiones con la misma pieza: el liso y blanco del maestro (`hoyos: false`, con su placa de bronce) y el del joven,
// igual pero con hoyos, uno cada metro y en dos filas (`hoyos: true`).
//
//   import '../piezas/cerro-muro.js';
//   ['cerro_muro', { id: 'liso', en: [-4, 0, 0], hoyos: false }]
//   ['cerro_muro', { id: 'colador', en: [4, 0, 0], hoyos: true }]
//
// Mide 6,3 m de largo (a lo largo de X, centrado en `en`), 2,4 de alto y 0,5 de grueso; la cara mira a +Z
// (su cara delantera en z = +0,25). Lo que retiene (la tierra del cerro) va detrás, en −Z: lo pone el plató.
//
// EL ESTADO SE CAMBIA EN CADA PLANO desde `alFotograma` (en reposo: sin placa, sin agua, sin panza, entero):
//   piezas.liso.userData.estado({ placa: true, humedad: 1, panza: 0.3, grietas: 1, charco: 1, rompe: 0.4 }, t)
//   piezas.colador.userData.estado({ agua: 1 }, t)          // 1 = llora (chorritos); 2 = escupe fuerte
//   - placa: la placa de bronce en el centro (solo en el liso).
//   - humedad 0..1: manchas de sudor en la cara (mayo).  panza (metros, 0..0,4): la barriga de la cara (junio 0,12; julio 0,3).
//   - grietas 0..1: grietas en la cara.  charco 0..1: el agua embalsada DETRÁS del muro, arriba (para la revelación).
//   - agua: chorros por los hoyos (solo en el colador).
//   - rompe 0..1: truena y se va hacia +Z (cerro abajo) en trozos, con el lodo detrás; la placa cae dando vueltas.
//   `t` = el tiempo del vídeo (para que el agua se mueva): el `t` de alFotograma(tLocal, { t }).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const L = 6.3, H = 2.4, G = 0.5, NC = 7, NR = 3, CW = L / NC, RH = H / NR, FZ = G / 2;
const cl = (x) => Math.max(0, Math.min(1, x));

registrar('cerro_muro', {
  mundo: 'comun',
  desc: 'Muro de contención de 6,3 × 2,4 m (cara a +Z). `hoyos` le hace dos filas de mechinales (uno cada metro). Estado por plano con userData.estado({placa, humedad, panza, grietas, charco, agua, rompe}, t).',
  op: { hoyos: false, color: '#f7f3ea', remate: '#cfc6b4', placa: '#c98a3a' },
}, (o) => {
  const p = new Pieza('cerro_muro', { tinta: 'edificio' });
  const enl = tex.enlucido({ color: o.color, semilla: o.hoyos ? 7 : 3 });

  // ---- el muro entero (lo que se ve hasta que truena) ----
  const ent = p.parte('entero', { en: [0, 0, 0] });
  ent.caja({ tam: [L, H, G], en: [0, 0, 0], textura: enl });
  ent.caja({ tam: [L + 0.16, 0.14, G + 0.14], en: [0, H, 0], color: o.remate });            // remate de arriba
  ent.caja({ tam: [L + 0.2, 0.18, G + 0.2], en: [0, 0, 0], color: o.remate, funde: true }); // zócalo

  // hoyos: dos filas, uno cada 0,9 m (al tresbolillo), tubito oscuro asomando
  const hoyos = [];
  if (o.hoyos) {
    for (let r = 0; r < 2; r++) {
      const y = r === 0 ? 0.55 : 1.55, n = r === 0 ? NC : NC - 1;
      for (let c = 0; c < n; c++) {
        const x = -L / 2 + CW / 2 + c * CW + (r === 1 ? CW / 2 : 0);
        hoyos.push([x, y]);
        ent.cilindro({ radio: 0.15, alto: 0.08, lados: 16, gira: [90, 0, 0], centro: true, en: [x, y, FZ + 0.03], color: '#8c8478' });
        ent.cilindro({ radio: 0.105, alto: 0.02, lados: 16, gira: [90, 0, 0], centro: true, en: [x, y, FZ + 0.075], color: '#1c1424', funde: true });
      }
    }
  }

  // manchas de humedad (mayo: el muro suda)
  const hum = p.parte('humedad', { en: [0, 0, FZ + 0.012] });
  [[-1.9, 0.7, 0.9, 0.6], [0.3, 0.55, 1.3, 0.7], [2.1, 0.9, 0.8, 0.9], [-0.8, 1.5, 0.7, 0.5], [1.2, 1.7, 0.6, 0.4]].forEach(([x, y, a, b], i) => {
    hum.esfera({ radio: 0.5, lados: 14, en: [x, y, 0], escala: [a, b, 0.01], color: '#a9b6c9', tinta: false, sombra: false, funde: i > 0 });
  });
  // gotas que bajan por la cara
  [[-1.6, 0.35], [0.1, 0.25], [1.9, 0.5], [-0.5, 1.15], [1.0, 1.25]].forEach(([x, y]) => hum.esfera({ radio: 0.06, lados: 8, en: [x, y, 0.02], escala: [0.8, 1.4, 0.6], color: '#6fc3ff', emite: '#3aa0ff', fuerza: 0.25 }));

  // la panza: una barriga que sale de la cara (escala z = metros)
  const pz = p.parte('panza', { en: [0, H * 0.45, FZ - 0.02] });
  pz.esfera({ radio: 1, lados: 28, escala: [2.5, 0.95, 1], textura: enl });

  // grietas en la cara (y en la barriga)
  const gr = p.parte('grietas', { en: [0, 0, FZ + 0.02] });
  const zig = (pts) => gr.tubo({ puntos: pts, radio: 0.028, curva: false, color: '#2a1a2e', tinta: false, sombra: false, funde: true });
  zig([[-0.2, 2.35, 0], [-0.05, 2.0, 0], [-0.35, 1.7, 0.1], [-0.1, 1.35, 0.25], [-0.45, 1.0, 0.25], [-0.2, 0.6, 0.12], [-0.5, 0.2, 0]]);
  zig([[-0.1, 1.35, 0.25], [0.45, 1.25, 0.25], [0.8, 0.95, 0.15], [1.4, 0.9, 0.05], [1.8, 0.6, 0]]);
  zig([[-0.35, 1.7, 0.1], [-1.0, 1.85, 0.05], [-1.5, 1.6, 0], [-2.2, 1.9, 0]]);
  zig([[0.3, 2.35, 0], [0.55, 1.9, 0.08], [0.9, 1.75, 0.08], [1.1, 1.4, 0.05]]);

  // el charco embalsado DETRÁS del muro (agua que no tiene por dónde salir)
  const ch = p.parte('charco', { en: [0, H - 0.12, -G / 2 - 1.6] });
  ch.plano({ tam: [L - 0.1, 3.1], suelo: true, color: '#3f9be8', emite: '#2a7fd0', fuerza: 0.35, tinta: false });
  for (let i = 0; i < 9; i++) ch.esfera({ radio: 0.12, lados: 8, en: [-2.6 + i * 0.65, 0.03, -1.2 + ((i * 7) % 5) * 0.5], escala: [1.4, 0.25, 1], color: '#bfe6ff', tinta: false, funde: true });

  // la placa de bronce (centro del liso)
  const hazPlaca = (q, en) => {
    q.caja({ tam: [1.25, 0.62, 0.06], en, color: '#7a4a1c' });
    q.caja({ tam: [1.1, 0.48, 0.03], en: [en[0], en[1] + 0.07, en[2] + 0.05], color: o.placa, emite: '#ffb800', fuerza: 0.18, funde: true });
    q.cartel({ en: [en[0], en[1] + 0.31, en[2] + 0.075], tam: [0.98, 0.34], texto: '1er LUGAR', fondo: '#c98a3a', colorTexto: '#3a2206' });
    for (const dx of [-0.52, 0.52]) q.esfera({ radio: 0.04, lados: 8, en: [en[0] + dx, en[1] + 0.31, en[2] + 0.07], color: '#ffe08a' });
  };
  if (!o.hoyos) hazPlaca(p.parte('placa', { en: [0, 0, 0] }), [0, 1.42, FZ + 0.04]);

  // chorros por los hoyos: arco de agua (escala x1 = llora; x2 = escupe)
  hoyos.forEach(([x, y], i) => {
    const c = p.parte('chorro' + i, { en: [x, y, FZ + 0.08] });
    c.tubo({ puntos: [[0, 0, 0], [0, -0.03, 0.18], [0, -0.16, 0.36], [0, -0.38, 0.5], [0, -0.62, 0.56]], radio: 0.06, color: '#7fd0ff', emite: '#3aa0ff', fuerza: 0.35 });
    c.esfera({ radio: 0.07, lados: 8, en: [0, -0.7, 0.57], color: '#bfe9ff', funde: true });
  });

  // ---- los trozos (solo cuando truena) ----
  const trozos = [];
  for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) {
    const cx = -L / 2 + CW / 2 + c * CW, cy = RH / 2 + r * RH;
    const q = p.parte(`t${c}_${r}`, { en: [cx, cy, 0] });
    const j = ((c * 37 + r * 11) % 7) / 70;   // trozos algo irregulares
    q.caja({ tam: [CW - 0.04 - j, RH - 0.04, G - j], centro: true, textura: enl, plana: true });
    if (r === NR - 1) q.caja({ tam: [CW, 0.14, G + 0.14], en: [0, RH / 2, 0], color: o.remate });
    trozos.push({ c, r, cx, cy });
  }
  if (!o.hoyos) hazPlaca(p.parte('tplaca', { en: [0, 0, 0] }), [0, 0, 0]);

  // el lodo que viene detrás
  const al = p.parte('alud', { en: [0, 0, -0.6] });
  [[-2.4, 0.5, 0, 1.4], [-0.9, 0.6, 0.3, 1.6], [0.7, 0.55, 0.1, 1.5], [2.3, 0.5, -0.1, 1.4], [-1.6, 1.2, -0.6, 1.1], [1.4, 1.2, -0.5, 1.2], [0, 1.6, -0.9, 1.0]].forEach(([x, y, z, r], i) => {
    al.esfera({ radio: r, lados: 14, en: [x, y * 0.6, z], escala: [1.2, 0.55, 1], textura: tex.tierra({ color: '#7a4f2c', semilla: 4 + i }), plana: true });
  });

  const g = p.fin();
  const P = g.userData.partes;
  const ocultos = ['humedad', 'panza', 'grietas', 'charco', 'placa', 'tplaca', 'alud', ...hoyos.map((_, i) => 'chorro' + i), ...trozos.map((k) => `t${k.c}_${k.r}`)];
  for (const n of ocultos) if (P[n]) P[n].visible = false;

  g.userData.estado = (e = {}, t = 0) => {
    const rompe = cl(e.rompe || 0);
    const pzm = Math.min(0.45, e.panza || 0);
    const roto = rompe > 0;
    P.entero.visible = !roto;
    if (P.placa) { P.placa.visible = !!e.placa && !roto; P.placa.position.z = pzm * 0.92; }
    P.humedad.visible = !roto && (e.humedad || 0) > 0;
    if (P.humedad.visible) P.humedad.scale.setScalar(0.6 + 0.4 * cl(e.humedad));
    P.panza.visible = !roto && pzm > 0.005;
    P.panza.scale.set(1, 1, Math.max(0.001, pzm + 0.02));
    P.entero.rotation.x = (pzm / 0.45) * 0.05;              // con la panza se inclina un poco hacia delante
    P.grietas.visible = !roto && (e.grietas || 0) > 0;
    P.grietas.position.z = FZ + 0.02 + pzm * 0.9;
    P.charco.visible = (e.charco || 0) > 0 && !roto;
    P.charco.position.y = H - 0.6 + 0.48 * cl(e.charco || 0);
    const agua = e.agua || 0;
    hoyos.forEach((_, i) => {
      const c = P['chorro' + i];
      c.visible = agua > 0;
      if (agua > 0) {
        const lat = 1 + 0.1 * Math.sin(t * 23 + i * 1.7);
        c.scale.set(1 + (agua - 1) * 0.6, agua * lat, agua * lat);
      }
    });
    // trozos: cada uno arranca con su retraso (primero el centro de la panza) y se va hacia +Z rodando
    for (const k of trozos) {
      const q = P[`t${k.c}_${k.r}`];
      q.visible = roto;
      if (!roto) continue;
      const d = Math.abs(k.c - 3) * 0.05 + (NR - 1 - k.r) * 0.03;
      const u = cl((rompe - d) / 0.7);
      const caida = k.cy - RH / 2;                           // lo que le falta para tocar el suelo
      const sx = (k.c - 3) * 0.35 + Math.sin(k.c * 3.1 + k.r) * 0.4;
      q.position.set(k.cx + sx * u, k.cy + 0.6 * u - (0.6 + caida) * Math.min(1, u * 1.6) ** 2 * (u < 0.62 ? 1 : 1), u * u * 9 + u * 2);
      q.position.y = Math.max(RH / 2 - 0.05, q.position.y);
      q.rotation.set(u * (3.5 + k.r), (k.c - 3) * 0.2 * u, Math.sin(k.c + k.r * 2) * 0.8 * u);
    }
    if (P.tplaca) {
      P.tplaca.visible = roto && !!e.placa;
      const u = cl((rompe - 0.02) / 0.8);
      P.tplaca.position.set(0.4 * u, 1.42 + 1.2 * u - 2.6 * u * u, FZ + 0.1 + u * 7);
      P.tplaca.position.y = Math.max(0.05, P.tplaca.position.y);
      P.tplaca.rotation.set(u * 9, u * 2, u * 1.2);
    }
    P.alud.visible = roto;
    if (roto) { const u = cl(rompe / 0.9); P.alud.position.set(0, 0, -0.6 + u * 6.5); P.alud.scale.set(1, 0.4 + 0.8 * u, 0.6 + 0.8 * u); }
  };
  return g;
});
