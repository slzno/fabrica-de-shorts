// Nave de invernadero de cristal del plató «invernadero» (el vivero del famoso).
// En el plató:  import '../piezas/invernadero-nave.js';   ['invernadero_nave', { en: [0, 0, -2], id: 'nave' }]
//
// Medidas (desde su origen, el centro del suelo): `ancho` 8 (x −4..4), `fondo` 10 (z −5..5), paredes de `pared` 3 m y
// cumbrera a `cumbrera` 5 m. Montantes blancos, zócalo de ladrillo y cristal azulado casi transparente (sin tinta).
// Puerta de dos hojas al frente (+Z), hueco de 1,6 × 2,4 m. Cartel `texto` sobre la puerta y una estrella dorada.
//
// Partes: `hoja_izq` (bisagra en x = −0,8; abierta con rotation.y negativa) y `hoja_der` (bisagra en x = +0,8; abierta con
// rotation.y positiva). Las dos se abren hacia fuera (+Z); con `abierta` (grados) salen ya abiertas. Para cerrarlas:
//   piezas.nave.userData.partes.hoja_izq.rotation.y = 0;  piezas.nave.userData.partes.hoja_der.rotation.y = 0;
// (ayuda exportada: `cierra(nave, k)`, k de 0 = como está a 1 = cerrada).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const G = Math.PI / 180;

