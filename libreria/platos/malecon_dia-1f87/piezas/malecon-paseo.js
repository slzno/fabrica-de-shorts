// El paseo del malecón: suelo de baldosa en ondas (arriba en y = 0), franja de piedra junto a la barandilla, franja de
// adoquín rojo para la fila de alcorques, bordillo de piedra y el muro que baja al mar (con su escollera al pie).
// En el plató:  import '../piezas/malecon-paseo.js';  ['malecon_paseo', { borde: -6.3 }]
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

function ondas(c1, c2) {
  return texturaPropia(`malecon-ondas:${c1}:${c2}`, 3, 512, (g, w, h) => {
    g.fillStyle = c1; g.fillRect(0, 0, w, h);
    const bandas = 4, s = h / bandas;
    g.fillStyle = c2;
    for (let b = 0; b < bandas; b += 2) {
      g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, b * s + s * 0.5 + Math.sin((x / w) * Math.PI * 4) * s * 0.42);
      for (let x = w; x >= 0; x -= 8) g.lineTo(x, (b + 1) * s + s * 0.5 + Math.sin((x / w) * Math.PI * 4) * s * 0.42);
      g.closePath(); g.fill();
    }
    // juntas finas de las teselas
    g.strokeStyle = 'rgba(30,30,50,0.16)'; g.lineWidth = 2;
    for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo((i * w) / 16, 0); g.lineTo((i * w) / 16, h); g.moveTo(0, (i * h) / 16); g.lineTo(w, (i * h) / 16); g.stroke(); }
  });
}

registrar('malecon_paseo', {
  mundo: 'comun',
  desc: 'Paseo marítimo: suelo de baldosa en ondas de x0..x1 y de `borde` (z del muro) a `hasta`, arriba en y = 0; muro al mar hasta y = `mar`; escollera al pie.',
  op: { x0: -90, x1: 90, borde: -6.3, hasta: 70, mar: -1.6, color: '#f1e7cf', color2: '#5a6d93', franja: '#b24a43', piedra: '#cfc6b4', semilla: 3 },
}, (o) => {
  const p = new Pieza('malecon_paseo', { tinta: 'suelo' });
  const L = o.x1 - o.x0, cx = (o.x0 + o.x1) / 2;
  const F = o.hasta - o.borde;
  // suelo en ondas
  p.plano({ suelo: true, tam: [L, F], en: [cx, 0, o.borde + F / 2], textura: ondas(o.color, o.color2), sombra: false });
  // franja de piedra lisa junto a la barandilla (farolas y bancos)
  p.plano({ suelo: true, tam: [L, 1.9], en: [cx, 0.006, o.borde + 0.95], textura: tex.baldosa({ color: o.piedra, color2: tono(o.piedra, 0.9), junta: tono(o.piedra, 0.62), n: 4, metros: 2.4 }), sombra: false });
  // franja de adoquín rojo de la fila de alcorques
  p.plano({ suelo: true, tam: [L, 1.9], en: [cx, 0.007, -3], textura: tex.adoquin({ color: o.franja }), sombra: false });
  // bordillos de la franja (piedra clara)
  for (const z of [-3.98, -2.02]) p.caja({ tam: [L, 0.012, 0.12], en: [cx, 0.004, z], color: o.piedra, sombra: false, tinta: false });
  // muro al mar (cara que mira al agua) y su coronación
  const alto = -o.mar + 0.6;
  p.caja({ tam: [L, alto, 0.6], en: [cx, o.mar - 0.6, o.borde - 0.3], textura: tex.sillares({ color: '#b9b0a0' }) });
  return p.fin();
});

registrar('malecon_escollera', {
  mundo: 'naturaleza',
  desc: 'Escollera: fila de rocas grandes a lo largo de X al pie del muro (`largo` m), apoyadas en y = 0 del grupo.',
  op: { largo: 60, color: '#8f8d9c', semilla: 5 },
}, (o) => {
  const p = new Pieza('malecon_escollera');
  const r = azar(o.semilla);
  for (let x = -o.largo / 2; x < o.largo / 2; x += r.entre(1.2, 2.0)) {
    const s = r.entre(1.0, 1.7);
    p.esfera({ radio: s * 0.5, lados: 7, plana: true, en: [x, s * 0.18, r.entre(-0.6, 0.6)], escala: [r.entre(1.0, 1.4), r.entre(0.6, 0.85), r.entre(0.8, 1.1)], gira: [r.entre(-14, 14), r() * 360, r.entre(-14, 14)], color: tono(o.color, r.entre(0.85, 1.1)) });
  }
  return p.fin();
});
