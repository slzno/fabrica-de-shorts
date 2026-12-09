// Plató puerto: la otra orilla del puerto, enfrente del muelle: muro de sillares que sale del agua y tierra (adoquín
// junto al muro, hierba detrás). El origen es el pie del muro en el agua; la cara del muro mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('puerto_orilla', {
  mundo: 'comun',
  desc: 'Orilla de enfrente: muro de sillares de `alto` m sobre el agua (cara a +Z) y tierra detrás (franja de adoquín y hierba).',
  op: { ancho: 260, fondo: 140, alto: 1.1, muro: '#d8cbb0', paseo: '#c9b9a6', hierba: '#6cc04a', anchoPaseo: 9 },
}, (o) => {
  const p = new Pieza('puerto_orilla', { tinta: 'edificio' });
  p.caja({ tam: [o.ancho, o.alto + 1, 1], en: [0, -1, -0.5], textura: tex.sillares({ color: o.muro, filas: 3, columnas: 3, metros: 2 }) });
  p.caja({ tam: [o.ancho, 0.2, 0.5], en: [0, o.alto - 0.01, -0.25], color: '#efe6d2', funde: true });
  p.plano({ suelo: true, tam: [o.ancho, o.anchoPaseo], en: [0, o.alto + 0.01, -0.5 - o.anchoPaseo / 2], textura: tex.adoquin({ color: o.paseo, metros: 2.5 }), tinta: false });
  p.plano({ suelo: true, tam: [o.ancho, o.fondo], en: [0, o.alto, -0.5 - o.anchoPaseo - o.fondo / 2], textura: tex.hierba({ color: o.hierba }), tinta: false });
  return p.fin();
});
