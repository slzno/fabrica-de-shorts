// Cresta de presión del plató «hielo»: una hilera de placas de hielo inclinadas a lo largo de X (`largo` m).
//   ['hielo_crestas', { en: [-7.5, 0, 3.5], largo: 7, hacia: -1, id: 'cresta_s1' }]
//
// ORIGEN EN LA BASE (y = 0, en el eje de la hilera). Las placas son largas (3,2 m) y casi todas están bajo el hielo: en
// reposo solo asoman `asoma` m (0,3-0,5). `hacia` es el signo de Z hacia donde está el barco (-1 si la cresta está
// delante de él, +1 si está detrás): las placas se inclinan hacia el barco.
//
// Para que se monten (planos 18-19), en alFotograma:
//   g.position.y = 1.5 * k                      // suben hasta 2 m sin enseñar el pie
//   g.position.z = zReposo + hacia * 0.8 * k    // se acercan al barco (el casco de la sopera está a 2,65 de su eje;
//                                               //  el del navío, a 1,35)
//   g.rotation.x = hacia * 0.25 * k             // (opcional) se tumban más sobre el barco
// Las placas sueltas están en g.userData.partes.placa0..N por si se quieren mover a tirones una a una.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const COLORES = ['#f3f9ff', '#dcecfd', '#c2ddf8', '#f3f9ff', '#a9d0f4'];

registrar('hielo_crestas', {
  mundo: 'comun',
  desc: 'Cresta de presión: hilera de placas de hielo inclinadas (blancas y azules, canto roto) a lo largo de X. Origen en la base; en reposo asoman `asoma` m y el resto queda bajo el hielo, así que subir position.y (hasta 2 m) las saca como placas que se montan. `hacia` (±1) = lado Z del barco: se inclinan hacia él. partes.placa0..N.',
  op: { largo: 8, hacia: -1, asoma: 0.42, alto: 3.2, semilla: 1, filas: 2 },
}, (o) => {
  const p = new Pieza('hielo_crestas');
  const r = util.azar(o.semilla * 3.17 + 11);
  const n = Math.max(3, Math.round(o.largo / 1.0));
  let k = 0;
  for (let fila = 0; fila < o.filas; fila++) {
    const nf = fila === 0 ? n : n - 1;
    for (let i = 0; i < nf; i++) {
      const u = nf === 1 ? 0.5 : (i + (fila ? 0.5 : 0)) / (n - 1);
      const x = (u - 0.5) * o.largo + r.entre(-0.2, 0.2);
      const borde = Math.min(u, 1 - u) < 0.08;                // las de las puntas, más bajas
      const w = r.entre(0.8, 2.0), h = o.alto * r.entre(0.9, 1.05), g = r.entre(0.28, 0.55);
      // la fila de atrás (más lejos del barco) se inclina menos; la de delante, más
      const ang = (fila ? r.entre(8, 28) : r.entre(22, 48));
      const asoma = (borde ? o.asoma * 0.55 : o.asoma) * (fila ? r.entre(0.55, 1.0) : r.entre(0.75, 1.3));
      // silueta con el canto de arriba roto (picos y mordiscos distintos en cada placa)
      const forma = [[-w / 2, 0], [w / 2, 0], [w / 2 * r.entre(0.85, 1.05), h * r.entre(0.72, 0.9)]];
      const nPicos = r.entero(2, 4);
      for (let k2 = 1; k2 < nPicos * 2; k2++) {
        const u2 = 0.5 - k2 / (nPicos * 2);
        forma.push([u2 * w + r.entre(-0.08, 0.08), h * (k2 % 2 ? r.entre(0.94, 1.02) : r.entre(0.8, 0.9))]);
      }
      forma.push([-w / 2 * r.entre(0.85, 1.05), h * r.entre(0.65, 0.88)]);
      const c = Math.cos(ang * Math.PI / 180);
      const z = -o.hacia * (fila ? 0.75 : 0) + r.entre(-0.15, 0.15);
      const placa = p.parte('placa' + k, { en: [x, asoma - h * c, z] });
      // gira en X positivo lleva la cabeza hacia +Z: hacia el barco si hacia = +1
      placa.extrusion({ forma, fondo: g, en: [0, 0, 0], gira: [o.hacia * ang, r.entre(-28, 28), r.entre(-16, 16)], color: COLORES[(k * 3 + fila) % COLORES.length], plana: true });
      k++;
    }
  }
  return p.fin();
});
