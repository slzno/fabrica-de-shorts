 v1 (python herramientas/libreria.py ver troya-f0f6)
// campo (de troya-f0f6): el ejército del imperio acampado delante de la ciudad, al atardecer. // troya — la llanura de la Ilíada, delante de Troya. Luz `dia` (planos 1, 7, 8, 9) y `atardecer` (11, 12, 15, 16, 18).
// Troya (muralla + torres) al fondo en z ≈ −30; campamento griego a la izquierda; carro a la derecha; rocas en primer término.
// Marcas libres de piezas: bronce, risas, tropa (12 marines), carro, roca (la roca con id `roca`, a la que sube Bronce), meta.

const MARCAS = {
  bronce: [0, 0, 0],
  risas: [-3.4, 0, 1.6],
  tropa: [0, 0, -6],
  carro: [3.6, 0, -2.6],
  roca: [2.5, 0, 2],
  meta: [0, 0, -14],
};

// claros donde no puede caer nada disperso: [x, z, radio]
const LIBRE = [
  [0, 0, 2.2], [-3.4, 1.6, 1.8], [0, -6, 3.4], [3.6, -2.6, 2.6], [2.5, 2, 1.6], [0, -14, 2.5],
  [0, -10, 2.5], [0, -20, 3], [0, 6, 4], // el camino hacia la puerta y la cámara
];

const PIEDRA = '#d8ccb4';

