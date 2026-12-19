 v1 (python herramientas/libreria.py ver cocina-1516)
// Plató «cocina» (plano 15): mesa de cocina con tabla de cortar, pollo crudo, lechuga y cuchillo. Sin personajes.
// Mira a +Z. Pared del fondo de azulejos azules en z = −1,8; la mesa en el centro (tablero a 0,75; tabla a 0,78).
import { Pieza, tex } from '../motor/src/motor.js';
import '../piezas/cocina-pollo.js';
import '../piezas/cocina-cuchillo.js';
import '../piezas/cocina-lechuga.js';
import '../piezas/cocina-estufa.js';

const Y = 0.782; // cara de arriba de la tabla de cortar

const tablaCortar = () => {
  const p = new Pieza('tabla_cortar');
  p.caja({ tam: [1.12, 0.03, 0.56], textura: tex.madera({ color: '#e7bd7c', semilla: 3 }) });
  p.cilindro({ radio: 0.025, alto: 0.031, en: [-0.5, 0, -0.22], color: '#5a3a22', tinta: false }); // agujero de colgar
  return p.fin();
};

const encimera = (largo) => () => {
  const p = new Pieza('encimera');
  p.caja({ tam: [largo, 0.86, 0.6], textura: tex.tablones({ color: '#2fa37a', semilla: 2 }) });
  p.caja({ tam: [largo + 0.04, 0.04, 0.64], en: [0, 0.86, 0], textura: tex.marmol({ color: '#f1ece2' }) });
  for (let i = 0; i < Math.round(largo / 0.5); i++) {
    const x = -largo / 2 + 0.25 + i * 0.5;
    p.caja({ tam: [0.44, 0.72, 0.01], en: [x, 0.07, 0.3], color: '#3dbb8c', funde: true });
    p.caja({ tam: [0.1, 0.02, 0.03], en: [x, 0.7, 0.315], color: '#d9b45a' });
  }
  return p.fin();
};

const ristra = () => { // ristra de ajos colgada
  const p = new Pieza('ristra');
  p.tubo({ puntos: [[0, 0, 0], [0, -0.5, 0]], radio: 0.008, color: '#c9a25a' });
  for (let i = 0; i < 7; i++) p.esfera({ radio: 0.045, achata: 0.9, en: [(i % 2 ? 0.03 : -0.03), -0.08 - i * 0.065, 0.02], color: i % 3 ? '#f4efe2' : '#e9d9f0' });
  return p.fin();
};

const sartenColgada = (radio, color) => () => {
  const p = new Pieza('sarten');
  p.cilindro({ radio, alto: 0.04, gira: [90, 0, 0], centro: true, color, lados: 20 });
  p.caja({ tam: [0.035, 0.28, 0.02], en: [0, radio - 0.02, 0], color: '#2b2230' });
  return p.fin();
};

const bistec = () => { // la carne con sal encima, sudando su jugo
  const p = new Pieza('bistec');
  p.esfera({ radio: 0.14, achata: 0.42, escala: [1.35, 1, 0.85], en: [0, 0.0, 0], color: '#8c2a1e', lados: 24 });
  p.esfera({ radio: 0.05, achata: 0.3, en: [0.05, 0.05, 0.02], color: '#f3d6c8', funde: true });
  p.esfera({ radio: 0.145, achata: 0.3, escala: [1.36, 1, 0.87], en: [0, -0.005, 0], color: '#f6e3d0', funde: true });
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.02 + (i % 7) * 0.016; p.caja({ tam: [0.016, 0.014, 0.016], en: [Math.cos(a) * r * 1.2, 0.058, Math.sin(a) * r * 0.8], color: '#ffffff', tinta: false }); }
  return p.fin();
};
const jugo = () => { // el charco de jugo que la sal saca de la carne
  const p = new Pieza('jugo');
  p.cilindro({ radio: 0.17, alto: 0.006, escala: [1.7, 1, 1.0], color: '#7a1f1a', lados: 24, tinta: false });
  return p.fin();
};

