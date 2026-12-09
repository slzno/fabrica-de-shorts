// Plató «control»: la sala de control de la misión en Houston, 1965 (planos 3 y 10). Luz interior_frio.
// La cámara mira al fondo (−Z): pantallas grandes en la pared del fondo, dos filas de consolas que miran a cámara
// (la de atrás sobre una tarima), controladores detrás de la primera fila, y el jefe delante con su consola.
import '../piezas/espacio.js';
import '../piezas/control-piezas.js';

const Z1 = -0.6;   // primera fila de escritorios
const Z2 = -2.7;   // segunda fila (sobre tarima de 0,4)
const T = 0.4;

const fila1 = [-4.5, -2.7, -0.9, 0.9, 2.7, 4.5];
const fila2 = [-3.6, -1.8, 0, 1.8, 3.6];
const tipos = ['grafica', 'tabla', 'terminal', 'codigo', 'grafica', 'tabla'];
const acentos = ['#7dff6a', '#5cf2c2', '#ffd23f', '#4db8ff', '#ff7eb6', '#7dff6a'];

const puestos = [];
fila1.forEach((x, i) => {
  puestos.push(['escritorio', { en: [x, 0, Z1], color: '#9aa3b2', patas: '#2b2f3c' }]);
  puestos.push(['ordenador', { en: [x - 0.15, 0.75, Z1 - 0.08], pantalla: tipos[i], acento: acentos[i], fondo: '#071a3a', color: '#c9ced8', semilla: i + 2,
    luz: i === 1 || i === 4, fuerza: 1.6 }]);
});
fila2.forEach((x, i) => {
  puestos.push(['escritorio', { en: [x, T, Z2], color: '#9aa3b2', patas: '#2b2f3c' }]);
  puestos.push(['ordenador', { en: [x - 0.15, T + 0.75, Z2 - 0.08], pantalla: tipos[(i + 3) % 6], acento: acentos[(i + 2) % 6], fondo: '#071a3a', color: '#c9ced8', semilla: i + 11,
    luz: i === 0 || i === 3, fuerza: 1.4 }]);
});

