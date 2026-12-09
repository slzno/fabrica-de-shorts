// Detalles del agua del río (plató rio):
//   rio_brillos  reflejos de la luna sobre el agua: trazos claros que emiten, en una banda `ancho` × `largo` (a lo largo de
//                Z), pegados encima del agua (y = 0,04). Se mecen despacio (pura de t).
//   rio_espuma   espuma y ondas de la salpicadura: anillos rotos de espuma y grumos alrededor del origen (lo que cae).
//                partes.anillo1 / anillo2 para agrandarlos desde alFotograma.
//   rio_gotas    anillos pequeños de las gotas de lluvia sobre el agua, en una zona `ancho` × `largo`.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('rio_brillos', {
  mundo: 'naturaleza',
  desc: 'Reflejos de luna sobre el agua: trazos que emiten en una banda `ancho` × `largo` (eje Z), encima del agua.',
  op: { ancho: 4, largo: 40, n: 70, color: '#e9f1ff', fuerza: 1.5, semilla: 5 },
}, (o) => {
  const p = new Pieza('rio_brillos', { tinta: 'suelo' });
  const r = util.azar(o.semilla);
  const capa = p.parte('capa', { en: [0, 0, 0] });
  for (let i = 0; i < o.n; i++) {
    const z = -o.largo / 2 + o.largo * r();
    const ab = o.ancho * (0.35 + 0.65 * Math.abs(z) / (o.largo / 2));   // se abre hacia lo lejos
    const x = (r() + r() - 1) * ab * 0.5;
    const l = 0.35 + 0.9 * r();
    capa.plano({ suelo: true, tam: [l, 0.06 + 0.05 * r()], en: [x, 0.04, z], color: o.color, emite: o.color, fuerza: o.fuerza * (0.75 + 0.4 * r()), tinta: false, sombra: false, funde: true });
  }
  p.anima((t, g) => { const c = g.userData.partes.capa; c.position.x = Math.sin(t * 1.3) * 0.12; c.position.z = Math.sin(t * 0.7) * 0.2; });
  return p.fin();
});

registrar('rio_espuma', {
  mundo: 'naturaleza',
  desc: 'Espuma y ondas de una salpicadura: anillos rotos de espuma alrededor del origen, encima del agua. partes.anillo1 / anillo2.',
  op: { radio: 1.3, color: '#eaf6ff', color2: '#bfe0ff', semilla: 4 },
}, (o) => {
  const p = new Pieza('rio_espuma', { tinta: 'suelo' });
  const r = util.azar(o.semilla);
  const anillo = (nombre, R, ancho, col, y) => {
    const a = p.parte(nombre, { en: [0, y, 0] });
    const n = 14;
    for (let i = 0; i < n; i++) {
      if (r() < 0.2) continue;   // anillo roto
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 0.8) / n) * Math.PI * 2;
      const fuera = [], dentro = [];
      for (let k = 0; k <= 4; k++) {
        const aa = a0 + (a1 - a0) * (k / 4), w = R + (r() - 0.5) * 0.12;
        fuera.push([Math.cos(aa) * (w + ancho / 2), Math.sin(aa) * (w + ancho / 2)]);
        dentro.unshift([Math.cos(aa) * (w - ancho / 2), Math.sin(aa) * (w - ancho / 2)]);
      }
      a.extrusion({ forma: [...fuera, ...dentro], fondo: 0.02, gira: [90, 0, 0], en: [0, 0, 0], color: col, tinta: false, sombra: false, funde: true });
    }
  };
  anillo('anillo1', o.radio, 0.22, o.color, 0.045);
  anillo('anillo2', o.radio * 1.75, 0.14, o.color2, 0.04);
  // grumos de espuma junto a lo que ha caído
  for (let i = 0; i < 12; i++) {
    const a = r() * Math.PI * 2, d = o.radio * (0.35 + 0.5 * r());
    p.esfera({ radio: 0.12 + 0.14 * r(), lados: 8, achata: 0.35, en: [Math.cos(a) * d, 0.04, Math.sin(a) * d], color: o.color, sombra: false });
  }
  return p.fin();
});

registrar('rio_gotas', {
  mundo: 'naturaleza',
  desc: 'Anillos de gotas de lluvia sobre el agua (zona `ancho` × `largo`, centrada), encima del agua.',
  op: { ancho: 6, largo: 8, n: 40, color: '#a9cdf6', libre: [], semilla: 6 },
}, (o) => {
  const p = new Pieza('rio_gotas', { tinta: 'suelo' });
  const r = util.azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const x = (r() - 0.5) * o.ancho, z = (r() - 0.5) * o.largo, R = 0.04 + 0.08 * r(), w = 0.012;
    if (o.libre.some(([lx, lz, lr]) => (x - lx) ** 2 + (z - lz) ** 2 < lr * lr)) continue;
    const fuera = [], dentro = [];
    for (let k = 0; k <= 16; k++) { const a = (k / 16) * Math.PI * 2; fuera.push([Math.cos(a) * (R + w), Math.sin(a) * (R + w)]); dentro.push([Math.cos(a) * (R - w), Math.sin(a) * (R - w)]); }
    p.extrusion({ forma: fuera, agujeros: [dentro], fondo: 0.01, gira: [90, 0, 0], en: [x, 0.035, z], color: o.color, tinta: false, sombra: false, funde: true });
  }
  return p.fin();
});
