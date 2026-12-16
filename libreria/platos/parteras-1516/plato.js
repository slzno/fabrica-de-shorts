 v1 (python herramientas/libreria.py ver parteras-1516)
// AJUSTADO para ni-quejido: el pabellón de los enfermos (camas en fila), con la pizarra de la cifra, ratas y gato (ocultos en reposo).
import '../piezas/bichos.js';
// La sala de las parteras (planos 3, 9 y 14): cálida, amarilla, con flores y sol por la ventana de la derecha.
// Contrasta con la sala fría de los doctores. Sala 10 × 7 × 3,6; camas contra la pared del fondo; puerta a la izquierda.
const CAMAS_X = [-3.6, -1.2, 1.2, 3.6];
const CAMA_Z = -2.45;                       // centro de la cama (2 m de largo hacia cámara, cabecero en la pared)
const COLCHAS = ['#e8543f', '#f29a2e', '#3fa86b', '#4a6fd8'];

const MARCAS = {
  cama1: [CAMAS_X[0], 0, -3.0],
  cama2: [CAMAS_X[1], 0, -3.0],
  cama3: [CAMAS_X[2], 0, -3.0],
  cama4: [CAMAS_X[3], 0, -3.0],
  partera1: [-2.4, 0, -1.55],               // entre las camas 1 y 2
  partera2: [0, 0, -1.55],                  // entre las camas 2 y 3
  puerta: [-4.45, 0, 1.8],                  // el joven asomando por la puerta de la izquierda
  contadedos: [-0.9, 0, 0.6],               // el enfermero, delante de la alfombra
  director: [1.3, 0, 0.9],                  // el director, a la derecha
  nino: [-1.2, 0, -1.35],                   // el paciente favorito, junto al banco
  pizarra: [0, 1.9, -3.45],                 // centro de la pizarra de la pared del fondo
  pizarra2: [2.6, 1.3, 0.2],                // centro de la pizarra de pie (1 DE CADA 40)
  rata: [-1.05, 0.55, -2.3],                // sobre la cama 2, junto a la mano de quien duerme
  gato: [-0.3, 0, -1.2],
};

