// Plató «interior»: dentro de la pagoda. Pozo de madera de 6,4 × 6,4 m y 14,5 de alto con cuatro pisos de vigas rojas que
// dejan un hueco de 2 × 2 m en el centro; por el hueco cuelga el tronco gigante, con la punta a 0,15 m del suelo.
// Planos 1, 8, 9, 10, 11, 16. Luz interior_calido: farolillos y la luz que entra por la puerta (delante, z = +3,2).
// Ids: 'tronco' (partes.tronco), 'pisos' (partes.viga1..viga4). Funciones en ../piezas/interior-tronco.js.
import '../piezas/interior-tronco.js';

const Y = [3.2, 6.2, 9.2, 12.2];
const farolillos = [];
// bajo las galerías: dos por piso en los pisos 1 a 3 (detrás y a los lados), más uno junto al suelo de cada lado
[[-2.2, -2.3], [2.2, -2.3]].forEach(([x, z], k) => farolillos.push(['interior-farolillo', { en: [x, Y[0] - 0.5, z], alto: 0.75, fuerza: 2.2, alcance: 7 }]));
[[-2.4, 0.4], [2.4, -0.6]].forEach(([x, z]) => farolillos.push(['interior-farolillo', { en: [x, Y[1] - 0.5, z], alto: 0.7, fuerza: 2, alcance: 7 }]));
[[2.4, 0.8], [-2.4, -1.0]].forEach(([x, z]) => farolillos.push(['interior-farolillo', { en: [x, Y[2] - 0.5, z], alto: 0.7, fuerza: 2, alcance: 7 }]));
[[0, -2.4]].forEach(([x, z]) => farolillos.push(['interior-farolillo', { en: [x, Y[3] - 0.5, z], alto: 0.6, fuerza: 1.8, alcance: 6 }]));