registrar('invernadero_nave', {
  mundo: 'naturaleza',
  desc: 'Nave de invernadero de cristal (8 × 10 m, paredes de 3 m, cumbrera a 5) con montantes blancos, zócalo de ladrillo, puerta de dos hojas al frente (+Z; partes.hoja_izq / hoja_der) y cartel sobre la puerta.',
  op: { ancho: 8, fondo: 10, pared: 3, cumbrera: 5, zocalo: 0.45, abierta: 100, texto: 'VIVERO ESTRELLA', marco: '#f7f9fc', cristal: '#bfe6ff', opacidad: 0.14, ladrillo: '#c45a3f', cartel: '#1f8a5b', colorTexto: '#fff3c4', estrella: '#ffc93c', puertaAncho: 1.6, puertaAlto: 2.4 },
}, (o) => {
  const p = new Pieza('invernadero_nave', { tinta: 'edificio' });
  const W = o.ancho / 2, D = o.fondo / 2, H = o.pared, C = o.cumbrera, zh = o.zocalo;
  const PA = o.puertaAncho / 2, PH = o.puertaAlto;
  const s = 0.08;                       // sección de los montantes
  const blanco = o.marco;
  const techo = (x) => H + (C - H) * (1 - Math.abs(x) / W);
  const pend = Math.atan2(C - H, W) / G;   // grados de la pendiente
  const largoFaldon = Math.hypot(W, C - H);
  const ladr = tex.ladrillo({ color: o.ladrillo, metros: 1.4 });
  const vidrio = { color: o.cristal, opacidad: o.opacidad };

  // ---- zócalo de ladrillo (con hueco de puerta delante) ----
  const gz = 0.16;
  p.caja({ tam: [gz, zh, o.fondo + gz], en: [-W, 0, 0], textura: ladr });
  p.caja({ tam: [gz, zh, o.fondo + gz], en: [W, 0, 0], textura: ladr, funde: true });
  p.caja({ tam: [o.ancho, zh, gz], en: [0, 0, -D], textura: ladr, funde: true });
  p.caja({ tam: [W - PA, zh, gz], en: [-(W + PA) / 2, 0, D], textura: ladr, funde: true });
  p.caja({ tam: [W - PA, zh, gz], en: [(W + PA) / 2, 0, D], textura: ladr, funde: true });
  // albardilla blanca encima del zócalo
  const ab = 0.04, abg = gz + 0.05;
  p.caja({ tam: [abg, ab, o.fondo + abg], en: [-W, zh, 0], color: blanco });
  p.caja({ tam: [abg, ab, o.fondo + abg], en: [W, zh, 0], color: blanco, funde: true });
  p.caja({ tam: [o.ancho, ab, abg], en: [0, zh, -D], color: blanco, funde: true });
  p.caja({ tam: [W - PA, ab, abg], en: [-(W + PA) / 2, zh, D], color: blanco, funde: true });
  p.caja({ tam: [W - PA, ab, abg], en: [(W + PA) / 2, zh, D], color: blanco, funde: true });

  // ---- montantes de los costados y cerchas del tejado ----
  const nz = Math.round(o.fondo);
  for (let i = 0; i <= nz; i++) {
    const z = -D + (i / nz) * o.fondo;
    for (const lado of [-1, 1]) {
      p.caja({ tam: [s, H - zh, s], en: [lado * W, zh, z], color: blanco });
      p.caja({ tam: [largoFaldon + 0.06, s, s], en: [lado * W / 2, (H + C) / 2, z], gira: [0, 0, -lado * pend], centro: true, color: blanco, funde: true });
    }
    // tirante y pendolón de la cercha (solo en las interiores, finitos)
    if (i > 0 && i < nz && i % 2 === 0) {
      p.caja({ tam: [o.ancho, s * 0.6, s * 0.6], en: [0, H - s * 0.3, z], color: blanco, funde: true });
      p.caja({ tam: [s * 0.6, C - H, s * 0.6], en: [0, H, z], color: blanco, funde: true });
    }
  }
  // largueros: alero, travesaño medio de los costados, correas del tejado y cumbrera
  for (const lado of [-1, 1]) {
    p.caja({ tam: [s * 1.3, s * 1.3, o.fondo + s], en: [lado * W, H - s * 0.65, 0], color: blanco });
    p.caja({ tam: [s * 0.8, s * 0.8, o.fondo], en: [lado * W, 1.7, 0], color: blanco, funde: true });
    for (const k of [0.25, 0.5, 0.75]) {
      const x = lado * W * (1 - k);
      p.caja({ tam: [s * 0.7, s * 0.7, o.fondo], en: [x, techo(x) + s * 0.2, 0], gira: [0, 0, -lado * pend], centro: true, color: blanco, funde: true });
    }
  }
  p.caja({ tam: [s * 1.5, s * 1.6, o.fondo + 0.2], en: [0, C + s * 0.1, 0], centro: true, color: blanco });

  // ---- testeros: montantes delante y detrás ----
  for (const z of [-D, D]) {
    for (const x of [-3, -2, -1, 1, 2, 3].map((k) => k * W / 4)) {
      if (z === D && Math.abs(x) < PA + 0.1) continue;
      p.caja({ tam: [s, techo(x) - zh, s], en: [x, zh, z], color: blanco });
    }
    // tirante a la altura del alero y travesaño medio
    p.caja({ tam: [o.ancho, s, s], en: [0, H - s, z], color: blanco, funde: true });
    if (z === -D) {
      p.caja({ tam: [s, C - zh, s], en: [0, zh, z], color: blanco, funde: true });
      p.caja({ tam: [o.ancho, s * 0.8, s * 0.8], en: [0, 1.7, z], color: blanco, funde: true });
    } else {
      p.caja({ tam: [W - PA, s * 0.8, s * 0.8], en: [-(W + PA) / 2, 1.7, z], color: blanco, funde: true });
      p.caja({ tam: [W - PA, s * 0.8, s * 0.8], en: [(W + PA) / 2, 1.7, z], color: blanco, funde: true });
    }
  }
  // marco de la puerta: jambas hasta el tejado, dintel y pendolón sobre la puerta
  for (const lado of [-1, 1]) p.caja({ tam: [s * 1.3, techo(PA), s * 1.3], en: [lado * (PA + s * 0.65), 0, D], color: blanco });
  p.caja({ tam: [o.puertaAncho + s * 2.6, s * 1.3, s * 1.3], en: [0, PH, D], color: blanco, funde: true });
  p.caja({ tam: [s, C - PH, s], en: [0, PH, D], color: blanco, funde: true });
  // umbral
  p.caja({ tam: [o.puertaAncho, 0.03, gz + 0.06], en: [0, 0, D], color: '#9aa3b2' });

  // ---- cristal (sin tinta, no arroja sombra: dentro entra el sol) ----
  const altoLado = H - zh;
  for (const lado of [-1, 1]) {
    p.cristal({ ...vidrio, tam: [o.fondo, altoLado], en: [lado * W, zh + altoLado / 2, 0], gira: 90 });
    p.cristal({ ...vidrio, tam: [largoFaldon, o.fondo], en: [lado * W / 2, (H + C) / 2 + 0.01, 0], suelo: true, gira: [0, 0, -lado * pend] });
  }
  const testero = [[-W, zh], [W, zh], [W, H], [0, C], [-W, H]];
  p.extrusion({ forma: testero, fondo: 0.015, en: [0, 0, -D], color: o.cristal, cristal: o.opacidad });
  const frente = [[-W, zh], [-PA, zh], [-PA, PH], [PA, PH], [PA, zh], [W, zh], [W, H], [0, C], [-W, H]];
  p.extrusion({ forma: frente, fondo: 0.015, en: [0, 0, D], color: o.cristal, cristal: o.opacidad });

  // brillos del cristal: pares de franjas blancas en diagonal en algunos paños (se lee «cristal» sin velar lo de dentro)
  const brillo = (en, gira) => {
    p.plano({ tam: [0.16, 0.95], en, gira, color: '#ffffff', cristal: 0.32, dobleCara: true });
    p.plano({ tam: [0.06, 0.7], en: [en[0] + (gira[1] ? 0 : 0.2), en[1] - 0.05, en[2] + (gira[1] ? -Math.sign(gira[1]) * 0.2 : 0)], gira, color: '#ffffff', cristal: 0.32, dobleCara: true });
  };
  for (const [x, y] of [[-3.5, 1.1], [-2.5, 2.35], [-1.5, 1.1], [1.5, 2.35], [2.5, 1.1], [3.5, 2.35]]) brillo([x - 0.1, y, D + 0.02], [0, 0, -35]);
  for (const [x, y] of [[-2.5, 1.1], [-0.5, 2.35], [1.5, 1.1], [3.5, 1.1]]) brillo([x, y, -D - 0.02], [0, 0, -35]);
  for (const lado of [-1, 1]) {
    for (let i = 0; i < nz; i++) {
      if ((i * 7 + (lado > 0 ? 3 : 0)) % 3 !== 0) continue;
      const z = -D + i + 0.5, y = i % 2 ? 2.35 : 1.1;
      brillo([lado * (W + 0.02), y, z], [0, lado * 90, -35]);
    }
  }

  // ---- cartel y estrella sobre la puerta ----
  const yc = H + 0.38;
  p.caja({ tam: [3.0, 0.78, 0.06], en: [0, yc, D + 0.05], centro: true, color: blanco });
  p.cartel({ texto: o.texto, tam: [2.84, 0.62], en: [0, yc, D + 0.085], fondo: o.cartel, colorTexto: o.colorTexto, borde: '#123d2a' });
  const estrella = [];
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i / 10) * Math.PI * 2, r = i % 2 ? 0.15 : 0.36; estrella.push([Math.cos(a) * r, Math.sin(a) * r]); }
  p.extrusion({ forma: estrella, fondo: 0.08, bisel: 0.02, en: [0, yc + 0.82, D + 0.12], color: o.estrella, emite: o.estrella, fuerza: 0.35 });

  // ---- hojas de la puerta ----
  const hoja = (nombre, lado, abierta) => {
    // lado = −1: bisagra a la izquierda (la hoja va hacia +X); +1: a la derecha (hacia −X)
    const h = p.parte(nombre, { en: [lado * PA, 0, D], gira: lado < 0 ? -abierta : abierta });
    const w = PA - 0.01, sx = -lado;   // la hoja va de 0 a sx·w
    const m = 0.06;
    h.caja({ tam: [m, PH - 0.02, m], en: [sx * m / 2, 0.01, 0], color: blanco });
    h.caja({ tam: [m, PH - 0.02, m], en: [sx * (w - m / 2), 0.01, 0], color: blanco, funde: true });
    h.caja({ tam: [w, m, m], en: [sx * w / 2, PH - 0.01 - m, 0], color: blanco, funde: true });
    h.caja({ tam: [w, m, m], en: [sx * w / 2, 1.05, 0], color: blanco, funde: true });
    h.caja({ tam: [w, 0.46, 0.04], en: [sx * w / 2, 0.01, 0], color: '#2f9e6b' });
    h.cristal({ ...vidrio, tam: [w - m * 2, PH - 0.5 - m], en: [sx * w / 2, 0.47 + (PH - 0.5 - m) / 2, 0] });
    h.cilindro({ radio: 0.025, alto: 0.12, lados: 8, en: [sx * (w - 0.12), 1.05, 0.05], gira: [90, 0, 0], centro: true, color: '#f2c230' });
  };
  hoja('hoja_izq', -1, o.abierta);
  hoja('hoja_der', 1, o.abierta);
  return p.fin();
});

/** Cierra (k = 1) o deja como estaba (k = 0) las dos hojas de la puerta. Función pura: escribe el giro entero. */
export function cierra(nave, k, abierta = 100) {
  const P = nave && nave.userData && nave.userData.partes; if (!P) return;
  const kk = Math.max(0, Math.min(1, k));
  P.hoja_izq.rotation.y = -abierta * (1 - kk) * G;
  P.hoja_der.rotation.y = abierta * (1 - kk) * G;
}
