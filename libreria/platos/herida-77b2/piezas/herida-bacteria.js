// Bacterias de dibujos para el plató «herida»: bolitas verde lima con puntitos, ojitos y patitas.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

function bacteria(p, { radio: r, color, en, fase = 0, ojos = true }) {
  p.esfera({ radio: r, en: [en[0], en[1] + r, en[2]], lados: 14, color, emite: color, fuerza: 0.25 });
  let s = Math.floor(fase * 997) + 3; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 6; i++) {
    const a = az() * Math.PI * 2, b = (az() * 0.8 - 0.1) * Math.PI;
    p.esfera({ radio: r * 0.13, en: [en[0] + Math.cos(a) * Math.cos(b) * r * 0.97, en[1] + r + Math.sin(b) * r * 0.97, en[2] + Math.sin(a) * Math.cos(b) * r * 0.97 - (Math.sin(a) > 0.6 ? r * 0.3 : 0)], lados: 6, color: '#3f7d1e', tinta: false });
  }
  if (ojos) for (const x of [-1, 1]) {
    p.esfera({ radio: r * 0.27, en: [en[0] + x * r * 0.32, en[1] + r * 1.25, en[2] + r * 0.82], lados: 10, color: '#ffffff' });
    p.esfera({ radio: r * 0.13, en: [en[0] + x * r * 0.32, en[1] + r * 1.25, en[2] + r * 1.05], lados: 8, color: '#111111', tinta: false });
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    p.tubo({ puntos: [[en[0] + Math.cos(a) * r * 0.7, en[1] + r * 0.45, en[2] + Math.sin(a) * r * 0.7], [en[0] + Math.cos(a) * r * 1.15, en[1] + r * 0.2, en[2] + Math.sin(a) * r * 1.15], [en[0] + Math.cos(a) * r * 1.25, en[1] + 0.01, en[2] + Math.sin(a) * r * 1.25]], radio: r * 0.07, lados: 5, color: '#4c8f22' });
  }
  // flagelo en la espalda
  p.tubo({ puntos: [[en[0], en[1] + r * 1.4, en[2] - r * 0.7], [en[0] + r * 0.3, en[1] + r * 1.9, en[2] - r * 1.3], [en[0] - r * 0.2, en[1] + r * 2.2, en[2] - r * 1.8]], radio: r * 0.05, lados: 5, color: '#4c8f22' });
}

registrar('herida-bacteria', {
  mundo: 'comun',
  desc: 'Una bacteria de dibujos: bola verde lima (radio 0,1 m) con puntitos, ojitos que miran a +Z, cuatro patitas y un flagelo; da saltitos (anima).',
  op: { radio: 0.1, color: '#a4e03c', fase: 0 },
}, (o) => {
  const p = new Pieza('herida-bacteria');
  const b = p.parte('b', { en: [0, 0, 0] });
  bacteria(b, { radio: o.radio, color: o.color, en: [0, 0, 0], fase: o.fase });
  p.anima((t, g) => { const q = g.userData.partes?.b; if (q) q.position.y = Math.abs(Math.sin(t * 5 + o.fase * 6)) * o.radio * 0.6; });
  return p.fin();
});

registrar('herida-bacterias', {
  mundo: 'comun',
  desc: 'Corro de `n` bacterias (radios 0,08-0,15) repartidas en un círculo de `radio` m, cada una con su saltito. partes.b0, b1… (escóndelas o escálalas para que desaparezcan o se multipliquen).',
  op: { n: 8, radio: 1, semilla: 1, colores: ['#a4e03c', '#c6f04a', '#7fd84a'], baile: 1 },
}, (o) => {
  const p = new Pieza('herida-bacterias');
  let s = o.semilla * 7919 + 11; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const fases = [];
  for (let i = 0; i < o.n; i++) {
    const a = az() * Math.PI * 2, d = Math.sqrt(az()) * o.radio;
    const r = 0.08 + az() * 0.07;
    const q = p.parte('b' + i, { en: [Math.cos(a) * d, 0.02, Math.sin(a) * d], gira: [0, (az() - 0.5) * 70, 0] });
    bacteria(q, { radio: r, color: o.colores[i % o.colores.length], en: [0, 0, 0], fase: az() });
    fases.push({ f: az() * 6.28, r, y: 0.02 });
  }
  p.anima((t, g) => {
    const P = g.userData.partes; if (!P) return;
    fases.forEach((x, i) => {
      const q = P['b' + i]; if (!q) return;
      q.position.y = x.y + Math.abs(Math.sin(t * 5.5 * o.baile + x.f)) * x.r * 0.7 * o.baile;
      q.rotation.z = Math.sin(t * 4 * o.baile + x.f) * 0.25 * o.baile;
    });
  });
  return p.fin();
});