export default {
  luz: { base: 'interior_frio', sol: { az: 20, el: 58, fuerza: 0.5 }, grado: { contraste: 1.1, saturacion: 1.2, vineta: 0.32 } },
  sala: {
    ancho: 12, fondo: 9, alto: 3.6,
    pared: { tipo: 'enlucido', color: '#26346e' }, pared_fondo: { tipo: 'enlucido', color: '#1e2a5e' },
    suelo: { tipo: 'baldosa', color: '#3c4a7a' }, techo: '#141a3a',
    zocalo: '#5a3d7a', zocaloAlto: 0.5,
  },
  marcas: {
    jefe: [0.15, 0, 1.6],
    consola: [1.55, 0, 1.75],
    pantalla: [-0.9, 2.35, -4.4],
    combustible: [3.9, 2.2, -4.4],
  },
  piezas: [
    // Fondo: las pantallas de la pared
    ['control-orbita', { id: 'pantalla', en: [-0.9, 1.2, -4.49], ancho: 4.4, alto: 2.2 }],
    ['control-combustible', { id: 'combustible', en: [3.9, 1.2, -4.49], ancho: 1.6, alto: 2.0 }],
    ['monitor_pared', { en: [-4.6, 1.6, -4.49], ancho: 1.8, alto: 1.15, pantalla: 'grafica', texto: 'ALT', acento: '#ffd23f', fondo: '#1a0b3a', semilla: 4 }],
    ['monitor_pared', { en: [-4.6, 0.55, -4.49], ancho: 1.8, alto: 0.9, pantalla: 'tabla', acento: '#ff7eb6', fondo: '#0c1638', semilla: 8 }],
    ['reloj_pared', { en: [5.35, 2.95, -4.49], radio: 0.3, hora: 14.3, marco: '#f2c230' }],
    ['cartel', { tipo: 'pared', texto: 'GEMINI IV', en: [-0.9, 3.5, -4.47], ancho: 1.8, altoCartel: 0.28, fondo: '#c0392b', colorTexto: '#fff6dc' }],
    // Laterales: ordenadores de 1965 (armarios con pilotos) y archivadores
    ['rack', { en: [-5.55, 0, -3.6], gira: 90, alto: 2.2, ancho: 0.8, color: '#d8dce4', colorLuz: '#ffd23f', color2: '#ff5d6c', semilla: 1 }],
    ['rack', { en: [-5.55, 0, -2.6], gira: 90, alto: 2.2, ancho: 0.8, color: '#d8dce4', semilla: 2 }],
    ['rack', { en: [-5.55, 0, -1.6], gira: 90, alto: 2.2, ancho: 0.8, color: '#d8dce4', colorLuz: '#ffd23f', semilla: 3 }],
    ['archivador', { en: [-5.65, 0, 0.0], gira: 90, color: '#c79a66' }],
    ['rack', { en: [5.55, 0, -3.6], gira: -90, alto: 2.2, ancho: 0.8, color: '#d8dce4', semilla: 4 }],
    ['rack', { en: [5.55, 0, -2.6], gira: -90, alto: 2.2, ancho: 0.8, color: '#d8dce4', colorLuz: '#ffd23f', semilla: 5 }],
    ['monitor_pared', { en: [5.99, 1.3, 0.2], gira: -90, ancho: 1.6, alto: 1.0, pantalla: 'texto', texto: 'GO', acento: '#7dff6a', fondo: '#082010' }],
    ['archivador', { en: [5.65, 0, 1.6], gira: -90, color: '#c79a66' }],
    // Las dos filas
    ['tarima', { en: [0, 0, -2.95], ancho: 11, fondo: 2.3, alto: T, color: '#4a4f6a', faldon: '#7a2f5a' }],
    ...puestos,
    ['silla_oficina', { en: [-2.4, T, -3.4], color: '#c0392b' }],
    ['silla_oficina', { en: [2.2, T, -3.4], color: '#c0392b' }],
    ['libros', { en: [-4.05, 0.76, Z1 + 0.1], n: 3 }],
    ['libros', { en: [3.15, 0.76, Z1 + 0.15], n: 4, semilla: 3 }],
    // Primer término: la consola del jefe y lo de alrededor
    ['control-consola', { id: 'pupitre', en: [1.55, 0, 0.85] }],
    ['lampara', { tipo: 'techo', en: [0.6, 3.6, 1.4], alto: 0.9, color: '#e23b3b', colorLuz: '#cfe2ff', fuerza: 2.2, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [-3.2, 3.6, -1.6], alto: 0.7, color: '#e23b3b', colorLuz: '#cfe2ff', fuerza: 1.4, alcance: 5 }],
    ['silla_oficina', { en: [-1.6, 0, 1.2], gira: 25, color: '#c0392b' }],
    ['papelera', { en: [-2.4, 0, 2.2] }],
    ['caja', { tipo: 'carton', tam: [0.6, 0.45, 0.5], en: [-4.4, 0, 2.3], gira: 12 }],
    ['caja', { tipo: 'carton', tam: [0.5, 0.35, 0.45], en: [-4.35, 0.45, 2.3], gira: -6 }],
    ['maceta', { en: [4.9, 0, 2.6], alto: 1.2 }],
  ],
  multitudes: {
    controladores: { tipo: 'fila', en: [-3.6, 0, Z1 - 0.75], hasta: [3.6, 0, Z1 - 0.75], n: 4, mira: 'mezcla', accion: 'quieto', semilla: 4,
      base: { ropa: { color: '#e9e2c8', corbata: '#2b2f3c' }, sombrero: 'auriculares',
              variantes: { colores: ['#e9e2c8', '#cfe0ef', '#f0d9a8'], sombreros: ['auriculares'] } },
      estado: { expresion: 'serio', pose: 'teclear' } },
  },
  banco: {
    centro: [0, 0, -1],
    amplitud: 9,
    figurantes: [[0.15, 0, 1.6], [1.55, 0, 1.75]],
    camaras: [
      { a: 'pantalla', alto: 4.6, lado: 0, altura: 4, focal: 40 },                        // plano 3: detalle de la pantalla
      { a: 'figurante1', plano: 'medio', lado: 0, altura: 4, focal: 40 },                 // plano 3: el jefe en medio
      { a: 'combustible', alto: 3.4, lado: 0, altura: 2, focal: 50 },                     // plano 10: detalle del indicador
      { a: 'figurante1', plano: 'americano', lado: 15, altura: -12, focal: 35 },          // plano 10: contrapicado
      { a: 'figurante1', plano: 'primer', lado: -8, altura: 20, focal: 50 },              // plano 10: primer en picado
      { a: [0, 1.6, -1], alto: 7, lado: 0, altura: 6, focal: 28 },                        // general de comprobación
    ],
  },
};
