// Plató «torno» (plano 4): el borde del acantilado del lado del maestro, de día. Su puente (puenteM) arranca en x = 0 y
// cruza el barranco hacia +X hasta x = 30. Detrás del portal rojo, en tierra firme, el torno de madera (id `torno`, en
// x = −4,6) con sus dos cables que van tensos al puente, y la soga de la rueda grande de la que tiran seis caballos en
// tres parejas hacia −X.
import '../piezas/puente-colgante.js';
import '../piezas/torno-caballo.js';
import '../piezas/torno-cabrestante.js';
import '../piezas/torno-acantilado.js';
import { Pieza, tex, util } from '../motor/src/motor.js';

const XT = -4.6;                       // eje del torno
const PAREJAS = [-7.4, -10.6, -13.8];   // x del cuerpo de cada pareja (la de cerca; la de lejos va 0,3 m por delante)
const ZC = 0.8;                         // z de cada caballo (±)

// los caballos: [x, z, pelaje, manta, semilla]
const CABALLOS = [];
const pelajes = [['marron', 'negro'], ['blanco', 'ruano'], ['ruano', 'marron']];
const mantas = [['#2fa866', '#f2c230'], ['#ff7a1a', '#2fa866'], ['#f2c230', '#9b4dca']];
PAREJAS.forEach((x, i) => {
  CABALLOS.push([x, ZC, pelajes[i][0], mantas[i][0], i * 2 + 1]);
  CABALLOS.push([x - 0.3, -ZC, pelajes[i][1], mantas[i][1], i * 2 + 2]);
});

// el borde de los acantilados se retira lejos del puente (como en torno_acantilado): x del borde del lado del maestro
const retiro = (z) => Math.min(25, 0.012 * Math.max(0, Math.abs(z) - 4) ** 2);
// árboles repartidos a mano (con semilla) que no se salen del acantilado: lado −1 = el del maestro, +1 = la otra orilla
function arboleda(n, [x0, z0, x1, z1], semilla, lado, extra = {}) {
  const r = util.azar(semilla), out = [];
  for (let i = 0; i < n * 4 && out.length < n; i++) {
    const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0);
    const borde = lado < 0 ? -retiro(z) - 2.5 : 30 + retiro(z) + 2.5;
    if (lado < 0 ? x > borde : x < borde) continue;
    if (out.some(([, o]) => Math.hypot(o.en[0] - x, o.en[2] - z) < 6)) continue;
    const pino = r() < 0.65;
    out.push(['arbol', { en: [x, 0, z], gira: r() * 360, escala: 0.9 + r() * 0.7, tipo: pino ? 'pino' : 'redondo', color: pino ? '#2f8f4a' : '#4faa3c', semilla: 1 + Math.floor(r() * 9), ...extra }]);
  }
  return out;
}

// sogas, balancines y cables: todo lo que une el torno al puente y a los caballos (fijo)
function sogas() {
  const p = new Pieza('torno_sogas');
  const cable = '#3f4254', soga = '#e2c07a', palo = '#7a4a28';
  // los dos cables del puente: de lo alto de los carretes a los anclajes del puente (x = 0, y = 1, z = ±0,65)
  for (const s of [-1, 1]) p.tubo({ puntos: [[XT, 1.12, s * 0.62], [0.05, 1.0, s * 0.65]], curva: false, radio: 0.032, lados: 6, color: cable });
  // la soga de los caballos: de lo alto de la rueda grande a los balancines de las tres parejas
  const yb = 0.95;
  const bx = PAREJAS.map((x) => x + 1.22);
  p.tubo({ puntos: [[XT, 1.55, 0], [bx[0], yb, 0], [bx[1], yb, 0], [bx[2], yb, 0]], curva: false, radio: 0.045, lados: 6, color: soga });
  bx.forEach((x, i) => {
    p.caja({ tam: [0.11, 0.11, 2.0], en: [x, yb, 0], centro: true, color: palo });
    for (const s of [-1, 1]) p.esfera({ radio: 0.07, en: [x, yb, s * 1.0], lados: 8, color: '#4a4a60' });
    // tirantes de cada caballo: de la collera al extremo del balancín, por fuera del cuerpo
    for (const s of [-1, 1]) {
      const xh = PAREJAS[i] - (s < 0 ? 0.3 : 0), zh = s * ZC;
      for (const lado of [-1, 1]) {
        const zt = zh + lado * 0.34;
        p.tubo({ puntos: [[xh - 0.66, 1.3, zh + lado * 0.27], [xh - 0.1, 1.14, zt + lado * 0.06], [xh + 0.7, 1.0, zt], [x, yb, s * (lado > 0 === s > 0 ? 1.0 : 0.6)]], radio: 0.026, lados: 5, color: '#3a2216' });
      }
    }
  });
  // pila de tablas de repuesto junto al torno
  const tabla = tex.tablones({ color: '#d9a066', tablas: 1, metros: 1.0 });
  for (let k = 0; k < 6; k++) p.caja({ tam: [2.6, 0.09, 0.32], en: [-2.6 + (k % 2) * 0.12, 0.12 + k * 0.095, -2.4 + (k % 3) * 0.04], gira: (k % 2 ? 4 : -3), textura: tabla });
  for (const x of [-3.6, -1.6]) p.caja({ tam: [0.14, 0.12, 0.6], en: [x, 0.0, -2.35], color: palo });
  // abrevadero de los caballos
  p.caja({ tam: [1.8, 0.5, 0.6], en: [-11.6, 0, 3.0], textura: tex.tablones({ color: '#a9703c', tablas: 3, metros: 0.6 }) });
  p.caja({ tam: [1.62, 0.02, 0.44], en: [-11.6, 0.5, 3.0], color: '#4aa8e8' });
  // rollo de soga de repuesto en el suelo (espiral)
  {
    const pts = []; for (let k = 0; k <= 70; k++) { const a = k * 0.45, r = 0.18 + k * 0.0065; pts.push([-3.0 + Math.cos(a) * r, 0.05 + (k % 14 < 7 ? 0 : 0.02) + Math.floor(k / 35) * 0.07, 2.6 + Math.sin(a) * r]); }
    p.tubo({ puntos: pts.map(([x, y, z]) => [x - 2.4, y, z + 0.6]), radio: 0.045, lados: 6, color: soga });
  }
  return p.fin();
}

