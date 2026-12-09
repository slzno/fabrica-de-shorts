// Plató `rio` (plano 21): el fondo del barranco de noche, con lluvia helada. El río corre a lo largo de Z por el centro
// (x de −4,5 a 4,5; el agua en y = 0,024) entre dos paredes de roca de 22 m (la cara a ±9,5 m en el pie y a ±14,6 arriba).
// Arriba, entre los bordes nevados con pinos, la luna y una franja de tormenta con su rayo.
// El portal del puente del maestro (id `portal`, con la medalla dentro) reposa medio hundido en `agua`: el plano lo trae
// cayendo desde arriba con alFotograma.
import '../piezas/rio-portal.js';
import '../piezas/rio-pared.js';
import '../piezas/rio-tabla.js';
import '../piezas/rio-lluvia.js';
import '../piezas/rio-tormenta.js';
import '../piezas/rio-agua.js';
import '../piezas/rio-hielo.js';

const AGUA = [0, 0, -2];
const ORILLA = [-4.8, 0, 6];

// reposo del portal: medio hundido en el agua, algo torcido
const PORTAL = { en: [0, -0.55, -2], gira: [0, 14, -8] };

const camA = { pos: [-4.8, 0.55, 6], mira: [-1.0, 10, -5], focal: 17 };          // desde la orilla, contrapicado al aire
const camB = { pos: [-2.6, 0.42, 3.6], mira: [0, 1.0, -2], focal: 28 };         // a ras del agua, el portal hundido

