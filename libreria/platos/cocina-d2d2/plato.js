 v1 (python herramientas/libreria.py ver cocina-d2d2)
// Plató «cocina»: la cocina pequeña y cálida con la estufa de leña al fondo, centrada, y el pan (id pan) saliendo
// de su boca de fuego en su bandeja con pala. Plano 16 («como el pan olvidado en el horno»).
import '../piezas/cocina-pan.js';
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
    pan: [0.3, 0.4, -1.55],
    estufa: [0.3, 0, -2.05],
    personaje: [-0.8, 0, -1.1],
  },
  piezas: [
    // el objeto de la historia: la estufa al fondo y el pan saliendo de su boca
    ['cocina_estufa', { en: [0.3, 0, -2.05], escala: 1.3, tubo: 2.28, luz: false, id: 'estufa' }],
    ['cocina_pan', { en: [0.3, 0.3, -1.55], altura: 0.3, id: 'pan' }],
    ['tronco', { largo: 0.5, radio: 0.08, en: [-0.62, 0.08, -2.2] }],
    ['tronco', { largo: 0.5, radio: 0.08, en: [-0.62, 0.08, -2.03] }],
    ['tronco', { largo: 0.5, radio: 0.08, en: [-0.62, 0.22, -2.115] }],
    // pared del fondo
    ['estante', { ancho: 1.0, en: [-1.1, 1.7, -2.5], semilla: 3 }],
    ['vela', { en: [-0.72, 1.715, -2.4], luz: false }],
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
    // a la derecha
    ['barril', { en: [2.55, 0, 0.4] }],
    ['cuadro', { tipo: 'retrato', en: [2.99, 1.8, -1.2], gira: -90, ancho: 0.5, alto: 0.65, semilla: 3 }],
    ['estante', { ancho: 0.9, en: [2.99, 1.45, 1.4], gira: -90, semilla: 6 }],
    // suelo y primer término
    ['alfombra', { ancho: 1.8, largo: 1.3, en: [0.3, 0.015, -1.1], color: '#c0392b', borde: '#f6c32c', motivo: '#7b1a2c' }],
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
    centro: [0.3, 0, -1.6],
    figurantes: [[-0.8, 0, -1.1], [1.3, 0, -1.0]],
    camaras: [
      { pos: [0.3, 1.45, 1.7], mira: [0.3, 0.8, -2.0], focal: 28 },     // medio de la estufa con el pan (16)
      { pos: [0.3, 0.85, -0.6], mira: [0.3, 0.45, -1.6], focal: 35 },     // detalle del pan (16)
    ],
  },
};
