// Lo común de los platós `patio` (primavera) y `patio_verano`: el vivero del aprendiz, a las afueras del pueblo.
// Valla de estacas al fondo (z = −5, x −8..8) con la entrada en x 4,5–6 (letrero VIVERO), caseta de madera a la izquierda
// con el reloj (`id: 'reloj'`) en el hastial, tres filas de 4 arbolitos (x −3..3; z −1,5 / −2,8 / −4) y el `heroe`.
// Zona de actuación libre: x −1,5..3, z −1..2, y el camino de la puerta [5,2, −5,6] a la marca `alcalde` [1,9, 1,0].
import '../piezas/arbolito.js';
import '../piezas/patio-caseta.js';
import '../piezas/patio-porton.js';
import '../piezas/patio-aperos.js';

export const MARCAS = {
  terremoto: [-0.25, 0, 0.6],
  alcalde_puerta: [5.2, 0, -5.6],
  alcalde: [1.9, 0, 1.0],
  valla_alcalde: [3.2, 0, -4.4],
};
const HEROE = [0.55, 0, 0.3];

const CASETA = [-5.4, 0, -3.0];   // fachada en z = −1,8
const RELOJ = [CASETA[0], 2.6 + 1.3 * 0.38, CASETA[2] + 1.2 + 0.035];

// Tres filas de 4 con un poco de desorden (que no parezcan clones ni una cuadrícula de ordenador).
const FILAS = [-1.5, -2.8, -4];
const XS = [-3, -1, 1, 3];
const DESV = [[0.08, 0.05], [-0.1, -0.06], [0.06, 0.08], [-0.12, 0.0], [-0.06, 0.1], [0.1, -0.05], [-0.04, 0.06], [0.12, 0.04], [0.05, -0.08], [-0.08, 0.02], [0.1, 0.07], [-0.05, -0.04]];

