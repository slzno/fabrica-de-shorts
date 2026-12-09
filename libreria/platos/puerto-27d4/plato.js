// Plató «puerto»: el muelle del pueblo a pleno día. Muelle de tablones a lo largo de X (cubierta en y = 0, borde en
// z = 1,5); el agua del puerto 0,4 m más abajo, para que se vea el canto con sus pilotes. Amarrados al borde, el navío
// alto y afilado del maestro (derecha) y la sopera redonda del chico (izquierda). Enfrente, la otra orilla con el pueblo
// de casas de colores y el faro; al fondo, las montañas. Planos 4–7 y 10 (cámara en +Z mirando a −Z).
import '../piezas/barcos.js';
import '../piezas/puerto-muelle.js';
import '../piezas/puerto-orilla.js';
import '../piezas/puerto-noray.js';
import '../piezas/puerto-rollo.js';
import '../piezas/puerto-ancla.js';
import '../piezas/puerto-faro.js';
import '../piezas/puerto-gaviotas.js';
import reparto from '../reparto.js';

const AGUA = -0.4;             // nivel del agua (los barcos flotan aquí)
const ORILLA = 1.1 + AGUA;     // suelo de la otra orilla (y = 0,7)

const casas = [
  // x, ancho, pisos, color, tejado, semilla
  [-46, 5.5, 2, '#ffe14a', '#c0392b', 1], [-39, 5, 3, '#5fb3e8', '#b5473a', 2], [-32, 6, 2, '#ff7aa8', '#2e5aa8', 3],
  [-25, 5, 2, '#f6efe0', '#c0392b', 4], [-18, 5.5, 3, '#7fd36a', '#b5473a', 5], [-11, 5, 2, '#b58cf0', '#c0392b', 6],
  [-4, 6, 3, '#ffe14a', '#2e5aa8', 7], [3, 5, 2, '#5fd0c8', '#b5473a', 8], [10, 5.5, 3, '#ff6b6b', '#2e5aa8', 9],
  [17, 5, 2, '#f6efe0', '#c0392b', 10], [24, 6, 3, '#5fb3e8', '#b5473a', 11], [31, 5, 2, '#ffe14a', '#c0392b', 12],
  [38, 5.5, 2, '#b58cf0', '#2e5aa8', 13], [45, 5, 3, '#7fd36a', '#c0392b', 14], [-53, 5, 2, '#5fd0c8', '#c0392b', 15],
  [-60, 6, 3, '#ff6b6b', '#2e5aa8', 16], [-67, 5, 2, '#ffe14a', '#b5473a', 17], [52, 5.5, 2, '#ff7aa8', '#b5473a', 18],
];

// Las cámaras de los planos 4, 5, 6, 7 y 10 (y una general de comprobación al final).
const CAMARAS = [
  { pos: [2.2, 0.35, 6.2], mira: [4.6, 5.2, -2.5], focal: 22 },                // 4: contrapicado del maestro y los palos
  { pos: [6.9, 1.4, -0.4], mira: [2.6, 1.15, -1.3], focal: 35 },                // 5: medio de costado, brazo contra el casco
  { pos: [-5.4, 0.95, 6.5], mira: [-6.5, 1.35, 1.0], focal: 30 },              // 6: entero del chico con la sopera detrás
  { pos: [-3.0, 1.55, 6.6], mira: [-3.6, 1.5, 4.0], focal: 60 },               // 7: primer del capitán
  { pos: [16, 6.5, 10], mira: [-7, 0.8, 0.5], focal: 45 },                          // 10: desde detrás del público hacia el chico
  { a: [-1.5, 2.5, 0], alto: 24, lado: 0, altura: 12, focal: 30 },             // general de comprobación
];

// En el banco, el reparto de verdad en sus marcas (no lo usa la historia).
const ACTORES = [
  { maestro: { en: 'maestro', mira: 'izq', pose: 'jarras', expresion: 'orgulloso' } },
  { maestro: { en: 'maestro_casco', mira: 'der', pose: 'empujar', expresion: 'orgulloso' } },
  { chico: { en: 'chico', mira: 'der', pose: 'saludar', expresion: 'contento', objeto: 'martillo' } },
  { capitan: { en: 'capitan', mira: 'izq', pose: 'senalar', expresion: 'risa' }, chico: { en: 'chico', mira: 'der', expresion: 'nervioso' } },
  { chico: { en: 'chico', mira: 'der', expresion: 'triste' }, capitan: { en: 'capitan_10', mira: 'izq', pose: 'senalar', expresion: 'risa' }, maestro: { en: 'maestro', mira: 'izq', pose: 'cruzados', expresion: 'risa' } },
  { chico: { en: 'chico', mira: 'der' }, capitan: { en: 'capitan', mira: 'izq' }, maestro: { en: 'maestro', mira: 'izq', pose: 'jarras' } },
];

