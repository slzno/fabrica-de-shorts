// Agua abierta en el hielo para el plató «hielo»: dos piezas, las dos pegadas 1-2 cm sobre el suelo.
//
// hielo_canal   El canal de agua oscura por el que entra la sopera (plano 1). Va en la marca de la sopera: el agua rodea
//               el casco, sigue por detrás (−X, por donde vino) y acaba a proa (+X) en un borde de hielo roto con placas
//               levantadas por la proa; témpanos flotando delante (+Z). id `canal`; los demás planos lo esconden
//               (piezas.canal.visible = false).
// hielo_agujero El agujero de agua negra-azul con bordes rotos bajo el navío (13 × 4 m, más que su planta). Va en la marca
//               del navío y está OCULTO en reposo (`oculto: true`): los planos 21-22 lo enseñan con
//               piezas.agujero.visible = true. El navío se hunde bajando su position.y: el hielo opaco lo tapa.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
import { poligono } from './hielo-bloques.js';

const BLANCO = '#f3f9ff', AZUL = '#cfe5fb', AZUL2 = '#a6cff3';

// contorno irregular de un rectángulo redondeado (planta), sentido antihorario visto desde arriba
function contorno(r, x0, x1, z0, z1, paso, ruido) {
  const pts = [];
  const lado = (a, b, fijo, eje) => {
    const n = Math.max(2, Math.round(Math.abs(b - a) / paso));
    for (let i = 0; i < n; i++) {
      const v = a + ((b - a) * i) / n, j = r.entre(-ruido, ruido);
      pts.push(eje === 'x' ? [v, fijo + j] : [fijo + j, v]);
    }
  };
  lado(x0, x1, z1, 'x'); lado(z1, z0, x1, 'z'); lado(x1, x0, z0, 'x'); lado(z0, z1, x0, 'z');
  return pts;
}

// agua: polígono de planta [x, z] → extrusión tumbada de 2 cm (cara de arriba a y ≈ 0,02)
function agua(p, pts, color, y = 0.012) {
  p.extrusion({ forma: pts.map(([x, z]) => [x, -z]), fondo: 0.02, en: [0, y, 0], gira: [-90, 0, 0], textura: tex.agua({ color, metros: 4.5 }), sombra: false });
}

// labio de hielo roto a lo largo de un contorno: placas bajas medio montadas sobre el agua
function labio(p, r, pts, cada, alto) {
  for (let i = 0; i < pts.length; i += cada) {
    const [x, z] = pts[i];
    p.extrusion({ forma: poligono(r, r.entero(5, 7), r.entre(0.3, 0.6)), fondo: r.entre(0.08, alto), en: [x, 0.02, z],
      gira: [-90 + r.entre(-8, 8), r() * 360, r.entre(-8, 8)], color: r.elige([BLANCO, BLANCO, AZUL]), plana: true });
  }
}

function tempano(p, r, x, z, tam) {
  p.extrusion({ forma: poligono(r, r.entero(5, 8), tam), fondo: r.entre(0.12, 0.2), en: [x, 0.03, z], gira: [-90 + r.entre(-4, 4), r() * 360, 0],
    color: r.elige([BLANCO, AZUL]), plana: true });
}