export default {
  luz: {
    base: 'interior_calido',
    // la luz principal entra por la puerta (delante, baja): sombra larga del tronco hacia el fondo
    sol: { az: 8, el: 24, color: [1.0, 0.8, 0.55], fuerza: 0.95 },
    grado: { vineta: 0.3, contraste: 1.1 },
  },
  cielo: { nubes: 4 },
  sala: {
    ancho: 6.4, fondo: 6.4, alto: 14.5,
    pared: { tipo: 'enlucido', color: '#f3e6c8' },
    suelo: { tipo: 'tablones', color: '#c48a52' },
    techo: { tipo: 'tablones', color: '#7a4a2e' },
    zocalo: { tipo: 'madera', color: '#a8322a' }, zocaloAlto: 0.5,
    frente: true,
    huecos: [
      { pared: 'frente', x: 0, y: 0, ancho: 1.7, alto: 2.5 },
      { pared: 'fondo', x: 0, y: Y[0] + 1.0, ancho: 1.0, alto: 1.2, arco: true },
      { pared: 'fondo', x: 0, y: Y[1] + 1.0, ancho: 1.0, alto: 1.2, arco: true },
      { pared: 'fondo', x: 0, y: Y[2] + 1.0, ancho: 1.0, alto: 1.2, arco: true },
    ],
  },
  fondos: [{ tipo: 'montanas', distancia: 300, alto: 90, base: -6 }],
  marcas: {
    punta: [0, 0.15, 0],
    chico: [1.1, 0, 0.6],
    senor: [-1.1, 0, 0.6],
    puerta: [0, 0, 3],
    hueco: [0, 0.07, 0],
    gancho: [0, 13.7, 0],
    viga1: [0, 3.2, 0], viga2: [0, 6.2, 0], viga3: [0, 9.2, 0], viga4: [0, 12.2, 0],
  },
  piezas: [
    // el objeto del chiste y su pozo
    ['interior-tronco', { en: [0, 0, 0], id: 'tronco' }],
    ['interior-pisos', { en: [0, 0, 0], id: 'pisos' }],
    // una estera redonda bajo la punta: hace leer el palmo de aire (y la sombra) de un vistazo
    ['alfombra', { en: [0, 0.012, 0], ancho: 1.4, redonda: true, color: '#2f5fb8', borde: '#f2b632' }],
    // ventanas del fondo
    ['ventana', { en: [0, Y[0] + 1.0, -3.325], ancho: 1.0, alto: 1.2, cortinas: null }],
    ['ventana', { en: [0, Y[1] + 1.0, -3.325], ancho: 1.0, alto: 1.2, cortinas: null }],
    ['ventana', { en: [0, Y[2] + 1.0, -3.325], ancho: 1.0, alto: 1.2, cortinas: null }],
    // luz
    ...farolillos,
    ['lampara', { tipo: 'pie', en: [-2.6, 0, 2.4], color: '#d8352a', fuerza: 1.4, alcance: 5 }],
    // paredes del piso bajo: tapices y estandartes (sin turquesa ni morado: son los de chico y senor)
    ['tapiz', { en: [-1.6, 2.75, -3.19], color: '#b3202c', color2: '#f2b632', emblema: 'torre', ancho: 1.3, alto: 2.2 }],
    ['tapiz', { en: [1.6, 2.75, -3.19], color: '#e07b1f', color2: '#fff0c4', emblema: 'sol', ancho: 1.3, alto: 2.2 }],
    ['estandarte', { en: [-3.19, 2.9, -0.4], gira: 90, color: '#2e7d3a', color2: '#f2b632', emblema: 'rombo', ancho: 0.9, alto: 2.0 }],
    ['estandarte', { en: [3.19, 2.9, 0.3], gira: -90, color: '#c0392b', color2: '#f6efe0', emblema: 'estrella', ancho: 0.9, alto: 2.0 }],
    // obra: el taller del chico al fondo y a los lados
    ['barril', { en: [-2.6, 0, -2.6] }],
    ['barril', { en: [-1.9, 0, -2.75], alto: 0.8, radio: 0.32 }],
    ['fardo', { en: [-2.55, 0, -1.6], n: 3, semilla: 2 }],
    ['saco', { en: [-2.7, 0, -0.75] }],
    ['caja', { en: [2.5, 0, -2.55], tam: 0.9 }],
    ['caja', { en: [2.5, 0.9, -2.5], tam: 0.6, gira: 20 }],
    ['caja', { en: [1.7, 0, -2.7], tam: 0.65, gira: -12, tipo: 'carton', color: '#d9b27a' }],
    ['escalera_mano', { en: [0.85, 0, -2.4], alto: 4.2, inclina: 10 }],
    ['tronco', { en: [2.4, 0, -1.3], largo: 1.6, radio: 0.22, gira: 80 }],
    ['tronco', { en: [2.55, 0.42, -1.2], largo: 1.4, radio: 0.2, gira: 95 }],
    ['tocon', { en: [2.5, 0, 1.9], hacha: true }],
    ['cubo', { en: [-2.0, 0, 1.8], agua: '#4a9fe0' }],
    ['banco_madera', { en: [-2.75, 0, 1.0], gira: 90, largo: 1.4 }],
    ['jarra', { en: [-2.75, 0.45, 0.6] }],
    ['jarra', { en: [-2.75, 0.45, 1.3], tipo: 'copa' }],
    ['taburete', { en: [1.9, 0, 2.6] }],
    ['saco', { en: [2.7, 0, 2.7], tumbado: true, color: '#d2b38a' }],
    ['cubo', { en: [0.8, 0, 1.75], color: '#a9703c', agua: null }],
    ['libros', { en: [1.9, 0.45, 2.6], n: 3, semilla: 4 }],
    // en las galerías (se asoman por la barandilla)
    ['barril', { en: [-2.5, Y[0] + 0.12, -2.5], alto: 0.9 }],
    ['fardo', { en: [2.4, Y[0] + 0.12, -2.4], n: 2, semilla: 5 }],
    ['caja', { en: [-2.4, Y[1] + 0.12, -2.3], tam: 0.8 }],
    ['saco', { en: [2.5, Y[1] + 0.12, -2.0] }],
    ['barril', { en: [2.4, Y[2] + 0.12, -2.4], alto: 0.9 }],
    ['estandarte', { en: [0, Y[3] - 0.6, -3.19], color: '#f2b632', color2: '#b3202c', emblema: 'sol', ancho: 1.0, alto: 1.8 }],
  ],
  banco: {
    centro: [0, 0, 0],
    amplitud: 8,
    figurantes: [[-1.1, 0, 0.6], [1.1, 0, 0.6]],
    camaras: [
      // 1 y 16 al empezar: contrapicado a ras de suelo mirando la punta y el palmo de aire
      { pos: [0.3, 0.09, 2.4], mira: [0, 0.3, 0], focal: 28 },
      // 1 al acabar / 16: por el hueco central hacia arriba, el tronco hasta las cadenas
      { pos: [0.5, 0.25, 2.3], mira: [0, 9.5, -1.6], focal: 20 },
      // 8: conjunto desde abajo
      { pos: [0, 0.9, 3.0], mira: [0, 3.2, 0], focal: 20 },
      // 9: detalle del hueco a ras de suelo
      { pos: [0.3, 0.1, 1.7], mira: [0, 0.15, 0], focal: 40 },
      // 10: americano del señor y la punta
      { pos: [0.2, 1.0, 3.0], mira: [-0.55, 0.75, 0.3], focal: 26 },
      // 11: primer del señor (lado 20)
      { a: 'figurante1', plano: 'primer', lado: 20, focal: 50 },
    ],
  },
};
