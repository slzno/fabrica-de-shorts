// Plató «casa»: tabique de tablones del cuarto de atrás (con hueco de puerta opcional para «puerta_interior»).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('casa_tabique', {
  mundo: 'comun',
  desc: 'Tabique de tablones verticales (`largo` × `alto`, 0,1 de grueso) a lo largo de X, centrado, con postes en los extremos y viga arriba. `puerta: true` abre un hueco de 1 × 2,1 m en `xPuerta` donde encaja «puerta_interior» (ponla en el mismo punto). Mira a +Z.',
  op: { largo: 2, alto: 2.4, puerta: false, xPuerta: 0, color: '#9a6a3e' },
}, (o) => {
  const p = new Pieza('casa_tabique', { tinta: 'edificio' });
  const huecos = o.puerta ? [{ x: o.xPuerta, y: 0, ancho: 1.0, alto: 2.1 }] : [];
  p.muro({ tam: [o.largo, o.alto, 0.1], huecos, textura: tex.tablones({ color: o.color, semilla: 4 }), gira: [0, 0, 0] });
  const poste = '#5e3d22';
  for (const x of [-o.largo / 2, o.largo / 2]) p.caja({ tam: [0.14, o.alto + 0.1, 0.16], en: [x, 0, 0], textura: tex.madera({ color: poste, semilla: 2 }) });
  p.caja({ tam: [o.largo + 0.14, 0.14, 0.18], en: [0, o.alto, 0], textura: tex.madera({ color: poste, semilla: 3 }) });
  return p.fin();
});
