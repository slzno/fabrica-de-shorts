// Plató «fuerte»: explanada nevada delante de un fuerte de frontera de piedra, con el muro de hielo en el centro.
// Planos 2-5, 8-15, 17, 18. Luz del plató: dia (los planos la cambian a atardecer, noche, amanecer).
import '../piezas/muro-hielo.js';

const PIEDRA = '#b7b3c4';
const NIEVE = '#eef4ff';

// soldados: gris azulado con casco (que no lleven el color de nadie del reparto)
const soldado = (semilla, mira) => ({
  tipo: 'grupo', n: 7, zona: [2.4, 3], separa: 0.75, accion: 'quieto', mira, variantes: 5, semilla,
  base: { ropa: { color: '#7d8fb0', patron: 'botones', color2: '#5d6d8c' }, sombrero: 'casco',
          variantes: { sombreros: ['casco'], colores: ['#7d8fb0', '#7189ab', '#8798b6'] } },
  estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' },
});

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'tierra', color: NIEVE, semilla: 4 }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 170, base: -8, color: '#8fa3d6', color2: '#f4f7ff', semilla: 3 },
    { tipo: 'bosque', distancia: 230, alto: 34, base: -2, color: '#2f6b55', semilla: 5 },
    { tipo: 'colinas', distancia: 140, alto: 18, base: -2, color: '#e6eefc', semilla: 2 },
  ],
  marcas: {
    coronel: [0, 0, -1.2],
    ingeniero: [-2.2, 0, -1.4],
    chico: [2.2, 0, -1.4],
    frente_vidrio: [-1.6, 0, -1.9],
    frente_cafe: [2, 0, -1.9],
    vigia: [3, 0, -4],
    centro: [0, 0, 0],
  },
  piezas: [
    // ── el objeto de la historia
    ['muro_hielo', { en: [0, 0, -3], id: 'muro' }],

    // ── el fuerte, al fondo
    ['muralla', { en: [0, 0, -11], largo: 17, alto: 7, puerta: true, color: PIEDRA, escudo: '#c0392b', id: 'muralla' }],
    ['puerta', { en: [0, 0, -11], abierta: 0 }],
    ['torre', { en: [-10.2, 0, -11], alto: 11, color: PIEDRA, tejado: '#b5473a', bandera: '#c0392b' }],
    ['torre', { en: [10.2, 0, -11], alto: 11, color: PIEDRA, tejado: '#b5473a', bandera: '#c0392b' }],
    ['estandarte', { en: [-5.2, 6.2, -10.18], color: '#c0392b', color2: '#f2c230', emblema: 'torre' }],
    ['estandarte', { en: [5.2, 6.2, -10.18], color: '#c0392b', color2: '#f2c230', emblema: 'torre' }],
    ['antorcha', { en: [-2.4, 3.2, -10.19], fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [2.4, 3.2, -10.19], fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [-7.8, 3.2, -10.19], fuerza: 2, alcance: 7 }],
    ['antorcha', { en: [7.8, 3.2, -10.19], fuerza: 2, alcance: 7 }],
    ['antorcha', { en: [-4.6, 0, -1.6], pie: true, fuerza: 2, alcance: 7 }],
    ['antorcha', { en: [4.6, 0, -1.6], pie: true, fuerza: 2, alcance: 7 }],

    // ── el campamento, entre el muro y la muralla
    ['tienda', { en: [-6.2, 0, -7.2], gira: 18, color: '#f3e8cf', color2: '#2456c8' }],
    ['tienda', { en: [-11, 0, -3.6], gira: 35, radio: 1.5, color: '#f3e8cf', color2: '#2456c8' }],
    ['tienda', { en: [6.4, 0, -6.6], gira: -20, color: '#f3e8cf', color2: '#c0392b' }],
    ['armero', { en: [4.8, 0, -8.6], gira: -8 }],
    ['armero', { en: [-4, 0, -9], gira: 6 }],
    ['hoguera', { en: [-5, 0.01, -4.6], fuerza: 3, alcance: 11, id: 'hoguera' }],
    ['tronco', { en: [-5.2, 0, -5.9], gira: 90 }],
    ['barril', { en: [5.4, 0, -4.4] }],
    ['barril', { en: [6.1, 0, -4.1] }],
    ['barril', { en: [5.75, 1, -4.25], escala: 0.9 }],
    ['barril', { en: [-8.6, 0, -8.6] }],
    ['caja', { en: [6.6, 0, -5.1], gira: 14 }],
    ['caja', { en: [-9.2, 0, -7.6], gira: -10 }],
    ['fardo', { en: [-2.6, 0, -9.3], n: 3 }],
    ['canon', { en: [8.6, 0, -2.6], gira: -150 }],
    ['carro', { en: [-9.6, 0, -0.4], gira: 25, carga: 'barriles' }],
    ['estandarte', { en: [3.2, 0, -6.4], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'torre' }],

    // bloques de hielo de sobra (el material del muro) en primer término
    ['bloque_hielo', { en: [-4.9, 0, 0.9], tipo: 'vidrio', gira: 12 }],
    ['bloque_hielo', { en: [-4.6, 0.62, 0.95], tipo: 'vidrio', gira: -6 }],
    ['bloque_hielo', { en: [4.9, 0, 0.8], tipo: 'cafe', gira: -14 }],
    ['saco', { en: [5.9, 0, 0.6], color: '#9a6232' }],
    ['saco', { en: [6.2, 0, 1.2], tumbado: true, color: '#9a6232' }],

    // primer término (delante de la cámara general)
    ['roca', { en: [-2.6, 0, 6.2], tam: 0.9, color: '#a3a7bd', semilla: 11 }],
    ['bloque_hielo', { en: [2.4, 0, 6.4], tipo: 'cafe', gira: 30 }],
    ['bloque_hielo', { en: [1.2, 0, 7.2], tipo: 'vidrio', gira: -20 }],
    ['barril', { en: [-1.2, 0, 8.4], escala: 0.9 }],
    ['tronco', { en: [3.4, 0, 9], gira: 20 }],
    ['arbol', { en: [-4.6, 0, 9.5], tipo: 'pino', alto: 6, color: '#2f7a4a', tronco: '#6b4226', semilla: 3 }],
    ['arbol', { en: [5.4, 0, 11], tipo: 'pino', alto: 7, color: '#2f7a4a', tronco: '#6b4226', semilla: 4 }],
    // rocas y empalizada que rompen las rectas
    ['roca', { en: [-3.4, 0, 3.4], tam: 0.7, color: '#a3a7bd', semilla: 2 }],
    ['roca', { en: [3.9, 0, 3.8], tam: 0.55, color: '#a3a7bd', semilla: 5 }],
    ['roca', { en: [-12, 0, -9.6], tam: 1.6, color: '#a3a7bd', semilla: 8 }],
    ['valla', { en: [-13.5, 0, 1], largo: 6, gira: 80, tipo: 'madera' }],
    ['valla', { en: [13.5, 0, 1], largo: 6, gira: -80, tipo: 'madera' }],

    // pinos fuera del fuerte
    ['arbol', { dispersa: { n: 26, zona: [-42, -34, 42, 22], semilla: 7, libre: [[0, -4, 13]], separa: 5, escala: [0.9, 1.6] },
      tipo: 'pino', alto: 7, color: '#2f7a4a', tronco: '#6b4226' }],
    ['montana', { en: [-70, 0, -150], radio: 40, alto: 55, color: '#7d8fc0', semilla: 2 }],
    ['montana', { en: [80, 0, -170], radio: 45, alto: 62, color: '#8796c8', semilla: 6 }],
  ],
  multitudes: {
    tropa: { ...soldado(3, 'der'), en: [-5.8, 0, 0.6] },
    tropa_der: { ...soldado(9, 'izq'), en: [5.9, 0, 0.6] },
  },
  banco: {
    centro: [0, 0, -2],
    amplitud: 16,
    figurantes: [[0, 0, -1.2], [2.2, 0, -1.4]],   // coronel y chico
    camaras: [
      // 0 · plano 2: general alto desde +Z
      { a: [0, 0, -3], alto: 21, apunta: 0.5, lado: 0, altura: 30, focal: 28 },
      // 1 · plano 3: conjunto a los tres delante del muro
      { a: [0, 1.1, -1.6], alto: 4.6, apunta: 0.5, lado: 0, altura: 4, focal: 35 },
      // 2 · planos 4, 5, 8, 9, 15: medio del coronel
      { a: 'figurante1', plano: 'medio', lado: -12, focal: 50 },
      // 3 · planos 10, 18: entero del lado vidrio
      { a: [-2, 1.2, -2.6], alto: 5.2, apunta: 0.4, lado: -14, altura: 5, focal: 35 },
      // 4 · plano 11: general del muro
      { a: 'muro', alto: 8, apunta: 0.4, lado: 0, altura: 8, focal: 35 },
      // 5 · planos 12, 13: detalle de la cara de vidrio
      { a: [-1.6, 1.9, -2.55], alto: 1.8, apunta: 0.5, lado: 10, altura: 3, focal: 50 },
      // 6 · planos 14, 17: medio de la cara café
      { a: [2, 1.2, -2.55], alto: 3, apunta: 0.5, lado: -16, altura: 4, focal: 45 },
    ],
  },
};
