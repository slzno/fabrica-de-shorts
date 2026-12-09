// Plató «lago» (planos 1, 6, 7): un lago helado en invierno, de día. El chico y su molde a la derecha, el ingeniero y su
// agujero en el hielo a la izquierda; detrás, el lago helado, pinos y montañas nevadas.
import '../piezas/muro-hielo.js';

const NIEVE_ROCA = '#e9f2ff';

export default {
  luz: { base: 'dia', sol: { az: 58, el: 24 } },
  cielo: { nubes: 7 },
  suelo: '#eef6ff',
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 140, base: -8, color: '#8fa3d6', color2: '#f4f8ff', semilla: 3 },
    { tipo: 'colinas', distancia: 230, alto: 40, base: -3, color: '#dbe8f8', semilla: 4 },
    { tipo: 'bosque', distancia: 120, alto: 16, base: -1, color: '#2e6b58', semilla: 2 },
  ],
  marcas: {
    chico: [1.6, 0, 1.2],
    ingeniero: [-1.8, 0, 0.6],
    hoyo: [-2.6, 0, -1.2],
    molde: [0.6, 0, 1.2],
  },
  piezas: [
    // el lago helado y el agujero
    ['charco', { en: [-1, 0.012, -5], ancho: 15, fondo: 9, color: '#a8dcf5', borde: '#d6ecfb' }],
    ['charco', { en: [-2.6, 0.022, -1.2], ancho: 1.3, fondo: 0.8, color: '#1f4f7a', borde: '#ffffff', id: 'hoyo' }],
    ['charco', { en: [-6.5, 0.018, -3.2], ancho: 1.1, fondo: 0.6, color: '#2a5f8c', borde: '#ffffff' }],
    // montañas de fondo medio
    ['montana', { en: [-40, 0, -150], radio: 36, alto: 48, semilla: 2 }],
    ['montana', { en: [25, 0, -120], radio: 30, alto: 40, semilla: 5 }],
    ['montana', { en: [70, 0, -170], radio: 40, alto: 55, semilla: 8 }],
    // pinos alrededor del lago
    ['arbol', { tipo: 'pino', color: '#2f8a5c', dispersa: { n: 22, zona: [-30, -30, 30, -10], semilla: 7, separa: 3.5, escala: [0.9, 1.6] } }],
    ['arbol', { tipo: 'pino', color: '#3a9a63', dispersa: { n: 8, zona: [-16, -10, 16, 3], semilla: 11, separa: 3, escala: [0.8, 1.3], libre: [[-1, -5, 8.5], [0, 1, 6]] } }],
    ['arbol', { en: [6.5, 0, -2.5], tipo: 'pino', color: '#2f8a5c', alto: 6, semilla: 3 }],
    ['arbol', { en: [-8.8, 0, -1.2], tipo: 'pino', color: '#3a9a63', alto: 5.5, semilla: 4 }],
    // el rincón del chico (derecha): molde, cubo, sacos de aserrín, pila café
    ['bloque_hielo', { en: [0.6, 0, 1.2], tipo: 'vidrio', id: 'molde' }],
    ['cubo', { en: [1.1, 0, 1.6], agua: '#c79a5c', color: '#8a96a8', id: 'cubo_chico' }],
    ['saco', { en: [2.25, 0, 1.6], color: '#d9b680', gira: -12 }],
    ['saco', { en: [2.05, 0, 2.25], color: '#cfa970', tumbado: true, gira: 70 }],
    ['fardo', { en: [1.7, 0, -0.1], n: 3, color: '#d2b38a', semilla: 2 }],
    ['bloque_hielo', { en: [2.5, 0, 0.5], tipo: 'cafe', gira: 3 }],
    ['bloque_hielo', { en: [3.5, 0, 0.5], tipo: 'cafe', gira: -2 }],
    ['bloque_hielo', { en: [4.5, 0, 0.5], tipo: 'cafe', gira: 4 }],
    ['bloque_hielo', { en: [3.0, 0.62, 0.5], tipo: 'cafe', gira: -3, id: 'pila_cafe' }],
    ['bloque_hielo', { en: [4.0, 0.62, 0.5], tipo: 'cafe', gira: 2 }],
    // el rincón del ingeniero (izquierda): pila de vidrio, tocón con hacha
    ['bloque_hielo', { en: [-2.95, 0, 0.3], tipo: 'vidrio', gira: -3 }],
    ['bloque_hielo', { en: [-3.95, 0, 0.3], tipo: 'vidrio', gira: 2 }],
    ['bloque_hielo', { en: [-4.95, 0, 0.3], tipo: 'vidrio', gira: -2 }],
    ['bloque_hielo', { en: [-3.45, 0.62, 0.3], tipo: 'vidrio', gira: 3, id: 'pila_vidrio' }],
    ['bloque_hielo', { en: [-4.45, 0.62, 0.3], tipo: 'vidrio', gira: -2 }],
    ['bloque_hielo', { en: [-3.4, 0, -1.9], tipo: 'vidrio', gira: 25 }],
    ['tocon', { en: [-0.9, 0, -0.9], hacha: true }],
    // en medio: barril de agua, caja, trastos
    ['barril', { en: [-0.15, 0, 0.0], color: '#a9703c' }],
    ['caja', { en: [4.6, 0, -1.1], tipo: 'madera', tam: 0.8, gira: 15 }],
    ['caja', { en: [4.5, 0.8, -1.1], tipo: 'madera', tam: 0.55, gira: -10 }],
    ['carro', { en: [7.2, 0, -4.2], carga: 'sacos', gira: -20 }],
    ['valla', { en: [-6.5, 0, 1.8], largo: 3.5, tipo: 'madera', gira: 10 }],
    ['tienda', { en: [-10, 0, -9], color: '#f3e8cf', color2: '#2f6fb8', radio: 1.5, alto: 2.8 }],
    // montones de nieve y rocas nevadas (rompen las rectas)
    ['roca', { en: [-1.4, 0, 2.6], tam: 0.7, color: NIEVE_ROCA, semilla: 2 }],
    ['roca', { en: [5.6, 0, 1.4], tam: 1.1, color: NIEVE_ROCA, semilla: 4 }],
    ['roca', { en: [-6.2, 0, -0.4], tam: 1.3, color: '#b9bfd6', semilla: 6 }],
    ['roca', { en: [8.5, 0, -0.5], tam: 1.6, color: NIEVE_ROCA, semilla: 9 }],
    ['roca', { en: [3.2, 0, 3.4], tam: 0.5, color: NIEVE_ROCA, semilla: 12 }],
  ],
  banco: {
    centro: [0, 0, 0.6],
    amplitud: 12,
    figurantes: [[-1.8, 0, 0.6], [1.6, 0, 1.2]],
    camaras: [
      // plano 1: el chico (figurante2) y el molde, de frente
      { a: [1.1, 0, 1.2], alto: 2.9, apunta: 0.4, altura: 10, focal: 40 },
      // plano 1, ráfaga a primer
      { a: 'figurante2', plano: 'primer', lado: -10, focal: 50 },
      // plano 6: americano lateral del ingeniero
      { a: 'figurante1', plano: 'americano', lado: -20, focal: 35 },
      // plano 6: detalle de la pila de vidrio
      { a: 'pila_vidrio', plano: 'detalle', lado: -10 },
      // plano 7: chico y cubo
      { a: [1.35, 0, 1.45], alto: 2.2, apunta: 0.4, altura: 10, lado: 8, focal: 40 },
      // plano 7: ráfaga a la pila café
      { a: 'pila_cafe', plano: 'americano', lado: 12 },
      // general de situación
      { a: [0, 0, 0], alto: 9, apunta: 0.3, altura: 14, focal: 28 },
    ],
  },
};
