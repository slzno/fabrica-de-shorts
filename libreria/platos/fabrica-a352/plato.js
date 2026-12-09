// fabrica · nave de montaje soviética, 1939 · interior_calido (planos 1-7)
// Sala 26 × 20 × 9 m centrada en el origen (fondo en z = −10). El T-34 en el centro, morro a +X; delante de su placa
// (x 2-7, z 0-4) queda libre para el ingeniero y los generales. La fila de tanques caja al fondo (z = −7).
import '../piezas/tanque.js';
import '../piezas/fabrica-estructura.js';

const W = 26, F = 20, H = 9;
const LADRILLO = { tipo: 'ladrillo', color: '#9c4a34' };

export default {
  luz: { base: 'interior_calido', sol: { az: 55, el: 48 }, grado: { saturacion: 1.12, contraste: 1.1, vineta: 0.3 } },
  sala: {
    ancho: W, fondo: F, alto: H,
    pared: LADRILLO, suelo: { tipo: 'hormigon', color: '#8d877c' }, techo: '#3a2f2c',
    zocalo: '#4b4f5c', zocaloAlto: 1.0,
    huecos: [
      { pared: 'fondo', x: -9, y: 4.6, ancho: 3.2, alto: 3.4 },
      { pared: 'fondo', x: -3, y: 4.6, ancho: 3.2, alto: 3.4 },
      { pared: 'fondo', x: 3, y: 4.6, ancho: 3.2, alto: 3.4 },
      { pared: 'fondo', x: 9, y: 4.6, ancho: 3.2, alto: 3.4 },
      { pared: 'der', x: 4, y: 0, ancho: 4.4, alto: 5 },        // la entrada (por ella llegan los generales)
      { pared: 'izq', x: -3, y: 4.6, ancho: 3.2, alto: 3.4 },
      { pared: 'izq', x: 4, y: 4.6, ancho: 3.2, alto: 3.4 },
    ],
  },
  fondos: [{ tipo: 'ciudad', distancia: 120, alto: 30, base: -2, color: '#6d6a78', bruma: 0.4 }],
  marcas: {
    t34: [0, 0, 0],
    ingeniero: [3.6, 0, 1.6],
    martillo: [3.4, 0, 1.2],
    general1: [5.6, 0, 2.6],
    general2: [4.2, 0, 2.4],
    entrada: [12, 0, 4],
    cajas: [0, 0, -7],
    cajafuerte: [3.9, 0, -5.3],
  },
  piezas: [
    // los protagonistas
    ['tanque', { frente: 'inclinado', id: 't34', en: [0, 0, 0] }],
    ['tanque', { frente: 'derecho', color: '#7b8794', insignia: null, id: 'caja1', en: [-7.6, 0, -7] }],
    ['tanque', { frente: 'derecho', color: '#6f7a58', insignia: null, id: 'caja2', en: [0, 0, -7] }],
    ['tanque', { frente: 'derecho', color: '#858c94', insignia: null, id: 'caja3', en: [7.8, 0, -7] }],
    ['caja_fuerte', { id: 'cajafuerte', en: [3.9, 0, -5.3], color: '#55617a', oro: false }],

    // estructura: pilares, cerchas, ventanales
    ['fabrica_pilar', { fila: { desde: [-11, 0, -3.8], hasta: [11, 0, -3.8], n: 4 }, alto: H }],
    ['fabrica_pilar', { en: [-11, 0, 5.5], alto: H }],
    ['fabrica_pilar', { en: [-4.5, 0, 7.5], alto: H }],
    ['fabrica_cercha', { fila: { desde: [0, H - 1.6, -6], hasta: [0, H - 1.6, 6], n: 4 }, largo: W - 0.2 }],
    ['ventana', { fila: { desde: [-9, 4.6, -10], hasta: [9, 4.6, -10], n: 4 }, ancho: 3.2, alto: 3.4, marco: '#2f333d', alfeizar: false }],
    ['ventana', { en: [-12.95, 4.6, 3], gira: 90, ancho: 3.2, alto: 3.4, marco: '#2f333d', alfeizar: false }],
    ['ventana', { en: [-12.95, 4.6, -4], gira: 90, ancho: 3.2, alto: 3.4, marco: '#2f333d', alfeizar: false }],

    // luz: lámparas colgadas de las cerchas (charcos cálidos)
    ['lampara', { tipo: 'techo', en: [-1, H - 1.6, -2], alto: 2.6, color: '#2f7d5b', fuerza: 2.4, alcance: 11 }],
    ['lampara', { tipo: 'techo', en: [4.5, H - 1.6, 2], alto: 2.8, color: '#2f7d5b', fuerza: 2.4, alcance: 10 }],
    ['lampara', { tipo: 'techo', en: [-8, H - 1.6, 2], alto: 2.6, color: '#2f7d5b', fuerza: 2.0, alcance: 10 }],
    ['lampara', { tipo: 'techo', en: [-6, H - 1.6, -6], alto: 2.2, color: '#2f7d5b', fuerza: 2.0, alcance: 10 }],
    ['lampara', { tipo: 'techo', en: [5, H - 1.6, -6], alto: 2.2, color: '#2f7d5b', fuerza: 2.0, alcance: 10 }],
    ['lampara', { tipo: 'techo', en: [10, H - 1.6, 6], alto: 2.6, color: '#2f7d5b', fuerza: 1.8, alcance: 9 }],
    ['brasero', { en: [-9.5, 0, 0.8] }],
    ['fabrica_gancho', { en: [-3.5, H - 1.6, 3.5], alto: 3.2, id: 'gancho' }],
    ['fabrica_gancho', { en: [8.5, H - 1.6, -2], alto: 2.4 }],

    // pared del fondo: estandartes rojos con estrella y el rótulo de la fábrica
    ['estandarte', { en: [-6, 8.2, -9.97], ancho: 1.8, alto: 4.2, color: '#c8201e', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [6, 8.2, -9.97], ancho: 1.8, alto: 4.2, color: '#c8201e', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [12.97, 8.2, -5], gira: -90, ancho: 1.6, alto: 3.8, color: '#c8201e', color2: '#f2c230', emblema: 'estrella' }],
    ['cartel', { tipo: 'pared', texto: 'ЗАВОД № 183', en: [0, 3.6, -9.95], ancho: 5, altoCartel: 0.8, fondo: '#b3261e', colorTexto: '#f6d65a' }],
    ['reloj_pared', { en: [-12.98, 3.2, -6.5], gira: 90, radio: 0.45, hora: 7.0 }],

    // taller a la izquierda: mesas, yunque, banco de herramientas
    ['fabrica_mesa_planos', { en: [-6.2, 0, 3.4], gira: 8 }],
    ['fabrica_mesa_planos', { en: [9.6, 0, 1.0], gira: -80, semilla: 2 }],
    ['taburete', { en: [-5.4, 0, 4.4] }],
    ['yunque', { en: [-8.6, 0, 3.0] }],
    ['mesa', { en: [-11.6, 0, -1.2], gira: 90, largo: 3, color: '#6e4a2c' }],
    ['estante', { en: [-12.98, 1.5, -1.2], gira: 90, ancho: 2.4, lleno: true }],
    ['escalera_mano', { en: [-7.6, 0, -4.9], alto: 2.6, gira: 0 }],

    // cajas, barriles y sacos (los obreros entre ellos)
    ['caja', { en: [-10.6, 0, 6.8], tam: 1.0 }],
    ['caja', { en: [-10.4, 1.0, 6.8], tam: 0.8, gira: 15 }],
    ['caja', { en: [-9.4, 0, 7.4], tam: 0.9, gira: -10 }],
    ['caja', { en: [11.2, 0, 7.6], tam: [1.4, 0.9, 1.0] }],
    ['caja', { en: [11.5, 0.9, 7.6], tam: 0.7, gira: 20 }],
    ['caja', { en: [-3.6, 0, -4.6], tam: 0.7, gira: 30 }],
    ['caja', { en: [11.8, 0, -8.4], tam: 1.1 }],
    ['barril', { en: [-12, 0, 2.6], color: '#4a6a3a', aros: '#2a2c33' }],
    ['barril', { en: [-12.1, 0, 3.5], color: '#a23a2a', aros: '#2a2c33' }],
    ['barril', { en: [10.4, 0, 6.4], color: '#4a6a3a', aros: '#2a2c33' }],
    ['barril', { en: [-11.6, 0, -8.6], color: '#4a6a3a', aros: '#2a2c33' }],
    ['fardo', { en: [-2.3, 0, -5.0], n: 3 }],
    ['cubo', { en: [-4.8, 0, 2.2], agua: null }],

    // primer término (lo que pasa cerca de la cámara)
    ['caja', { en: [-2.6, 0, 6.6], tam: 0.8, gira: 12 }],
    ['barril', { en: [7.6, 0, 6.8], color: '#a23a2a', aros: '#2a2c33' }],
    ['caja', { en: [6.2, 0, 8.6], tam: [1.2, 0.8, 0.9], gira: -15 }],
    ['fardo', { en: [4.0, 0, 8.9], n: 4, semilla: 3 }],
    ['barril', { en: [8.8, 0, 8.4], color: '#4a6a3a', aros: '#2a2c33' }],
    ['carro', { en: [-1.0, 0, 8.2], gira: 180, carga: 'barriles', color: '#6e4a2c' }],
    // charco de aceite bajo el T-34 y rayas amarillas en el suelo
    ['charco', { en: [-1.2, 0.01, 0.4], ancho: 3, fondo: 1.6, color: '#1e1c24', borde: '#5a554c' }],
    ['camino', { en: [0, 0.012, -3.0], gira: 90, largo: 26, ancho: 0.18, color: '#e0b628', textura: 'hormigon' }],
  ],
  multitudes: {
    obreros: {
      tipo: 'grupo', en: [-8.2, 0, 5.2], n: 10, zona: [6, 3.6], accion: 'quieto', variantes: 5, semilla: 7,
      base: { ropa: { color: '#3d7fd9', patron: 'peto' }, sombrero: 'gorra', variantes: { colores: ['#3d7fd9', '#3570c4', '#4a8ae0'], sombreros: ['gorra', 'boina'] } },
      estado: { objeto: 'martillo', pose: 'sostener', expresion: 'serio' },
    },
  },
  banco: {
    centro: [3, 0, 1],
    figurantes: [[3.6, 0, 1.6], [5.6, 0, 2.6]],
    camaras: [
      // 1 · detalle rasante a la placa inclinada
      { pos: [6.2, 0.9, 2.2], mira: [2.2, 1.15, 0.2], focal: 30 },
      // 2 · picado desde el techo, entre las lámparas
      { pos: [7.5, 8.0, 9.0], mira: [-3, 0, 0.5], focal: 22 },
      // 3 · travelling por la fila de cajas, pilares en primer término
      { pos: [-8.5, 1.4, -1.6], mira: [-1, 1.7, -7], focal: 26 },
      // 4-6 · a la altura de la gente junto a la placa
      { a: [4.4, 1.0, 2.0], plano: 'conjunto', lado: 25, altura: 4, focal: 30 },
      // 7 · la placa vista de costado: se lee el ángulo
      { pos: [2.3, 1.2, 6.0], mira: [2.2, 1.0, 1.4], focal: 35 },
    ],
  },
};
