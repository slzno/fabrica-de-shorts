// La línea de salida de la carrera, en el borde del desierto, con el primer tramo de asfalto a lo largo de X.
import '../piezas/camioneta.js';
export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: '#e9bb72',
  fondos: [
    { tipo: 'dunas', distancia: 420, alto: 70, base: -6, color: '#f0b45e' },
    { tipo: 'montanas', distancia: 600, alto: 120, base: -10, color: '#c97a5a' },
  ],
  marcas: {
    vieja: [-3.2, 0, 0], roja: [3.2, 0, 0.2], chico: [-1.4, 0, 1.6], campeon: [5.6, 0, 1.4], juez: [0.3, 0, 2.4],
    publico: [0, 0, -7.5], meta: [0, 0, -3.6], lejos: [40, 0, 0],
  },
  piezas: [
    ['carretera', { en: [10, 0.01, 0], largo: 80, ancho: 7, aceras: false }],
    ['camioneta', { en: 'vieja', id: 'vieja', color: '#3f7fd9', color2: '#f2c230', numero: '7', abollada: true }],
    ['camioneta', { en: 'vieja', id: 'vieja_flat', color: '#3f7fd9', color2: '#f2c230', numero: '7', abollada: true, desinflada: 1 }],
    ['camioneta', { en: 'roja', id: 'roja', color: '#e0262b', color2: '#ffffff', numero: '1' }],
    ['pancarta', { en: [0, 0, -3.6], ancho: 12, alto: 4.2, texto: 'SALIDA', fondo: '#1d1a26', color: '#ffffff', id: 'pancarta' }],
    ['banderines', { en: [0, 4.6, -4.6], largo: 14, n: 18 }],
    ['tienda', { en: [-10, 0, -8], color2: '#e0262b' }],
    ['tienda', { en: [10, 0, -9], color2: '#2456c8' }],
    ['cartel', { en: [-8, 0, 3], tipo: 'flecha', texto: '300 KM', id: 'flecha' }],
    ['cactus', { dispersa: { n: 14, zona: [-50, -40, 60, -12], semilla: 4, separa: 7 } }],
    ['roca', { dispersa: { n: 10, zona: [-40, -30, 50, 10], semilla: 2, libre: [[0, 0, 14]], escala: [0.5, 1.3], color: '#c98a5a' } }],
  ],
  multitudes: {
    publico: { tipo: 'formacion', en: 'publico', filas: 3, columnas: 14, separa: [0.9, 1.0], escalon: 0.3, accion: 'quieto', variantes: 6, semilla: 5, mira: 'mezcla',
      base: { ropa: { color: '#9b59b6' }, variantes: { colores: ['#9b59b6', '#e67e22', '#16a085', '#f1c40f', '#e84393', '#5dade2'], sombreros: ['gorra', 'sombrero', null] } },
      estado: { expresion: 'risa' } },
  },
  banco: { centro: [0, 0, 0], amplitud: 16 },
};
