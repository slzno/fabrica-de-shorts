// Cortina de lluvia helada: rayas finas azuladas que caen un poco sesgadas por el viento, en una caja de `ancho` × `alto`
// × `fondo` m. `en` es el centro de la BASE de la caja. Función pura de t (sin azar en tiempo de pintura: las gotas se
// colocan con semilla al montar y cada capa baja con un módulo del tiempo). partes: capa0..capaN.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { azar } = util;

registrar('invierno_lluvia', {
  mundo: 'comun',
  desc: 'Lluvia helada: rayas azuladas que caen (caja ancho×alto×fondo; `en` = centro de la base). Se anima sola.',
  op: { ancho: 40, alto: 30, fondo: 20, n: 2400, capas: 3, largo: 1.1, grueso: 0.022, vel: 16, inclina: 12, color: '#cfe6ff', brillo: '#8fc4ff', semilla: 5 },
}, (o) => {
  const p = new Pieza('invierno_lluvia');
  const r = azar(o.semilla);
  const H = o.alto, tg = Math.tan((o.inclina * Math.PI) / 180);
  const porCapa = Math.ceil(o.n / o.capas);
  for (let c = 0; c < o.capas; c++) {
    const capa = p.parte('capa' + c, { en: [0, 0, 0] });
    for (let i = 0; i < porCapa; i++) {
      const x = r.entre(-o.ancho / 2, o.ancho / 2), y = r.entre(0, H), z = r.entre(-o.fondo / 2, o.fondo / 2);
      const l = o.largo * r.entre(0.7, 1.3);
      // dos copias: la de arriba es la continuación exacta de la de abajo (bucle sin salto)
      for (const k of [0, 1]) {
        capa.caja({ tam: [o.grueso, l, o.grueso], centro: true, en: [x - k * H * tg, y + k * H, z], gira: [0, 0, o.inclina], color: o.color, emite: o.brillo, fuerza: 0.55, tinta: false, sombra: false, funde: true });
      }
    }
  }
  p.anima((t, g) => {
    const ps = g.userData.partes;
    for (let c = 0; c < o.capas; c++) {
      const q = ps['capa' + c]; if (!q) continue;
      const v = o.vel * (1 + 0.12 * c), off = (((t * v + c * 7.3) % H) + H) % H;
      q.position.set(off * tg, -off, 0);
    }
  });
  return p.fin();
});
