// La última duna, la más alta: una ladera enorme que sube hacia la derecha, con el sol rojo detrás.
import '../piezas/camioneta.js';
export default {
  luz: { base: 'atardecer', sol: { az: 55, el: 16 } },
  cielo: { nubes: 4 },
  suelo: '#eaa95e',
  fondos: [{ tipo: 'dunas', distancia: 380, alto: 80, base: -6, color: '#d9814a' }],
  marcas: { pie: [-3, 0, 2], roja: [0, 0, 2], vieja: [4.5, 1.6, -3.5], cumbre: [10, 7, -14] },
  piezas: [
    ['colina', { en: [12, 0, -16], radio: 22, alto: 12, color: '#ffd08a', id: 'duna' }],
    ['colina', { en: [-26, 0, -30], radio: 16, alto: 5, color: '#e9a457' }],
    ['camioneta', { en: 'roja', id: 'roja', color: '#e0262b', color2: '#ffffff', numero: '1', barro: true }],
    ['camioneta', { en: 'vieja', id: 'vieja_flat', color: '#3f7fd9', color2: '#f2c230', numero: '7', abollada: true, desinflada: 1, gira: [0, 0, 14] }],
    ['cactus', { dispersa: { n: 5, zona: [-30, -30, -6, -6], semilla: 5, separa: 7 } }],
    ['roca', { dispersa: { n: 5, zona: [-20, -10, 0, 8], semilla: 3, libre: [[0, 2, 6]], escala: [0.4, 0.9], color: '#c98a5a' } }],
  ],
  banco: { centro: [1, 0, -2], amplitud: 18 },
};
