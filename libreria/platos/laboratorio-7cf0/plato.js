// Plató «laboratorio»: el cuartito de trabajo de Nico (planos 1, 5, 8, 11 y 12). Cálido y algo desordenado.
// Sala 8 × 6 × 3,2 m mirada desde +Z: mesa en el centro con el vaso de caldo bajo el flexo, corralito de cerditos a la
// izquierda, ventana en la pared del fondo (aguanta noche y amanecer: el pueblo de fuera enciende sus ventanas).
import '../piezas/bacteria.js';
import { Pieza, tex } from '../motor/src/motor.js';

// Paja del corral, pegada al suelo (sin tinta de terreno).
const paja = () => {
  const p = new Pieza('laboratorio_paja', { tinta: 'suelo' });
  p.plano({ tam: [1.9, 1.9], suelo: true, en: [0, 0, 0], textura: tex.paja({ color: '#e8c35a' }) });
  return p.fin();
};

// Gradilla de madera con tubos de ensayo de colores (sobre la mesa).
const gradilla = () => {
  const p = new Pieza('laboratorio_gradilla');
  p.caja({ tam: [0.36, 0.03, 0.1], en: [0, 0, 0], color: '#a9703c' });
  p.caja({ tam: [0.36, 0.03, 0.1], en: [0, 0.1, 0], color: '#a9703c' });
  for (const x of [-0.16, 0.16]) p.caja({ tam: [0.02, 0.13, 0.1], en: [x, 0, 0], color: '#8a5a33' });
  const colores = ['#7be04a', '#3dc6ff', '#ff4f8b', '#ffd23f', '#b06cff'];
  colores.forEach((c, i) => {
    const x = -0.12 + i * 0.06;
    p.cilindro({ radio: 0.018, alto: 0.2, en: [x, 0.02, 0], color: '#e8f6ff', cristal: 0.35 });
    p.cilindro({ radio: 0.015, alto: 0.11, en: [x, 0.025, 0], color: c, emite: c, fuerza: 0.5, funde: true });
  });
  return p.fin();
};

// Comedero de madera para los cerditos.
const comedero = () => {
  const p = new Pieza('laboratorio_comedero');
  p.caja({ tam: [0.9, 0.06, 0.32], en: [0, 0, 0], color: '#8a5a33' });
  p.caja({ tam: [0.9, 0.16, 0.04], en: [0, 0.06, 0.14], color: '#a9703c' });
  p.caja({ tam: [0.9, 0.16, 0.04], en: [0, 0.06, -0.14], color: '#a9703c' });
  p.caja({ tam: [0.84, 0.02, 0.24], en: [0, 0.15, 0], color: '#7be04a', emite: '#7be04a', fuerza: 0.3 });
  return p.fin();
};