export default {
  luz: { base: 'dia', sol: { az: -58, el: 30 } },
  cielo: { nubes: 10 },
  suelo: { textura: 'tierra', y: -22.05 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -40, semilla: 4 },
    { tipo: 'colinas', distancia: 320, alto: 60, base: -30, color: '#5aa83f', semilla: 2 },
    { tipo: 'bosque', distancia: 230, alto: 16, base: -2, semilla: 3 },
  ],
  marcas: {
    maestro: [-3.5, 0, 1.9],
    caballos: [-10.75, 0, 0],
    cable: [3, 1, 0.65],
    ras: [0.3, 1.25, 0.82],
  },
  piezas: [
    // el barranco: los dos acantilados y el río al fondo
    ['torno_acantilado', { en: [0, 0, 0], cara: 1, semilla: 3 }],
    ['torno_acantilado', { en: [30, 0, 0], cara: -1, semilla: 8 }],
    ['rio', { en: [15, -22, 0], gira: 90, largo: 900, ancho: 11, color: '#2f9ae0', orilla: '#c9a068' }],
    ['roca', { dispersa: { n: 9, zona: [6, -60, 24, 50], semilla: 4, escala: [1.6, 3.2], gira: true, y: -22 } }],
    // el puente del maestro y el torno
    ['puente-colgante', { id: 'puenteM', en: [15, 0, 0], largo: 30, flecha: 0.08, cordel: false, madera: '#d9a066', cuerda: '#3f4254', poste: '#c0392b', remate: '#f2c230' }],
    ['torno_cabrestante', { id: 'torno', en: [XT, 0, 0] }],
    [sogas, {}],
    // los seis caballos
    ...CABALLOS.map(([x, z, color, manta, semilla], i) => ['torno_caballo', { id: 'caballo' + (i + 1), en: [x, 0, z], color, manta, semilla, calcetines: color === 'ruano' }]),
    // el camino de tierra por donde tiran
    ['camino', { en: [-24, 0.012, 0], gira: 90, largo: 48, ancho: 3.8, textura: 'tierra', color: '#c9a068' }],
    // borde del acantilado: rocas, valla y matas
    ['roca', { en: [-1.0, 0, -2.9], tam: 1.2, semilla: 2, musgo: true }],
    ['roca', { en: [-1.5, 0, 3.6], tam: 0.9, semilla: 5 }],
    ['roca', { en: [-1.6, 0, 6.2], tam: 1.4, semilla: 7, musgo: true }],
    ['valla', { en: [-2.1, 0, 9.4], gira: 90, largo: 5, tipo: 'madera' }],
    ['valla', { en: [-1.9, 0, -7.8], gira: 90, largo: 6, tipo: 'madera' }],
    ['hierba', { fila: { desde: [-0.4, 0.0, -1.6], hasta: [-0.5, 0.0, -6], n: 4 }, alto: 0.6 }],
    ['hierba', { fila: { desde: [-0.4, 0.0, 2.2], hasta: [-0.5, 0.0, 6], n: 4 }, alto: 0.6 }],
    // el taller del maestro: estandarte, barriles, carro con heno, cubo, tienda
    ['estandarte', { en: [-2.2, 0, -1.9], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'torre' }],
    ['barril', { en: [-6.2, 0, -2.6] }],
    ['barril', { en: [-5.4, 0, -3.1], alto: 0.9, color: '#c07a3a' }],
    ['caja', { en: [-6.9, 0, -3.3], tam: 0.8 }],
    ['cubo', { en: [-8.9, 0, 2.3] }],
    ['carro', { en: [-12.5, 0, -4.4], carga: 'heno' }],
    ['fardo', { en: [-15.3, 0, -3.6], n: 3, color: '#e2c26a', semilla: 2 }],
    ['tienda', { en: [-19, 0, -8.5], color2: '#c0392b' }],
    // primer término del conjunto: heno, tronco, rocas, hierba
    ['fardo', { en: [-14.6, 0, 4.6], n: 2, color: '#e2c26a', semilla: 4 }],
    ['tronco', { en: [-17.2, 0, 3.6], gira: 20 }],
    ['roca', { en: [-12.4, 0, 5.8], tam: 0.9, semilla: 3, musgo: true }],
    ['hierba', { fila: { desde: [-18, 0, 5.2], hasta: [-10, 0, 6.2], n: 5 }, alto: 0.7 }],
    ['flores', { en: [-18.8, 0.0, 6.4], semilla: 7, colores: ['#ff5d73', '#ffd23f', '#ffffff'] }],
    ['roca', { en: [-20.2, 0, 4.4], tam: 1.1, semilla: 6 }],
    ['seta', { en: [-19.6, 0, 5.4] }],
    ['seta', { en: [-19.3, 0, 5.7], tam: 0.3 }],
    ['tocon', { en: [-7.2, 0, 4.6], hacha: true }],
    // naturaleza del lado del maestro
    ...arboleda(16, [-80, -80, -6, -14], 11, -1),
    ...arboleda(6, [-60, 14, -24, 60], 12, -1),
    ['arbol', { en: [-24, 0, -6], alto: 6, semilla: 3, frutos: '#e23b3b' }],
    ['arbol', { en: [-30, 0, 9], alto: 7, semilla: 6 }],
    ['arbusto', { en: [-9.5, 0, -6.0], flores: '#ffd23f', semilla: 2 }],
    ['arbusto', { en: [-16.5, 0, 4.4], flores: '#ff5d73', semilla: 4 }],
    ['flores', { en: [-6.8, 0.0, 4.6], semilla: 3 }],
    ['flores', { en: [-13.0, 0.0, 3.9], semilla: 5 }],
    ['colina', { en: [-45, 0, -42], radio: 20, alto: 6, color: '#58a83a' }],
    ['colina', { en: [-80, 0, -10], radio: 28, alto: 9, color: '#4f9f38' }],
    ['montana', { en: [-110, 0, -200], radio: 55, alto: 75, semilla: 2 }],
    ['montana', { en: [60, 0, -230], radio: 60, alto: 90, semilla: 5, color: '#8a86c4' }],
    ['montana', { en: [160, 0, -120], radio: 50, alto: 70, semilla: 9 }],
    ['montana', { en: [200, 0, 60], radio: 55, alto: 65, semilla: 12, color: '#8a86c4' }],
    // la otra orilla
    ...arboleda(18, [34, -80, 110, 70], 21, 1),
    ['arbol', { en: [36, 0, -5], alto: 6, semilla: 9 }],
    ['roca', { en: [31.4, 0, -3.2], tam: 1.3, semilla: 9, musgo: true }],
    ['roca', { en: [31.8, 0, 3.4], tam: 1.0, semilla: 4 }],
    ['colina', { en: [70, 0, -20], radio: 26, alto: 8, color: '#5aa83f' }],
  ],
  banco: {
    centro: [-9, 0, 0],
    figurantes: [[-3.5, 0, 1.9], [-12.2, 0, 2.4]],
    camaras: [
      // 1. conjunto de los caballos: los seis tirando por el camino, el torno, el portal rojo y el puente a la derecha
      { pos: [-23, 4.8, 8.5], mira: [-7, 0.2, 0], focal: 24 },
      // 2. el maestro junto al torno (para la escala y el grito)
      { a: 'maestro', plano: 'entero', lado: 38, altura: 6, focal: 30 },
      // 3. a ras del cable, mirando a lo largo de él hasta la otra orilla
      { pos: [0.3, 1.25, 0.82], mira: [30, 1, 0.65], focal: 24 },
    ],
  },
};
