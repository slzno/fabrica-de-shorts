// Plató «ojo» (planos 14 y 15, la explicación): un ojo gigante de dibujos flotando en una noche azul-violeta con
// destellos y burbujas de oxígeno; arriba a la izquierda, la boquilla de un tanque verde que apunta al ojo.
// Se mira desde +Z. Partes del ojo y el ayudante `venas(g, k, chuecas)`: ver piezas/ojo-gigante.js.
import { Pieza } from '../motor/src/motor.js';
import '../piezas/ojo-gigante.js';

const OJO = [0, 2.2, 0];
const BOQUILLA = [-1.4, 3.9, 1.2];

// azar con semilla (el plató se monta igual siempre)
let s = 7;
const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);

const brillos = [];
for (let i = 0; i < 34; i++) {
  const x = -9 + r() * 18, y = -2 + r() * 10, z = -4 - r() * 10;
  brillos.push(['ojo-brillo', { en: [x, y, z], escala: 0.6 + r() * 1.6, gira: [0, 0, r() * 40], color: ['#fff2b8', '#bfe3ff', '#ffc4f0'][i % 3] }]);
}
const burbujas = [];
const sitiosBurbuja = [[-1.9, 1.0, 0.6], [1.8, 3.4, 0.4], [2.0, 1.2, 0.9], [-2.1, 2.4, -0.6], [1.5, 4.6, -1.2], [-1.0, 5.0, -0.8],
  [2.3, -0.2, -0.5], [-1.8, -0.4, 0.2], [0.9, -0.9, 1.1], [-0.6, 4.9, 1.6], [2.4, 2.6, -2.0], [-2.6, 4.2, -2.5]];
sitiosBurbuja.forEach((en, i) => burbujas.push(['ojo-burbuja', { en, radio: 0.08 + ((i * 37) % 10) / 50 }]));

// luces: una cálida delante para el ojo, una violeta y una azul por detrás para recortarlo
const luces = () => {
  const p = new Pieza('ojo-luces');
  p.luz({ en: [1.2, 3.6, 3.4], color: '#fff1dc', fuerza: 2.2, alcance: 9 });
  p.luz({ en: [-2.6, 4.2, -1.6], color: '#b06bff', fuerza: 2.0, alcance: 7 });
  p.luz({ en: [2.6, 0.4, -1.4], color: '#3fa8ff', fuerza: 1.8, alcance: 7 });
  return p.fin();
};

// halo detrás del ojo: anillos violeta y azul que brillan
const halo = () => {
  const p = new Pieza('ojo-halo');
  const aro = (rad, n = 48) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * rad, Math.sin((i / n) * Math.PI * 2) * rad, 0]);
  p.tubo({ puntos: aro(2.05), cerrado: true, radio: 0.05, color: '#b48cff', emite: '#a06bff', fuerza: 1.5, tinta: false, sombra: false });
  p.tubo({ puntos: aro(2.45), cerrado: true, radio: 0.025, color: '#7fc4ff', emite: '#5fb0ff', fuerza: 1.2, tinta: false, sombra: false });
  return p.fin();
};

export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#140a3e', medio: '#3a1f86', horizonte: '#5b3bb8', estrellas: 1 },
    grado: { saturacion: 1.15, contraste: 1.1, vineta: 0.35 },
  },
  cielo: { nubes: 0 },
  suelo: false,
  marcas: { ojo: OJO, boquilla: BOQUILLA },
  piezas: [
    [halo, { en: [0, 2.2, -1.9] }],
    ['ojo-gigante', { en: OJO, id: 'ojo' }],
    ['ojo-boquilla', { en: BOQUILLA, gira: [0, 40.6, -42.7], id: 'boquilla' }],
    [luces, { en: [0, 0, 0] }],
    ...brillos,
    ...burbujas,
  ],
  banco: {
    centro: [0, 0, 0],
    figurantes: [[-3, 0, 20], [3, 0, 20]],   // sin suelo: fuera de cuadro
    camaras: [
      { pos: [0, 2.3, 7.5], mira: [0, 2.0, 0], focal: 35 },                    // P14: el ojo entero de frente
      { pos: [2.0, 0.9, 3.9], mira: [0.7, 1.5, 0.9], focal: 45 },           // P15: detalle de una vena (vena7, abajo a la derecha)
      { pos: [-2.0, 2.6, 7.0], mira: [0, 2.1, 0], focal: 35 },                 // P14: rodeo (tres cuartos)
    ],
  },
};
