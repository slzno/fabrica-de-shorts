// Plató «salon»: el salón del señor del pueblo (planos 2 y 3). Luz interior_calido.
// Sala de 10 × 12 m (paredes en x = ±5, fondo en z = −6, frente en z = +6), trono dorado sobre una tarima al fondo, tapiz
// con la torre detrás, alfombra roja hasta el frente, columnas rojas y el portón abierto en la pared izquierda (z = +3),
// por donde se ve el pueblo. El fondo va en arena, rojo y oro: nada morado (el señor viste de morado).
const ROJO = '#c8322e';
const ORO = '#f2c230';

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 285, el: 22, fuerza: 1.6 },          // sol de tarde que entra por el portón: charco de luz en el suelo
    grado: { vineta: 0.24 },
  },
  cielo: { nubes: 7 },
  suelo: { textura: 'hierba', y: -0.05 },          // el exterior que se ve por el portón
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -8 },
    { tipo: 'colinas', distancia: 220, alto: 40, base: -3 },
  ],
  sala: {
    ancho: 10, fondo: 12, alto: 6, frente: true, sombra: true,
    pared: { tipo: 'sillares', color: '#e6cf9f' },
    suelo: { tipo: 'baldosa', color: '#c99f6c' },
    techo: { tipo: 'tablones', color: '#7a4526' },
    zocalo: { tipo: 'madera', color: '#7a3b22' }, zocaloAlto: 1.0,
    huecos: [{ pared: 'izq', x: 3, y: 0, ancho: 2.6, alto: 3.6, arco: true }],
  },
  marcas: {
    trono: [0, 0.71, -3.95],     // de pie en el peldaño bajo del trono (tarima 0,5 + peldaño 0,21), entero y delante del respaldo
    maestro: [-1, 0, 1.5],
    chico: [1, 0, 1.5],
    puerta: [-4.7, 0, 3],        // el umbral del portón abierto (pared izquierda)
  },
  piezas: [
    // --- el fondo: tarima, trono, tapiz y estandartes
    ['tarima', { en: [0, 0, -4.6], ancho: 6.4, fondo: 2.8, alto: 0.5, color: '#9a6535', faldon: ROJO }],
    ['trono', { en: [0, 0.5, -4.85], id: 'trono_dorado', color: '#b3202c', oro: ORO }],
    ['tapiz', { en: [0, 5.5, -5.98], ancho: 2.6, alto: 3.4, color: '#b3202c', color2: ORO, emblema: 'torre', id: 'tapiz' }],
    ['estandarte', { en: [-2.7, 5.4, -5.98], ancho: 1.1, alto: 2.6, color: '#2456c8', color2: ORO, emblema: 'torre' }],
    ['estandarte', { en: [2.7, 5.4, -5.98], ancho: 1.1, alto: 2.6, color: '#2456c8', color2: ORO, emblema: 'torre' }],
    ['candelabro', { en: [-1.9, 0.5, -4.4], fuerza: 1.4, alcance: 4.5 }],
    ['candelabro', { en: [1.9, 0.5, -4.4], fuerza: 1.4, alcance: 4.5 }],
    ['cofre', { en: [-2.6, 0.5, -5.4], gira: 20, tesoro: true, abierto: 35 }],
    ['jarron', { en: [2.7, 0.5, -5.5], color: '#2a8f6f', flores: true }],
    ['brasero', { en: [-2.4, 0, -2.6], fuerza: 1.8, alcance: 6 }],
    ['brasero', { en: [2.4, 0, -2.6], fuerza: 1.8, alcance: 6 }],

    // --- la nave: alfombra y columnas rojas
    ['alfombra', { en: [0, 0.012, 1.4], ancho: 2.4, largo: 9, color: '#c0392b', borde: ORO, motivo: '#7b1a2c', id: 'alfombra' }],
    ['columna', { en: [-3.3, 0, -3.4], alto: 6, radio: 0.32, color: ROJO }],
    ['columna', { en: [-3.3, 0, -0.9], alto: 6, radio: 0.32, color: ROJO }],
    ['columna', { en: [-3.3, 0, 5.0], alto: 6, radio: 0.32, color: ROJO }],
    ['columna', { fila: { desde: [3.3, 0, -3.4], hasta: [3.3, 0, 4.6], n: 3 }, alto: 6, radio: 0.32, color: ROJO }],

    // --- pared izquierda: el portón abierto y antorchas
    ['puerta', { en: [-5.12, 0, 3], gira: 90, ancho: 2.6, alto: 3.6, abierta: 72, id: 'porton' }],
    ['antorcha', { en: [-4.99, 2.4, -2.2], gira: 90, fuerza: 2.2, alcance: 7 }],
    ['antorcha', { en: [-4.99, 2.4, 0.6], gira: 90, fuerza: 2, alcance: 6 }],
    ['tapiz', { en: [-4.99, 5.4, -0.8], gira: 90, ancho: 1.3, alto: 2.3, color: '#2456c8', color2: ORO, emblema: 'sol' }],
    ['armero', { en: [-4.75, 0, -4.4], gira: 90 }],
    ['barril', { en: [-4.4, 0, 5.2] }],
    ['barril', { en: [-3.7, 0, 5.5], alto: 0.8, radio: 0.32 }],

    // --- pared derecha: vidrieras, mesa de banquete, antorchas
    ['vidriera', { en: [4.99, 1.4, -2.4], gira: -90, semilla: 2 }],
    ['vidriera', { en: [4.99, 1.4, 2.4], gira: -90, semilla: 5 }],
    ['antorcha', { en: [4.99, 2.4, 0], gira: -90, fuerza: 2, alcance: 6 }],
    ['antorcha', { en: [4.99, 2.4, 4.6], gira: -90, luz: false }],
    ['mesa', { en: [4.15, 0, 0.2], gira: 90, largo: 3.4, mantel: ORO }],
    ['jarra', { en: [4.15, 0.78, -0.9], tipo: 'copa' }],
    ['jarra', { en: [4.05, 0.78, 0.3], tipo: 'jarra' }],
    ['jarra', { en: [4.25, 0.78, 1.3], tipo: 'copa' }],
    ['banco_madera', { en: [3.4, 0, 0.2], gira: 90, largo: 3 }],
    ['estatua', { en: [4.2, 0, -4.9], alto: 2.6, color: '#d8d2c8' }],

    // --- pared del frente (la ve la cámara de detrás del trono): portón cerrado, estandartes, antorchas
    ['puerta', { en: [0, 0, 5.99], gira: 180, ancho: 3, alto: 4 }],
    ['estandarte', { en: [-2.6, 5.2, 5.99], gira: 180, color: '#c0392b', color2: ORO, emblema: 'torre' }],
    ['estandarte', { en: [2.6, 5.2, 5.99], gira: 180, color: '#c0392b', color2: ORO, emblema: 'torre' }],
    ['antorcha', { en: [-1.9, 2.6, 5.99], gira: 180, fuerza: 1.8, alcance: 6 }],
    ['antorcha', { en: [1.9, 2.6, 5.99], gira: 180, luz: false }],
    ['armero', { en: [3.9, 0, 5.75], gira: 180 }],

    // --- fuera, por el portón: el pueblo
    ['casa', { en: [-13, 0, 7], gira: 90, semilla: 3, tejado: '#bf4a38' }],
    ['casa', { en: [-14, 0, -1], gira: 90, semilla: 7, pisos: 2, tejado: '#d0703a' }],
    ['arbol', { en: [-8.5, 0, 5.5], alto: 5, semilla: 2 }],
    ['arbol', { en: [-9.5, 0, 0.5], alto: 6, semilla: 4 }],
    ['arbusto', { en: [-6.6, 0, 1.6], flores: '#ffd23f' }],
    ['camino', { en: [-11, 0.01, 3], gira: 90, largo: 12, ancho: 2.4, textura: 'tierra' }],
  ],
  banco: {
    centro: [0, 0, -1],
    duracion: 4,
    camaras: [
      // plano 2: medio del señor de frente (y la ráfaga a primer)
      { a: 'figurante1', alto: 3.8, apunta: 0.9, lado: 0, focal: 40 },
      { a: 'figurante1', plano: 'primer', lado: 0, focal: 50 },
      // plano 3: los tres desde detrás del trono, con el portón abierto a la derecha del cuadro
      { pos: [1.5, 2.7, -5.6], mira: [-2.6, 1.0, 1.5], focal: 21 },
      // conjunto de frente: el señor al fondo, los dos constructores y el portón
      { pos: [1.2, 2.2, 5.2], mira: [-0.6, 1.3, -2], focal: 22 },
    ],
    corto: {
      reparto: {
        figurante1: { cuerpo: 'tunica', ropa: { color: '#7b2d8e', color2: '#f2c230', patron: 'banda' }, sombrero: 'corona', barba: 'larga', colorBarba: '#e6dfd2' },
        figurante2: { ropa: { color: '#8a5a33', patron: 'delantal', color2: '#d9c7a6' }, barba: 'corta', ancho: 1.25, altura: 1.85 },
        figurante3: { ropa: { color: '#1fb5a8' }, pelo: 'pincho', altura: 1.45 },
      },
      planos: [0, 1, 2, 3].map((i) => ({
        plato: 'banco', de: i, desenfoque: 0,
        camara: { ...[
          { a: 'figurante1', alto: 3.8, apunta: 0.9, lado: 0, focal: 40 },
          { a: 'figurante1', plano: 'primer', lado: 0, focal: 50 },
          { pos: [1.5, 2.7, -5.6], mira: [-2.6, 1.0, 1.5], focal: 21 },
          { pos: [1.2, 2.2, 5.2], mira: [-0.6, 1.3, -2], focal: 22 },
        ][i], empuje: 0 },
        actores: {
          figurante1: { en: [0, 0.71, -3.95], pose: i === 3 || i === 2 ? 'senalar' : 'alto', mira: 'izq', expresion: 'orgulloso' },
          figurante2: { en: [-1, 0, 1.5], pose: 'cruzados', expresion: 'orgulloso', mira: 'der' },
          figurante3: { en: [1, 0, 1.5], pose: 'abajo', expresion: 'nervioso', mira: 'izq' },
        },
      })),
    },
  },
};