export default {
  luz: {
    base: 'noche',
    sol: { az: 160, el: 60, fuerza: 0.95 },
    grado: { exposicion: 1.12, saturacion: 1.2, contraste: 1.08, vineta: 0.22 },
  },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tierra', color: '#7b7aa6', piedras: 140, metros: 3 } },
  fondos: [{ tipo: 'montanas', distancia: 420, alto: 120, base: -8, color: '#3c4590' }],
  marcas: {
    agua: AGUA,
    orilla: ORILLA,
    portalArriba: [-0.4, 6, -1],   // un punto en el aire sobre el agua, para la cámara en contrapicado
  },
  piezas: [
    // ---- el barranco: paredes, río, borde de arriba ----
    ['rio_pared', { en: [0, 0, -38], largo: 118, lado: -1, semilla: 3 }],
    ['rio_pared', { en: [0, 0, -38], largo: 118, lado: 1, semilla: 8, color: '#776fae', color2: '#8f86c4' }],
    ['rio_pared', { en: [0, 0, -86], gira: -90, largo: 50, lado: -1, semilla: 5, cima: 12 }],
    ['rio', { en: [0, 0, -30], gira: 90, largo: 120, ancho: 9, color: '#2a64c6', orilla: '#6f6e9c', velocidad: 0.7 }],
    ['arbol', { tipo: 'pino', color: '#2f6f6a', tronco: '#4a3a3a', dispersa: { n: 14, zona: [-26, -80, -16, 16], semilla: 4, escala: [0.9, 1.5], y: 22, separa: 4 } }],
    ['arbol', { tipo: 'pino', color: '#2f6f6a', tronco: '#4a3a3a', dispersa: { n: 14, zona: [16, -80, 26, 16], semilla: 9, escala: [0.9, 1.5], y: 22, separa: 4 } }],
    ['rio_tormenta', { id: 'tormenta', en: [0, 44, -24], ancho: 54 }],
    ['rio_tormenta', { en: [8, 54, 4], ancho: 34, rayo: false, semilla: 7 }],

    // ---- lo de la historia ----
    ['rio_portal', { id: 'portal', ...PORTAL }],
    ['rio_espuma', { id: 'espuma', en: [0, 0, -2] }],
    ['rio_tabla', { id: 'tabla1', en: [1.9, 0, -0.5], gira: [0, 35, 0], semilla: 1 }],
    ['rio_tabla', { id: 'tabla2', en: [-1.8, 0, -3.8], gira: [0, -20, 0], semilla: 2 }],
    ['rio_tabla', { id: 'tabla3', en: [2.7, 0, -5.6], gira: [0, 72, 0], semilla: 3 }],
    ['rio_tabla', { id: 'tabla4', en: [-1.1, 0, 1.9], gira: [0, -64, 0], semilla: 4 }],
    // témpanos que bajan con el agua y reflejos cerca de la cámara baja
    ['rio_placa', { en: [0.9, 0.03, 2.4], ancho: 1.1, fondo: 0.7, color: '#d8eeff', semilla: 14 }],
    ['rio_placa', { en: [-0.2, 0.03, 0.2], ancho: 0.8, fondo: 0.5, color: '#d8eeff', semilla: 12 }],
    ['rio_placa', { en: [2.6, 0.03, -2.8], ancho: 1.2, fondo: 0.6, color: '#d8eeff', semilla: 13 }],
    ['rio_brillos', { en: [-0.5, 0, -0.2], ancho: 2.2, largo: 3.4, n: 16, semilla: 9 }],
    ['rio_gotas', { en: [-0.5, 0, 0], ancho: 7, largo: 9, n: 70, libre: [[-2.4, 3.6, 1.4]] }],
    ['rio_roca', { en: [-2.3, -0.06, 2.3], tam: 0.5, semilla: 12 }],
    ['rio_roca', { en: [-1.75, -0.1, 1.85], tam: 0.32, semilla: 13 }],

    // ---- el agua: reflejos de la luna, lluvia ----
    ['rio_brillos', { en: [0.6, 0, -26], ancho: 4.5, largo: 44 }],
    ['rio_lluvia', { id: 'lluvia', zona: [-9, -18, 9, 7], alto: 28, libre: [[camA.pos[0], camA.pos[2], 6], [camB.pos[0], camB.pos[2], 2.2]] }],

    // ---- orillas: hielo, rocas mojadas, guijarros, juncos ----
    ['rio_placa', { en: [-4.6, 0.02, 3.5], ancho: 3.2, fondo: 1.4, semilla: 1 }],
    ['rio_placa', { en: [-4.8, 0.02, -6], ancho: 4, fondo: 1.6, semilla: 2 }],
    ['rio_placa', { en: [4.7, 0.02, -1], ancho: 3.6, fondo: 1.5, semilla: 3 }],
    ['rio_placa', { en: [4.6, 0.02, -11], ancho: 4.2, fondo: 1.7, semilla: 4 }],
    ['rio_placa', { en: [-6.8, 0.01, 1], ancho: 2.4, fondo: 1.8, color: '#e2f0ff', semilla: 5 }],
    ['rio_placa', { en: [7.2, 0.01, -5], ancho: 2.6, fondo: 2, color: '#e2f0ff', semilla: 6 }],
    ['rio_placa', { en: [-4.7, 0.02, -16], ancho: 4, fondo: 1.6, semilla: 7 }],
    ['rio_roca', { en: [-5.4, 0, 3.0], tam: 1.3, semilla: 1 }],
    ['rio_roca', { en: [-7.4, 0, -1.5], tam: 1.6, semilla: 2 }],
    ['rio_roca', { en: [-6.2, 0, -9], tam: 1.1, semilla: 3 }],
    ['rio_roca', { en: [6.0, 0, 1.5], tam: 1.4, semilla: 4 }],
    ['rio_roca', { en: [7.6, 0, -7.5], tam: 1.8, semilla: 5 }],
    ['rio_roca', { en: [5.6, 0, -14], tam: 1.2, semilla: 6 }],
    ['rio_roca', { en: [3.3, 0, -8.5], tam: 0.8, semilla: 7 }],
    ['rio_roca', { en: [-3.1, 0, -12], tam: 0.7, semilla: 8 }],
    ['rio_roca', { en: [-8.2, 0, 5.5], tam: 1.0, semilla: 9 }],
    ['roca', { color: '#8486b6', dispersa: { n: 40, zona: [-9, -40, -5, 10], semilla: 2, escala: [0.18, 0.42], gira: true, libre: [[ORILLA[0], ORILLA[2], 0.9]] } }],
    ['roca', { color: '#8486b6', dispersa: { n: 40, zona: [5, -40, 9, 8], semilla: 6, escala: [0.18, 0.42], gira: true } }],
    ['juncos', { en: [-6.6, 0, -4.2], color: '#8fb5a4', semilla: 1 }],
    ['juncos', { en: [6.4, 0, -2.6], color: '#8fb5a4', semilla: 2 }],
    ['juncos', { en: [-5.4, 0, -14], color: '#8fb5a4', semilla: 3 }],
    ['juncos', { en: [6.8, 0, -17], color: '#8fb5a4', semilla: 4 }],
    ['tronco', { en: [-7.4, 0, 2.2], gira: 28, color: '#6e5a58' }],
  ],
  banco: {
    centro: AGUA,
    amplitud: 14,
    figurantes: [[5.2, 0, -7], [6.1, 0, -8.6]],
    camaras: [camA, camB],
    // solo para las fotos del banco: en la cámara A el portal y dos tablas van en el aire (como los pondrá el plano)
    corto: {
      planos: [camA, camB].map((c, i) => ({
        plato: 'banco', de: i, desenfoque: 0, camara: { ...c, empuje: 0 },
        actores: {
          figurante1: { en: [5.2, 0, -7], mira: 'der', pose: 'jarras' },
          figurante2: { en: [6.1, 0, -8.6], mira: 'izq', pose: 'saludar', expresion: 'contento' },
        },
        alFotograma: i ? null : (t, { piezas }) => {
          piezas.portal.position.set(-0.4, 6, -1); piezas.portal.rotation.set(0.55, 0.25, 0.4);
          piezas.espuma.visible = false;
          piezas.tabla2.position.set(-1.6, 14, -4.5); piezas.tabla2.rotation.set(0.6, 0.2, 1.1);
          piezas.tabla3.position.set(2.2, 8.2, -3.4); piezas.tabla3.rotation.set(-0.4, 1.2, -0.7);
        },
      })),
    },
  },
};
