// Plató «calle»: calle de pueblo de montaña nevada. A la izquierda la casita vieja del Llorón (gris azulada, ventanas
// encendidas, valla de madera vieja); a la derecha la casa grande y nueva del vecino (crema, dos pisos, valla blanca,
// carámbanos en el alero). Planos 3 (dia), 9 (atardecer) y 14 (noche).
import '../piezas/calle-carambanos.js';
import '../piezas/calle-pino.js';
import '../piezas/calle-muneco.js';

const NIEVE = '#eef3ff';

export default {
  luz: { base: 'dia', sol: { az: 58, el: 26 } },
  cielo: { nubes: 6 },
  suelo: NIEVE,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -8, color: '#7f93c9', semilla: 4 },
    { tipo: 'bosque', distancia: 260, alto: 34, base: -3, color: '#3f7f78', semilla: 2 },
    { tipo: 'pueblo', distancia: 140, alto: 22, base: -1, color: '#d9c9b0', luces: true, encendidas: 0.35, semilla: 3 },
  ],
  marcas: {
    lloron: [-3.5, 0, 0.5],
    vecino: [3.5, 0, 0.5],
    inspector: [-2.2, 0, 1.2],
    casa_vecino_frente: [4, 3.4, -2.6],
    casa_lloron_frente: [-4.5, 1.6, -2.1],
  },
  piezas: [
    // las dos casas
    ['casa', { id: 'casa_lloron', en: [-4.5, 0, -4], ancho: 4, fondo: 3.8, alto: 2.6, pisos: 1, color: '#8fa3c4', madera: '#4a3b3f',
      tejado: '#f4f8ff', luces: true, semilla: 2 }],
    ['casa', { id: 'casa_vecino', en: [4, 0, -5], ancho: 6, fondo: 4.4, alto: 2.8, pisos: 2, color: '#fff0c8', madera: '#b5793f',
      tejado: '#f4f8ff', luces: false, semilla: 3 }],
    ['calle_carambanos', { id: 'carambanos', en: [4, 5.12, -2.2], largo: 7.1, n: 22, alto: 0.75 }],
    ['calle_carambanos', { en: [4, 2.62, -2.62], largo: 6.2, n: 14, alto: 0.4, semilla: 4 }],

    // casas del pueblo detrás
    ['casa', { en: [-12.5, 0, -11], ancho: 5, pisos: 2, color: '#e9a15a', tejado: '#f4f8ff', luces: true, semilla: 5, gira: 12 }],
    ['casa', { en: [12.5, 0, -12], ancho: 5, pisos: 1, color: '#d9645a', tejado: '#f4f8ff', luces: true, semilla: 6, gira: -14 }],
    ['casa', { en: [-0.5, 0, -16], ancho: 5, pisos: 2, color: '#c9b6e4', tejado: '#f4f8ff', luces: true, semilla: 8 }],
    ['casa', { en: [19, 0, -18], ancho: 5, pisos: 2, color: '#f2c96a', tejado: '#f4f8ff', luces: true, semilla: 9, gira: -20 }],
    ['casa', { en: [-19, 0, -19], ancho: 5, pisos: 1, color: '#9fc4d6', tejado: '#f4f8ff', luces: true, semilla: 10, gira: 20 }],

    // la calle despejada y los caminos a las puertas
    ['camino', { en: [0, 0.012, 3.4], gira: 90, largo: 60, ancho: 3.2, textura: 'adoquin', color: '#b9c2d8' }],
    ['camino', { en: [-4.5, 0.01, -0.2], largo: 3.6, ancho: 1.2, textura: 'tierra', color: '#c8cfe2' }],
    ['camino', { en: [3.6, 0.01, -0.4], largo: 3.6, ancho: 1.4, textura: 'adoquin', color: '#d8dce8' }],

    // vallas: la vieja de madera del Llorón y la blanca de estacas del vecino
    ['valla', { en: [-7.2, 0, -1.0], largo: 2.4, tipo: 'madera', color: '#7d5a3f' }],
    ['valla', { en: [-2.3, 0, -1.0], largo: 2.4, tipo: 'madera', color: '#7d5a3f', gira: 4 }],
    ['valla', { en: [0.9, 0, -1.1], largo: 3.4, tipo: 'estacas' }],
    ['valla', { en: [6.8, 0, -1.1], largo: 4.0, tipo: 'estacas' }],

    // farolas (la de la izquierda alumbra al Llorón y al inspector de noche)
    ['farola', { en: [-0.9, 0, -0.6], gira: 180, brazo: 1.2, fuerza: 3 }],
    ['farola', { en: [9.2, 0, -0.4], gira: 180, fuerza: 2.4 }],

    // pinos nevados
    ['calle_pino', { en: [0.2, 0, -7.5], alto: 7.5 }],
    ['calle_pino', { en: [-8.6, 0, -4.8], alto: 6 }],
    ['calle_pino', { en: [8.6, 0, -6.2], alto: 6.5 }],
    ['calle_pino', { en: [-9.5, 0, 1.6], alto: 5.5 }],
    ['calle_pino', { en: [10.5, 0, 2.2], alto: 6 }],
    ['calle_pino', { dispersa: { n: 22, zona: [-40, -40, 40, -10], semilla: 11, escala: [0.8, 1.6], separa: 4,
      libre: [[-12.5, -11, 4], [12.5, -12, 4], [-0.5, -16, 4], [19, -18, 4], [-19, -19, 4], [0.2, -7.5, 3]] } }],
    ['montana', { en: [-70, 0, -150], radio: 40, alto: 60, color: '#7d8fc0', semilla: 2 }],
    ['montana', { en: [80, 0, -170], radio: 45, alto: 70, color: '#8694c8', semilla: 5 }],

    // junto a la casita del Llorón: leña, cubo, barril, montones de nieve
    ['tronco', { en: [-6.9, 0, -1.9], largo: 1.6, radio: 0.22 }],
    ['tronco', { en: [-6.9, 0.38, -1.9], largo: 1.4, radio: 0.2, gira: 6 }],
    ['barril', { en: [-2.5, 0, -2.0], alto: 0.9, color: '#8a6a4a' }],
    ['cubo', { en: [-2.0, 0, -1.6], agua: null }],
    ['roca', { en: [-6.2, 0, 0.3], tam: 1.0, color: NIEVE, semilla: 2 }],
    ['roca', { en: [-1.5, 0, 2.2], tam: 0.7, color: NIEVE, semilla: 3 }],

    // junto a la del vecino: buzón, muñeco de nieve, macetas de abeto, montones de nieve
    ['buzon', { en: [2.4, 0, -0.6], color: '#e23b3b', texto: 'CORREO' }],
    ['calle_muneco', { en: [6.2, 0, 0.2], gira: -10 }],
    ['calle_pino', { en: [1.5, 0, -2.6], alto: 1.6 }],
    ['calle_pino', { en: [6.6, 0, -2.6], alto: 1.6 }],
    ['roca', { en: [8.0, 0, 1.0], tam: 1.2, color: NIEVE, semilla: 4 }],
    ['roca', { en: [1.2, 0, 2.0], tam: 0.6, color: NIEVE, semilla: 5 }],

    // primer término
    ['roca', { en: [-4.8, 0, 5.4], tam: 1.3, color: NIEVE, semilla: 6 }],
    ['roca', { en: [4.4, 0, 5.8], tam: 1.1, color: NIEVE, semilla: 7 }],
    ['cartel', { en: [-8.0, 0, 4.6], tipo: 'flecha', texto: 'PLAZA', fondo: '#2456c8', alto: 2.0, gira: 10 }],
  ],
  banco: {
    centro: [0, 0, -2],
    figurantes: [[-3.5, 0, 0.5], [3.5, 0, 0.5]],
    camaras: [
      { a: 'lloron', plano: 'medio', lado: -10, focal: 40 },                               // pl 3: medio del Llorón
      { a: 'vecino', plano: 'medio', lado: 10, focal: 40 },                                // pl 3: ráfaga al vecino
      { pos: [2.6, 0.7, 7.5], mira: [4, 4.2, -3], focal: 24 },                             // pl 9: general bajo de la casa del vecino
      { a: [-2.85, 0, 0.85], plano: 'conjunto', lado: -8, altura: 4, focal: 35 },                   // pl 14: Llorón + inspector
      { pos: [0, 2.2, 12], mira: [0, 3.2, -4], focal: 24 },                                  // general de la calle
    ],
  },
};
