// Plató «casa»: la tranca de la puerta del cuarto de atrás.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('casa_tranca', {
  mundo: 'comun',
  desc: 'Tranca: dos soportes de hierro en U a ±`ancho`/2 y una barra de madera de `ancho` + 0,3 m a lo largo de X. El origen es el centro de la barra (ponla a 1 m de alto, por delante de la puerta). partes.barra: en reposo está echada en sus soportes; position.y = +0,6 la deja levantada para que «caiga».',
  op: { ancho: 1.2, color: '#7a4f2a' },
}, (o) => {
  const p = new Pieza('casa_tranca');
  for (const x of [-o.ancho / 2, o.ancho / 2]) {
    p.caja({ tam: [0.05, 0.03, 0.12], en: [x, -0.07, -0.02], color: '#3a3540' });
    p.caja({ tam: [0.05, 0.16, 0.03], en: [x, -0.07, 0.04], color: '#3a3540', funde: true });
  }
  const b = p.parte('barra', { en: [0, 0, 0] });
  b.caja({ tam: [o.ancho + 0.3, 0.11, 0.09], centro: true, en: [0, 0, 0], textura: tex.madera({ color: o.color, semilla: 7 }) });
  return p.fin();
});