export default {
  luz: { base: 'dia', sol: { az: 58, el: 30 } },
  cielo: { nubes: 9 },
  suelo: false,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -6, color: '#7a8fd0', semilla: 4 },
    { tipo: 'colinas', distancia: 260, alto: 40, base: -2, color: '#4fa94a', semilla: 2 },
  ],
  marcas: {
    centro: [0, 0, 3],
    maestro: [3.5, 0, 3],
    chico: [-6, 0, 3.2],
    capitan: [-3.6, 0, 4],
    publico: [8, 0, 6],
    navio: [5, AGUA, -3],
    sopera: [-8, AGUA, -2.5],
    maestro_casco: [2.6, 0, -1.15],     // en el pantalán, pegado al costado del navío (plano 5)
    capitan_10: [-3.4, 0, 2.6],         // el capitán en el plano 10 (en «capitan» tapa al chico desde detrás del público)
    farola: [-1.4, 0, 2.3],
  },
  piezas: [
    // agua, muelle y la otra orilla
    ['mar', { en: [0, AGUA, -140], ancho: 520, fondo: 400, color: '#2b8fe0', velocidad: 0.4 }],
    ['puerto_muelle', { en: [0, 0, 0], desde: -60, hasta: 60, borde: 1.5, fin: 30, agua: -AGUA, pantalan: [1.6, 3.6, -1.5], id: 'muelle' }],
    ['puerto_orilla', { en: [0, AGUA, -26], alto: 1.1 }],
    // los dos barcos de la historia
    ['navio', { en: [5, AGUA, -3], id: 'navio' }],
    ['sopera', { en: [-8, AGUA, -2.5], id: 'sopera' }],
    // otros barcos del puerto, al fondo
    ['barco', { en: [-26, AGUA, -13], largo: 7, color: '#2e8a5a', color2: '#2456c8', calado: 0 }],
    ['barco', { en: [25, AGUA, -15], gira: 180, largo: 6, color: '#3b6fd0', color2: '#d8342c', calado: 0 }],
    // el pueblo de enfrente, el faro y las montañas
    ...casas.map(([x, ancho, pisos, color, tejado, semilla]) => ['casa', { en: [x, ORILLA, -38.5 - (semilla % 3) * 0.8], ancho, pisos, color, tejado, semilla, alto: 2.7 }]),
    ['arbol', { dispersa: { n: 18, zona: [-70, -50, 56, -43], semilla: 7, escala: [0.9, 1.4], y: ORILLA, separa: 5 }, tipo: 'redondo' }],
    ['casa', { dispersa: { n: 9, zona: [-120, -62, -72, -42], semilla: 9, separa: 8, y: ORILLA }, pisos: 2, color: '#ffd9e6', tejado: '#2e5aa8' }],
    ['casa', { dispersa: { n: 7, zona: [56, -62, 110, -42], semilla: 4, separa: 8, y: ORILLA }, pisos: 2, color: '#d9f0ff', tejado: '#c0392b' }],
    ['puerto_faro', { en: [-40, ORILLA, -30], alto: 12 }],
    ['montana', { en: [-70, 0, -200], radio: 55, alto: 70, color: '#6f86c8', semilla: 2 }],
    ['montana', { en: [30, 0, -230], radio: 70, alto: 95, color: '#7d8fc0', semilla: 5 }],
    ['montana', { en: [120, 0, -210], radio: 50, alto: 62, color: '#6a7fbf', semilla: 8 }],
    ['puerto_gaviotas', { en: [2, 11, -8], n: 7, zona: [26, 5, 10], semilla: 4 }],

    // amarres: noráis con sus cabos a los barcos
    ['puerto_noray', { en: [-12.4, 0, 1.8], cabo: [0.8, 0.55, -2.7], caida: 0.25 }],
    ['puerto_noray', { en: [-4.3, 0, 1.8], cabo: [-0.1, 0.55, -2.7], caida: 0.25 }],
    ['puerto_noray', { en: [0.6, 0, 1.8], cabo: [0, 1.7, -3.5], caida: 0.6 }],
    ['puerto_noray', { en: [9.6, 0, 1.8], cabo: [-0.6, 1.7, -4.05], caida: 0.6 }],
    // farolas y banderines entre ellas
    ['farola', { en: [-1.4, 0, 2.3], brazo: 0.9 }],
    ['farola', { en: [13.6, 0, 2.3], gira: 180, brazo: 0.9 }],
    ['banderines', { en: [6.1, 4.05, 2.3], largo: 15, n: 19, caida: 1.1, colores: ['#e23b3b', '#f6c32c', '#3d7fd9', '#4faa3c', '#ffffff'] }],

    // izquierda: la zona de la sopera
    ['barril', { en: [-14.4, 0, 2.5] }], ['barril', { en: [-15.3, 0, 2.8], color: '#9a6535' }], ['barril', { en: [-14.85, 1.0, 2.65], color: '#b77a40' }],
    ['caja', { en: [-16.6, 0, 2.6], tam: 1.0 }], ['caja', { en: [-16.5, 1.0, 2.6], tam: 0.7, gira: 20 }],
    ['fardo', { en: [-10.2, 0, 2.6], n: 3, semilla: 2 }],
    ['caja', { en: [-9.0, 0, 2.2], tam: 0.85, gira: -8 }],
    ['barril', { en: [-8.1, 0, 2.15], alto: 0.9, radio: 0.34, color: '#9a6535' }],
    ['puerto_rollo', { en: [-7.2, 0.01, 2.25] }],
    ['cubo', { en: [-5.0, 0, 2.05], agua: '#4a9fe0' }],
    ['puerto_ancla', { en: [-12.2, 0, 4.6], gira: 15 }],
    ['carro', { en: [-17.5, 0, 6.2], carga: 'barriles', gira: 10 }],
    ['puerto_rollo', { en: [-7.6, 0.01, 6.1], radio: 0.38, color: '#e6cf98' }],
    ['saco', { en: [-11.0, 0, 7.4], tumbado: true }],

    // centro: entre el capitán y el maestro, junto al borde
    ['saco', { en: [-2.3, 0, 2.3], color: '#d6b98a' }], ['saco', { en: [-1.95, 0, 2.85], tumbado: true, gira: 30 }],
    ['banco_madera', { en: [-0.2, 0, 2.6], largo: 1.4, color: '#2f6fd6' }],
    ['puerto_rollo', { en: [0.9, 0.01, 2.35], radio: 0.35 }],

    // derecha: detrás del público
    ['caja', { en: [5.6, 0, 2.3], tam: 1.0 }], ['caja', { en: [6.6, 0, 2.2], tam: 0.8, gira: 12 }], ['caja', { en: [5.75, 1.0, 2.3], tam: 0.7, gira: -10 }],
    ['fardo', { en: [7.8, 0, 2.4], n: 4, semilla: 5, color: '#d9be8f' }],
    ['barril', { en: [11.1, 0, 2.5] }], ['barril', { en: [11.95, 0, 2.85], color: '#9a6535' }],
    ['puerto_ancla', { en: [12.9, 0, 4.6], gira: -15 }],
    ['estandarte', { en: [15.2, 0, 2.2], mastil: true, color: '#2456c8', color2: '#f6c32c', emblema: 'estrella' }],
    ['carro', { en: [17.5, 0, 6.5], carga: 'sacos', gira: -170 }],
    ['caja', { dispersa: { n: 5, zona: [13, 9, 19, 12], semilla: 3, gira: true, separa: 1.3, escala: [0.8, 1.2] } }],
    // primer término de los planos abiertos (plano 10): delante del muelle, lejos de las marcas
    ['barril', { en: [-14.5, 0, 9.5] }],
    ['barril', { en: [-3.2, 0, 8.6] }], ['barril', { en: [-2.4, 0, 9.1], color: '#9a6535' }], ['barril', { en: [-2.8, 1.0, 8.85], color: '#b77a40' }],
    ['caja', { en: [-0.8, 0, 9.4], tam: 0.9, gira: 25 }], ['caja', { en: [-0.9, 0.9, 9.4], tam: 0.6, gira: 5 }],
    ['puerto_rollo', { en: [1.4, 0.01, 8.2] }],
    ['fardo', { en: [-8.6, 0, 8.8], n: 4, semilla: 7 }],
    ['saco', { en: [-6.6, 0, 9.4] }], ['cubo', { en: [-5.6, 0, 9.0], agua: '#4a9fe0' }],
    ['caja', { en: [-11.5, 0, 9.8], tam: 1.0, gira: -15 }],
  ],
  multitudes: {
    publico: {
      tipo: 'grupo', en: [8, 0, 6], n: 14, zona: [4.6, 3.2], separa: 0.75, mira: 'izq', accion: 'quieto', variantes: 8, semilla: 11,
      base: {
        ropa: { color: '#2f6fd6', cinturon: '#3a2a1e' }, sombrero: 'gorra',
        variantes: { sombreros: ['gorra', 'boina', 'gorra', 'boina', null], colores: ['#2f6fd6', '#2fa85a', '#d63a3a', '#8a4fd0', '#ffe14a', '#e0559a', '#8fd13a', '#a3243f'] },
      },
      estado: { expresion: 'contento' },
    },
  },
  banco: {
    centro: [0, 0, 3],
    amplitud: 20,
    figurantes: [[3.5, 0, 3], [-6, 0, 3.2]],
    camaras: CAMARAS,
    corto: {
      reparto: { chico: reparto.chico, maestro: reparto.maestro, capitan: reparto.capitan },
      planos: CAMARAS.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores: ACTORES[i], desenfoque: 0 })),
    },
  },
};