export function patio({ verano = false } = {}) {
  const T = verano
    ? { alto: 2.1, grosor: 0.2, copa: 0.9, hAlto: 2.2, hGrosor: 0.22, hCopa: 0.9, verde: ['#3f9e36', '#47a83c', '#3a9433', '#4cae40'], tronco: '#7d4f2c' }
    : { alto: 1.9, grosor: 0.05, copa: 0.5, hAlto: 2.0, hGrosor: 0.055, hCopa: 0.55, verde: ['#72c94a', '#66c043', '#7dd152', '#6cc648'], tronco: '#8a5a33' };

  const arboles = [];
  const alcorques = [];
  let k = 0;
  for (const z of FILAS) for (const x of XS) {
    const [dx, dz] = DESV[k];
    const en = [x + dx, 0, z + dz];
    const v = 1 + ((k * 37) % 7 - 3) * 0.02;   // ±6 % de alto
    arboles.push(['arbolito', { en, alto: +(T.alto * v).toFixed(2), grosor: T.grosor, copa: T.copa, color: T.verde[k % 4], tronco: T.tronco, semilla: 11 + k * 7, gira: (k * 53) % 360, id: `fila${FILAS.indexOf(z) + 1}_${XS.indexOf(x) + 1}` }]);
    alcorques.push(['patio-alcorque', { en, radio: verano ? 0.5 : 0.38, semilla: k + 1 }]);
    k++;
  }

  const piezas = [
    // --- el suelo: tierra del vivero sobre la hierba, y el sendero de la puerta a la marca `alcalde`
    ['camino', { en: [0.2, 0, -1.0], largo: 8.0, ancho: 8.6, textura: 'tierra', color: verano ? '#b88a5a' : '#a97a4c' }],
    ['camino', { en: [3.55, 0.008, -2.05], largo: 7.4, ancho: 1.15, gira: -29.2, textura: 'tierra', color: verano ? '#d8b88a' : '#cfae80' }],
    ...alcorques,

    // --- el fondo: valla de estacas con la entrada y el letrero
    ['valla', { en: [-1.79, 0, -5], largo: 12.42, alto: 1.1, tipo: 'estacas' }],
    ['valla', { en: [7.04, 0, -5], largo: 1.92, alto: 1.1, tipo: 'estacas' }],
    ['valla', { en: [-8, 0, -1.5], largo: 7, alto: 1.1, tipo: 'estacas', gira: 90 }],
    ['valla', { en: [8, 0, -1.5], largo: 7, alto: 1.1, tipo: 'estacas', gira: 90 }],
    ['patio-porton', { en: [5.25, 0, -5], ancho: 1.5, alto: 2.6, texto: 'VIVERO', abierta: 80, id: 'porton' }],

    // --- la caseta con su reloj
    ['patio-caseta', { en: CASETA, luces: verano, id: 'caseta' }],
    ['reloj_pared', { en: RELOJ, radio: 0.38, hora: verano ? 7.5 : 6.0, anda: true, velocidad: 60, marco: '#2b2f5a', id: 'reloj' }],

    // --- los arbolitos y el heroe
    ...arboles,
    ['arbolito', { en: HEROE, alto: T.hAlto, grosor: T.hGrosor, copa: T.hCopa, color: verano ? '#43a63a' : '#6cc648', tronco: T.tronco, semilla: 3, id: 'heroe' }],
    ['patio-alcorque', { en: HEROE, radio: verano ? 0.55 : 0.42, semilla: 40 }],

    // --- aperos: a la izquierda (sacos bajo la ventana, manguera, pala, cubo y regadera en primer término)
    ['fardo', { en: [-4.15, 0, -1.05], n: 3, semilla: 2 }],
    ['saco', { en: [-3.75, 0, -0.25], tumbado: true, gira: 20, color: '#d2b38a' }],
    ['saco', { en: [-4.6, 0, -0.35], alto: 0.7, color: '#c9ab78' }],
    ['patio-manguera', { en: [-4.9, 0, 0.55], largo: 1.6, semilla: 3 }],
    ['patio-pala', { en: [-2.05, 0, -0.55], inclina: 12, gira: 15 }],
    ['cubo', { en: [-2.1, 0, 1.55], agua: '#4a9fe0', color: '#c8463d' }],
    ['patio-regadera', { en: [-2.6, 0, 0.95], gira: -25 }],
    ['tocon', { en: [-3.4, 0, 2.3], hacha: true }],

    // --- a la derecha: carretilla, mesa de trasplantar con macetas, cajas y plantones en fila
    ['carretilla_oro', { en: [4.7, 0, 0.1], oro: false, gira: -18, color: '#3f8f5a' }],
    ['saco', { en: [5.6, 0, 0.9], alto: 0.6, color: '#c9ab78' }],
    ['mesa_simple', { en: [6.7, 0, -2.6], ancho: 1.6, fondo: 0.7, gira: 90 }],
    ['maceta', { en: [6.7, 0.75, -3.1], alto: 0.45, semilla: 2 }],
    ['maceta', { en: [6.65, 0.75, -2.55], alto: 0.38, semilla: 5 }],
    ['maceta', { en: [6.75, 0.75, -2.0], alto: 0.5, semilla: 8 }],
    ['caja', { en: [7.0, 0, -4.2], tam: 0.7 }],
    ['caja', { en: [6.95, 0.7, -4.15], tam: 0.6, gira: 12 }],
    ['planta', { fila: { desde: [4.2, 0, 2.0], hasta: [6.6, 0, 2.0], n: 5 }, alto: 0.55, maceta: '#b85a3a', color: '#5fbf48' }],

    // --- bordes vivos: hierba y flores contra la valla, matas en primer término
    ['hierba', { fila: { desde: [-7.5, 0, -4.75], hasta: [4.0, 0, -4.75], n: 12 }, alto: 0.55, ancho: 0.9, color: '#5db33c' }],
    ['hierba', { en: [-1.4, 0, 2.6], alto: 0.4, ancho: 0.8, semilla: 4 }],
    ['hierba', { en: [3.7, 0, 2.6], alto: 0.5, ancho: 0.9, semilla: 6 }],
    ['hierba', { en: [-6.2, 0, 1.6], alto: 0.5, ancho: 1, semilla: 8 }],
    ['flores', { en: [-3.3, 0, -4.65], ancho: 1.0, semilla: 2 }],
    ['flores', { en: [4.0, 0, -4.6], ancho: 0.8, semilla: 5 }],
    ['flores', { en: [-6.7, 0, -1.35], ancho: 1.1, semilla: 7 }],
    ['arbusto', { en: [7.3, 0, -0.6], alto: 1.0, flores: verano ? '#ff5d8f' : '#ffffff', semilla: 3 }],
    ['arbusto', { en: [-7.3, 0, 0.9], alto: 1.1, semilla: 9 }],

    // --- árboles grandes que enmarcan el vivero y, fuera, el campo hasta el pueblo
    ['arbol', { en: [-8.9, 0, -3.2], alto: 6.5, semilla: 3, color: verano ? '#3c8f35' : '#58b444' }],
    ['arbol', { en: [9.3, 0, -5.8], alto: 5.5, semilla: 7, color: verano ? '#3c8f35' : '#58b444' }],
    ['arbol', { dispersa: { n: 16, zona: [-45, -50, 45, -10], semilla: 5, separa: 6, escala: [0.8, 1.4], libre: [[0, -14, 5]] }, color: verano ? '#3f9338' : '#5cb746' }],
    ['molino', { en: [-24, 0, -42], alto: 7, gira: 20 }],
    ['casa', { en: [17, 0, -30], semilla: 4, gira: -15 }],
    ['casa', { en: [25, 0, -36], semilla: 9, gira: -25, tejado: '#a93f5c' }],
  ];

  if (verano) {
    // verano: girasoles por fuera de la valla y un par de macizos más cargados
    const gx = [-7.2, -6.3, -5.4, -4.4, -2.0, 0.0, 2.0, 7.4];
    gx.forEach((x, i) => piezas.push(['patio-girasol', { en: [x, 0, -5.45 - (i % 2) * 0.25], alto: 1.75 + (i % 3) * 0.18, semilla: i + 1 }]));
    piezas.push(['flores', { en: [-1.0, 0, -4.65], ancho: 0.8, semilla: 11, colores: ['#ffd23f', '#ff5d73', '#ffffff'] }]);
  }

  return {
    cielo: { nubes: 8 },
    suelo: 'hierba',
    fondos: [
      { tipo: 'montanas', distancia: 420, alto: 120, base: -8, bruma: 0.4 },
      { tipo: 'colinas', distancia: 220, alto: 42, base: -3 },
      { tipo: 'pueblo', distancia: 110, alto: 16, base: -1, ...(verano ? { luces: true, encendidas: 0.35 } : {}) },
    ],
    marcas: { ...MARCAS },
    piezas,
  };
}
