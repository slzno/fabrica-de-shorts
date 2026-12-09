// Plató «cuartel»: barracón de soldados de una ciudad antigua, por dentro, de noche (planos 12 y 13).
// Sala de 11 × 9 × 3,6 m: zócalo de piedra y tablones; mesa larga (4,5 m) en el centro a lo largo de X.
// Fondo: armero, tapiz, dos antorchas, ventana con la luna y barriles. Izquierda: catres y sacos. Derecha: brasero, cofre, balda.
//
// Marcas: mesa [0,0,0] · tu [-2.6,0,0.5] · gordo [2.6,0,0.5] · punta_der [2.2,0.78,0] · punta_izq [-2.2,0.78,0]
// Ids: mesa (la mesa larga), palmatoria (la vela de la mesa).
import '../piezas/tinaja.js';

const T = 0.78; // tablero de la mesa

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 160, el: 32, color: [0.55, 0.68, 1.0], fuerza: 0.7 },
    ambiente: { cielo: [0.3, 0.3, 0.6], suelo: [0.2, 0.17, 0.38] },
    grado: { saturacion: 1.18, contraste: 1.1, vineta: 0.3 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 11, fondo: 9, alto: 3.6,
    pared: { tipo: 'tablones', color: '#8a4e2a', junta: '#2a140a', tablas: 7, vertical: true, metros: 2.4 },
    zocalo: { tipo: 'sillares', color: '#a59a8c' }, zocaloAlto: 1.1,
    suelo: { tipo: 'tablones', color: '#b0703e', junta: '#3a2214', tablas: 5, metros: 1.6 },
    techo: { tipo: 'tablones', color: '#5c321c', junta: '#22110a', tablas: 6, metros: 2 },
    huecos: [{ pared: 'fondo', x: 3.0, y: 1.35, ancho: 1.1, alto: 1.2 }],
  },
  fondos: [{ tipo: 'ciudad', distancia: 120, alto: 22, base: -4, luces: true, encendidas: 0.3 }],
  marcas: {
    mesa: [0, 0, 0],
    tu: [-2.6, 0, 0.5],
    gordo: [2.6, 0, 0.5],
    punta_der: [2.2, T, 0],
    punta_izq: [-2.2, T, 0],
  },
  piezas: [
    // la mesa larga y sus bancos
    ['mesa', { en: [0, 0, 0], largo: 4.5, ancho: 0.95, color: '#a9703c', id: 'mesa' }],
    ['banco_madera', { en: [0, 0, 0.85], largo: 3.4, color: '#8a5530' }],
    ['banco_madera', { en: [0, 0, -0.85], largo: 3.4, color: '#8a5530' }],
    // sobre la mesa (las puntas quedan libres)
    ['candelabro', { en: [0.3, T, -0.15], palmatoria: true, fuerza: 1.4, alcance: 4, id: 'palmatoria' }],
    ['jarra', { en: [-0.8, T, 0.18] }],
    ['jarra', { en: [-1.45, T, -0.2], color: '#c0603a' }],
    ['jarra', { en: [1.05, T, 0.22], tipo: 'copa' }],
    ['jarra', { en: [0.95, T, -0.25], color: '#9a5a2c' }],
    ['monedas', { en: [-0.2, T, 0.2], n: 8, tipo: 'monton', semilla: 3 }],
    // pared del fondo
    ['armero', { en: [-3.4, 0, -4.2] }],
    ['antorcha', { en: [-1.7, 1.9, -4.49] }],
    ['tapiz', { en: [0, 3.25, -4.49], color: '#2456c8', color2: '#f2c230', emblema: 'leon', ancho: 1.5, alto: 2.2 }],
    ['antorcha', { en: [1.7, 1.9, -4.49] }],
    ['ventana', { en: [3.0, 1.35, -4.625], ancho: 1.1, alto: 1.2, marco: '#6e4a2c', cristal: false }],
    ['barril', { en: [4.7, 0, -3.9], color: '#a0602f' }],
    ['barril', { en: [4.0, 0, -4.0], alto: 0.9, color: '#b06d36' }],
    ['barril', { en: [4.75, 1.0, -3.9], alto: 0.75, radio: 0.32, color: '#9a5a2c' }],
    ['caja', { en: [4.6, 0, -2.9], tam: 0.8 }],
    ['escala_asalto', { en: [-1.0, 0, -4.15], alto: 3, inclinacion: 10, gira: 0 }],
    // izquierda: catres y sacos
    ['cama', { en: [-4.7, 0, -2.9], gira: 90, ancho: 0.95, largo: 2, color: '#b4553a', madera: '#6e4a2c', sabana: '#e8dcc0' }],
    ['cama', { en: [-4.7, 0, -0.6], gira: 90, ancho: 0.95, largo: 2, color: '#4f7a3a', madera: '#6e4a2c', sabana: '#e8dcc0' }],
    ['estandarte', { en: [-5.49, 3.0, -1.8], gira: 90, color: '#b3202c', color2: '#f2c230', emblema: 'torre', ancho: 0.9, alto: 1.6 }],
    ['candelabro', { en: [-4.6, 0, 1.3], fuerza: 1.3 }],
    ['fardo', { en: [-4.7, 0, 2.6], n: 3, semilla: 2 }],
    ['saco', { en: [-3.7, 0, 3.0], tumbado: true }],
    // derecha: brasero, cofre, balda
    ['brasero', { en: [4.3, 0, 1.4], fuerza: 1.8, alcance: 6 }],
    ['cofre', { en: [4.95, 0, -1.4], gira: -90, color: '#2f6a8a', herraje: '#e0b030' }],
    ['estante', { en: [5.49, 1.7, -1.4], gira: -90, ancho: 1.2, color: '#8a5230', semilla: 3 }],
    ['taburete', { en: [4.0, 0, 3.0], color: '#8a5230' }],
    ['cubo', { en: [4.7, 0, 2.7], color: '#8f98a8', agua: '#6fb8e8' }],
    ['saco', { en: [3.3, 0, -3.4], color: '#d2b38a' }],
    // primer término
    ['taburete', { en: [-1.1, 0, 2.6], color: '#8a5230' }],
    ['jarra', { en: [-1.1, 0.45, 2.6] }],
    ['barril', { en: [1.4, 0, 3.4], alto: 0.9, color: '#a9703c' }],
  ],
  banco: {
    centro: [0, 0.8, 0],
    amplitud: 9,
    figurantes: [[-2.6, 0, 0.5], [2.6, 0, 0.5]],
    camaras: [
      // general de la mesa larga con los dos en las puntas
      { pos: [4.4, 2.5, 4.8], mira: [-0.4, 0.8, 0], focal: 24 },
      // detalle de la mano rascando la punta derecha
      { pos: [1.9, 1.4, 1.35], mira: [2.25, 0.8, 0.05], focal: 35 },
      // a lo largo de la mesa desde la punta derecha hasta la oreja de tu
      { pos: [3.3, 1.05, -0.25], mira: [-2.4, 0.95, 0.3], focal: 40 },
      // tu en la punta izquierda
      { a: 'tu', plano: 'medio', lado: -25, altura: 8 },
    ],
  },
};
