// La forja de bronce del astrónomo (China Han), de noche: el horno al fondo a la izquierda, la jarra recién fundida en medio.
import '../piezas/jarra-dragones.js';
import '../piezas/taller-horno.js';

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 220, el: 35, color: [1.0, 0.7, 0.45], fuerza: 1.1 },
    ambiente: { cielo: [0.3, 0.32, 0.6], suelo: [0.3, 0.2, 0.22] },
    cielo: { arriba: '#0b1438', medio: '#1d2a66', horizonte: '#3b3f86', estrellas: 1 },
    grado: { saturacion: 1.15, contraste: 1.08, vineta: 0.3 },
  },
  sala: {
    ancho: 9, fondo: 7, alto: 4.5,
    pared: { tipo: 'enlucido', color: '#9a7a86' },
    suelo: { tipo: 'tierra', color: '#8a5a3a' },
    techo: { tipo: 'tablones', color: '#5a3622' },
    zocalo: '#4a3a52', zocaloAlto: 0.4,
    huecos: [{ pared: 'fondo', x: 1.7, y: 1.5, ancho: 1.7, alto: 1.3 }],
  },
  suelo: { textura: { tipo: 'tierra', color: '#8a5a3a' }, y: -0.02 },
  fondos: [
    { tipo: 'montanas', distancia: 160, alto: 40, base: -4, color: '#24306a', color2: '#1a2250' },
    { tipo: 'pueblo', distancia: 40, alto: 8, base: -1, luces: true, encendidas: 0.5 },
  ],
  marcas: { jarra: [0, 0, -0.5], astronomo: [1.9, 0, 0.7] },
  piezas: [
    // --- el objeto de la historia ---
    ['jarra_dragones', { en: [0, 0, -0.5], id: 'jarra' }],

    // --- fondo: el horno y la pared ---
    ['taller_horno', { en: [-2.9, 0, -2.2], gira: 25, id: 'horno' }],
    ['brasero', { en: [-1.5, 0, -2.85], fuerza: 1.6, alcance: 5 }],
    ['ventana', { en: [1.7, 1.5, -3.625], ancho: 1.7, alto: 1.3, marco: '#6e4a2c', cristal: false }],
    ['estandarte', { en: [-0.3, 3.9, -3.47], ancho: 0.9, alto: 2.0, color: '#b3202c', color2: '#f2c230', emblema: 'sol' }],
    ['estante', { en: [3.4, 2.1, -3.48], ancho: 1.4, semilla: 3 }],
    ['estante', { en: [3.4, 1.4, -3.48], ancho: 1.4, semilla: 5 }],
    ['antorcha', { en: [0.6, 2.4, -3.48], fuerza: 1.6 }],
    ['antorcha', { en: [-4.48, 2.4, 0.6], gira: 90, fuerza: 1.8 }],
    ['antorcha', { en: [4.48, 2.4, -0.4], gira: -90, fuerza: 1.8 }],
    ['barril', { en: [3.9, 0, -2.9] }],
    ['barril', { en: [3.1, 0, -3.0], alto: 0.8 }],
    ['caja', { en: [2.4, 0, -3.0], tam: 0.7 }],
    ['caja', { en: [2.4, 0.7, -3.0], tam: 0.5, gira: 20 }],
    ['saco', { en: [-4.0, 0, -3.0] }],
    ['saco', { en: [-3.7, 0, -2.4], tumbado: true, gira: 40 }],
    ['escalera_mano', { en: [-0.9, 0, -3.1], alto: 3.2 }],

    // --- medio: lados del taller ---
    ['yunque', { en: [-2.3, 0, 0.4], gira: 20 }],
    ['cubo', { en: [-1.7, 0, 0.9], agua: '#4a9fe0' }],
    ['mesa', { en: [3.7, 0, 0.6], gira: 90, largo: 2.0, color: '#8a5a33' }],
    ['jarra', { en: [3.65, 0.78, 0.1], tipo: 'anfora', color: '#b8693a' }],
    ['jarra', { en: [3.75, 0.78, 1.0], tipo: 'jarra' }],
    ['libros', { en: [3.7, 0.78, 1.4], n: 3, semilla: 2 }],
    ['jarra', { en: [-3.9, 0, -1.0], tipo: 'anfora', color: '#9a4a2a' }],
    ['jarra', { en: [-4.0, 0, -0.4], tipo: 'anfora', color: '#c0703a' }],
    ['fardo', { en: [-3.8, 0, 1.4], n: 3, semilla: 2 }],
    ['taburete', { en: [2.9, 0, 1.7] }],
    ['cubo', { en: [3.0, 0, -1.6], agua: '#ffb020' }],
    ['caja', { en: [-3.0, 0, -0.9], tam: [0.9, 0.35, 0.6], color: '#7a5034' }],

    // --- primer término a los lados ---
    ['barril', { en: [-2.9, 0, 2.7], alto: 1.0 }],
    ['saco', { en: [-2.3, 0, 3.0], alto: 0.6, gira: -20 }],
    ['fardo', { en: [3.7, 0, 2.5], n: 4, semilla: 6 }],
    ['cubo', { en: [2.3, 0, 3.0], agua: null, color: '#8a6a4a' }],
  ],
  banco: {
    centro: [0, 1.2, -0.5],
    amplitud: 9,
    figurantes: [[1.9, 0, 0.7], [-2.1, 0, 1.2]],
    camaras: [
      // 1. detalle de la cabeza del dragón 0 con su bola (a +Z de la jarra, a 1,9 m de alto)
      { pos: [0.35, 2.05, 2.0], mira: [0, 1.85, 0.8], focal: 40 },
      // 2. general bajo de la jarra entera con el astrónomo al lado
      { pos: [0.5, 0.8, 5.8], mira: [0.5, 1.4, -0.5], focal: 24 },
      // 3. el mismo general girado 30° alrededor de la jarra
      { pos: [3.15, 0.8, 4.95], mira: [0.4, 1.4, -0.5], focal: 24 },
    ],
  },
};
