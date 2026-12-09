// Pila de cinco tazas grandes de atrezo, cada una sobre su platillo, puestas una encima de otra (plató casa_te, plano 17).
// En el plató:  import '../piezas/casa_te-tazas.js';   ['casa_te-tazas', { en: 'tazas' o [x, yMesa, z], id: 'tazas' }]
// En un acto:   import { bambolea } from '../piezas/casa_te-tazas.js';
//   alFotograma(tl, { t, piezas }) { bambolea(piezas.tazas, t, 1 - suave(t, T('p152'), T('p153'))); }   // se tambalea y se calma
//
// Partes: taza0..taza4 (de abajo arriba; pivote en el centro de la base de cada platillo, en y = i × 0,2).
// bambolea(g, t, amp): cada taza se va de lado al revés de la de abajo y se inclina; amp 1 = muy tambaleante, 0 = quietas.
// La pila mide 1,0 m; su origen es el centro de la base (ponla con y = altura del tablero).
import { Pieza, registrar } from '../motor/src/motor.js';

export const N = 5;
export const H = 0.2;                        // alto de cada piso (platillo + taza): el platillo de arriba descansa en el borde de la de abajo
const COLORES = ['#e0452f', '#f2c230', '#f6efe0', '#2f56c8', '#f07aa0'];
const FRANJAS = ['#f6efe0', '#c0392b', '#e0452f', '#f6efe0', '#ffffff'];

registrar('casa_te-tazas', {
  mundo: 'comun',
  desc: 'Pila de cinco tazas grandes de atrezo sobre sus platillos (1 m), para tambalearse. partes.taza0..4; bambolea(g, t, amp).',
  op: { colores: COLORES, platillo: '#fff7e8' },
}, (o) => {
  const p = new Pieza('casa_te-tazas');
  for (let i = 0; i < N; i++) {
    const c = o.colores[i % o.colores.length], f = FRANJAS[i % FRANJAS.length];
    const t = p.parte('taza' + i, { en: [0, i * H, 0] });
    // platillo
    t.torno({ perfil: [[0.001, 0], [0.1, 0], [0.11, 0.012], [0.19, 0.022], [0.2, 0.04], [0.185, 0.04], [0.11, 0.028], [0.001, 0.028]], lados: 22, color: o.platillo });
    // taza: cuerpo que se abre hacia arriba, con borde y hueco
    t.torno({ perfil: [[0.001, 0.03], [0.085, 0.03], [0.1, 0.045], [0.13, 0.1], [0.155, 0.17], [0.165, 0.205], [0.15, 0.205], [0.14, 0.17], [0.115, 0.1], [0.001, 0.07]], lados: 22, color: c });
    // franja de color
    t.cilindro({ radio: 0.132, radio2: 0.146, alto: 0.03, en: [0, 0.115, 0], lados: 22, color: f, funde: true });
    // asa a la derecha (se ve de frente)
    t.tubo({ puntos: [[0.135, 0.165, 0], [0.205, 0.16, 0], [0.205, 0.09, 0], [0.12, 0.08, 0]], radio: 0.017, lados: 8, color: c });
    if (i === N - 1) t.cilindro({ radio: 0.142, alto: 0.01, en: [0, 0.175, 0], lados: 22, color: '#7a9a2a', sombra: false });   // té dentro
  }
  return p.fin();
});

/** Tambaleo: cada taza al revés de la de abajo (función pura de t; amp 0 = quietas). */
export function bambolea(g, t, amp = 1, vel = 2.2) {
  const p = g && g.userData && g.userData.partes; if (!p || !amp) return;
  const w = 2 * Math.PI * vel;
  let antes = 0;
  for (let i = 0; i < N; i++) {
    const parte = p['taza' + i]; if (!parte) continue;
    const off = amp * 0.045 * (0.25 + 0.75 * (i / (N - 1))) * (i % 2 ? -1 : 1) * Math.sin(w * t + i * 0.5);
    parte.position.x += off;
    parte.rotation.z += -((off - antes) / H) * 0.6;
    antes = off;
  }
}
