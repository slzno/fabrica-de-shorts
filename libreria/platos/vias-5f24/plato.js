// Plató «vias»: las afueras del pueblo, dos vías de prueba paralelas a lo largo de Z sobre un prado.
// Maestro a la izquierda (vía lisa, doblable), aprendiz a la derecha (vía con huecos), el pueblo riéndose a la derecha.
import { Pieza } from '../motor/src/motor.js';
import '../piezas/via.js';
import '../piezas/tren.js';

// Pila de rieles de repuesto (a lo largo de Z) sobre dos calzos de madera.
const pilaRieles = (o) => {
  const p = new Pieza('vias_pila');
  const L = o.largo ?? 3.2;
  for (const z of [-L / 2 + 0.4, L / 2 - 0.4]) p.caja({ tam: [1.1, 0.12, 0.2], en: [0, 0, z], color: '#8a5a33' });
  const capas = [[-0.36, -0.12, 0.12, 0.36], [-0.24, 0, 0.24], [-0.12, 0.12]];
  capas.forEach((fila, i) => fila.forEach((x) => {
    p.caja({ tam: [0.1, 0.13, L], en: [x, 0.12 + i * 0.13, 0], color: i % 2 ? '#b8c0cc' : '#9aa4b2' });
  }));
  return p.fin();
};

// Caja de herramientas roja con asa y un martillo encima.
const cajaHerramientas = () => {
  const p = new Pieza('vias_herramientas');
  p.caja({ tam: [0.6, 0.28, 0.3], en: [0, 0, 0], color: '#d62f2f' });
  p.caja({ tam: [0.62, 0.05, 0.32], en: [0, 0.28, 0], color: '#a82020', funde: true });
  p.caja({ tam: [0.04, 0.12, 0.04], en: [-0.18, 0.33, 0], color: '#2f3340' });
  p.caja({ tam: [0.04, 0.12, 0.04], en: [0.18, 0.33, 0], color: '#2f3340' });
  p.caja({ tam: [0.4, 0.04, 0.04], en: [0, 0.45, 0], color: '#2f3340' });
  // martillo apoyado al lado
  p.caja({ tam: [0.05, 0.04, 0.42], en: [0.42, 0.01, 0.05], gira: [0, 20, 0], color: '#a56c3a' });
  p.caja({ tam: [0.16, 0.08, 0.07], en: [0.5, 0.01, 0.25], gira: [0, 20, 0], color: '#4a4a60' });
  return p.fin();
};

