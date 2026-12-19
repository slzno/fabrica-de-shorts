// Plató «pobres»: la sala de los pobres del hospital. Humilde (adobe y tablones), cálida y con color. Plano 3.
// Lo que cuenta: las tres cunas de madera y el letrero «1 DE CADA 20» en la pared del fondo.
import '../piezas/incubadora.js';

export default {
  luz: { base: 'interior_calido', sol: { az: 250, el: 30 } },
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'hierba' }, y: -0.05 },
  fondos: [
    { tipo: 'colinas', distancia: 120, alto: 25, base: -3 },
  ],
  sala: {
    ancho: 8, fondo: 6, alto: 3.4,
    pared: { tipo: 'tablones', color: '#e0a050' },
    pared_fondo: { tipo: 'enlucido', color: '#f0b46a' },
    suelo: { tipo: 'tablones', color: '#a8683a' },
    techo: { tipo: 'tablones', color: '#7a4a2a' },
    zocalo: '#8a4a26', zocaloAlto: 0.3,
    huecos: [{ pared: 'izq', x: -0.9, y: 1.0, ancho: 1.3, alto: 1.2 }],
    sombra: true,
  },
  marcas: {
    mama: [-2.4, 0, 0],
    cuna1: [-1.4, 0, -1.2],
    cuna2: [0.4, 0, -1.4],
    cuna3: [2.2, 0, -1.2],
    letrero: [0.4, 2.6, -2.98],
  },
  piezas: [
    // lo que cuenta la historia
    ['incubadora', { id: 'cuna1', en: [-1.4, 0, -1.2], cuna: true, ojos: 'abiertos', gorro: '#ff9f43', manta: '#5dade2' }],
    ['incubadora', { id: 'cuna2', en: [0.4, 0, -1.4], cuna: true, ojos: 'abiertos', gorro: '#ff6b81', manta: '#ffe08a' }],
    ['incubadora', { id: 'cuna3', en: [2.2, 0, -1.2], cuna: true, ojos: 'abiertos', gorro: '#7bed9f', manta: '#c39bd3' }],
    ['cartel', { id: 'letrero20', tipo: 'pared', texto: '1 DE CADA 20', ancho: 2.4, altoCartel: 0.7, fondo: '#2fa866', colorTexto: '#ffffff', en: [0.4, 2.6, -2.98] }],

    // pared del fondo
    ['estante', { ancho: 1.1, en: [-2.6, 1.7, -2.98], color: '#8a4a26', semilla: 2 }],
    ['estante', { ancho: 1.0, en: [2.7, 1.6, -2.98], color: '#8a4a26', lleno: false }],
    ['jarra', { en: [2.4, 1.6, -2.86], color: '#e2603b' }],
    ['jarra', { en: [2.75, 1.6, -2.86], color: '#3d7fd9' }],
    ['jarron', { alto: 0.35, en: [3.05, 1.6, -2.86], color: '#f6c32c', franja: '#c0392b' }],
    ['cuadro', { tipo: 'paisaje', ancho: 0.6, alto: 0.45, en: [-1.4, 1.95, -2.98], semilla: 4 }],
    ['saco', { alto: 0.75, en: [-3.4, 0, -2.5], color: '#d9b77e' }],
    ['saco', { alto: 0.6, en: [-2.9, 0, -2.6], color: '#c9a06a', tumbado: true }],
    ['fardo', { n: 3, en: [3.4, 0, -2.4], semilla: 2 }],
    ['caja', { tipo: 'madera', tam: 0.55, en: [-0.7, 0, -2.6] }],
    ['cubo', { en: [-0.75, 0.55, -2.6], color: '#9a6a3a', agua: '#4a9fe0' }],

    // pared izquierda: la ventana con su cortina remendada y la luz
    ['ventana', { ancho: 1.3, alto: 1.2, en: [-4.125, 1.0, -0.9], gira: 90, marco: '#c9873f', cortinas: '#e84a5f' }],
    ['cortina', { ancho: 1.6, alto: 2.6, en: [-3.97, 0, -2.3], gira: 90, color: '#2e86de', abierta: true, barra: '#8a4a26' }],
    ['lampara', { tipo: 'techo', alto: 0.6, en: [-1.4, 3.4, 0.2], color: '#d35400', fuerza: 1.8, alcance: 6 }],
    ['lampara', { tipo: 'techo', alto: 0.6, en: [2.2, 3.4, 0.2], color: '#d35400', fuerza: 1.4, alcance: 5 }],
    
    ['silla', { en: [-3.1, 0, 0.6], gira: 40, color: '#8a5a33', cojin: '#e84a5f' }],
    ['cubo', { en: [-3.3, 0.01, -0.6], color: '#9aa4b2', agua: '#6fb7ef' }],
    ['alfombra', { redonda: true, ancho: 1.6, en: [-2.2, 0.01, 0.2], color: '#e67e22' }],

    // pared derecha: el rincón de la enfermera pobre
    ['mesa_simple', { ancho: 1.0, fondo: 0.55, alto: 0.78, en: [3.55, 0, -0.3], gira: -90, color: '#8a5a33' }],
    ['cubo', { en: [3.55, 0.78, -0.55], alto: 0.2, color: '#f0f0f0', agua: '#a9dcff' }],
    ['candelabro', { palmatoria: true, en: [3.55, 0.78, -0.05], fuerza: 0.6 }],
    ['jarra', { en: [3.6, 0.78, 0.15], color: '#f6eedb' }],
    ['banco_madera', { largo: 1.4, en: [3.5, 0, 1.2], gira: -90, color: '#9a6535' }],
    ['cuadro', { tipo: 'retrato', ancho: 0.45, alto: 0.6, en: [3.98, 1.85, -0.3], gira: -90, semilla: 5 }],
    ['reloj_pared', { en: [3.98, 2.5, -1.4], gira: -90, radio: 0.22, hora: 9.2 }],
    ['maceta', { alto: 0.8, en: [3.4, 0, -1.9], tiesto: '#c9683f', semilla: 3 }],

    // primer término
    ['saco', { alto: 0.65, en: [2.6, 0, 1.6], color: '#d2b38a' }],
    ['caja', { tipo: 'carton', tam: 0.45, en: [-1.0, 0, 1.9] }],
    ['tronco', { largo: 0.6, radio: 0.08, en: [1.4, 0.08, 2.0], gira: 30 }],
    ['tronco', { largo: 0.6, radio: 0.08, en: [1.55, 0.08, 1.85], gira: 20 }],
    ['silla', { en: [-0.3, 0, 1.2], gira: -25, color: '#c0392b' }],
    ['cubo', { en: [0.6, 0.01, 1.5], alto: 0.22, color: '#e8e2d4', agua: '#7fc8f0' }],
    ['saco', { alto: 0.55, en: [-3.3, 0, 1.9], color: '#c9ab78', tumbado: true }],
    ['alfombra', { ancho: 1.4, largo: 2.0, en: [0.9, 0.01, 0.3], color: '#2e86de', borde: '#f6c32c', motivo: '#e84a5f' }],
  ],
  banco: {
    centro: [0.4, 0, -1.2],
    amplitud: 8,
    figurantes: [[-2.4, 0, 0], [1.3, 0, -0.4]],
    camaras: [
      { pos: [0.4, 1.75, 5.2], mira: [0.4, 1.6, -1.6], focal: 22 },          // plano 3: general de las tres cunas y el letrero
      { pos: [0.4, 1.45, 2.2], mira: [0.4, 1.6, -1.8], focal: 26 },           // plano medio: cuna2 y el letrero
      { pos: [0.33, 1.2, -0.25], mira: [0.18, 1.08, -1.37], focal: 42 },      // detalle de la cara del bebé de cuna2
    ],
  },
};
