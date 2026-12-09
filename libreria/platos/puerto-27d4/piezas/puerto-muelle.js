// Plató puerto: el muelle de tablones a lo largo de X, con su canto, sus pilotes y un pantalán que llega al navío.
// La cubierta queda en y = 0 (ahí pisan los personajes) y su borde de cara al agua en z = `borde`; el agua va `agua` m más
// abajo (el canto y los pilotes se ven). `pantalan`: [x0, x1, zFin] = tablado estrecho que sale hacia −Z hasta zFin.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('puerto_muelle', {
  mundo: 'comun',
  desc: 'Muelle de tablones a lo largo de X (cubierta en y = 0, borde hacia −Z en z = borde), canto de viga, pilotes con verdín y pantalán opcional.',
  op: { desde: -34, hasta: 34, borde: 1.5, fin: 26, agua: 0.4, color: '#d09a5c', pilote: '#6b4a30', paso: 2.4, pantalan: null },
}, (o) => {
  const p = new Pieza('puerto_muelle', { tinta: 'edificio' });
  const L = o.hasta - o.desde, cx = (o.desde + o.hasta) / 2;
  const tabla = tex.tablones({ color: o.color, tablas: 5, vertical: true, metros: 1.6, semilla: 3 });
  const viga = tex.madera({ color: tono(o.color, 0.62), metros: 1.4 });
  const D = o.fin - (o.borde + 0.3);
  // cubierta
  p.caja({ tam: [L, 0.34, D], en: [cx, -0.34, o.borde + 0.3 + D / 2], textura: tabla });
  // viga del canto, algo más alta que la cubierta
  p.caja({ tam: [L, 0.5, 0.3], en: [cx, -0.45, o.borde + 0.15], textura: viga });
  // pilotes en el canto, con su banda de verdín junto al agua y su tapa oscura
  const pil = (x, z) => {
    p.cilindro({ radio: 0.17, alto: 2.3, en: [x, -2, z], lados: 10, color: o.pilote });
    p.cilindro({ radio: 0.18, alto: 0.2, en: [x, -o.agua - 0.02, z], lados: 10, color: '#3f9a5a', funde: true });
    p.cilindro({ radio: 0.19, alto: 0.05, en: [x, 0.3, z], lados: 10, color: tono(o.pilote, 0.7), funde: true });
  };
  for (let x = o.desde + 0.6; x <= o.hasta - 0.5; x += o.paso) pil(x, o.borde - 0.05);
  // pantalán hasta el costado del navío
  if (o.pantalan) {
    const [x0, x1, zf] = o.pantalan, w = x1 - x0, l = o.borde - zf;
    const t2 = tex.tablones({ color: tono(o.color, 0.93), tablas: 4, vertical: false, metros: 1.2, semilla: 5 });
    p.caja({ tam: [w, 0.3, l], en: [(x0 + x1) / 2, -0.3, zf + l / 2], textura: t2 });
    for (const z of [zf + 0.15, zf + l / 2]) pil(x0 + 0.12, z);   // solo por el lado de fuera: el otro queda libre para la cámara
    // pasamanos de cuerda a un lado
    p.tubo({ puntos: [[x0 + 0.12, 0.3, zf + 0.15], [x0 + 0.12, 0.12, zf + l * 0.4], [x0 + 0.12, 0.3, o.borde - 0.05]], radio: 0.035, lados: 6, color: '#efe1b8' });
  }
  return p.fin();
});
