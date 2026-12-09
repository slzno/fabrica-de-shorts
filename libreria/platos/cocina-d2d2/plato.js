// Plató «cocina»: la cocina pequeña y cálida del Llorón. Planos 1, 5, 6 y 15.
// El fregadero (id fregadero_lloron) con su gota es el objeto del chiste: en el fondo, centrado, caño a ~1,3 m.
import '../piezas/tuberia.js';
import '../piezas/cocina-estufa.js';

export default {
  luz: { base: 'interior_calido', sol: { az: 300, el: 28 } },
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'tierra', color: '#f4f7ff' }, y: -0.05 },       // nieve, solo se ve por la ventana
  fondos: [
    { tipo: 'montanas', distancia: 220, alto: 70, base: -6, color: '#cfdcf5' },
    { tipo: 'pueblo', distancia: 60, alto: 9, base: -1, luces: true, encendidas: 0.5 },
  ],
  sala: {
    ancho: 6, fondo: 5, alto: 3,
    pared: { tipo: 'tablones', color: '#f4c24a' },
    suelo: { tipo: 'tablones', color: '#b8743c' },
    techo: { tipo: 'tablones', color: '#8a5a33' },
    zocalo: '#9a4f2a', zocaloAlto: 0.14,
    huecos: [{ pared: 'izq', x: -0.6, y: 0.95, ancho: 1.3, alto: 1.2 }],
  },
  marcas: {
    lloron: [-0.7, 0, -1.2],
    inspector: [1.3, 0, -1.0],
    fregadero: [0.3, 0, -2.2],
    gota: [0.3, 1.25, -2.14],
    medidor: [2.05, 1.5, -2.49],
  },
  piezas: [
    // el objeto del chiste y lo que lo cuenta
    ['tuberia', { tipo: 'fregadero', flujo: 'gota', cubeta: true, id: 'fregadero_lloron', en: [0.3, 0, -2.2] }],
    ['tuberia', { tipo: 'medidor', texto: '000,8', id: 'medidor_lloron', en: [2.05, 1.5, -2.49] }],
    ['cartel', { tipo: 'pared', texto: 'CONCURSO DE AHORRO DE AGUA', ancho: 1.9, altoCartel: 0.5, fondo: '#2456c8', colorTexto: '#ffffff', id: 'cartel_concurso', en: [-1.35, 2.12, -2.49] }],
    // pared del fondo
    ['estante', { ancho: 1.0, en: [0.3, 1.86, -2.5], semilla: 3 }],
    ['vela', { en: [0.68, 1.875, -2.4], luz: false }],
    ['reloj_pared', { en: [2.45, 2.35, -2.49], radio: 0.24, hora: 3.05 }],
    ['estanteria', { ancho: 0.8, alto: 1.6, en: [-2.5, 0, -2.32], color: '#a0522d', semilla: 4 }],
    ['caja', { tipo: 'carton', tam: 0.5, en: [-1.75, 0, -2.15] }],
    ['saco', { alto: 0.7, en: [-1.25, 0, -2.2], color: '#d9b77e' }],
    ['mesa_simple', { ancho: 0.9, fondo: 0.5, alto: 0.8, en: [1.6, 0, -2.2], color: '#a0522d' }],
    ['jarron', { alto: 0.4, en: [1.4, 0.8, -2.2], color: '#3d7fd9' }],
    ['jarra', { en: [1.85, 0.8, -2.15], color: '#e8e2d4' }],
    // la ventana con nieve, la mesa y la luz
    ['ventana', { ancho: 1.3, alto: 1.2, en: [-3.125, 0.95, -0.6], gira: 90, cortinas: '#d1495b' }],
    ['lampara', { tipo: 'techo', alto: 0.75, en: [-1.3, 3, 0.4], color: '#d1495b', fuerza: 1.8, alcance: 6 }],
    ['mesa_simple', { redonda: true, ancho: 1.0, en: [-1.9, 0, 0.7], mantel: '#3d7fd9' }],
    ['jarra', { en: [-2.05, 0.76, 0.6], color: '#e23b3b' }],
    ['candelabro', { palmatoria: true, en: [-1.7, 0.76, 0.8], fuerza: 0.8 }],
    ['libros', { n: 3, en: [-1.85, 0.76, 1.0], semilla: 2 }],
    ['silla', { en: [-2.55, 0, 1.15], gira: 60, color: '#c0392b' }],
    ['silla', { en: [-1.2, 0, 1.45], gira: -35, color: '#c0392b' }],
    ['cuadro', { tipo: 'paisaje', en: [-2.99, 1.75, 1.3], gira: 90, ancho: 0.7, alto: 0.55, semilla: 2 }],
    // la estufa a la derecha
    ['cocina_estufa', { en: [2.6, 0, 0.4], gira: -90 }],
    ['tronco', { largo: 0.6, radio: 0.09, en: [2.65, 0.09, 1.15], gira: 90 }],
    ['tronco', { largo: 0.6, radio: 0.09, en: [2.5, 0.09, 1.15], gira: 90 }],
    ['tronco', { largo: 0.6, radio: 0.09, en: [2.58, 0.25, 1.15], gira: 90 }],
    ['cuadro', { tipo: 'retrato', en: [2.99, 1.8, -1.2], gira: -90, ancho: 0.5, alto: 0.65, semilla: 3 }],
    ['estante', { ancho: 0.9, en: [2.99, 1.45, 1.4], gira: -90, semilla: 6 }],
    // suelo y primer término
    ['alfombra', { ancho: 1.8, largo: 1.3, en: [0.3, 0.015, -1.1], color: '#c0392b', borde: '#f6c32c', motivo: '#7b1a2c' }],
    ['cubo', { en: [-0.35, 0, -2.0], agua: null, color: '#3d7fd9' }],
    ['taburete', { en: [-1.5, 0, -0.1] }],
    ['cubo', { en: [0.95, 0, 0.3], agua: null, color: '#e8e2d4' }],
    ['caja', { tipo: 'madera', tam: 0.55, en: [-2.4, 0, 2.0], gira: 15 }],
    ['saco', { alto: 0.6, en: [-1.85, 0, 2.2], tumbado: true }],
    ['planta', { alto: 0.9, en: [2.4, 0, 2.1], maceta: '#c96f4a', semilla: 5 }],
    // fuera: nieve
    ['arbol', { tipo: 'pino', alto: 5, color: '#e8f0ff', en: [-8, 0, -2.5], semilla: 2 }],
    ['arbol', { tipo: 'pino', alto: 6, color: '#dde9ff', en: [-11, 0, 1.5], semilla: 4 }],
  ],
  banco: {
    centro: [0, 0, -1],
    figurantes: [[-0.7, 0, -1.2], [1.3, 0, -1.0]],
    camaras: [
      { pos: [0.6, 1.6, 4.2], mira: [0, 1.2, -1.3], focal: 24 },                                // general
      { pos: [0.62, 1.48, -1.15], mira: [0.3, 1.2, -2.14], focal: 40 }      ,                          // detalle del caño (1, 5, 15)
      { pos: [0.15, 1.3, 1.4], mira: [-0.1, 1.1, -1.6], focal: 35 }         ,                     // medio del Llorón con fregadero y cartel (1, 5)
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 0, focal: 35 },             // americano de los dos (6)
      { a: 'figurante2', plano: 'primer', lado: 15, focal: 50 },                                // primer del inspector (6)
    ],
  },
};
