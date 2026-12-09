// Lluvia helada (plató rio): rayas finas azuladas que caen en una caja `zona: [x0, z0, x1, z1]` de `alto` m. Función pura
// de t: cada capa es un patrón que se repite con periodo `alto` y baja en diagonal (el viento empuja hacia +X).
// `libre: [[x, z, radio]]` deja huecos sin rayas (delante de las cámaras). partes.capa0…capaN.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('rio_lluvia', {
  mundo: 'naturaleza',
  desc: 'Lluvia helada: rayas finas azuladas que caen (pura de t) en `zona` [x0,z0,x1,z1] hasta `alto` m.',
  op: { zona: [-9, -16, 9, 6], alto: 28, n: 520, capas: 4, vel: 15, viento: 0.16, largoRaya: 0.9, grueso: 0.022, color: '#cfe6ff', emite: '#9cc4ff', fuerza: 0.95, libre: [], semilla: 3 },
}, (o) => {
  const p = new Pieza('rio_lluvia');
  const r = util.azar(o.semilla);
  const [x0, z0, x1, z1] = o.zona, H = o.alto;
  const ang = Math.atan(o.viento) * 180 / Math.PI;
  const porCapa = Math.ceil(o.n / o.capas);
  for (let c = 0; c < o.capas; c++) {
    const capa = p.parte('capa' + c, { en: [0, 0, 0] });
    let puestas = 0, intentos = 0;
    while (puestas < porCapa && intentos < porCapa * 6) {
      intentos++;
      const x = x0 + (x1 - x0) * r(), z = z0 + (z1 - z0) * r(), y = H * r();
      if (o.libre.some(([lx, lz, lr]) => (x - lx) ** 2 + (z - lz) ** 2 < lr * lr)) continue;
      const l = o.largoRaya * (0.7 + 0.6 * r());
      for (const k of [0, 1]) {   // dos copias, una periodo por encima: el patrón no salta al dar la vuelta
        capa.caja({ tam: [o.grueso, l, o.grueso], centro: true, en: [x + k * H * o.viento, y + k * H, z], gira: [0, 0, -ang], color: o.color, emite: o.emite, fuerza: o.fuerza, tinta: false, sombra: false, funde: true });
      }
      puestas++;
    }
  }
  p.anima((t, g) => {
    for (let c = 0; c < o.capas; c++) {
      const capa = g.userData.partes['capa' + c];
      const f = (((t * o.vel * (0.9 + 0.08 * c)) / H + c * 0.27) % 1 + 1) % 1;
      capa.position.set(-f * H * o.viento, -f * H, 0);
    }
  });
  return p.fin();
});