export default {
  luz: { base: 'interior_calido', sol: { az: 150, el: 38, fuerza: 1.1 }, grado: { saturacion: 1.15, contraste: 1.08, vineta: 0.24 } },
  cielo: { nubes: 4 },
  sala: {
    ancho: 4.4, fondo: 3.6, alto: 2.7,
    pared: { tipo: 'enlucido', color: '#f2c45a' },
    pared_fondo: { tipo: 'baldosa', color: '#3d7fd6' },
    suelo: { tipo: 'baldosa', color: '#c9603e' },
    techo: '#7a4a2e',
    zocalo: '#8a4a2a', zocaloAlto: 0.12,
    huecos: [{ pared: 'fondo', x: 0.75, y: 1.15, ancho: 1.0, alto: 0.95 }],
    sombra: true,
  },
  fondos: [{ tipo: 'pueblo', distancia: 40, alto: 8, base: -1, bruma: 0.2 }],
  marcas: {
    pollo: [-0.3, Y, -0.07],
    carne: [-0.3, Y, -0.07],
    lechuga: [0.32, Y, 0.0],
    cuchillo: [-0.16, Y, 0.27],
    tabla: [0, Y, 0.04],
    mesa: [0, 0, 0.2],
  },
  piezas: [
    // la mesa y lo de la historia
    ['mesa_simple', { en: [0, 0, 0.2], ancho: 1.6, fondo: 1.25, color: '#a56c3a', id: 'mesa' }],
    [tablaCortar, { en: [0, 0.751, 0.04], id: 'tabla' }],
    [jugo, { en: [-0.24, Y + 0.002, -0.04], id: 'jugo' }],
    [bistec, { en: [-0.3, Y + 0.006, -0.07], gira: 8, id: 'carne' }],
    ['cocina_lechuga', { en: [0.32, Y, 0.0], id: 'lechuga' }],
    ['cocina_cuchillo', { en: [-0.16, Y, 0.27], escala: 1.15, id: 'cuchillo' }],
    // lo demás de la mesa
    ['cocina_bodegon', { en: [0.5, 0.752, -0.3], gira: -10 }],
    ['jarra', { en: [-0.68, 0.752, 0.5], color: '#d2693a' }],
    ['candelabro', { en: [0.66, 0.752, 0.55], palmatoria: true, luz: true, fuerza: 0.7, alcance: 2 }],
    // muebles del fondo
    ['cocina_estufa', { en: [-1.45, 0, -1.42], tubo: 2.7, fuerza: 1.2, alcance: 3.5 }],
    [encimera(2.2), { en: [0.55, 0, -1.48] }],
    ['jarra', { en: [-0.3, 0.9, -1.55], color: '#e8a23a' }],
    ['jarra', { en: [-0.1, 0.9, -1.6], tipo: 'anfora', escala: 0.45, color: '#b94a2e' }],
    ['jarron', { en: [1.4, 0.9, -1.55], color: '#e23b3b', flores: true, escala: 0.8 }],
    ['cocina_bodegon', { en: [1.05, 0.9, -1.5], gira: 25 }],
    ['ventana', { en: [0.75, 1.15, -1.8], ancho: 1.0, alto: 0.95, cortinas: '#e84a5f' }],
    ['estante', { en: [-0.55, 1.55, -1.79], ancho: 1.0, lleno: false, color: '#8a4a2a' }],
    ['jarra', { en: [-0.85, 1.57, -1.67], color: '#3d9a5a' }],
    ['jarra', { en: [-0.6, 1.57, -1.67], color: '#f2c230' }],
    ['jarra', { en: [-0.32, 1.57, -1.67], tipo: 'anfora', escala: 0.35, color: '#d2693a' }],
    ['estante', { en: [-0.55, 2.0, -1.79], ancho: 1.0, lleno: false, color: '#8a4a2a' }],
    ['jarron', { en: [-0.75, 2.02, -1.67], flores: false, escala: 0.6, color: '#f6eedb' }],
    ['jarra', { en: [-0.4, 2.02, -1.67], color: '#7b4fc0' }],
    [ristra, { en: [1.5, 2.2, -1.75] }],
    [sartenColgada(0.17, '#3a3d4a'), { en: [-1.95, 1.6, -1.2], gira: 90 }],
    [sartenColgada(0.13, '#c0392b'), { en: [-1.95, 1.65, -0.75], gira: 90 }],
    ['reloj_pared', { en: [2.19, 1.9, -0.8], gira: -90, anda: false }],
    ['cuadro', { en: [2.19, 1.6, 0.4], gira: -90, tipo: 'paisaje', ancho: 0.6, alto: 0.45 }],
    ['lampara', { id: 'lampara_roja', tipo: 'techo', en: [0, 2.7, 0.05], alto: 0.8, color: '#e23b3b', fuerza: 0.8, alcance: 3 }],
    ['maceta', { en: [1.9, 0, -1.4], alto: 0.9 }],
    ['taburete', { en: [-1.05, 0, 0.35], color: '#c0392b' }],
    ['silla', { en: [1.05, 0, -0.1], gira: -60, color: '#a56c3a' }],
    ['barril', { en: [-1.85, 0, 0.6], alto: 0.6, radio: 0.25 }],
    ['caja', { en: [1.85, 0, 0.6], tam: 0.45, tipo: 'madera' }],
  ],
  banco: {
    centro: [0, Y, 0.04],
    amplitud: 3,
    figurantes: [[-1.0, 0, -0.9], [1.35, 0, -0.75]],
    camaras: [
      { a: 'tabla', plano: 'americano', altura: 30, focal: 28, apunta: 0.2 },        // la cocina entera, con figurantes para la escala
      { a: 'pollo', plano: 'detalle', altura: 40 },                      // plano 15: detalle del pollo, picado 40°
      { a: 'cuchillo', plano: 'detalle', altura: 32, lado: 10 },         // plano 15 p176: el cuchillo de camino
      { a: 'lechuga', alto: 0.6, altura: 25, focal: 50 },               // plano 15 p181: muy cerca de la lechuga
    ],
  },
};
