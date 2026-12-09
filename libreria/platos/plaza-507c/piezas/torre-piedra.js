// La torre de piedra del maestro cantero, con la cinta de oro en la puerta, que se parte por la mitad.
// En el plató:  import '../piezas/torre-piedra.js';   ['torre_piedra', { en: [-6, 0, -6], id: 'piedra' }]
// En un acto:   import { construye, parte, tiembla } from '../piezas/torre-piedra.js';
//   alFotograma(tl, { piezas }) { construye(piezas.piedra, tl / 1.8); }     // 0 → 1: sube nivel a nivel
//   alFotograma(_, { t, piezas }) { parte(piezas.piedra, rampa(t, T('p200'), T('p207'))); }   // 0 → 1: se parte y cae
//
// Partes: nivel0..nivel3 (los cuatro cuerpos), arriba (la mitad de arriba: nivel2, nivel3 y almenas; pivote en el canto
// DELANTERO de la rotura, a 8 m: al partirse cae hacia la cámara, +Z, y acaba tendida delante de la puerta), cinta (el
// lazo de oro de la puerta y sus colas por el suelo, hasta 3 m por delante de la torre).
// Mide 16,8 m con las almenas; planta de 5 × 5 m abajo.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const G = Math.PI / 180;
const ANCHOS = [5, 4.7, 4.4, 4.1], ALTO_N = 4;
export const ROTURA = 8;

