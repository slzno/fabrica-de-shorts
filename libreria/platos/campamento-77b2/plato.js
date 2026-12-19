 v1 (python herramientas/libreria.py ver campamento-77b2)
// campamento — campamento de refugiados INUNDADO (exterior). Planos 1, 2, 4-15, 17-19.
// Agua marrón-azulada a y = 0,45 (rodillas) en todo el llano; la gente va a y = 0 y el agua la tapa hasta la rodilla.
// Zona seca de la derecha: tarima (alto 0,8) con la tienda blanca y azul del jefe y su mesa. Zona seca de la izquierda:
// islote (cima y = 0,7) con árboles y camillas. Detrás, a la izquierda: islote pequeño (cima y = 0,6) con hoguera y pizarra.
//
// MARCAS
//   gancho        [-1.0, 0,    2.0]   centro del primer plano: niños en el agua, Cantimplora en medio
//   cantimplora   [-0.7, 0,    2.3]
//   ninos         [-1.4, 0,   -0.4]   centro de la multitud `ninos` (z −1,6..0,8; deja libre el gancho)
//   camillas      [ 3.4, 0,    2.8]   las tres camillas del agua (la de delante, z 3,8, vacía con sombrerito)
//   cartel3       [ 2.2, 0,    1.6]   delante del cartel «1 DE CADA 3»
//   cartel30      [ 4.7, 0,    1.6]   delante del cartel «1 DE CADA 30»
//   jefe          [ 8.2, 0.8,  1.0]   de pie en la tarima, a la derecha de la mesa
//   mesa_jefe     [ 7.1, 0.8,  1.0]
//   arboles       [-9.8, 0.7,  0.4]   Cantimplora a la sombra de los árboles (islote)
//   camilla_arbol [-11.2, 0.7, -0.6]  camilla bajo el árbol (vacía en el plano 9)
//   hermanita     [-11.9, 0.7,  2.9]  delante de su camilla
//   nino1         [-9.6, 0.7,  2.9]   delante de la camilla de al lado
//   abuela        [-8.4, 0.7,  3.3]
//   hoguera       [-5.0, 0.6, -5.0]   junto al fuego (islote de atrás)
//   pizarra       [-2.0, 0.6, -6.0]   a la derecha de la pizarra, señalándola
// ID
//   contrato (sobre la mesa del jefe), cartel3, cartel30, pizarra (partes.linea1 / linea2), sombrerito (partes.sombrero),
//   tienda_jefe, luz_jefe (partes.hueco), mesa_jefe, camilla_vacia, camilla_arbol, camilla_hermanita, camilla_nino1,
//   piloncillo (sal y piloncillo junto a la camilla de nino1), cubo1, cubo2, agua
import '../piezas/campamento-piezas.js';
import '../piezas/campamento-agua.js';
import '../piezas/suero.js';