registrar('hielo_canal', {
  mundo: 'comun',
  desc: 'Canal de agua oscura abierto en el hielo alrededor de un barco de 9 × 5 m (ponlo en su marca): agua a 2 cm sobre el suelo, labio de hielo roto, témpanos flotando delante (+Z) y un borde de placas levantadas a proa (+X), donde el barco empuja.',
  op: { color: '#17508f', largo: 22, semilla: 1 },
}, (o) => {
  const p = new Pieza('hielo_canal');
  const r = util.azar(o.semilla * 5.3 + 1);
  const xp = 5.5;                       // borde de hielo a proa
  const x0 = xp - o.largo;              // por detrás, hasta donde llegue
  // el canal: estrecho atrás (por donde vino), ancho alrededor del casco y con un entrante hacia delante (+Z)
  const pts = [];
  const N = 26;
  for (let i = 0; i <= N; i++) {        // orilla de delante (+Z), de popa a proa
    const x = x0 + ((xp - x0) * i) / N;
    const cerca = Math.exp(-Math.pow((x - 3.2) / 5.5, 2));
    pts.push([x, 3.1 + 3.6 * cerca + r.entre(-0.3, 0.3)]);
  }
  for (let i = 1; i < 9; i++) pts.push([xp + Math.sin((i / 9) * Math.PI) * 0.9 + r.entre(-0.25, 0.25), 5.6 - (i / 9) * 9.2]);  // proa: roto
  for (let i = N; i >= 0; i--) {        // orilla de atrás (−Z), de proa a popa
    const x = x0 + ((xp - x0) * i) / N;
    pts.push([x, -(3.2 + 0.4 * Math.exp(-Math.pow(x / 5, 2))) + r.entre(-0.3, 0.3)]);
  }
  agua(p, pts, o.color);
  labio(p, r, pts, 2, 0.16);
  // a proa: el hielo que la sopera empuja, placas levantadas y montadas unas sobre otras
  for (let i = 0; i < 11; i++) {
    const z = -3 + i * 0.6 + r.entre(-0.2, 0.2), x = xp + 0.3 + r.entre(-0.2, 0.7);
    const w = r.entre(0.5, 0.95), h = r.entre(0.55, 1.0);
    const forma = [[-w / 2, -0.6], [w / 2, -0.6], [w / 2, h * 0.8], [w * 0.1, h], [-w / 2, h * 0.75]];
    p.extrusion({ forma, fondo: r.entre(0.22, 0.34), en: [x, 0, z], gira: [r.entre(-10, 10), 90 + r.entre(-18, 18), r.entre(28, 48)], color: r.elige([BLANCO, AZUL, BLANCO, AZUL2]), plana: true });
  }
  // témpanos flotando: delante del casco, por detrás de la popa y alguno a los lados
  const sitios = [[1.5, 4.4, 0.6], [-1.2, 4.6, 0.45], [3.8, 3.9, 0.5], [-3.4, 4.1, 0.55], [0.2, 5.2, 0.35], [-7.2, 1.2, 0.8], [-9.5, -1.4, 0.65], [-11.8, 0.9, 0.7], [-14.2, -0.6, 0.6], [-6.5, -2.6, 0.4], [4.6, 2.9, 0.35], [-16, 1.5, 0.5], [2.8, 5.9, 0.45], [4.6, 5.0, 0.35], [-0.6, 6.0, 0.3]];
  for (const [x, z, t] of sitios) if (x > x0 + 1) tempano(p, r, x, z, t);
  return p.fin();
});

registrar('hielo_agujero', {
  mundo: 'comun',
  desc: 'Agujero de agua negra-azul en el hielo con bordes rotos (13 × 4 m por defecto), pegado 1,5 cm sobre el suelo. Oculto en reposo (`oculto: true`): se enseña con visible = true.',
  op: { ancho: 13, fondo: 4, color: '#0c2550', oculto: true, semilla: 2 },
}, (o) => {
  const p = new Pieza('hielo_agujero');
  const r = util.azar(o.semilla * 9.1 + 4);
  const W = o.ancho / 2, D = o.fondo / 2;
  const pts = contorno(r, -W, W, -D, D, 0.7, 0.35);
  agua(p, pts, o.color, 0.013);
  labio(p, r, pts, 1, 0.22);
  // placas que se han partido y caen hacia el agua
  for (let i = 0; i < 7; i++) {
    const lado = r.signo(), x = r.entre(-W + 1, W - 1);
    const w = r.entre(0.8, 1.4), h = r.entre(0.6, 1.0);
    p.extrusion({ forma: [[-w / 2, -0.5], [w / 2, -0.5], [w / 2, h * 0.8], [0, h], [-w / 2, h * 0.7]], fondo: r.entre(0.2, 0.3),
      en: [x, 0, lado * (D + r.entre(-0.1, 0.3))], gira: [-lado * r.entre(35, 55), r.entre(-20, 20), r.entre(-10, 10)], color: r.elige([BLANCO, AZUL, AZUL2]), plana: true });
  }
  for (let i = 0; i < 6; i++) tempano(p, r, r.entre(-W + 0.8, W - 0.8) * (i % 2 ? 1 : 0.9), r.signo() * r.entre(1.5, D - 0.3), r.entre(0.25, 0.45));
  const g = p.fin();
  if (o.oculto) g.visible = false;
  return g;
});
