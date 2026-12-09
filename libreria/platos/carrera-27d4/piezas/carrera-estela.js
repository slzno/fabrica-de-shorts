// Espuma de un barco que corre (plató carrera): bigote de proa, espuma a lo largo del casco y estela larga detrás.
// Pegada al agua (y = 0,06; el mar está a 0,03). Se pone en la misma x, z que el barco y se mueve con él.
// Opciones en metros, relativas al centro del barco: `proa` (punta del casco en la flotación), `popa`, `manga` (media
// manga en la flotación), `largo` (estela detrás de la popa), `ancho` (media anchura al final de la estela).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('carrera_estela', {
  mundo: 'comun',
  desc: 'Espuma blanca pegada al agua para un barco que avanza hacia +X: bigote de proa, espuma del costado y estela larga. Va con el barco (misma x, z).',
  op: { proa: 6.1, popa: -5.4, manga: 1.4, largo: 17, ancho: 4.2, semilla: 3 },
}, (o) => {
  const p = new Pieza('carrera_estela', { tinta: 'suelo' });
  const X0 = o.popa - o.largo, X1 = o.proa + 1.2, A = o.ancho + 0.6;
  const W = 1024, H = Math.max(128, Math.round((W * 2 * A) / (X1 - X0) / 8) * 8);
  const clave = 'carrera-estela:' + [o.proa, o.popa, o.manga, o.largo, o.ancho, o.semilla].join(',');
  const textura = texturaPropia(clave, null, [W, H], (g, w, h, r) => {
    const u = (x) => ((x - X0) / (X1 - X0)) * w, v = (z) => ((z + A) / (2 * A)) * h, s = w / (X1 - X0);
    const bola = (x, z, rad, color = '#ffffff') => { g.fillStyle = color; g.beginPath(); g.arc(u(x), v(z), rad * s, 0, Math.PI * 2); g.fill(); };
    const blancos = ['#ffffff', '#f2fbff', '#e2f4ff'];
    const col = () => blancos[Math.floor(r() * 3)];
    // estela central revuelta: detrás de la popa, se abre y se rompe
    for (let i = 0; i < 520; i++) {
      const k = Math.pow(r(), 0.8), x = o.popa + 0.3 - k * o.largo;
      const ancho = o.manga * (0.95 + k * 0.9);
      if (r() < k * 0.75) continue;
      bola(x, (r() * 2 - 1) * ancho * 0.8, (0.22 + r() * 0.38) * (1 - k * 0.5), col());
    }
    // brazos de la estela (en V) desde la popa
    for (const sg of [-1, 1]) for (let i = 0; i < 150; i++) {
      const k = i / 150, x = o.popa + 0.6 - k * o.largo;
      if (r() < k * 0.6) continue;
      const z = sg * (o.manga + 0.1 + k * (o.ancho - o.manga)) + (r() - 0.5) * 0.35;
      bola(x, z, (0.16 + r() * 0.2) * (1 - k * 0.55), col());
    }
    // espuma del costado, de la proa a la popa
    for (const sg of [-1, 1]) for (let i = 0; i < 140; i++) {
      const k = i / 140, x = o.proa - 0.6 - k * (o.proa - o.popa - 0.6);
      if (r() < 0.25) continue;
      bola(x, sg * (o.manga + 0.05 + r() * 0.3 * (1 - k * 0.5)), 0.14 + r() * 0.2, col());
    }
    // bigote de proa: dos brazos que se abren hacia atrás, gruesos junto a la roda
    for (const sg of [-1, 1]) for (let i = 0; i < 110; i++) {
      const k = i / 110, x = o.proa + 0.3 - k * 3.6;
      const z = sg * (0.15 + k * (o.manga + 1.7)) + (r() - 0.5) * 0.25;
      bola(x, z, (0.42 - k * 0.27) * (0.8 + r() * 0.4), col());
    }
    bola(o.proa + 0.2, 0, 0.55); bola(o.proa + 0.5, 0, 0.35);
  });
  p.plano({ suelo: true, tam: [X1 - X0, 2 * A], en: [(X0 + X1) / 2, 0.06, 0], textura, alfa: 0.5, sombra: false, tinta: false });
  return p.fin();
});
