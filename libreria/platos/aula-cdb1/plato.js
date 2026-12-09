// Aula de universidad del siglo XIX (plano 5): tres profesores con birrete ante la pizarra «TROYA = MITO».
import '../piezas/aula-piezas.js';

const Z = -3.5; // cara interior de la pared del fondo
export default {
  luz: { base: 'interior_calido', sol: { az: 35, el: 40 } },
  sala: {
    ancho: 9, fondo: 7, alto: 3.8,
    pared: '#2f6b4c', suelo: 'tablones', techo: '#4a3426',
    zocalo: '#8a5a33', zocaloAlto: 0.95,
  },
  suelo: { textura: 'tablones', y: -0.01 },
  marcas: {
    profe1: [0, 0, 0.5], profe2: [-1.6, 0, 0.2], profe3: [1.6, 0, 0.2],
    pizarra: [0, 2.35, -3.4],
  },
  piezas: [
    // pared del fondo
    ['aula_pizarra', { en: [0, 1.62, Z + 0.01], id: 'pizarra' }],
    ['cartel', { tipo: 'pared', texto: 'HISTORIA ANTIGUA', en: [0, 3.48, Z + 0.01], ancho: 2.6, altoCartel: 0.36, fondo: '#7b1a2c', colorTexto: '#f6d77a' }],
    ['estanteria', { en: [-3.55, 0, Z + 0.17], ancho: 1.5, alto: 3, baldas: 6, semilla: 2 }],
    ['estanteria', { en: [3.55, 0, Z + 0.17], ancho: 1.5, alto: 3, baldas: 6, semilla: 5 }],
    ['reloj_pared', { en: [-2.45, 3.1, Z + 0.01], anda: false }],
    ['cuadro', { tipo: 'retrato', en: [2.45, 2.95, Z + 0.01], ancho: 0.6, alto: 0.75, semilla: 6 }],
    // pared izquierda: más libros y un retrato
    ['estanteria', { en: [-4.33, 0, -2.0], gira: 90, ancho: 1.4, alto: 3, baldas: 6, semilla: 7 }],
    ['estanteria', { en: [-4.33, 0, -0.4], gira: 90, ancho: 1.4, alto: 3, baldas: 6, semilla: 9 }],
    ['cuadro', { tipo: 'retrato', en: [-4.49, 2.3, 1.2], gira: 90, ancho: 0.8, alto: 1.0, semilla: 3 }],
    // pared derecha: el mapa y otro cuadro
    ['cuadro', { tipo: 'mapa', en: [4.49, 2.2, -1.3], gira: -90, ancho: 1.8, alto: 1.2, semilla: 2 }],
    ['cuadro', { tipo: 'paisaje', en: [4.49, 2.3, 1.0], gira: -90, ancho: 1.0, alto: 0.8, semilla: 4 }],
    ['estante', { en: [4.37, 1.3, 1.0], gira: -90, ancho: 1.2, semilla: 3 }],
    // lámparas de techo: charcos de luz sobre los profesores
    ['lampara', { tipo: 'techo', en: [-1.7, 3.8, 0.6], alto: 0.8, color: '#c9962f', fuerza: 1.9, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.7, 3.8, 0.6], alto: 0.8, color: '#c9962f', fuerza: 1.9, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [-3.3, 3.8, -1.8], alto: 0.7, color: '#c9962f', fuerza: 1.2 }],
    ['lampara', { tipo: 'techo', en: [3.3, 3.8, -1.8], alto: 0.7, color: '#c9962f', fuerza: 1.2 }],
    // mesa del catedrático, a la derecha
    ['mesa', { en: [3.0, 0, -1.9], largo: 1.8, ancho: 0.9, mantel: '#7b1a2c' }],
    ['libros', { en: [2.5, 0.78, -1.9], n: 6, semilla: 2 }],
    ['aula_globo', { en: [3.4, 0.78, -2.0] }],
    ['candelabro', { palmatoria: true, en: [3.0, 0.78, -1.7], luz: false }],
    ['silla', { en: [3.0, 0, -2.7], color: '#7a4a28' }],
    // atril y busto, a la izquierda
    ['atril', { en: [-2.7, 0, -1.6], texto: '', color: '#7a4a28' }],
    ['columna', { en: [-3.4, 0, -0.9], alto: 1.2, radio: 0.22 }],
    ['estatua', { en: [-3.4, 1.2, -0.9], alto: 1.3, espada: false }],
    ['lampara', { tipo: 'pie', en: [-3.9, 0, 0.6] }],
    // suelo
    ['alfombra', { en: [0, 0.012, 0.4], ancho: 5.2, largo: 3.0, color: '#a52a3c' }],
    ['libros', { en: [-1.9, 0, -2.7], n: 4, semilla: 4 }],
    ['caja', { en: [1.9, 0, -2.9], tam: [0.6, 0.45, 0.45], tipo: 'madera' }],
    ['libros', { en: [1.9, 0.45, -2.9], n: 3, semilla: 6 }],
    ['maceta', { en: [3.95, 0, 2.4], alto: 1.2, semilla: 2 }],
    ['papelera', { en: [3.7, 0, -1.2], color: '#6e4a2c' }],
    // primer término: los pupitres de los alumnos
    ['banco_madera', { en: [-2.2, 0, 3.0], largo: 2.0 }],
    ['mesa_simple', { en: [-2.2, 0, 2.4], ancho: 2.0, fondo: 0.6 }],
    ['libros', { en: [-2.5, 0.75, 2.4], n: 3, semilla: 8 }],
    ['banco_madera', { en: [2.3, 0, 3.0], largo: 2.0 }],
    ['mesa_simple', { en: [2.3, 0, 2.4], ancho: 2.0, fondo: 0.6 }],
    ['jarra', { en: [2.0, 0.75, 2.4] }],
    ['silla', { en: [0.9, 0, 2.9], gira: 28 }],
    ['libros', { en: [0.5, 0.012, 2.2], n: 2, semilla: 3 }],
  ],
  banco: {
    centro: [0, 1.2, -0.5],
    amplitud: 9,
    figurantes: [[-1.6, 0, 0.2], [0, 0, 0.5], [1.6, 0, 0.2]],
    camaras: [
      // conjunto de los tres con la pizarra
      { pos: [0, 1.45, 5.2], mira: [0, 1.55, -1], focal: 22 },
      // primer de profe1 en contrapicado (p51)
      { pos: [0.35, 1.15, 2.1], mira: [0, 1.6, 0.5], focal: 40 },
      // profe2 riendo (p56)
      { pos: [-1.0, 1.5, 2.8], mira: [-1.6, 1.35, 0.2], focal: 40 },
    ],
  },
};
