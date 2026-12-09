// La Troya del mito (planos 2, 3 y 15): murallas de sillares con su puerta, dos torres, templo en la acrópolis,
// casas asomando por encima del lienzo, el caballo de madera a la derecha. Luz: dia (2, 3); noche (15, ardiendo).
import '../piezas/troya-piezas.js';

const PIEDRA = '#dcc59a';
const OLIVO = '#7f9e45';
const FRENTE = -9.18; // cara delantera de la muralla (z = -10 + 1,6/2) + 2 cm

export default {
  luz: { base: 'dia', sol: { az: 55, el: 34 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'hierba', color: '#9cb84a' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 120, base: -8, color: '#8f8fc0', bruma: 0.35, semilla: 4 },
    { tipo: 'colinas', distancia: 240, alto: 40, base: -3, color: '#a7b45a', semilla: 2 },
  ],
  marcas: {
    nino: [-0.5, 0, 4],
    aquiles: [-1.6, 0, -2],
    hector: [1.6, 0, -2],
    caballo: [7, 0, -5],
    puerta: [0, 0, -9],
  },
  piezas: [
    // --- la ciudad ---
    ['muralla', { en: [0, 0, -10], largo: 16, alto: 7, puerta: true, anchoPuerta: 3.4, altoPuerta: 4.4, color: PIEDRA, escudo: '#f2c230', id: 'muralla' }],
    ['puerta', { en: [0, 0, -10], ancho: 3.4, alto: 4.4, color: '#8a5530', id: 'porton' }],
    ['torre', { en: [-9.6, 0, -10], radio: 2.7, alto: 12, color: PIEDRA, tejado: '#c8573a', bandera: '#f2c230', id: 'torre_izq' }],
    ['torre', { en: [9.6, 0, -10], radio: 2.7, alto: 12, color: PIEDRA, tejado: '#c8573a', bandera: '#f2c230', id: 'torre_der' }],
    ['muralla', { en: [-19, 0, -10.6], largo: 15, alto: 6.4, color: PIEDRA, adornos: false }],
    ['muralla', { en: [19, 0, -10.6], largo: 15, alto: 6.4, color: PIEDRA, adornos: false }],
    ['torre', { en: [-27, 0, -11], radio: 2.3, alto: 10, color: PIEDRA, tejado: '#c8573a' }],
    ['torre', { en: [27, 0, -11], radio: 2.3, alto: 10, color: PIEDRA, tejado: '#c8573a' }],
    // estandartes y antorchas en la cara de la muralla
    ['estandarte', { en: [-4.6, 6.3, FRENTE], color: '#7b2fbe', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [4.6, 6.3, FRENTE], color: '#7b2fbe', color2: '#f2c230', emblema: 'sol' }],
    ['antorcha', { en: [-2.5, 3.2, FRENTE] }],
    ['antorcha', { en: [2.5, 3.2, FRENTE] }],
    // tras la muralla: casas y la acrópolis con el templo
    ['casa', { en: [-5.5, 0, -16], pisos: 2, color: '#f4ead2', tejado: '#c8573a', semilla: 2, chimenea: false }],
    ['casa', { en: [5.5, 0, -16.5], pisos: 2, color: '#f0dcc0', tejado: '#d0683a', semilla: 3, chimenea: false }],
    ['casa', { en: [-13, 0, -18], pisos: 2, color: '#f4ead2', tejado: '#b5473a', semilla: 4, chimenea: false }],
    ['casa', { en: [13, 0, -18], pisos: 2, color: '#efe0c4', tejado: '#c8573a', semilla: 5, chimenea: false }],
    ['colina', { en: [0, 0, -32], radio: 16, alto: 7, color: '#b49a62' }],
    ['templo', { en: [0, 6.6, -32], ancho: 10, fondo: 12, alto: 5.5, columnas: 6, color: '#f2ece0', tejado: '#c8573a', id: 'templo' }],
    ['arbol', { en: [-8, 4.5, -30], tipo: 'pino', alto: 6, color: '#3f7a3a', semilla: 3 }],
    ['arbol', { en: [8.5, 4.2, -30], tipo: 'pino', alto: 6, color: '#3f7a3a', semilla: 4 }],
    // al pie de la muralla
    ['armero', { en: [-6.2, 0, -9.1] }],
    ['escala_asalto', { en: [-12.5, 0, -9.2] }],
    ['jarra', { tipo: 'anfora', en: [-3.4, 0, -8.6] }],
    ['jarra', { tipo: 'anfora', en: [-4.0, 0, -8.4], gira: 30 }],
    ['barril', { en: [3.6, 0, -8.5] }],
    ['barril', { en: [4.4, 0, -8.7] }],
    ['fardo', { en: [-14.5, 0, -7.5], semilla: 2 }],
    ['puesto', { en: [-16, 0, -6], genero: 'jarras', color: '#2f9e8f', gira: 20 }],
    ['carro', { en: [-10.5, 0, -3.5], carga: 'sacos', gira: 15 }],
    ['brasero', { en: [-4.6, 0, -4.5] }],
    ['brasero', { en: [4.0, 0, -2.0] }],
    // el caballo de madera
    ['troya_caballo', { en: [7, 0, -5], id: 'caballo' }],
    // campo: camino, olivos, rocas, matas
    ['camino', { en: [0, 0.015, 0], largo: 18, ancho: 3.6, textura: 'adoquin', color: '#d8c49e' }],
    ['roca', { en: [-1.9, 0, 5.6], tam: 0.6, color: '#b0a690', semilla: 8 }],
    ['hierba', { en: [1.5, 0, 5.2], color: '#8fb03c', semilla: 7 }],
    ['flores', { en: [-2.3, 0, 4.6], colores: ['#ffd23f', '#ff8a3d'], semilla: 4 }],
    ['jarra', { tipo: 'anfora', en: [2.0, 0, 3.0], gira: 60 }],
    ['saco', { en: [2.5, 0, 2.6], tumbado: true }],
    ['tronco', { en: [-3.5, 0, 1.2], gira: 25 }],
    ['arbol', { en: [-8.5, 0, 1.5], alto: 4.2, color: OLIVO, tronco: '#7a5a3a', semilla: 2 }],
    ['arbol', { en: [-14, 0, -1], alto: 4.6, color: OLIVO, tronco: '#7a5a3a', semilla: 5 }],
    ['arbol', { en: [14.5, 0, 0], alto: 4.4, color: OLIVO, tronco: '#7a5a3a', semilla: 7 }],
    ['arbol', { en: [18, 0, -5], alto: 4.0, color: OLIVO, tronco: '#7a5a3a', semilla: 9 }],
    ['arbol', { en: [-20, 0, 4], alto: 4.8, color: OLIVO, tronco: '#7a5a3a', semilla: 11 }],
    ['arbol', { en: [21, 0, 5], alto: 4.5, color: OLIVO, tronco: '#7a5a3a', semilla: 13 }],
    ['roca', { en: [-3.4, 0, 6.5], tam: 0.8, color: '#b0a690', semilla: 2 }],
    ['roca', { en: [3.6, 0, 5.5], tam: 1.1, color: '#b0a690', semilla: 4 }],
    ['roca', { en: [11, 0, -2], tam: 1.3, color: '#b0a690', semilla: 6, musgo: true }],
    ['hierba', { en: [-2.4, 0, 6.8], color: '#8fb03c' }],
    ['hierba', { en: [2.2, 0, 7.2], color: '#8fb03c', semilla: 3 }],
    ['hierba', { en: [-5.5, 0, 3], color: '#8fb03c', semilla: 5 }],
    ['flores', { en: [5.5, 0, 3.5], colores: ['#ffd23f', '#ffffff', '#ff8a3d'] }],
    ['flores', { en: [-6.5, 0, 5.5], colores: ['#ffd23f', '#ffffff'], semilla: 2 }],
    ['arbusto', { en: [-11, 0, -7.8], color: '#6f9a3e' }],
    ['arbusto', { en: [12.5, 0, -7.6], color: '#6f9a3e', semilla: 3 }],
  ],
  multitudes: {
    // plano 15: los troyanos huyen de la ciudad en llamas (en los planos 2 y 3: multitudes: [])
    troyanos: { tipo: 'grupo', en: [-3, 0, -5.5], n: 10, zona: [10, 3], semilla: 4,
      base: { cuerpo: 'tunica', ropa: { color: '#f0e2b6' }, variantes: { colores: ['#f0e2b6', '#e88a3a', '#8bc34a', '#f2c230', '#d97bb0', '#ffffff'] } } },
  },
  banco: {
    centro: [0, 0, -4],
    amplitud: 16,
    figurantes: [[-1.6, 0, -2], [1.6, 0, -2]],
    camaras: [
      // p2: primer del niño (marca nino) con la muralla detrás → sube por encima de su cabeza hacia la muralla
      { pos: [-0.5, 1.05, 6.3], mira: [-0.4, 1.9, -10], focal: 32 },
      { pos: [-0.5, 3.4, 7.5], mira: [0, 4.5, -10], focal: 28 },
      // p3: Aquiles en medio contrapicado → barrido al caballo en conjunto
      { a: 'figurante1', plano: 'medio', altura: -12, lado: -15, focal: 40 },
      { a: 'caballo', plano: 'conjunto', lado: 22, altura: 4, apunta: 0.45, focal: 35 },
      // p15: general de la muralla (de noche, ardiendo)
      { pos: [0, 5, 24], mira: [0, 5.5, -10], focal: 28 },
    ],
  },
};
