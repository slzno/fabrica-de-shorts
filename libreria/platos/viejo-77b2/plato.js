// La tienda del viejo cirujano por dentro: lona ocre verdosa, catre con el soldado, mesa con los frascos de gusanos.
// Sala de 7 × 6 m (x −3,5..3,5; z −3..3), entrada en el fondo a la derecha (x 2,1). Luz interior_calido (y amanecer en p16 y p18).
import '../piezas/medicina.js';
import '../piezas/viejo-postes.js';
import '../piezas/viejo-trapos.js';

const CAMA = [-1.0, 0, 0.3];          // catre: cabecero en x −2, pies en x 0; z de −0,4 a 1,0
const MANTA = 0.575;                  // lo alto de la manta del catre

export default {
  luz: { base: 'interior_calido', sol: { az: 35, el: 48 } },
  suelo: { textura: 'tierra', y: -0.03 },
  sala: {
    ancho: 7, fondo: 6, alto: 2.6,
    pared: { tipo: 'tela', color: '#b8a46a' },
    suelo: { tipo: 'tierra', color: '#9a7448' },
    zocalo: '#6e5a34', zocaloAlto: 0.22,
    huecos: [{ pared: 'fondo', x: 2.1, y: 0, ancho: 1.3, alto: 2.15 }],
  },
  fondos: [
    { tipo: 'montanas', distancia: 300, alto: 70, base: -6 },
    { tipo: 'colinas', distancia: 120, alto: 22, base: -2 },
  ],
  marcas: {
    catre: [-1.75, 0, 0.3],
    soldado: [-1.0, 0.55, 0.3],
    herida: [-0.55, MANTA + 0.005, 0.62],
    viejo: [0.55, 0, 0.75],
    entrada: [2.1, 0, -2.65],
    bajo_catre: [-0.7, 0.012, 0.75],
    mesa: [2.75, 0.75, 0.2],
    cubo: [1.3, 0, 1.7],
    taburete: [0.9, 0, -0.1],
  },
  piezas: [
    // armazón y techo de lona
    ['viejo_postes', { en: [0, 0, 0], largo: 6.6, alto: 3.5, ancho: 6 }],
    // el catre del soldado y lo suyo
    ['cama', { en: CAMA, id: 'catre', color: '#8a7a55', sabana: '#9aa0a8', madera: '#7a5230' }],
    ['med-herida', { en: [-0.55, MANTA + 0.005, 0.62], escala: 1.3, podrida: 0.5, id: 'herida' }],
    ['med-frasco', { en: [-0.7, 0.012, 0.75], alto: 0.15, id: 'frasco_escondido' }],
    ['cubo', { en: [1.3, 0.01, 1.7], agua: '#7a4a3a', color: '#8a8f9a' }],
    ['med-venda', { en: [-1.9, 0.01, 1.45], gira: 30, mancha: '#8e2a22', color: '#efe6cf' }],
    ['tocon', { en: [-2.6, 0, 1.1], alto: 0.42, radio: 0.3 }],
    ['vela', { en: [-2.6, 0.42, 1.1], fuerza: 0.9, alcance: 3.5 }],
    // la mesa del viejo con los frascos
    ['mesa_simple', { en: [2.75, 0, 0.2], gira: 90, ancho: 1.4, fondo: 0.8, color: '#8a5a33' }],
    ['med-frasco', { en: [2.5, 0.75, 0.65], id: 'frasco' }],
    ['med-frasco', { en: [2.85, 0.75, 0.35] }],
    ['med-frasco', { en: [2.55, 0.75, 0.1] }],
    ['med-frasco', { en: [2.9, 0.75, -0.15], alto: 0.17 }],
    ['candelabro', { en: [2.95, 0.75, 0.75], palmatoria: true, fuerza: 1.3, alcance: 4 }],
    ['med-venda', { en: [2.6, 0.75, -0.3], largo: 0.3, radio: 0.05, mancha: '#7a5a2a', color: '#efe6cf', gira: -15 }],
    ['med-serrucho', { en: [3.0, 0.76, -0.4], gira: [-90, 80, 0], largo: 0.45 }],
    ['taburete', { en: [0.9, 0, -0.1], color: '#8a5a33' }],
    ['jarra', { en: [0.9, 0.45, -0.1], color: '#c0703a' }],
    // estantes, barriles, sacos al fondo
    ['estante', { en: [-1.0, 1.55, -2.99], ancho: 1.6, lleno: false, color: '#7a5230' }],
    ['jarra', { en: [-1.5, 1.55, -2.87] }],
    ['jarra', { en: [-1.2, 1.55, -2.87], tipo: 'jarra', color: '#3d7fd9' }],
    ['med-frasco', { en: [-0.85, 1.55, -2.87], gusanos: 0 }],
    ['med-frasco', { en: [-0.6, 1.55, -2.87], gusanos: 4, alto: 0.16 }],
    ['libros', { en: [-0.3, 1.55, -2.86], n: 3 }],
    ['estante', { en: [-1.0, 0.95, -2.99], ancho: 1.6, lleno: true, semilla: 4, color: '#7a5230' }],
    ['barril', { en: [-2.0, 0, -2.55], alto: 0.9, color: '#9a6535' }],
    ['barril', { en: [-2.75, 0, -2.6], alto: 0.75, radio: 0.32, color: '#8a5a33' }],
    ['fardo', { en: [0.6, 0, -2.55], n: 3, color: '#c9a46a', semilla: 2 }],
    ['caja', { en: [3.05, 0, -2.5], tam: 0.7 }],
    ['caja', { en: [3.05, 0.7, -2.5], tam: 0.5, gira: 20 }],
    ['saco', { en: [3.1, 0, -1.6], alto: 0.7, color: '#b89a68' }],
    ['armero', { en: [-3.25, 0, -1.3], gira: 90, color: '#6e4a2c', color2: '#8e2a22', color3: '#3b5a8a' }],
    ['barril', { en: [3.0, 0, 1.8], alto: 0.8, radio: 0.3, color: '#9a6535' }],
    ['cubo', { en: [3.0, 0.8, 1.8], alto: 0.25, agua: null, color: '#7d848f' }],
    // trapos colgando y la lámpara sobre el catre
    ['viejo_trapos', { en: [-2.6, 2.3, -1.2], largo: 2.4, n: 7 }],
    ['viejo_trapos', { en: [0.4, 2.25, 2.0], largo: 1.6, n: 4, semilla: 8 }],
    ['lampara', { en: [-0.9, 3.4, 0.3], tipo: 'techo', alto: 1.15, color: '#5a3a22', fuerza: 2.2, alcance: 5.5, colorLuz: '#ffc77a' }],
    // primer término y suelo
    ['alfombra', { en: [0.9, 0.012, 0.9], ancho: 1.2, largo: 1.8, color: '#7b2d2a', borde: '#c9962f', motivo: '#4a1a1a' }],
    ['med-bota', { en: [0.4, 0.01, 2.0], gira: 40 }],
    ['med-bota', { en: [0.6, 0.01, 2.15], gira: 75 }],
    ['saco', { en: [-3.0, 0, 2.2], tumbado: true, alto: 0.6 }],
    ['cortina', { en: [3.0, 0, -2.97], ancho: 0.8, alto: 2.3, color: '#8a7a45', barra: '#6e4a2c' }],
    // fuera, por la entrada
    ['tienda', { en: [3.6, 0, -9], color: '#e8dcc0', color2: '#8a3a2a' }],
    ['hoguera', { en: [1.0, 0, -6.5], fuerza: 1.5, alcance: 5 }],
    ['arbol', { en: [-1.5, 0, -14], alto: 5, semilla: 3 }],
  ].filter(Boolean),
  // la herida limpia (p16): oculta y bajo el suelo en reposo. El plano la sube a y = MANTA + 0,006 (0,581), la enseña y esconde `herida`
  montar(plato) {
    const p = plato.pon(['med-herida', { en: [-0.55, -0.5, 0.62], escala: 1.3, limpia: true, gusanos: 0, id: 'herida_limpia' }]);
    plato.reposo(p, { visible: false });
  },
  banco: {
    centro: [0, 0.8, 0],
    amplitud: 8,
    figurantes: [[0.55, 0, 0.75], [2.1, 0, -2.65]],
    camaras: [
      { a: 'herida', plano: 'detalle', altura: 45, lado: 10 },                          // p1, p5, p16: detalle de la herida
      { a: 'catre', plano: 'conjunto', altura: 12, lado: 15 },                           // p8 medio, p16: el catre y el viejo
      { a: 'entrada', plano: 'entero', altura: -18, lado: -12, apunta: 0.6 },            // p3, p7: contrapicado en la entrada
      { pos: [-0.9, 0.12, 2.3], mira: [-0.7, 0.08, 0.75], focal: 24 },                   // p8: a ras del suelo, bajo el catre
      { a: 'mesa', plano: 'medio', altura: 22, lado: -55 },                             // p1, p5, p18: los frascos
    ],
  },
};