const CORRAL = [-2.5, 0, 0.6];
const cx = CORRAL[0], cz = CORRAL[2];

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 8, fondo: 6, alto: 3.2,
    pared: '#3f9e94', techo: '#2c6f69',
    suelo: { textura: { tipo: 'tablones', color: '#c48a52' } },
    zocalo: '#7a4a28', zocaloAlto: 0.9,
    huecos: [{ pared: 'fondo', x: 1.7, y: 1.05, ancho: 1.5, alto: 1.35 }],
  },
  fondos: [
    { tipo: 'pueblo', distancia: 40, alto: 9, base: -1, luces: true, encendidas: 0.45 },
    { tipo: 'colinas', distancia: 120, alto: 22, base: -3 },
  ],
  marcas: {
    nico: [0.95, 0, -0.15],
    tobias: [-0.35, 0, -1.45],
    mesa: [0, 0.78, -0.6],
    corral: [cx, 0, cz],
    cubo: [1.45, 0, 0.35],
  },
  piezas: [
    // --- la mesa de trabajo, en el centro ---
    ['alfombra', { en: [0, 0.012, -0.5], ancho: 2.6, largo: 2.2, color: '#b8323f', borde: '#f2c230', motivo: '#7b1a2c' }],
    ['mesa', { id: 'mesa_trabajo', en: [0, 0, -0.6], largo: 1.8, ancho: 0.9, color: '#9a6535' }],
    ['vaso_caldo', { id: 'vaso', en: [0.4, 0.78, -0.35], escala: 1.6 }],
    ['lampara_flexo', { id: 'flexo', en: [0.62, 0.78, -0.95], gira: -15, color: '#2456c8', fuerza: 1.8, alcance: 3.5 }],
    ['jarra', { en: [-0.15, 0.78, -0.45], tipo: 'copa' }],
    ['jarra', { en: [-0.42, 0.78, -0.85], tipo: 'jarra', color: '#3d7fd9' }],
    ['jarra', { en: [0.05, 0.78, -0.9], tipo: 'jarra', color: '#7be04a' }],
    [gradilla, { en: [-0.05, 0.78, -0.72], gira: 8 }],
    ['libros', { en: [-0.72, 0.78, -0.75], n: 4, semilla: 3 }],
    ['libros', { en: [-0.65, 0.78, -0.35], n: 2, semilla: 8, gira: 25 }],
    ['taburete', { en: [-1.25, 0, -1.4], color: '#8a5a33' }],
    ['lampara', { tipo: 'techo', en: [0, 3.2, -0.6], alto: 0.9, color: '#f2c230', fuerza: 1.4, alcance: 6 }],

    // --- pared del fondo: pizarra, reloj, ventana, estantería ---
    ['pizarra', { pie: false, en: [-1.1, 1.0, -2.99], ancho: 1.8, alto: 1.1, semilla: 4 }],
    ['reloj_pared', { id: 'reloj', en: [0.25, 2.45, -2.99], hora: 10.4 }],
    ['ventana', { en: [1.7, 1.05, -3.0], ancho: 1.5, alto: 1.35, cortinas: '#f2c230' }],
    ['estanteria', { en: [3.3, 0, -2.75], ancho: 1.1, alto: 2.2, semilla: 2 }],
    ['estante', { en: [-1.1, 2.35, -2.99], ancho: 1.6, semilla: 5 }],
    ['planta', { en: [0.55, 0, -2.65], alto: 1.2, maceta: '#c96f4a', semilla: 3 }],
    ['archivador', { en: [-2.55, 0, -2.7], color: '#d9c25a' }],
    ['libros', { en: [-2.55, 1.32, -2.7], n: 3, semilla: 11 }],

    // --- pared derecha: banco con trastos ---
    ['mesa_simple', { en: [3.55, 0, -0.6], gira: 90, ancho: 1.6, fondo: 0.7, color: '#a56c3a' }],
    ['jarra', { en: [3.55, 0.75, -1.1], tipo: 'anfora', color: '#c96f4a', escala: 0.5 }],
    ['libros', { en: [3.6, 0.75, -0.5], n: 5, semilla: 6 }],
    ['vela', { en: [3.5, 0.75, -0.05], luz: false }],
    ['cuadro', { tipo: 'mapa', en: [3.99, 1.85, -0.6], gira: -90, ancho: 1.1, alto: 0.8 }],
    ['lampara', { tipo: 'pie', en: [3.4, 0, 0.6], color: '#b8323f', fuerza: 1.2, alcance: 4.5 }],
    ['caja', { en: [3.4, 0, 1.6], tam: [0.6, 0.5, 0.5], tipo: 'carton', gira: -10 }],
    ['caja', { en: [3.35, 0.5, 1.6], tam: [0.4, 0.35, 0.4], tipo: 'carton', gira: 15 }],

    // --- el corralito de los cerditos, a la izquierda ---
    [paja, { en: [cx, 0.015, cz] }],
    ['valla', { en: [cx, 0, cz - 1], largo: 2, alto: 0.75, tipo: 'estacas' }],
    ['valla', { en: [cx, 0, cz + 1], largo: 2, alto: 0.45, tipo: 'estacas' }],
    ['valla', { en: [cx - 1, 0, cz], largo: 2, alto: 0.75, tipo: 'estacas', gira: 90 }],
    ['valla', { en: [cx + 1, 0, cz], largo: 2, alto: 0.75, tipo: 'estacas', gira: 90 }],
    ['hucha', { id: 'cerdo1', en: [cx - 0.5, 0, cz - 0.45], escala: 1.8, moneda: false }],
    ['hucha', { id: 'cerdo2', en: [cx + 0.5, 0, cz + 0.05], escala: 1.8, moneda: false, gira: 180 }],
    ['hucha', { id: 'cerdo3', en: [cx - 0.4, 0, cz + 0.55], escala: 1.8, moneda: false, gira: 20 }],
    [comedero, { en: [cx, 0.02, cz - 0.75] }],
    ['fardo', { en: [-3.55, 0, -1.0], n: 3, color: '#e2b84a' }],
    ['saco', { en: [-3.6, 0, 2.0], color: '#c9ab78' }],
    ['cuadro', { tipo: 'retrato', en: [-3.99, 1.9, -0.2], gira: 90, ancho: 0.8, alto: 1.0 }],
    ['estante', { en: [-3.99, 2.2, 1.2], gira: 90, ancho: 1.3, semilla: 7 }],

    // --- el cubo y el primer término ---
    ['cubo', { id: 'cubo', en: [1.45, 0.01, 0.35], agua: '#7fae4a' }],
    ['papelera', { en: [2.7, 0, 0.3], color: '#2456c8', semilla: 2 }],
    ['taburete', { en: [2.1, 0, 1.6], color: '#a9703c' }],
    ['libros', { en: [2.1, 0.45, 1.6], n: 3, semilla: 4 }],
    ['planta', { en: [-0.9, 0, 2.2], alto: 0.9, maceta: '#2456c8', semilla: 6 }],
  ],
  banco: {
    centro: [0, 0, -0.4],
    figurantes: [[0.95, 0, -0.15], [-0.35, 0, -1.45]],
    camaras: [
      // plano 1: detalle del vaso en la mesa
      { a: 'vaso', plano: 'detalle', lado: 8, altura: 12, focal: 50 },
      // plano 5: los dos inclinados sobre la mesa
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 10, altura: 10, focal: 40 },
      // plano 8: el corral con los cerditos
      { a: 'corral', plano: 'conjunto', lado: 15, altura: 18, apunta: 0.15, focal: 35 },
      // general del cuarto
      { a: [0, 1.0, -0.8], alto: 5.5, lado: 0, altura: 10, focal: 28 },
      // plano 11: el vaso en primer término con Nico detrás
      { a: 'vaso', plano: 'primer', lado: -40, altura: 6, focal: 35 },
      // plano 12: Nico con el cubo, inclinado
      { a: ['figurante1', 'cubo'], plano: 'entero', lado: 20, balanceo: 12, focal: 35 },
    ],
  },
};
