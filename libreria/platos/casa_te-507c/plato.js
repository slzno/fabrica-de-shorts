// Plató «casa_te» (plano 17): una casa de té de noche-tarde, cálida. Mesa baja de madera con la pila de cinco tazas
// (`id: 'tazas'`) y el chico a su derecha sujetándola (pose `ofrecer`, mira 'izq'). Detrás: celosías de papel que brillan,
// un rollo pintado (cuadro), una balda con jarras y una lámpara de pie. Nada turquesa: el turquesa es del chico.
import '../piezas/casa_te-tazas.js';
import '../piezas/casa_te-shoji.js';
import '../piezas/casa_te-tetera.js';
import '../piezas/casa_te-bloque.js';

const MESA = [0.05, 0, -0.45];   // centro de la mesa baja
const ALTO_MESA = 0.32;
const Z = -2.5;                  // cara interior de la pared del fondo
const MADERA = '#4a2a1a';
// cámaras del plano 17 (las prueba el banco)
const CAMARAS = [
  { pos: [0.6, 0.95, 2.5], mira: [0.38, 0.85, -0.35], focal: 45 },          // primer de la pila con el chico al lado
  { pos: [-0.4, 1.2, 3.2], mira: [0.2, 1.05, -0.8], focal: 34, desenfoque: 0 },   // más abierto, para ver el sitio
];

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 58, el: 34 },                       // la luz principal entra de arriba a la derecha: sombra larga de la pila a la izquierda
    grado: { saturacion: 1.12, contraste: 1.1, vineta: 0.24 },
  },
  sala: {
    ancho: 6.4, fondo: 5, alto: 3.1,
    pared: '#c9563a', pared_izq: '#b84a32', pared_der: '#b84a32',
    suelo: { tipo: 'paja', color: '#d9c27a' },
    techo: '#5a3420',
    zocalo: MADERA, zocaloAlto: 0.22,
  },
  marcas: {
    tazas: [MESA[0] + 0.05, ALTO_MESA, MESA[2]],   // base de la pila, sobre el tablero
    chico: [0.62, 0, 0.12],                        // a la derecha y un poco delante de la mesa: con `ofrecer` y mira 'izq' su mano cae sobre la pila
    mesa: MESA,
    centro: [0.2, 0, -0.6],
  },
  piezas: [
    // --- la mesa y la pila (lo que cuenta)
    ['mesa_simple', { en: MESA, redonda: true, ancho: 1.15, fondo: 1.15, alto: ALTO_MESA, color: '#9a5a2e', id: 'mesa' }],
    ['casa_te-tazas', { en: [MESA[0] + 0.05, ALTO_MESA, MESA[2]], id: 'tazas' }],
    ['casa_te-tetera', { en: [MESA[0] - 0.36, ALTO_MESA, MESA[2] + 0.12], gira: -20 }],
    ['jarra', { en: [MESA[0] - 0.3, ALTO_MESA, MESA[2] - 0.3], tipo: 'copa', color: '#e0452f' }],
    ['vela', { en: [MESA[0] - 0.05, ALTO_MESA, MESA[2] - 0.42], fuerza: 0.9, alcance: 3 }],
    // cojines del suelo alrededor de la mesa
    ['alfombra', { en: [MESA[0], 0.012, MESA[2]], redonda: true, ancho: 2.4, largo: 2.4, color: '#7a2a3a' }],
    ['casa_te-bloque', { en: [MESA[0] - 0.95, 0.015, MESA[2] + 0.1], tam: [0.6, 0.12, 0.6], color: '#d8402f', gira: 12 }],
    ['casa_te-bloque', { en: [MESA[0] + 0.15, 0.015, MESA[2] - 1.0], tam: [0.6, 0.12, 0.6], color: '#f2a12c', gira: -8 }],

    // --- pared del fondo: celosías, rollo pintado, balda, lámpara
    ['casa_te-shoji', { en: [-2.55, 0, Z], ancho: 0.95, alto: 2.3 }],
    ['casa_te-shoji', { en: [-1.6, 0, Z], ancho: 0.95, alto: 2.3 }],
    ['casa_te-shoji', { en: [1.55, 0, Z], ancho: 0.95, alto: 2.3 }],
    ['casa_te-shoji', { en: [2.5, 0, Z], ancho: 0.95, alto: 2.3 }],
    // pilares y viga de madera oscura que enmarcan el centro
    ['casa_te-bloque', { en: [-1.1, 0, Z + 0.06], tam: [0.14, 3.1, 0.12], color: MADERA, edificio: true }],
    ['casa_te-bloque', { en: [1.05, 0, Z + 0.06], tam: [0.14, 3.1, 0.12], color: MADERA, edificio: true }],
    ['casa_te-bloque', { en: [0, 2.32, Z + 0.06], tam: [6.4, 0.14, 0.12], color: MADERA, edificio: true }],
    // el hueco central (tokonoma): tarima, rollo, balda y flores
    ['casa_te-bloque', { en: [0, 0, Z + 0.4], tam: [2.0, 0.18, 0.8], color: '#6e3a22', edificio: true }],
    ['cuadro', { en: [-0.42, 1.55, Z + 0.01], ancho: 0.55, alto: 1.05, tipo: 'paisaje', marco: '#2a1a12', semilla: 3, id: 'cuadro' }],
    ['estante', { en: [0.55, 1.45, Z + 0.01], ancho: 0.8, lleno: false, color: MADERA }],
    ['jarra', { en: [0.35, 1.47, Z + 0.13], tipo: 'jarra', color: '#f2c230' }],
    ['jarra', { en: [0.62, 1.47, Z + 0.13], tipo: 'jarra', color: '#e0452f' }],
    ['jarra', { en: [0.82, 1.47, Z + 0.13], tipo: 'copa', color: '#f6efe0' }],
    ['jarron', { en: [0.45, 0.18, Z + 0.4], alto: 0.55, color: '#2f56c8', franja: '#f6efe0', flores: true }],
    ['roca', { en: [-0.35, 0.18, Z + 0.45], tam: 0.32, color: '#8a8698', musgo: true, semilla: 4 }],
    ['vela', { en: [-0.75, 0.18, Z + 0.4], fuerza: 0.7, alcance: 2.5 }],
    ['lampara', { en: [-0.85, 0, -1.55], tipo: 'pie', color: '#e0452f', colorLuz: '#ffc77a', fuerza: 2.0, alcance: 5, id: 'lampara' }],
    ['lampara', { en: [-0.75, 3.1, -1.3], tipo: 'techo', alto: 0.6, color: '#f2a12c', fuerza: 1.0, alcance: 4 }],
    ['maceta', { en: [1.4, 0, -1.9], alto: 1.2, tiesto: '#2a1a12', color: '#4faa3c', semilla: 2 }],
    ['banderines', { en: [-3.0, 2.75, Z + 0.15], largo: 6.0, n: 13, caida: 0.25, colores: ['#e0452f', '#f2c230', '#f6efe0', '#e0452f', '#f07aa0'] }],

    // --- laterales: armario bajo con teteras, estantería y cortina
    ['caja', { en: [-2.6, 0, -1.4], tam: [0.9, 0.8, 0.5], tipo: 'madera', color: '#8a4a2a' }],
    ['casa_te-tetera', { en: [-2.7, 0.8, -1.4] }],
    ['jarra', { en: [-2.4, 0.8, -1.35], tipo: 'jarra', color: '#f6efe0' }],
    ['estanteria', { en: [2.7, 0, -1.2], gira: -90, ancho: 1.2, alto: 1.9, color: MADERA, semilla: 3 }],
    ['cortina', { en: [-3.18, 0, 0.4], gira: 90, ancho: 1.6, alto: 2.6, color: '#e0452f', abierta: true }],

    // --- primer término (delante de la cámara, desenfocado)
    ['casa_te-bloque', { en: [-0.75, 0.015, 1.15], tam: [0.6, 0.12, 0.6], color: '#f2c230', gira: 25 }],
    ['jarra', { en: [-0.62, 0.135, 1.1], tipo: 'jarra', color: '#3b3550' }],
    ['maceta', { en: [1.35, 0, 0.9], alto: 0.8, tiesto: '#c9683f', tipo: 'hojas', semilla: 5 }],
  ],
  banco: {
    centro: [0.3, 0, -0.45],
    amplitud: 4,
    figurantes: [[0.62, 0, 0.12], [-1.6, 0, -1.2]],
    camaras: CAMARAS,
    corto: {
      reparto: {
        chico: { cuerpo: 'tubo', altura: 1.35, ancho: 0.8, ropa: { color: '#1fc9c0', patron: 'peto', color2: '#f6efe0' }, sombrero: 'cinta', pelo: 'pincho', colorPelo: '#1a1a1a' },
      },
      planos: CAMARAS.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: c.desenfoque,
        actores: { chico: { en: [0.62, 0, 0.12], mira: 'izq', pose: 'ofrecer', expresion: 'pensativo' } },
      })),
    },
  },
};
