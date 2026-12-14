// Plató «estacion»: la estación nueva del pueblo el día de la inauguración, a pleno sol.
// La vía del maestro a lo largo de Z en x = 0; andén de madera a la derecha (x 1,6..5) con la caseta, el público y el alcalde.
// La placa dorada va atornillada al riel derecho (x = +0,62) en z = +3, mirando a +X (al andén).
import '../piezas/via.js';
import '../piezas/tren.js';

export default {
  luz: { base: 'dia', sol: { az: 30, el: 70, color: [1, 0.78, 0.5], fuerza: 1.35 }, grado: { saturacion: 1.22, contraste: 1.1, exposicion: 1.05 } },
  cielo: { nubes: 5 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 110, base: -8 },
    { tipo: 'colinas', distancia: 170, alto: 30, base: -3 },
    { tipo: 'pueblo', distancia: 60, alto: 14, base: 0 },
  ],
  marcas: {
    maestro: [-1.6, 0, 3],
    alcalde: [2.6, 0.5, 1],
    placa: [0.62, 0.3, 3],
    tren_para: [0, 0, -3],
    tren: [0, 0, -8],
    anden: [3.6, 0.5, -3.6],
  },
  piezas: [
    // la vía y el tren
    ['via', { id: 'via_maestro', en: [0, 0, -10], largo: 40, doblable: true, color: '#e6ecf5', placa: 13 }],
    ['tren', { id: 'tren', en: [0, 0, -8] }],

    // el andén y la caseta
    ['tarima', { id: 'anden', en: [3.3, 0, -8], gira: -90, ancho: 30, fondo: 3.4, alto: 0.5, color: '#b98a55', faldon: '#2f5fb0' }],
    ['casa', { id: 'caseta', en: [8.2, 0, -9], gira: -90, pisos: 2, semilla: 4, color: '#f6e2b8', tejado: '#2f8f6a' }],
    ['cartel', { id: 'rotulo', en: [5.85, 3.3, -9], gira: -90, tipo: 'pared', texto: 'ESTACIÓN', ancho: 3.6, altoCartel: 0.8, fondo: '#2f5fb0', colorTexto: '#fff6a8' }],
    ['casa', { en: [8.6, 0, -17], gira: -90, pisos: 1, semilla: 7, color: '#e9f0f6', tejado: '#bf4a38' }],
    ['reloj_pared', { id: 'reloj', en: [5.85, 4.6, -9], gira: -90, radio: 0.45, hora: 12.0 }],

    // la fiesta: pancarta alta cruzando la vía, banderines
    ['pancarta', { id: 'pancarta', en: [0.6, 0, -15], ancho: 9.5, alto: 7, texto: '¡INAUGURACIÓN!', fondo: '#fff3d1', colorTexto: '#c0392b' }],
    ['banderines', { en: [0.6, 5.6, -4], largo: 12, n: 24, caida: 0.6 }],
    ['banderines', { en: [0.6, 5.4, 1.5], largo: 12, n: 24, caida: 0.7 }],
    ['banderines', { en: [5.2, 4.2, -8], gira: 90, largo: 22, n: 36, caida: 0.8 }],

    // en el andén
    ['farola', { en: [4.7, 0.5, -1], gira: 180, luz: false }],
    ['farola', { en: [4.7, 0.5, -12], gira: 180, luz: false }],
    ['farola', { en: [4.7, 0.5, 5], gira: 180, luz: false }],
    ['maceta', { en: [4.3, 0.5, 4.6], color: '#e2457a', semilla: 2 }],
    ['maceta', { en: [2.2, 0.5, -10.5], semilla: 3 }],
    ['maceta', { en: [4.5, 0.5, -7], color: '#e2457a', semilla: 5 }],
    ['banco_calle', { en: [4.6, 0.5, 2.5], gira: -90 }],
    ['banco_calle', { en: [4.6, 0.5, -14.5], gira: -90 }],
    ['barril', { en: [4.4, 0.5, -17], alto: 0.9 }],
    ['caja', { en: [3.6, 0.5, -18], gira: 20 }],
    ['caja', { en: [3.7, 1.3, -18], tam: 0.6, gira: 40 }],
    ['cartel', { en: [2.1, 0.5, -20], tipo: 'poste', texto: 'ANDÉN 1', ancho: 1.3, altoCartel: 0.45, alto: 2.4, fondo: '#2f5fb0', colorTexto: '#ffffff' }],

    // lado izquierdo de la vía (lado del maestro)
    ['valla', { en: [-3.6, 0, -6], gira: 90, largo: 4, tipo: 'estacas' }],
    ['valla', { en: [-3.6, 0, -11], gira: 90, largo: 4, tipo: 'estacas' }],
    ['valla', { en: [-3.6, 0, -16], gira: 90, largo: 4, tipo: 'estacas' }],
    ['farola', { en: [-2.6, 0, -9], luz: false }],
    ['casa', { en: [-10, 0, -14], gira: 60, pisos: 2, semilla: 3, color: '#f3d6d0', tejado: '#3d7fd9' }],
    ['casa', { en: [-9, 0, -24], gira: 30, pisos: 1, semilla: 9, color: '#fbeec8', tejado: '#a8443a' }],
    ['arbol', { en: [-7, 0, -5], alto: 5.5, semilla: 4 }],
    ['arbol', { en: [-6.5, 0, -20], alto: 6.5, semilla: 7 }],
    ['arbol', { en: [11, 0, -2], alto: 6, semilla: 2 }],
    ['arbol', { dispersa: { n: 10, zona: [-30, -50, 30, -26], semilla: 8, libre: [[0, -38, 3]], escala: [0.9, 1.4] } }],
    ['saco', { en: [-2.8, 0, -2.5] }],
    ['carro', { en: [-6, 0, 0.5], gira: 70, carga: 'barriles' }],

    // primer término
    ['maceta', { en: [-3.2, 0, 5.5], color: '#f6c32c', semilla: 6 }],
    ['cubo', { en: [-2.4, 0, 6.2], agua: null, color: '#c0392b' }],
  ],
  multitudes: {
    anden: {
      tipo: 'formacion', en: [3.6, 0.5, -3.6], filas: 7, columnas: 3, separa: [0.9, 0.85],
      accion: 'vitorea', mira: 'mezcla', variantes: 8, semilla: 6, tresbolillo: true,
      base: { ropa: { color: '#3d7fd9' }, variantes: { colores: ['#3d7fd9', '#4faa3c', '#c0392b', '#8e44c9', '#e2457a', '#2f8f6a', '#f6eedb', '#5b6c88'], sombreros: [null, 'boina', 'gorra', 'sombrero', 'cinta'] } },
      estado: { expresion: 'risa' },
    },
  },
  banco: {
    centro: [1, 0, -6],
    amplitud: 18,
    figurantes: [[-1.6, 0, 3], [2.6, 0.5, 1]],
    camaras: [
      // plano 15: general de la inauguración desde la vía, ráfaga baja con la placa en primer término
      { pos: [-0.3, 1.6, 9], mira: [1.2, 2.4, -12], focal: 24 },
      // plano 9: detalle de la placa de oro (que se lea)
      { pos: [2.4, 0.75, 3.5], mira: [0.62, 0.25, 3], focal: 45 },
      // plano 17: el tren de frente desde abajo
      { pos: [0, 0.7, -0.3], mira: [0, 2.0, -6], focal: 24 },
      // plano 18: la placa con el morro del tren detrás
      { pos: [2.4, 1.25, 5.6], mira: [0.4, 0.6, 0.5], focal: 32 },
      // plano 9: el maestro junto a su vía
      { a: 'figurante1', plano: 'entero', lado: 20, altura: 4, focal: 35 },
    ],
  },
};