const CAMARAS = [
  { a: [0, 0.2, -1.2], plano: 'general', apunta: 0.25, altura: 10, focal: 24 },          // p3: general alto
  { a: [-2.4, 0.9, -2.2], plano: 'conjunto', lado: 15, altura: 6, focal: 35 },           // p3/p9: parteras y madres
  { a: 'joven', plano: 'medio', lado: 20, focal: 45 },                                    // p3/p9: el joven en la puerta
  { pos: [-1.95, 1.35, -0.1], mira: [-2.55, 0.95, -1.5], focal: 50 },                    // p14: manos de la partera (en la historia, anclaDe(partera,'manoDer'))
];

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 105, el: 26 },               // sol de mañana por la ventana de la derecha: charco en el suelo
    grado: { saturacion: 1.12, contraste: 1.08, vineta: 0.25 },
  },
  sala: {
    ancho: 10, fondo: 7, alto: 3.6,
    pared: { tipo: 'enlucido', color: '#ffd76a' },
    pared_fondo: { tipo: 'enlucido', color: '#ffdf80' },
    suelo: { tipo: 'tablones', color: '#c98a4b' },
    techo: { tipo: 'tablones', color: '#8a5230' },
    zocalo: '#b5562f', zocaloAlto: 0.85,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: -2.4, y: 1.25, ancho: 1.1, alto: 1.5, arco: true },
      { pared: 'fondo', x: 2.4, y: 1.25, ancho: 1.1, alto: 1.5, arco: true },
      { pared: 'der', x: -0.4, y: 0.9, ancho: 1.7, alto: 1.9 },
      { pared: 'izq', x: 1.8, y: 0, ancho: 1.0, alto: 2.1 },
    ],
  },
  suelo: { textura: 'hierba', y: -0.05 },
  fondos: [
    { tipo: 'pueblo', distancia: 60, alto: 12, base: -1 },
    { tipo: 'colinas', distancia: 160, alto: 30, base: -3 },
  ],
  marcas: MARCAS,
  piezas: [
    // las cuatro camas con colchas de colores (cabecero contra la pared del fondo)
    ...CAMAS_X.map((x, i) => ['cama', { en: [x, 0, CAMA_Z], gira: -90, color: COLCHAS[i], madera: '#8a5230', almohadas: 1, id: 'cama' + (i + 1) }]),

    // ventanas con cortinas rojas abiertas
    ['ventana', { en: [-2.4, 1.25, -3.5], ancho: 1.1, alto: 1.5, marco: '#fff3d6' }],
    ['ventana', { en: [2.4, 1.25, -3.5], ancho: 1.1, alto: 1.5, marco: '#fff3d6' }],
    ['ventana', { en: [5, 0.9, -0.4], gira: -90, ancho: 1.7, alto: 1.9, marco: '#fff3d6' }],
    ['cortina', { en: [-2.4, 0.95, -3.48], ancho: 1.9, alto: 2.25, color: '#c8282e', abierta: true }],
    ['cortina', { en: [2.4, 0.95, -3.48], ancho: 1.9, alto: 2.25, color: '#c8282e', abierta: true }],
    ['cortina', { en: [4.98, 0, -0.4], gira: -90, ancho: 2.6, alto: 3.1, color: '#c8282e', abierta: true }],

    // flores: mesitas entre las camas con jarrones
    ['taburete', { en: [-2.4, 0, -3.1], color: '#8a5230' }],
    ['jarron', { en: [-2.4, 0.45, -3.1], alto: 0.45, color: '#3d7fd9', franja: '#f6c32c' }],
    ['taburete', { en: [0, 0, -3.1], color: '#8a5230' }],
    ['jarron', { en: [0, 0.45, -3.1], alto: 0.45, color: '#f6c32c', franja: '#c8282e' }],
    ['taburete', { en: [2.4, 0, -3.1], color: '#8a5230' }],
    ['jarron', { en: [2.4, 0.45, -3.1], alto: 0.45, color: '#2fa866', franja: '#fff3d6' }],
    ['jarron', { en: [4.4, 0, 1.3], alto: 0.7, color: '#3d7fd9', franja: '#f6c32c' }],
    ['jarron', { en: [-4.4, 0, -1.6], alto: 0.6, color: '#e2732f', franja: '#fff3d6' }],

    // pared del fondo: reloj, guirnalda y estante
    ['pizarra', { pie: false, en: [0, 1.35, -3.49], ancho: 1.7, alto: 1.1, texto: '1 DE CADA 8', id: 'pizarra_antes' }],
    ['pizarra', { pie: true, en: [2.6, 0, 0.2], ancho: 1.6, alto: 1.0, texto: '1 DE CADA 40', id: 'pizarra_despues' }],
    ['pab_rata', { en: [-1.05, 0.55, -2.3], gira: 20, id: 'rata1' }],
    ['pab_rata', { en: [1.35, 0.55, -2.0], gira: 160, id: 'rata2' }],
    ['pab_gato', { en: [-0.3, 0, -1.2], id: 'gato' }],
    ['estante', { en: [4.99, 1.55, -2.5], gira: -90, ancho: 1.3, semilla: 3 }],
    ['cuadro', { en: [-4.99, 1.8, -1.6], gira: 90, ancho: 0.9, alto: 0.7, tipo: 'paisaje', semilla: 4 }],

    // la puerta de la izquierda, entreabierta
    ['puerta_interior', { en: [-5, 0, 1.8], gira: 90, color: '#9a5f33', marco: '#efe6d2', abierta: -70 }],

    // mesa de las parteras: palangana de agua limpia, jarra, paños
    ['mesa_simple', { en: [-4.35, 0, -0.1], gira: 90, ancho: 1.3, fondo: 0.7, mantel: '#fff3d6' }],
    ['cubo', { en: [-4.35, 0.75, -0.35], alto: 0.22, escala: [1.5, 1, 1.5], color: '#d8a24a', agua: '#7fd4f0' }],
    ['jarra', { en: [-4.35, 0.75, 0.25] }],
    ['candelabro', { en: [-4.3, 0.75, 0.42], palmatoria: true, luz: false }],

    // calor: brasero y lámparas
    ['brasero', { en: [3.7, 0, 1.4], fuerza: 1.8, alcance: 6 }],
    ['lampara', { tipo: 'pie', en: [-4.4, 0, -3.05], color: '#c9962f' }],
    ['candelabro', { en: [4.45, 0, -3.05], fuerza: 0.9 }],

    // suelo y primer término
    ['alfombra', { en: [0.2, 0.01, 0.3], ancho: 2.6, largo: 2.6, color: '#d8572a', borde: '#f6c32c', motivo: '#8a2f1a' }],
    ['silla', { en: [2.4, 0, -1.3], color: '#8a5230', cojin: '#f6c32c' }],
    ['banco_madera', { en: [-1.2, 0, -0.95], largo: 1.3, color: '#a9703c' }],
    ['cofre', { en: [3.6, 0, -1.0], color: '#9a6535', ancho: 0.8, alto: 0.5 }],
    ['saco', { en: [4.4, 0, 0.3], alto: 0.6, color: '#e9dcc0' }],
    ['cubo', { en: [1.6, 0, 1.6], color: '#b98a55', agua: '#7fd4f0' }],
    ['maceta', { en: [-3.9, 0, 2.7], alto: 1.0, semilla: 2 }],
    ['maceta', { en: [4.3, 0, 2.6], alto: 1.2, semilla: 6 }],
    ['libros', { en: [3.6, 0.5, -1.0], n: 3 }],
  ],
  montar(pl) {   // ocultos en reposo: los saca el plano que los usa (alFotograma: piezas.x.visible = true)
    for (const id of ['pizarra_despues', 'rata1', 'rata2', 'gato']) pl.piezas[id].visible = false;
  },
  banco: {
    centro: [0, 0, -1.5],
    amplitud: 10,
    figurantes: [MARCAS.partera1, MARCAS.puerta],
    camaras: CAMARAS,
    corto: {
      reparto: {
        partera1: { cuerpo: 'tunica', ropa: { color: '#ff7eb6', patron: 'delantal' }, sombrero: 'bonete' },
        partera2: { cuerpo: 'tunica', ropa: { color: '#ff7eb6', patron: 'delantal' }, sombrero: 'bonete', pelo: 'rizado' },
        joven: { cuerpo: 'tubo', ropa: { color: '#19c2b0', patron: 'botones' }, pelo: 'tupe', colorPelo: '#6b3f1f' },
        madreA: { cuerpo: 'tunica', ropa: { color: '#f3efe6' }, pelo: 'largo' },
        madreB: { cuerpo: 'tunica', ropa: { color: '#cfe3ff' }, pelo: 'coleta' },
        madreC: { cuerpo: 'tunica', ropa: { color: '#ffe0e8' }, pelo: 'rizado' },
        madreD: { cuerpo: 'tunica', ropa: { color: '#e8ffd9' }, pelo: 'corto' },
      },
      planos: CAMARAS.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: c.plano === 'general' ? 0 : undefined,
        actores: {
          partera1: { en: 'partera1', mira: 'izq', pose: 'ofrecer', expresion: 'contento' },
          partera2: { en: 'partera2', mira: 'der', pose: 'abajo', expresion: 'contento' },
          joven: { en: 'puerta', mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'pensativo' },
          madreA: { en: 'cama1', mira: 'der', expresion: 'risa' },
          madreB: { en: 'cama2', mira: 'izq', expresion: 'contento' },
          madreC: { en: 'cama3', mira: 'der', expresion: 'contento' },
          madreD: { en: 'cama4', mira: 'izq', expresion: 'risa' },
        },
      })),
    },
  },
};
