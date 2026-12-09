// Plató «mit»: el despacho del Doctor Rendezvous en una universidad de los sesenta. Planos 4, 5, 13, 15.
import '../piezas/espacio.js';
import '../piezas/mit-piezas.js';

export default {
  luz: { base: 'interior_calido', sol: { az: 35, el: 38 } },
  sala: {
    ancho: 8, fondo: 7, alto: 3.2, pared: '#7d8a3c', suelo: 'tablones', zocalo: '#5b3a29', zocaloAlto: 0.2, techo: '#e9dcb8', sombra: true,
    huecos: [
      { pared: 'fondo', x: 1.0, y: 1.0, ancho: 1.4, alto: 1.3 },
      { pared: 'der', x: 1.6, y: 0, ancho: 0.95, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 120, alto: 26, base: -2, luces: true, encendidas: 0.35 },
    { tipo: 'colinas', distancia: 60, alto: 10, base: -2 },
  ],
  marcas: {
    doc: [0.1, 0, -2.15],
    burlon: [1.9, 0, -0.2],
    colega: [3.15, 0, 1.25],
    pizarra_doc: [-0.35, 0, -2.75],
    embudo_doc: [-1.0, 0, 1.4],
    puerta: [3.6, 0, 1.6],
  },
  piezas: [
    // pared del fondo
    ['mit-pizarra', { en: [-1.9, 1.0, -3.49], id: 'pizarra' }],
    ['ventana', { en: [1.0, 1.0, -3.5], ancho: 1.4, alto: 1.3, cortinas: '#c0392b' }],
    ['reloj_pared', { en: [1.0, 2.75, -3.48], hora: 3.5, anda: false }],
    ['estanteria', { en: [2.55, 0, -3.33], alto: 2.2, baldas: 5, semilla: 3 }],
    ['estanteria', { en: [3.5, 0, -3.33], alto: 2.2, baldas: 5, semilla: 7 }],
    ['cartel', { tipo: 'pared', texto: 'M.I.T.', en: [3.0, 2.65, -3.48], ancho: 1.3, altoCartel: 0.45, fondo: '#a31f34', colorTexto: '#f3efe6' }],
    ['archivador', { en: [-3.6, 0, -3.15] }],
    ['jarron', { en: [-3.6, 1.32, -3.15], color: '#e8a23a', alto: 0.4 }],
    // pared izquierda
    ['cuadro', { en: [-3.99, 1.85, -1.7], gira: 90, tipo: 'mapa', ancho: 1.1, alto: 0.8 }],
    ['estante', { en: [-3.99, 2.35, -0.2], gira: 90, ancho: 1.3, semilla: 4 }],
    ['planta', { en: [-3.5, 0, -2.1], semilla: 3, alto: 1.2 }],
    // pared derecha (puerta)
    ['puerta_interior', { en: [4.0, 0, 1.6], gira: -90, abierta: 70, color: '#9a6535', id: 'puerta' }],
    ['cuadro', { en: [3.99, 1.7, -1.0], gira: -90, tipo: 'retrato', ancho: 0.6, alto: 0.8, semilla: 2 }],
    ['cuadro', { en: [3.99, 1.75, -2.1], gira: -90, tipo: 'paisaje', ancho: 0.8, alto: 0.6, semilla: 5 }],
    ['lampara', { tipo: 'pie', en: [3.55, 0, -2.45], color: '#c0392b', fuerza: 1.4, alcance: 5 }],
    // el escritorio y la tesis
    ['alfombra', { en: [0.5, 0.012, -0.4], ancho: 3.2, largo: 3.0, color: '#a52a3c', borde: '#e3b33d' }],
    ['escritorio', { en: [0.2, 0, -1.5], ancho: 1.8, fondo: 0.8, color: '#9a6535', patas: '#5b3a29', id: 'escritorio' }],
    ['lampara_flexo', { en: [-0.5, 0.75, -1.75], color: '#2a8f6f', fuerza: 1.3, alcance: 3.5 }],
    ['mit-tesis', { en: [0.72, 0.75, -1.55], id: 'tesis' }],
    ['libros', { en: [0.2, 0.75, -1.3], n: 4, semilla: 2 }],
    ['mit-cohete', { en: [-0.25, 0.75, -1.3] }],
    ['libros', { en: [1.35, 0, -1.15], n: 6, semilla: 5 }],
    ['silla', { en: [0.5, 0, -0.55], gira: 160, color: '#7a4a2c' }],
    ['papelera', { en: [1.45, 0, -2.0], semilla: 2 }],
    // rincones
    ['caja', { en: [2.75, 0, -2.3], tam: [0.6, 0.45, 0.45], tipo: 'carton' }],
    ['libros', { en: [2.75, 0.45, -2.3], n: 3, semilla: 8 }],
    ['espacio-embudo', { en: [-2.5, 0, 0.55], id: 'embudo' }],
    ['lampara', { tipo: 'techo', en: [0.3, 3.2, 0.2], alto: 0.55, color: '#e8a23a', fuerza: 1.4, alcance: 6 }],
    ['maceta', { en: [-3.55, 0, 2.4], semilla: 2 }],
    ['taburete', { en: [-1.3, 0, 2.6], color: '#7a4a2c' }],
    ['libros', { en: [-1.3, 0.45, 2.6], n: 3, semilla: 11 }],
  ],
  banco: {
    centro: [0.4, 0, -1],
    amplitud: 7,
    figurantes: [[0.1, 0, -2.15], [1.9, 0, -0.2]],  // doc y burlon
    camaras: [
      { a: 'tesis', plano: 'medio', apunta: 0.55, lado: -12, focal: 45 },                 // 4: la torre de papel
      { pos: [0.9, 1.35, 3.9], mira: [0.9, 1.2, -1.2], focal: 24 },                      // 4: los tres en conjunto
      { a: 'figurante2', plano: 'medio', lado: 15, altura: -12, focal: 35 },              // 5: contrapicado del burlón
      { a: 'figurante1', plano: 'medio', altura: 28, lado: -10, focal: 40 },               // 5: picado del Doctor
      { a: 'pizarra', plano: 'entero', lado: 12, apunta: 0.3, focal: 30 },         // 13: el Doctor en la pizarra
      { a: 'embudo', plano: 'medio', altura: 62, focal: 35 },                              // 15: el embudo desde arriba
    ],
  },
};
