// La tienda del doctor elegante: hospital de campaña por dentro, lona blanca impecable con franjas azules,
// tres catres en fila contra el fondo con una pierna vendada en cada uno. Planos 4 (interior_frio) y 9 (atardecer).
import { Pieza } from '../motor/src/motor.js';
import '../piezas/medicina.js';
import '../piezas/elegante-palangana.js';
import '../piezas/elegante-rollos.js';
import '../piezas/elegante-biombo.js';

// Poste de madera de la tienda, del suelo al techo, con su tirante de cuerda.
const poste = (o) => {
  const p = new Pieza('elegante_poste');
  p.cilindro({ radio: 0.07, alto: o.alto ?? 3.4, lados: 10, en: [0, 0, 0], color: '#8a5a33' });
  p.cilindro({ radio: 0.1, alto: 0.12, lados: 10, en: [0, 0, 0], color: '#5b3a22' });
  return p.fin();
};

// Catres: x de cada uno, a lo largo del fondo.
const CX = [-3.0, 0, 3.0];
const CZ = -2.15;
const COLCHON = 0.5;

export default {
  luz: { base: 'interior_frio', sol: { az: -55, el: 30 }, grado: { saturacion: 1.15, contraste: 1.08 } },
  sala: {
    ancho: 9, fondo: 6, alto: 3.4,
    pared: '#f2f4f8', techo: '#e4e9f2',
    zocalo: '#2f7fd0', zocaloAlto: 0.32,
    suelo: { tipo: 'tablones', color: '#d9c29a' },
    huecos: [{ pared: 'izq', x: 0.6, y: 1.2, ancho: 1.3, alto: 1.1 }],
    sombra: true,
  },
  marcas: {
    elegante: [-2.35, 0, -1.05],
    catre1: [CX[0], COLCHON, CZ],
    catre2: [CX[1], COLCHON, CZ],
    catre3: [CX[2], COLCHON, CZ],
    venda1: [CX[0] + 0.55, COLCHON, CZ + 0.15],
    venda2: [CX[1] + 0.55, COLCHON, CZ + 0.15],
    venda3: [CX[2] + 0.55, COLCHON, CZ + 0.15],
    cubo: [-1.35, 0, -0.75],
    mesa: [3.55, 0, -0.1],
  },
  piezas: [
    // franjas azules de la lona (pared del fondo y laterales), a 1 cm de la pared
    [() => {
      const p = new Pieza('elegante_franjas');
      p.caja({ tam: [8.96, 0.14, 0.01], en: [0, 2.5, -2.99], color: '#2f7fd0', tinta: false });
      p.caja({ tam: [8.96, 0.05, 0.01], en: [0, 2.72, -2.99], color: '#2f7fd0', tinta: false });
      p.caja({ tam: [0.01, 0.14, 5.96], en: [-4.49, 2.5, 0], color: '#2f7fd0', tinta: false });
      p.caja({ tam: [0.01, 0.14, 5.96], en: [4.49, 2.5, 0], color: '#2f7fd0', tinta: false });
      return p.fin();
    }, {}],
    // postes de la tienda
    [poste, { fila: { desde: [-4.3, 0, -2.85], hasta: [4.3, 0, -2.85], n: 4 } }],
    [poste, { en: [-4.3, 0, 1.4] }],
    [poste, { en: [4.3, 0, 1.4] }],

    // los tres catres con su pierna vendada
    ['cama', { en: [CX[0], 0, CZ], ancho: 1.0, largo: 2, color: '#bcd4f2', sabana: '#ffffff', madera: '#a56c3a', id: 'catre1' }],
    ['cama', { en: [CX[1], 0, CZ], ancho: 1.0, largo: 2, color: '#bcd4f2', sabana: '#ffffff', madera: '#a56c3a', id: 'catre2' }],
    ['cama', { en: [CX[2], 0, CZ], ancho: 1.0, largo: 2, color: '#bcd4f2', sabana: '#ffffff', madera: '#a56c3a', id: 'catre3' }],
    ['med-venda', { en: 'venda1', id: 'venda1' }],
    ['med-venda', { en: 'venda2', id: 'venda2' }],
    ['med-venda', { en: 'venda3', id: 'venda3' }],
    // botas bajo cada catre y taburete al lado
    ['med-bota', { fila: { desde: [CX[0] + 0.7, 0, CZ + 0.62], hasta: [CX[2] + 0.7, 0, CZ + 0.62], n: 3 }, gira: 20 }],
    ['med-bota', { fila: { desde: [CX[0] + 0.95, 0, CZ + 0.66], hasta: [CX[2] + 0.95, 0, CZ + 0.66], n: 3 }, gira: -10 }],
    ['taburete', { en: [CX[0] - 1.25, 0, CZ + 0.25], color: '#a56c3a' }],
    ['taburete', { en: [CX[1] - 1.45, 0, CZ + 0.25], color: '#a56c3a' }],
    ['taburete', { en: [CX[2] - 1.45, 0, CZ + 0.25], color: '#a56c3a' }],
    ['jarra', { en: [CX[1] - 1.45, 0.45, CZ + 0.25], color: '#ffffff' }],
    ['jarra', { en: [CX[2] - 1.45, 0.45, CZ + 0.25], tipo: 'copa' }],

    // pared del fondo: estandarte con la cruz, estante de frascos, serrucho colgado, reloj
    ['estandarte', { en: [-1.5, 2.85, -2.97], ancho: 0.8, alto: 1.1, color: '#ffffff', color2: '#d62f2f', emblema: 'cruz' }],
    ['estante', { en: [1.5, 1.75, -2.98], ancho: 1.1, color: '#a56c3a', lleno: true, semilla: 3 }],
    ['estante', { en: [-3.0, 1.65, -2.98], ancho: 1.2, color: '#a56c3a', lleno: true, semilla: 7 }],
    ['cuadro', { en: [0, 1.6, -2.98], tipo: 'mapa', ancho: 0.9, alto: 0.6, marco: '#a56c3a' }],
    ['med-serrucho', { en: [1.5, 1.2, -2.98], id: 'serrucho' }],
    ['med-frasco', { en: [1.15, 1.75, -2.85], gusanos: 0, tapon: true }],

    // lado derecho: la mesa con las vendas y la lámpara
    ['mesa_simple', { en: [3.55, 0, -0.1], gira: 90, ancho: 1.5, fondo: 0.8, mantel: '#ffffff', color: '#a56c3a' }],
    ['elegante-rollos', { en: [3.55, 0.76, -0.45], gira: 90 }],
    ['elegante-rollos', { en: [3.45, 0.76, 0.25], n: 3, gira: 70 }],
    ['lampara', { tipo: 'mesa', en: [3.7, 0.76, 0.5], color: '#2f7fd0', colorLuz: '#eaf2ff', fuerza: 1.2, alcance: 4 }],
    ['jarra', { en: [3.75, 0.76, -0.05], color: '#3f86d9' }],
    ['caja', { en: [4.0, 0, 1.3], tam: [0.6, 0.5, 0.5], tipo: 'madera' }],
    ['caja', { en: [3.95, 0.5, 1.3], tam: 0.4, tipo: 'madera', gira: 15 }],

    // lado izquierdo: ventana de lona, biombo
    ['ventana', { en: [-4.5, 1.2, 0.6], gira: 90, ancho: 1.3, alto: 1.1, cortinas: '#ffffff', marco: '#a56c3a' }],
    ['elegante-biombo', { en: [-3.9, 0, 0.9], gira: 70 }],

    // primer término: cubo con agua, palangana, otro cubo y sacos
    ['cubo', { en: 'cubo', id: 'cubo', color: '#9aa4b2', agua: '#8fd0f5' }],
    ['elegante-palangana', { en: [-0.55, 0, -0.45] }],
    ['cubo', { en: [1.6, 0, -0.9], color: '#a9703c', agua: null }],
    ['saco', { en: [2.15, 0, -0.75], alto: 0.6, color: '#e9dfc8' }],

    // luz: dos faroles colgados del techo
    ['lampara', { tipo: 'techo', en: [-1.5, 3.4, -1.3], alto: 0.8, color: '#2f7fd0', colorLuz: '#eef4ff', fuerza: 1.6, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.5, 3.4, -1.3], alto: 0.8, color: '#2f7fd0', colorLuz: '#eef4ff', fuerza: 1.6, alcance: 6 }],
  ],
  banco: {
    centro: [0, 0.8, -1.5],
    amplitud: 9,
    figurantes: [[-2.35, 0, -1.05], [1.0, 0, -0.5]],
    camaras: [
      // p4: medio del elegante delante del catre1
      { pos: [-1.2, 1.45, 1.6], mira: [-2.55, 1.0, -1.4], focal: 35 },
      // p4: detalle de la venda1
      { a: 'venda1', plano: 'detalle', lado: 15, altura: 25 },
      // p9: travelling lateral por la fila de catres (inicio)
      { pos: [-3.4, 1.3, 1.3], mira: [0.2, 0.7, -2.2], focal: 28 },
      // general de la tienda
      { pos: [0.4, 1.5, 3.4], mira: [0, 1.1, -2.0], focal: 24 },
    ],
  },
};