export default {
  luz: 'atardecer',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'tierra', color: '#d9c38c' } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 140, base: -8, color: '#8d9bc4' },
    { tipo: 'colinas', distancia: 300, alto: 46, base: -3, color: '#9db05a', semilla: 4 },
    { tipo: 'colinas', distancia: 160, alto: 18, base: -2, color: '#b8b65e', semilla: 9 },
  ],
  marcas: MARCAS,
  piezas: [
    // --- Troya, al fondo ---
    ['muralla', { en: [0, 0, -30], largo: 22, alto: 9, grosor: 2, color: PIEDRA, puerta: true, anchoPuerta: 4, altoPuerta: 5.5, escudo: '#2456c8', id: 'troya' }],
    ['puerta', { en: [0, 0, -29.1], ancho: 4, alto: 5.5, color: '#8a5a33' }],
    ['muralla', { en: [-19.5, 0, -32], largo: 14, alto: 8, grosor: 2, color: PIEDRA, gira: 12, escudo: '#2456c8' }],
    ['muralla', { en: [19.5, 0, -32], largo: 14, alto: 8, grosor: 2, color: PIEDRA, gira: -12, escudo: '#2456c8' }],
    ['torre', { en: [-11.5, 0, -30], radio: 2.8, alto: 14, color: PIEDRA, conTejado: false, bandera: '#2456c8' }],
    ['torre', { en: [11.5, 0, -30], radio: 2.8, alto: 14, color: PIEDRA, conTejado: false, bandera: '#2456c8' }],
    ['torre', { en: [-27, 0, -34], radio: 2.4, alto: 12, color: PIEDRA, cuadrada: true, conTejado: false }],
    ['torre', { en: [27, 0, -34], radio: 2.4, alto: 12, color: PIEDRA, cuadrada: true, conTejado: false }],
    ['templo', { en: [-4, 6, -40], ancho: 8, fondo: 9, alto: 4.5, color: '#efe8da', tejado: '#c8573a' }],
    ['torre', { en: [6, 0, -38], radio: 3, alto: 19, color: '#e6dcc6', conTejado: false, ventanas: 3 }],
    ['estandarte', { en: [-3.4, 8.6, -28.9], ancho: 1.2, alto: 2.6, color: '#2456c8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.4, 8.6, -28.9], ancho: 1.2, alto: 2.6, color: '#2456c8', color2: '#f2c230', emblema: 'sol' }],

    // --- el campamento griego, a la izquierda ---
    ['tienda', { en: [-11, 0, -9], radio: 2, alto: 3.6, color: '#f3e8cf', color2: '#c0392b' }],
    ['tienda', { en: [-15.5, 0, -13], radio: 2.2, alto: 3.8, color: '#f3e8cf', color2: '#1f8a70' }],
    ['tienda', { en: [-9, 0, -15], radio: 1.8, alto: 3.3, color: '#f3e8cf', color2: '#c0392b' }],
    ['tienda', { en: [-17, 0, -5], radio: 1.9, alto: 3.4, color: '#f3e8cf', color2: '#7b2d8e' }],
    ['tienda', { en: [12, 0, -14], radio: 1.8, alto: 3.3, color: '#f3e8cf', color2: '#1f8a70' }],
    ['hoguera', { en: [-11.5, 0.01, -4.5], fuerza: 3, alcance: 11 }],
    ['armero', { en: [-7.2, 0, -8], gira: 20, color2: '#c0392b', color3: '#1f8a70' }],
    ['armero', { en: [8.5, 0, -8.5], gira: -25, color2: '#c0392b', color3: '#1f8a70' }],
    ['estandarte', { en: [-6.5, 4, -11], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [6.8, 4, -4.5], mastil: true, color: '#1f8a70', color2: '#f6eedb', emblema: 'leon' }],
    ['barril', { en: [-8.6, 0, -5.6] }],
    ['barril', { en: [-9.4, 0, -6.2], alto: 0.9 }],
    ['caja', { en: [-13.5, 0, -7.5], tam: 0.9 }],

    // --- el carro (id `carro`, en su marca) ---
    ['carro', { en: [3.6, 0, -2.6], color: '#b0703a', id: 'carro' }],

    // --- ruinas y columnas clásicas en la llanura ---
    ['columna', { en: [7.5, 0, -18], alto: 4.5, rota: true }],
    ['columna', { en: [-6, 0, -21], alto: 4.5 }],
    ['columna', { en: [-4.2, 0, -21.5], alto: 4.5, rota: true }],

    // --- la roca de Bronce y las rocas de primer término ---
    ['roca', { en: [2.5, 0, 2], tam: 1.4, color: '#a89c94', semilla: 3, id: 'roca' }],
    ['roca', { en: [4.4, 0, 3.4], tam: 0.8, color: '#a89c94', semilla: 6 }],
    ['roca', { en: [-5.6, 0, 3.2], tam: 1.1, color: '#a89c94', semilla: 2 }],
    ['roca', { en: [-1.6, 0, 4.6], tam: 0.5, color: '#a89c94', semilla: 8 }],
    ['roca', { dispersa: { n: 14, zona: [-26, -26, 26, 8], semilla: 7, libre: LIBRE, separa: 4, escala: [0.6, 2.2], gira: true }, color: '#a89c94' }],

    // --- primer término (delante de la cámara) y el camino hacia la puerta ---
    ['camino', { en: [0, 0.01, -11], largo: 40, ancho: 3.4, textura: 'tierra', color: '#b8955a' }],
    ['roca', { en: [-2.6, 0, 7], tam: 0.9, color: '#a89c94', semilla: 4 }],
    ['roca', { en: [-3.4, 0, 7.6], tam: 0.5, color: '#a89c94', semilla: 9 }],
    ['roca', { en: [3.6, 0, 6.4], tam: 0.7, color: '#a89c94', semilla: 12 }],
    ['hierba', { en: [-1.8, 0.01, 6.2], ancho: 0.9, color: '#8fb03c', semilla: 3 }],
    ['hierba', { en: [5.9, 0.01, 2.8], ancho: 0.8, color: '#8fb03c', semilla: 5 }],
    ['hierba', { en: [1.2, 0.01, 8.4], ancho: 1, color: '#8fb03c', semilla: 7 }],
    ['hierba', { en: [-4.4, 0.01, 5], ancho: 0.8, color: '#8fb03c', semilla: 9 }],
    ['arbusto', { en: [5.2, 0, 5], alto: 0.9, color: '#8aa33e', semilla: 2 }],
    ['columna', { en: [-5.2, 0, 6.5], alto: 2.2, rota: true }],
    ['roca', { en: [-4.6, 0, 11], tam: 1.3, color: '#a89c94', semilla: 14 }],
    ['roca', { en: [5.2, 0, 12], tam: 1.1, color: '#a89c94', semilla: 15 }],
    ['hierba', { en: [-3.2, 0.01, 12.5], ancho: 1, color: '#8fb03c', semilla: 11 }],
    ['hierba', { en: [3.8, 0.01, 10.5], ancho: 0.9, color: '#8fb03c', semilla: 13 }],
    // --- olivos, matorral y hierba rala ---
    ['arbol', { en: [9.5, 0, -1], alto: 4.6, color: '#7f9a3c', tronco: '#6e4a2c', semilla: 3 }],
    ['arbol', { en: [-7, 0, 1.5], alto: 4.2, color: '#7f9a3c', tronco: '#6e4a2c', semilla: 5 }],
    ['arbol', { dispersa: { n: 10, zona: [-40, -28, 40, -12], semilla: 11, libre: [[0, -20, 6], [0, -14, 3]], separa: 6, escala: [0.8, 1.3] }, color: '#7f9a3c', tronco: '#6e4a2c' }],
    ['arbusto', { dispersa: { n: 12, zona: [-24, -20, 24, 6], semilla: 4, libre: LIBRE, separa: 3, escala: [0.6, 1.1] }, color: '#8aa33e' }],
    ['hierba', { dispersa: { n: 40, zona: [-18, -22, 18, 7], semilla: 2, libre: LIBRE, separa: 1.2, escala: [0.7, 1.4], y: 0.01 }, color: '#8fb03c' }],
  ],
  multitudes: {
    ejercito: {
      tipo: 'formacion', en: 'tropa', filas: 5, columnas: 8, separa: [1.1, 1.2], accion: 'quieto', variantes: 5, semilla: 5,
      base: {
        ropa: { color: '#6b3fa0', patron: 'escamas' }, sombrero: 'casco',
        variantes: { sombreros: ['casco', 'yelmo'], colores: ['#6b3fa0', '#7d4bb5', '#5c3590'] },
      },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'aburrido' },
    },
  },
  banco: {
    centro: [0, 0, -4],
    amplitud: 16,
    figurantes: [[0, 0, 0], [-3.4, 0, 1.6]],
    camaras: [
      // p1 / p14: general contrapicado de Bronce con Troya detrás
      { a: 'figurante1', plano: 'general', altura: -8, apunta: 0.5, focal: 30 },
      // p7: gran general desde el cielo sobre la formación
      { a: 'tropa', plano: 'gran_general', altura: 32, focal: 28 },
      // p8: entero de Bronce con el carro al lado
      { a: 'figurante1', plano: 'entero', lado: 18, focal: 35 },
      // p11: medio de Risas con Bronce detrás
      { a: 'figurante2', plano: 'medio', lado: -15, focal: 50 },
      // p18: Bronce sobre la roca, contrapicado con Troya
      { a: 'roca', plano: 'general', altura: -10, apunta: 0.6, focal: 28 },
    ],
  },
};
