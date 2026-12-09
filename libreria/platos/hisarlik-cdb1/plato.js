// Hisarlik (Turquía), 1871-1873: la colina partida por la zanja de Schliemann y el campamento de la excavación delante.
import '../piezas/troya-piezas.js';
import '../piezas/hisarlik-camara.js';

const TIERRA = '#8e6a48';

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'hierba', color: '#b3a552' } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 90, base: -8, color: '#8fa0c8', bruma: 0.5 },
    { tipo: 'colinas', distancia: 300, alto: 40, base: -3, color: '#a7a858', semilla: 4 },
  ],
  marcas: {
    boca: [0, 0, 3], cima: [5.5, 13.8, -4], fondo_zanja: [0.6, 3.05, -12],
    carretilla: [-8, 0, 6], escombrera: [-13, 0, 6], tienda: [11, 0, 4], sofia: [10, 0, 6.5],
    foto: [12.5, 0, 7], hoguera: [7, 0, 7], cesto: [4.5, 0, 8], obreros: [2, 0, 10],
  },
  piezas: [
    // la colina en corte con su zanja
    ['troya_capas', { en: [0, 0, -14], ancho: 40, alto: 13.5, fondo: 28, anchoZanja: 6, hierba: '#9aa84a', id: 'tell' }],
    // subir a la zanja: escalera de tablones a la izquierda y escalera de mano a la derecha
    ['escalera', { en: [-2.15, 0, 5.1], peldanos: 17, huella: 0.3, contrahuella: 0.178, ancho: 1.3, textura: 'tablones', color: '#b07a44' }],
    ['escalera_mano', { en: [2.3, 0, 0.9], alto: 3.6, inclina: 14 }],
    ['camino', { en: [0, 0.015, 11], largo: 16, ancho: 3, textura: 'tierra', color: '#b98a58' }],
    ['tocon', { en: [1.2, 0, 4.6], hacha: true }],
    ['cubo', { en: [-0.9, 0, 4.2], agua: null }],
    ['roca', { en: [1.6, 0, 1.4], tam: 0.7, color: '#b08a66', semilla: 2 }],
    ['roca', { en: [-3.6, 0, 1.0], tam: 0.9, color: '#a7835e', semilla: 5 }],
    // olivos en lo alto de la colina
    ['arbol', { en: [-13, 13.8, -9], alto: 4, color: '#7d9a4a', tronco: '#6e5a44', semilla: 2 }],
    ['arbol', { en: [11, 13.8, -18], alto: 4.5, color: '#86a04e', tronco: '#6e5a44', semilla: 4 }],
    ['arbol', { en: [16, 13.8, -7], alto: 3.6, color: '#7d9a4a', tronco: '#6e5a44', semilla: 6 }],
    ['arbusto', { en: [-6.5, 13.8, -2.5], color: '#7a9446', semilla: 3 }],
    ['arbusto', { en: [8.5, 13.8, -1.8], color: '#86a04e', semilla: 7 }],
    // la escombrera: la tierra que tiró, con la columna rota y la estatua de Aquiles medio enterrada
    ['colina', { en: [-13, 0, 6], radio: 4, alto: 2.2, color: TIERRA }],
    ['colina', { en: [-11.3, 0, 9.4], radio: 1.6, alto: 1.05, color: '#9a7450' }],
    ['columna', { en: [-11.2, 1.75, 4.8], rota: true, gira: [0, 25, 84], color: '#ece6da' }],
    ['estatua', { en: [-11.6, -0.55, 8.6], gira: [10, 22, 13], color: '#d0643f', id: 'estatua_aquiles' }],
    ['roca', { en: [-9.3, 0, 8.6], tam: 0.6, color: '#d8cfbd', semilla: 7 }],
    ['roca', { en: [-15.8, 0, 9], tam: 0.8, color: '#9a7a5a', semilla: 3 }],
    ['roca', { en: [-16.5, 0, 4], tam: 1.1, color: '#a8845e', semilla: 9 }],
    ['caja', { en: [-9.6, 0.6, 3.6], tam: [0.9, 0.45, 0.5], color: '#e2d6be', gira: [0, 30, 12] }],
    ['carretilla_oro', { en: [-8, 0, 6], oro: false, gira: 180, color: '#3f8f5a', id: 'carretilla' }],
    ['escalera_mano', { en: [-5.2, 0, 1.0], alto: 3, inclina: 10 }],
    // el campamento
    ['tienda', { en: [11, 0, 4], radio: 1.8, color: '#f3e8cf', color2: '#2456c8' }],
    ['tienda', { en: [16, 0, 1.5], radio: 1.5, alto: 2.8, color: '#efe2c2', color2: '#3f8f5a' }],
    ['hoguera', { en: [7, 0, 7], id: 'hoguera' }],
    ['tronco', { en: [8.7, 0, 6.4], largo: 1.6, radio: 0.22, gira: 70 }],
    ['troya_cesto', { en: [4.5, 0, 8], gira: -12, id: 'cesto' }],
    ['mesa_simple', { en: [14.2, 0, 5.2], color: '#a56c3a' }],
    ['libros', { en: [14.0, 0.75, 5.2], n: 3 }],
    ['jarra', { en: [14.6, 0.75, 5.0], tipo: 'anfora', color: '#c96a3c' }],
    ['silla', { en: [14.2, 0, 6.1], gira: 180 }],
    ['hisarlik-camara', { en: [13.4, 0, 7.4], gira: -90, id: 'camara_foto' }],
    ['barril', { en: [8.8, 0, 2.4] }],
    ['barril', { en: [9.6, 0, 1.6], alto: 0.8 }],
    ['fardo', { en: [13.4, 0, 2.2], n: 4, semilla: 2 }],
    ['saco', { en: [6.0, 0, 3.0], tumbado: true }],
    ['caja', { en: [5, 0, 1.8], tam: 0.8 }],
    ['caja', { en: [5.1, 0.8, 1.8], tam: 0.6, gira: 20 }],
    ['estandarte', { en: [16.8, 0, 6], mastil: true, color: '#e23b3b', color2: '#f6f3ea', emblema: 'estrella' }],
    // primer término y alrededores
    ['valla', { en: [-5, 0, 12.6], largo: 6 }],
    ['valla', { en: [7.5, 0, 12.6], largo: 6, gira: 4 }],
    ['hierba', { dispersa: { n: 22, zona: [-20, 4, 20, 16], semilla: 3, libre: [[0, 6, 3], [7, 7, 2.5], [10, 6.5, 1.5], [2, 10, 3.5], [-8, 6, 1.5]], escala: [0.8, 1.6] }, color: '#b8a24a' }],
    ['arbol', { dispersa: { n: 14, zona: [-45, -2, 45, 34], semilla: 8, libre: [[0, 8, 19], [-13, 7, 6], [12, 5, 7]], separa: 6, escala: [0.8, 1.2] }, alto: 4.2, color: '#7d9a4a', tronco: '#6e5a44' }],
    ['mar', { en: [0, -0.3, -190], color: '#2b86d6' }],
  ],
  multitudes: {
    obreros: {
      tipo: 'formacion', en: 'obreros', filas: 6, columnas: 2, separa: [0.9, 1.0], accion: 'marcha', mira: 'izq', variantes: 6, semilla: 5,
      base: { ropa: { color: '#d9c7a0' }, sombrero: 'gorro', variantes: { sombreros: ['gorro', 'boina'], colores: ['#d9c7a0', '#cdb88e', '#e3d3b0'] } },
      estado: { objeto: 'martillo', pose: 'sostener', expresion: 'serio' },
    },
  },
  banco: {
    centro: [0, 0, 0], amplitud: 30,
    figurantes: [[0, 0, 3], [10, 0, 6.5]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 20 },                                    // 1 arranque
      { a: 'tell', plano: 'gran_general', lado: 8, altura: 8 },                          // 1 revela / 16 frontal
      { pos: [0, 2, 14], mira: [0, 2.5, 0], focal: 30 },                                 // la boca de la zanja
      { a: 'cima', plano: 'general', lado: -15, altura: -12 },                           // 4 contrapicado
      { a: 'obreros', plano: 'general', altura: 4 },                                     // 6 obreros con la valla
      { a: 'escombrera', plano: 'general', lado: 10, altura: 16 },                        // 8 / 18 escombrera
      { a: 'figurante2', plano: 'americano', lado: -10 },                                // 11 tienda
      { a: 'hoguera', plano: 'conjunto', lado: -10, altura: 12 },                        // 13 hoguera + cesto
      { pos: [0.4, 5.5, 1.5], mira: [0.3, 3.2, -12], focal: 28 },                        // 17 bajar por la zanja
      { a: 'estatua_aquiles', plano: 'primer', apunta: 0.8 },                           // 18 estatua
    ],
  },
};