const AGUA = 0.45, TAR = 0.8, IS1 = 0.7, IS2 = 0.6;
const TE = [8.6, TAR, -2.0], RE = 2.4;     // tienda del jefe sobre la tarima

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'tierra', color: '#8a6a45' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 140, base: -8, color: '#8e86c4', semilla: 3 },
    { tipo: 'colinas', distancia: 260, alto: 48, base: -3, color: '#7fae4a', semilla: 5 },
    { tipo: 'colinas', distancia: 130, alto: 20, base: -2, color: '#a7b14e', semilla: 8 },
  ],
  marcas: {
    gancho: [-1.0, 0, 2.0],
    cantimplora: [-0.7, 0, 2.3],
    ninos: [-1.4, 0, -0.4],
    camillas: [3.4, 0, 2.8],
    cartel3: [2.2, 0, 1.6],
    cartel30: [4.7, 0, 1.6],
    jefe: [8.2, TAR, 1.0],
    mesa_jefe: [7.1, TAR, 1.0],
    arboles: [-9.8, IS1, 0.4],
    camilla_arbol: [-11.2, IS1, -0.6],
    hermanita: [-11.9, IS1, 2.9],
    nino1: [-9.6, IS1, 2.9],
    abuela: [-8.4, IS1, 3.3],
    hoguera: [-5.0, IS2, -5.0],
    pizarra: [-2.0, IS2, -6.0],
  },
  piezas: [
    // el agua de la inundación
    ['campamento_agua', { en: [0, AGUA, -60], ancho: 240, fondo: 200, color: '#5a8a98', id: 'agua' }],

    // ── zona seca de la derecha: la tarima del jefe ──
    ['tarima', { en: [8.6, 0, -1.4], ancho: 6.2, fondo: 6.6, alto: TAR, color: '#c99a62', faldon: '#2b5fd6' }],
    ['tienda', { en: TE, radio: RE, alto: 4.4, color: '#f7f5ee', color2: '#2b5fd6', id: 'tienda_jefe' }],
    ['campamento_puerta_luz', { en: [TE[0], TAR, TE[2] + RE + 0.09], id: 'luz_jefe' }],
    ['mesa_simple', { en: [7.1, TAR + 0.01, 0.7], ancho: 1.3, mantel: '#ffffff', id: 'mesa_jefe' }],
    ['contrato', { en: [7.0, TAR + 0.77, 0.45], ancho: 0.4, tumbado: true, id: 'contrato' }],
    ['jarra', { en: [7.55, TAR + 0.77, 0.55] }],
    ['antorcha', { en: [5.85, TAR, 1.5], pie: true, fuerza: 1.8 }],
    ['antorcha', { en: [11.3, TAR, 0.6], pie: true, fuerza: 1.8, luz: false }],
    ['barril', { en: [10.8, TAR, -0.6], alto: 0.9 }],
    ['caja', { en: [10.9, TAR, -3.8], tam: 0.7, gira: 15 }],
    ['estandarte', { en: [10.9, 4.9, -4.3], mastil: true, color: '#2b5fd6', color2: '#ffffff', emblema: 'estrella' }],

    // ── en el agua, centro-delante: camillas y carteles ──
    ['campamento_camilla', { en: [3.4, 0, 1.9], escala: [1, 1.8, 1], mancha: null, color: '#f3e3b5' }],
    ['campamento_camilla', { en: [3.3, 0, 2.85], escala: [1, 1.8, 1], mancha: null, color: '#cfe3e8' }],
    ['campamento_camilla', { en: [3.5, 0, 3.8], escala: [1, 1.8, 1], mancha: null, color: '#efe6cf', id: 'camilla_vacia' }],
    ['campamento_sombrerito', { en: [3.9, AGUA + 0.02, 4.75], id: 'sombrerito' }],
    ['cartel', { en: [2.2, 0, 0.8], tipo: 'poste', texto: '1 DE CADA 3', ancho: 2.0, altoCartel: 0.8, alto: 2.7, fondo: '#8e1b22', colorTexto: '#ffffff', id: 'cartel3' }],
    ['cartel', { en: [4.7, 0, 0.8], tipo: 'poste', texto: '1 DE CADA 30', ancho: 2.0, altoCartel: 0.8, alto: 2.7, fondo: '#2e8b3e', colorTexto: '#ffffff', id: 'cartel30' }],

    // cubetas y trapos flotando alrededor del gancho
    ['cubo', { en: [-2.4, AGUA - 0.1, 3.3], agua: '#7fc4e6', color: '#3f8fd0', id: 'cubo1' }],
    ['cubo', { en: [0.6, AGUA - 0.12, 3.6], agua: '#7fc4e6', color: '#d8543c', id: 'cubo2' }],
    ['cubo', { en: [-4.6, AGUA - 0.15, 1.2], agua: null, color: '#e0b43c' }],
    ['campamento_trapo', { en: [-3.3, AGUA + 0.01, 4.6], gira: 30, color: '#e04f8a' }],
    ['campamento_trapo', { en: [1.4, AGUA + 0.01, 5.6], gira: -50, color: '#4fb0d8' }],
    ['campamento_sombrerito', { en: [-5.4, AGUA + 0.02, -1.6], color: '#e8a04c' }],

    // ── zona seca de la izquierda: islote con árboles y camillas ──
    ['campamento_islote', { en: [-11, 0, 0.5], radio: 4.8, alto: IS1 }],
    ['arbol', { en: [-12.3, IS1, -1.9], alto: 5.2, semilla: 2, color: '#3f9a3a' }],
    ['arbol', { en: [-9.6, IS1, -2.4], alto: 4.6, semilla: 5, color: '#57b040' }],
    ['arbol', { en: [-13.8, IS1, 1.2], alto: 4.4, semilla: 7, color: '#4aa83c' }],
    ['campamento_camilla', { en: [-11.2, IS1, -0.9], mancha: null, color: '#f0d9a8', id: 'camilla_arbol' }],
    ['campamento_camilla', { en: [-11.9, IS1, 2.3], mancha: null, color: '#f4c6d6', id: 'camilla_hermanita' }],
    ['campamento_camilla', { en: [-9.6, IS1, 2.3], mancha: null, color: '#f6e7a0', id: 'camilla_nino1' }],
    ['suero_piloncillo', { en: [-9.0, IS1 + 0.47, 2.3], escala: 1.6, id: 'piloncillo' }],
    ['cubo', { en: [-10.75, IS1, 2.0], agua: '#a9dcf2', color: '#8a8f9c' }],
    ['fardo', { en: [-14.6, IS1, -0.8], n: 3, semilla: 5 }],
    ['saco', { en: [-8.2, IS1, -1.5], color: '#b9935e' }],
    ['antorcha', { en: [-14.0, IS1, 3.3], pie: true, fuerza: 1.6, alcance: 6 }],
    ['hierba', { en: [-7.4, IS1, 3.6], ancho: 1.0, semilla: 4 }],

    // ── islote de atrás: hoguera y pizarra ──
    ['campamento_islote', { en: [-4.0, 0, -6.4], radio: 3.4, alto: IS2, tierra: '#8f6038', hierba: '#86b84a' }],
    ['hoguera', { en: [-5.4, IS2, -6.0], alcance: 11 }],
    ['campamento_pizarra', { en: [-3.6, IS2, -7.2], id: 'pizarra' }],
    ['tronco', { en: [-5.6, IS2, -4.6], gira: 15, largo: 1.4 }],
    ['roca', { en: [-6.6, IS2, -7.4], tam: 0.6, semilla: 3 }],

    // tiendas pobres en el agua (lona desvaída)
    ['tienda', { en: [0.8, 0, -5.6], radio: 1.6, alto: 3.0, color: '#e3c27a', color2: '#3f8f9c' }],
    ['tienda', { en: [4.2, 0, -9.6], radio: 1.4, alto: 2.8, color: '#d99a7a', color2: '#5a4f9a' }],
    ['tienda', { en: [-1.2, 0, -11.5], radio: 1.4, alto: 2.7, color: '#c9d48a', color2: '#a0503a' }],
    ['tienda', { en: [-8.0, 0, -11.5], radio: 1.5, alto: 2.9, color: '#e0cf9a', color2: '#2f7f6a' }],
    ['tienda', { en: [9.5, 0, -9.5], radio: 1.3, alto: 2.7, color: '#a9c7d6', color2: '#c0703a' }],
    ['tienda', { en: [-12.5, 0, -7.6], radio: 1.3, alto: 2.6, color: '#e8b8a0', color2: '#5f6f2b' }],
    ['tienda', { en: [-4.2, 0, -16], radio: 1.3, alto: 2.7, color: '#e8dcbc', color2: '#8a6a45' }],
    ['tienda', { en: [3.6, 0, -16], radio: 1.4, alto: 2.8, color: '#d9cba7', color2: '#a33a2c' }],
    ['tienda', { en: [-10, 0, -19], radio: 1.5, alto: 2.9, color: '#c8b48a', color2: '#5f6f2b' }],
    ['tienda', { en: [10, 0, -18], radio: 1.3, alto: 2.7, color: '#eee2c4', color2: '#3a5aa8' }],
    ['tienda', { en: [-0.4, 0, -23], radio: 1.2, alto: 2.5, color: '#d6c69e', color2: '#8a6a45' }],
    ['campamento_tendedero', { en: [2.6, 0, -7.6], largo: 4.2 }],
    ['campamento_tendedero', { en: [-9.5, 0, -14.5], largo: 3.4, ropa: ['#3fa0e0', '#f2c230', '#e8434b', '#ffffff'] }],

    // primer término: juncos, cajas y barriles medio hundidos
    ['juncos', { en: [-6.2, 0, 6.2], semilla: 2 }],
    ['juncos', { en: [6.4, 0, 6.6], n: 9, semilla: 4 }],
    ['juncos', { en: [-3.6, 0, 8.2], n: 6, semilla: 6 }],
    ['juncos', { en: [-5.7, 0, 2.5], n: 5, semilla: 8 }],
    ['caja', { en: [1.8, -0.1, 6.0], tam: 0.75, gira: 25 }],
    ['barril', { en: [11.9, 0, 3.6], alto: 0.9 }],
    ['barril', { en: [12.6, -0.2, 4.6], alto: 0.9, color: '#8a5a33' }],
    ['fardo', { en: [-7.4, 0.1, 5.0], n: 2, semilla: 3 }],
    ['campamento_trapo', { en: [-2.2, AGUA + 0.01, 6.6], gira: 70, color: '#f2c230' }],
    ['campamento_trapo', { en: [0.4, AGUA + 0.01, 7.6], gira: -20, color: '#b55fd0' }],
    ['cubo', { en: [-0.3, AGUA - 0.14, 5.9], agua: null, color: '#3fbf8f', gira: 40 }],
    ['caja', { en: [-4.2, -0.15, 5.6], tam: 0.7, gira: 35, tipo: 'carton' }],
    ['juncos', { en: [2.6, 0, 8.0], n: 6, semilla: 9 }],
    ['saco', { en: [-6.6, IS2, -5.4], color: '#b9935e' }],
    ['cubo', { en: [-6.0, IS2, -4.4], agua: '#a9dcf2', color: '#8a8f9c' }],
    ['roca', { en: [-1.4, IS2, -5.1], tam: 0.45, semilla: 6 }],
    ['caja', { en: [-1.6, -0.2, -3.6], tam: 0.8, gira: -15, tipo: 'carton' }],

    // fondo: carro hundido, barriles, colinas y árboles lejanos
    ['carro', { en: [-15.5, 0, -4.5], gira: 25, carga: 'sacos' }],
    ['barril', { fila: { desde: [13, 0, -5], hasta: [13, 0, -8], n: 3 } }],
    ['roca', { en: [13, 0, -2], tam: 1.3, semilla: 7, musgo: true }],
    ['colina', { en: [-26, 0, -40], radio: 16, alto: 5, color: '#8fae4e' }],
    ['colina', { en: [24, 0, -46], radio: 18, alto: 6, color: '#7fa046' }],
    ['arbol', { dispersa: { n: 14, zona: [-45, -60, 45, -30], semilla: 4, escala: [0.8, 1.4], separa: 6 }, tipo: 'pino', color: '#3f8a3a' }],
  ],
  multitudes: {
    ninos: {
      tipo: 'grupo', en: [-1.4, 0, -0.4], n: 12, zona: [6, 2.4], separa: 0.75, altura: 1.1, tallas: 0.09,
      accion: 'quieto', mira: 'mezcla', semilla: 7, variantes: 6,
      base: { ropa: { color: '#7a9cc0', patron: 'remiendos' },
              variantes: { colores: ['#7a9cc0', '#9b7fb8', '#6fa58a', '#c08a8a', '#b8a46a', '#7fb0b0'], sombreros: ['gorro', 'cinta', 'boina'] } },
      estado: { expresion: 'mareado' },
    },
  },
  banco: {
    centro: [0, 0.5, -2], amplitud: 16,
    figurantes: [[-0.7, 0, 2.3], [8.2, TAR, 1.0]],
    camaras: [
      { pos: [-1.0, 1.0, 8.5], mira: [-0.6, 0.7, 0], focal: 22 },        // p1/p19: general a ras de agua sobre gancho
      { pos: [3.5, 1.9, 7.0], mira: [3.4, 1.6, 1.2], focal: 28 },          // p2/p18: los dos carteles y las camillas
      { pos: [5.6, 0.9, 6.8], mira: [7.9, 1.9, 0.6], focal: 26 },          // p5/p7/p19: el jefe en su tarima, contrapicado
      { pos: [-2.4, 1.7, -2.6], mira: [-3.5, 1.5, -7.0], focal: 28 },      // p13-15: la pizarra y la hoguera
      { pos: [-6.2, 1.9, 8.5], mira: [-10.6, 1.2, 1.2], focal: 28 },       // p8-12: árboles y camillas del islote
      { pos: [1.5, 7.5, 17], mira: [0, 0.5, -3], focal: 22 },              // vista de conjunto
    ],
  },
};