registrar('torre_piedra', {
  mundo: 'comun',
  desc: 'Torre cuadrada de sillares de cuatro cuerpos (16,8 m) con puerta en arco al frente (+Z) y un lazo de oro en la puerta. partes.nivel0..3, arriba (se parte a 8 m), cinta.',
  op: { color: '#cfc6b4', oro: '#f5c518', bandera: '#7b2d8e' },
}, (o) => {
  const p = new Pieza('torre_piedra', { tinta: 'edificio' });
  const t = tex.sillares({ color: o.color, columnas: 4 });
  const nivel = (padre, i, y, dz = 0) => {
    const w = ANCHOS[i];
    const n = padre.parte('nivel' + i, { en: [0, y, dz] });
    n.caja({ tam: [w, ALTO_N, w], textura: t });
    n.caja({ tam: [w + 0.35, 0.35, w + 0.35], en: [0, ALTO_N - 0.35, 0], textura: t });     // cornisa
    if (i > 0) for (const [dx, dz2, gy] of [[0, 1, 0], [1, 0, 90], [-1, 0, -90]]) {
      n.caja({ tam: [0.45, 1.2, 0.1], en: [dx * (w / 2 + 0.01), 1.4, dz2 * (w / 2 + 0.01)], gira: gy, color: '#2b2438' });   // saeteras
    }
    return n;
  };
  const n0 = nivel(p, 0, 0);
  // puerta en arco, de madera oscura, delante
  n0.caja({ tam: [1.8, 2.6, 0.12], en: [0, 0, ANCHOS[0] / 2 + 0.01], color: '#6b4226' });
  n0.caja({ tam: [2.1, 0.2, 0.16], en: [0, 2.6, ANCHOS[0] / 2 + 0.03], color: '#4a2e1a' });   // dintel
  n0.caja({ tam: [2.2, 0.25, 0.25], en: [0, 3.55, ANCHOS[0] / 2 + 0.1], textura: t });
  nivel(p, 1, ALTO_N);
  // la mitad de arriba: pivote en el canto delantero de la rotura
  const zf = ANCHOS[1] / 2;
  const arriba = p.parte('arriba', { en: [0, ROTURA, zf] });
  nivel(arriba, 2, 0, -zf);
  const n3 = nivel(arriba, 3, ALTO_N, -zf);
  const w3 = ANCHOS[3] + 0.35;
  for (const [dx, dz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) for (let k = 0; k < 3; k++) {
    const u = -w3 / 2 + (k + 0.5) * (w3 / 3);
    n3.caja({ tam: dx ? [0.4, 0.8, w3 / 3 * 0.55] : [w3 / 3 * 0.55, 0.8, 0.4], en: [dx ? dx * (w3 / 2 - 0.2) : u, ALTO_N, dz ? dz * (w3 / 2 - 0.2) : u], textura: t });
  }
  n3.cilindro({ radio: 0.05, alto: 2.2, en: [0, ALTO_N, 0], lados: 6, color: '#3b3b4a' });
  n3.plano({ tam: [1.3, 0.75], en: [0.68, ALTO_N + 1.8, 0], color: o.bandera, dobleCara: true });
  // la cinta de oro: lazo en la puerta y dos colas que bajan y se tienden por el suelo hacia la cámara
  const zc = ANCHOS[0] / 2 + 0.1;
  const c = p.parte('cinta', { en: [0, 0, zc] });
  c.caja({ tam: [1.9, 0.22, 0.05], en: [0, 2.1, 0.02], color: o.oro, emite: o.oro, fuerza: 0.35 });
  c.esfera({ radio: 0.38, achata: 0.7, en: [-0.38, 2.22, 0.12], lados: 12, color: o.oro, emite: o.oro, fuerza: 0.35, gira: [0, 0, 25] });
  c.esfera({ radio: 0.38, achata: 0.7, en: [0.38, 2.22, 0.12], lados: 12, color: o.oro, emite: o.oro, fuerza: 0.35, gira: [0, 0, -25] });
  c.esfera({ radio: 0.16, en: [0, 2.2, 0.16], lados: 10, color: '#ffd84a', emite: '#ffd84a', fuerza: 0.5 });
  c.tubo({ puntos: [[-0.1, 2.1, 0.15], [-0.35, 1.2, 0.3], [-0.5, 0.05, 0.9], [-0.7, 0.03, 2.2], [-0.5, 0.03, 3.0]], radio: 0.07, color: o.oro, emite: o.oro, fuerza: 0.35 });
  c.tubo({ puntos: [[0.1, 2.1, 0.15], [0.35, 1.2, 0.3], [0.55, 0.05, 0.9], [0.8, 0.03, 2.0], [0.6, 0.03, 2.9]], radio: 0.07, color: o.oro, emite: o.oro, fuerza: 0.35 });
  return p.fin();
});

const P = (g) => (g && g.userData && g.userData.partes) || null;
const suave = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

/** Construcción: k de 0 a 1 sube los cuatro cuerpos uno a uno (la cinta solo al final, con k = 1 y `conCinta`). */
export function construye(g, k, conCinta = false) {
  const p = P(g); if (!p) return;
  const n = k * 4;
  for (let i = 0; i < 4; i++) {
    const v = n - i, niv = p['nivel' + i];
    if (v <= 0) { niv.visible = false; continue; }
    niv.position.y += (1 - Math.min(1, v * 3)) * 1.0;
  }
  if (p.cinta) p.cinta.visible = conCinta && k >= 1;
}

/** Sin cinta (antes de que el señor la ate). */
export function sinCinta(g) { const p = P(g); if (p && p.cinta) p.cinta.visible = false; }

/** Tiembla un poco (rígida: apenas se mueve; `f` en metros). */
export function tiembla(g, t, f = 0.03) { g.position.x += Math.sin(t * 40) * f; }

/** Se parte: k de 0 a 1. Hasta 0,2 se agrieta y se inclina un poco; luego cae hacia delante (+Z) y queda tendida en el suelo
 *  delante de la puerta, encima de la cinta. */
export function parte(g, k) {
  const p = P(g); if (!p || !p.arriba) return;
  const a = p.arriba;
  const k1 = suave(k / 0.2), k2 = Math.max(0, (k - 0.2) / 0.8);
  const caida = k2 * k2;                               // acelera al caer
  a.rotation.x += (6 * k1 + 84 * caida) * G;
  a.position.y += -ROTURA * caida;
  a.position.x += 0.4 * k1;
  if (k >= 1) { a.rotation.x += 0; }
}