// Poste de telégrafo de madera con su cruceta y aisladores.
const poste = () => {
  const p = new Pieza('vias_poste');
  p.cilindro({ radio: 0.09, radio2: 0.07, alto: 6, color: '#7a4f2c', lados: 10 });
  p.caja({ tam: [1.3, 0.1, 0.1], en: [0, 5.5, 0], color: '#7a4f2c' });
  for (const x of [-0.55, -0.2, 0.2, 0.55]) p.cilindro({ radio: 0.04, alto: 0.12, en: [x, 5.6, 0], color: '#5fb6e8', lados: 8 });
  return p.fin();
};

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -8 },
    { tipo: 'colinas', distancia: 200, alto: 34, base: -3 },
    { tipo: 'pueblo', distancia: 70, alto: 14, base: 0 },
  ],
  marcas: {
    maestro: [-3.2, 0, 2],
    aprendiz: [3.3, 0, 2],
    // hueco real de la vía del aprendiz: z = 2,4 (cada 3,2 m desde el extremo +Z, z = 12), riel derecho (x = 1,7 + 0,55); el hueco va de z = 2,4 a 2,5
    hueco: [2.25, 0.38, 2.45],
    alcalde: [4.2, 0, 0.5],
    pueblo: [6.5, 0, -1],
    riel_maestro: [-1.7, 0.38, 2],
  },
  piezas: [
    // las dos vías y el tren
    ['via', { id: 'via_maestro', en: [-1.7, 0, -8], largo: 40, doblable: true, color: '#e6ecf5' }],
    ['via', { id: 'via_aprendiz', en: [1.7, 0, -8], largo: 40, hueco: 0.1 }],
    ['tren', { id: 'tren', en: [1.7, 0, -21] }],

    // atrezo de obra
    [pilaRieles, { id: 'pila_rieles', en: [-5.2, 0, -2.5] }],
    ['carretilla_oro', { id: 'carretilla', oro: false, en: [-5.4, 0, 1.2], gira: 120, color: '#3d7fd9' }],
    ['cubo', { en: [-4.4, 0, 3.6], agua: null }],
    [cajaHerramientas, { id: 'caja_herramientas', en: [0, 0, 3.3], gira: 8 }],
    ['barril', { en: [-6.4, 0, -5.2] }],
    ['barril', { en: [-5.6, 0, -6.0], alto: 0.9, color: '#8f5a2e' }],
    ['caja', { en: [-6.6, 0, -0.6], tam: 0.7, gira: 20 }],
    ['saco', { en: [-4.6, 0, -5.2], gira: 30 }],
    ['cartel', { id: 'cartel', texto: 'VÍA DE PRUEBA', en: [0, 0, -6], ancho: 1.6, altoCartel: 0.5, alto: 2.2, fondo: '#8a5a33', colorTexto: '#fff6dc' }],
    ['valla', { tipo: 'obra', largo: 2, en: [0, 0, 12.6] }],

    // postes de telégrafo a lo largo de la vía (rompen las rectas)
    [poste, { fila: { desde: [-8.5, 0, 4], hasta: [-8.5, 0, -36], n: 6 } }],

    // vallas de madera a los lados
    ['valla', { fila: { desde: [-10, 0, 5], hasta: [-10, 0, -31], n: 9 }, gira: 90 }],
    ['valla', { fila: { desde: [11, 0, 5], hasta: [11, 0, -31], n: 9 }, gira: 90 }],

    // árboles y arbustos a los lados, fuera de las vías y de las marcas
    ['arbol', { dispersa: { n: 14, zona: [-40, -45, -11, 8], semilla: 3, separa: 5, escala: [0.9, 1.5] } }],
    ['arbol', { dispersa: { n: 12, zona: [13, -45, 40, 4], semilla: 7, separa: 5, escala: [0.9, 1.5] } }],
    ['arbol', { tipo: 'pino', dispersa: { n: 6, zona: [-30, -60, 30, -42], semilla: 11, separa: 6, escala: [1.2, 1.8], libre: [[0, -50, 7]] } }],
    ['arbusto', { dispersa: { n: 8, zona: [-9.5, -30, -6, 6], semilla: 4, separa: 2.5, libre: [[-5.2, -2.5, 2.5], [-5.4, 1.2, 1.5], [-3.2, 2, 2]] } }],
    ['arbusto', { flores: '#ff5d73', dispersa: { n: 6, zona: [9, -30, 10.5, -6], semilla: 8, separa: 3 } }],
    ['flores', { en: [-7.2, 0.01, 3.8] }],
    ['flores', { en: [8.8, 0.01, 4.2], colores: ['#ffd23f', '#ffffff', '#b06cff'] }],
    ['roca', { en: [-3.9, 0, 5.2], tam: 0.6, semilla: 2, musgo: true }],
    ['roca', { en: [4.6, 0, 5.4], tam: 0.5, semilla: 5 }],
    ['hierba', { dispersa: { n: 8, zona: [-9, -18, -3.3, 7], semilla: 12, separa: 1.4 } }],
    ['hierba', { dispersa: { n: 8, zona: [3.3, -18, 9, 7], semilla: 13, separa: 1.4, libre: [[3.3, 2, 1], [4.2, 0.5, 1]] } }],
    ['trigal', { en: [-20, 0, -16], ancho: 14, fondo: 8 }],
    ['molino', { en: [-26, 0, -46] }],
  ],
  multitudes: {
    pueblo: {
      tipo: 'formacion', en: [6.5, 0, -1], filas: 8, columnas: 3, separa: [0.95, 0.9], accion: 'vitorea', mira: 'mezcla',
      variantes: 7, semilla: 5, desorden: 0.2,
      base: {
        ropa: { color: '#3d7fd9' },
        variantes: {
          colores: ['#3d7fd9', '#4faa3c', '#b06cff', '#e23b6b', '#2fa8a0', '#f2d23a', '#8a5a33', '#ffffff'],
          sombreros: ['boina', 'gorra', 'sombrero', 'gorro'],
        },
      },
      estado: { expresion: 'risa' },
    },
  },
  banco: {
    centro: [0, 0, 0],
    figurantes: [[4.2, 0, 0.5], [-3.2, 0, 2]],
    camaras: [
      // general de las dos vías desde atrás y arriba (planos 1, 10, 13)
      { pos: [0.4, 5.5, 11], mira: [0, 0, -8], focal: 26 },
      // detalle a ras del hueco de la vía del aprendiz (plano 1, 5)
      { pos: [3.0, 0.62, 3.5], mira: [2.25, 0.36, 2.45], focal: 50 },
      // lateral bajo del alcalde con el pueblo detrás (planos 7, 8, 14)
      { pos: [2.6, 0.7, 3.4], mira: [6.2, 1.8, -1.2], focal: 30 },
      // a ras del riel liso del maestro (planos 4, 11, 16)
      { pos: [-2.35, 0.65, 5.5], mira: [-2.2, 0.3, -6], focal: 35 },
    ],
  },
};
