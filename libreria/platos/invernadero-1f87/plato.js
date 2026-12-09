// Plató «invernadero»: el vivero del jardinero famoso. Césped con flores y una nave de cristal (x −4..4, z −7..3, cumbrera
// a 5 m) con la puerta al frente (z = 3) y, dentro, filas de arbolitos altísimos y flaquísimos en macetas de barro a los
// dos lados de un pasillo central libre (x = 0). Planos 4 (fuera → dentro, `dia`), 12 y 13 (dentro, `atardecer`).
//
// Piezas con id: `nave` (partes hoja_izq / hoja_der: la puerta, abierta en reposo; `cierra(nave, k)` en
// ../piezas/invernadero-nave.js), `flaco` (el arbolito que dobla el pájaro; partes planta / arriba / copa) y `pajaro`
// (oculto en reposo; partes alas / ala_cerca / ala_lejos; `bate(pajaro, t)` en ../piezas/invernadero-pajaro.js).
import '../piezas/arbolito.js';
import '../piezas/invernadero-nave.js';
import '../piezas/invernadero-pajaro.js';
import '../piezas/invernadero-regadera.js';

const FLORES = ['#ff5d73', '#ffd23f', '#ffffff', '#ff8fc7', '#e8f86a'];

// arbolitos del vivero: dos filas a cada lado del pasillo. Las de dentro (x = ±1,2) rozan el techo con 4,2 m; las de
// fuera (x = ±2,4) quedan bajo el faldón del tejado, que ahí va a 3,8 m: con 3,5 m la copa no atraviesa el cristal.
const arbolitos = [];
let semilla = 11;
for (const z of [-1, -3.5, -6]) {
  for (const x of [-2.4, -1.2, 1.2, 2.4]) {
    const dentro = Math.abs(x) < 2;
    const op = { en: [x, 0, z], alto: dentro ? 4.2 : 3.5, grosor: 0.035, copa: 0.45, maceta: '#c9683f', semilla: semilla++ };
    if (x === -1.2 && z === -1) op.id = 'flaco';
    arbolitos.push(['arbolito', op]);
  }
}

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 110, base: -8 },
    { tipo: 'colinas', distancia: 220, alto: 42, base: -3, semilla: 4 },
    { tipo: 'bosque', distancia: 90, alto: 16, base: -1, semilla: 7 },
  ],
  marcas: {
    famoso_fuera: [1.6, 0, 5],
    famoso_dentro: [0.4, 0, 0.6],
    puerta: [0, 0, 3],
    pajaro_llega: [-5, 4, 3],
    copa_flaco: [-1.2, 3.8, -1],
  },
  piezas: [
    // ---- la nave ----
    ['invernadero_nave', { en: [0, 0, -2], id: 'nave' }],

    // ---- suelo de dentro y caminos ----
    ['camino', { en: [0, 0, -2], largo: 9.9, ancho: 7.9, textura: 'tierra', color: '#b98d5e' }],
    ['camino', { en: [0, 0.008, -2], largo: 10, ancho: 1.1, textura: 'tablones', color: '#d6a76a' }],
    ['camino', { en: [0, 0, 8], largo: 10, ancho: 1.8, textura: 'adoquin', color: '#d9cdb8' }],

    // ---- dentro: arbolitos, mesas de cultivo y aperos ----
    ...arbolitos,
    ['mesa_simple', { fila: { desde: [-3.45, 0, -2.25], hasta: [-3.45, 0, -4.75], n: 2 }, gira: 90, ancho: 1.4, fondo: 0.6, color: '#a9703c' }],
    ['mesa_simple', { fila: { desde: [3.45, 0, -2.25], hasta: [3.45, 0, -4.75], n: 2 }, gira: 90, ancho: 1.4, fondo: 0.6, color: '#a9703c' }],
    ['mesa_simple', { en: [3.45, 0, 1.1], gira: 90, ancho: 1.4, fondo: 0.6, color: '#a9703c' }],
    ['planta', { en: [-3.45, 0.75, -1.85], alto: 0.5, semilla: 3 }],
    ['planta', { en: [-3.45, 0.75, -2.6], alto: 0.42, semilla: 4, maceta: '#d9824f' }],
    ['maceta', { en: [-3.45, 0.75, -4.45], alto: 0.45, semilla: 5, tipo: 'cactus' }],
    ['planta', { en: [-3.45, 0.75, -5.1], alto: 0.5, semilla: 6 }],
    ['planta', { en: [3.45, 0.75, -1.9], alto: 0.45, semilla: 7 }],
    ['maceta', { en: [3.45, 0.75, -2.65], alto: 0.42, semilla: 8 }],
    ['planta', { en: [3.45, 0.75, -4.5], alto: 0.5, semilla: 9, maceta: '#d9824f' }],
    ['planta', { en: [3.45, 0.75, -5.1], alto: 0.42, semilla: 10 }],
    ['flores', { en: [3.45, 0.75, 0.75], ancho: 0.55, n: 7, colores: FLORES, semilla: 12 }],
    ['maceta', { en: [3.45, 0.75, 1.5], alto: 0.45, semilla: 13 }],
    ['fardo', { en: [-3.25, 0, 1.6], n: 3, semilla: 2 }],
    ['invernadero_regadera', { en: [-0.95, 0.02, 1.7], gira: 35 }],
    ['cubo', { en: [2.7, 0.02, 2.2], agua: '#4a9fe0' }],

    // ---- fuera: delante de la nave ----
    ['flores', { en: [-2.7, 0, 3.75], ancho: 1.6, n: 16, colores: FLORES, semilla: 21 }],
    ['flores', { en: [3.1, 0, 3.7], ancho: 1.4, n: 14, colores: FLORES, semilla: 22 }],
    ['flores', { fila: { desde: [-4.75, 0, 1.5], hasta: [-4.75, 0, -5.5], n: 3 }, gira: 90, ancho: 1.5, n: 14, colores: FLORES, semilla: 23 }],
    ['flores', { fila: { desde: [4.75, 0, 1.5], hasta: [4.75, 0, -5.5], n: 3 }, gira: 90, ancho: 1.5, n: 14, colores: FLORES, semilla: 24 }],
    ['arbusto', { en: [-5.4, 0, 3.4], flores: '#ff5d73', semilla: 3 }],
    ['arbusto', { en: [5.6, 0, 3.2], flores: '#ffd23f', semilla: 4 }],
    ['maceta', { en: [-1.35, 0, 3.75], alto: 0.75, semilla: 31 }],
    ['maceta', { en: [1.3, 0, 3.7], alto: 0.6, semilla: 32, tipo: 'cactus' }],
    ['fardo', { en: [-4.1, 0, 4.6], n: 2, semilla: 5 }],
    ['carretilla_oro', { en: [4.2, 0, 5.0], gira: -35, oro: false, color: '#2f7fd0' }],
    // primer término del plano 4 (entre la cámara y el famoso): flores al borde del camino y un macizo
    ['flores', { fila: { desde: [1.25, 0, 6.2], hasta: [1.25, 0, 11.2], n: 4 }, gira: 90, ancho: 0.9, n: 9, colores: FLORES, semilla: 25 }],
    ['flores', { fila: { desde: [-1.25, 0, 6.2], hasta: [-1.25, 0, 11.2], n: 4 }, gira: 90, ancho: 0.9, n: 9, colores: FLORES, semilla: 26 }],
    ['flores', { en: [3.1, 0, 7.7], ancho: 1.5, n: 16, colores: FLORES, semilla: 27 }],
    ['arbusto', { en: [4.9, 0, 9.0], alto: 0.9, flores: '#ffffff', semilla: 6 }],
    ['invernadero_regadera', { en: [2.25, 0.02, 8.7], gira: -20, color: '#2f7fd0' }],
    ['hierba', { en: [3.4, 0, 7.6], alto: 0.55, semilla: 2 }],
    ['hierba', { en: [-1.8, 0, 8.2], alto: 0.5, semilla: 3 }],
    ['hierba', { en: [1.3, 0, 10.2], alto: 0.6, semilla: 4 }],
    ['roca', { en: [5.2, 0, 7.2], tam: 0.7, musgo: true, semilla: 3 }],
    ['seta', { en: [4.7, 0, 7.6], tam: 0.3 }],

    // ---- alrededor: árboles, valla y lomas ----
    ['arbol', { en: [7.6, 0, 1.5], alto: 6, semilla: 2 }],
    ['arbol', { en: [-8.2, 0, 0.5], alto: 5.5, semilla: 3, frutos: '#ff5d73' }],
    ['arbol', { en: [-7.5, 0, -6.5], alto: 7, tipo: 'pino', semilla: 4 }],
    ['arbol', { en: [8.5, 0, -7], alto: 7.5, tipo: 'pino', semilla: 5 }],
    ['arbol', { dispersa: { n: 18, zona: [-40, -42, 40, -12], semilla: 9, separa: 5, escala: [0.9, 1.4], gira: true } }],
    ['arbol', { dispersa: { n: 8, zona: [10, -12, 34, 14], semilla: 10, separa: 5, escala: [0.9, 1.3], gira: true } }],
    ['arbol', { dispersa: { n: 8, zona: [-34, -12, -10, 14], semilla: 11, separa: 5, escala: [0.9, 1.3], gira: true } }],
    ['valla', { fila: { desde: [-6, 0, -10], hasta: [6, 0, -10], n: 4 }, largo: 4, tipo: 'estacas' }],
    ['colina', { en: [-22, 0, -26], radio: 12, alto: 3.5 }],
    ['colina', { en: [20, 0, -30], radio: 14, alto: 4 }],

    // ---- el pájaro (oculto en reposo; el acto lo lleva con `lleva`) ----
    ['invernadero_pajaro', { en: [-5, 4, 3], id: 'pajaro' }],
  ],
  montar(plato) {
    const p = plato.piezas.pajaro;
    p.visible = false;                       // el motor vuelve a apuntar el reposo de las piezas con id tras `montar`
    plato.reposo(p, { visible: false });
  },
  banco: {
    centro: [0, 0, -1],
    amplitud: 12,
    figurantes: [[1.6, 0, 5], [0.4, 0, 0.6]],
    camaras: [
      // plano 4, arranque: conjunto del famoso fuera con la nave detrás
      { a: 'figurante1', plano: 'conjunto', lado: 20, altura: 4, focal: 35 },
      // plano 4, final: la cámara ya ha cruzado la puerta y mira por el pasillo
      { pos: [0.15, 1.55, 2.3], mira: [0, 2.1, -5], focal: 28 },
      // plano 12: contrapicado desde el pasillo, los troncos suben al techo de cristal
      { pos: [0.7, 0.45, 2.5], mira: [-0.1, 3.4, -2.5], focal: 24 },
      // plano 13: la copa de `flaco`
      { pos: [-0.3, 2.9, 1.3], mira: [-1.2, 3.85, -1], focal: 40 },
      // vista general de comprobación
      { a: [0, 2.2, -2], alto: 11, lado: 32, altura: 14, focal: 30 },
    ],
  },
};
