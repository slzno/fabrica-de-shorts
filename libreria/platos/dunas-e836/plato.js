// El desierto de arena: dunas suaves, dos carriles de huellas (la del campeón, honda y estrecha; la del chico, plana).
import '../piezas/camioneta.js';
export default {
  luz: 'atardecer',
  cielo: { nubes: 5 },
  suelo: '#eeb468',
  fondos: [
    { tipo: 'dunas', distancia: 300, alto: 60, base: -4, color: '#f2a756' },
    { tipo: 'dunas', distancia: 520, alto: 90, base: -8, color: '#e08a4a', semilla: 3 },
  ],
  marcas: { roja: [1.5, 0, 1.2], vieja: [-4.5, 0, -1.6], chico: [-2.2, 0, 0.6], huella_roja: [-6, 0, 1.2], huella_vieja: [-12, 0, -1.6] },
  piezas: [
    ['camioneta', { en: 'roja', id: 'roja', color: '#e0262b', color2: '#ffffff', numero: '1', barro: true }],
    ['camioneta', { en: 'vieja', id: 'vieja_flat', color: '#3f7fd9', color2: '#f2c230', numero: '7', abollada: true, desinflada: 1 }],
    // huellas: la roja, dos surcos estrechos y oscuros; la del chico, dos bandas anchas y claras
    ['camino', { en: [-12, 0.015, 1.2 + 0.83], largo: 24, ancho: 0.32, gira: 90, color: '#a8662e', id: 'surco1' }],
    ['camino', { en: [-12, 0.015, 1.2 - 0.83], largo: 24, ancho: 0.32, gira: 90, color: '#a8662e', id: 'surco2' }],
    ['camino', { en: [-18, 0.012, -1.6 + 0.83], largo: 24, ancho: 0.62, gira: 90, color: '#e3a85c' }],
    ['camino', { en: [-18, 0.012, -1.6 - 0.83], largo: 24, ancho: 0.62, gira: 90, color: '#e3a85c' }],
    ['colina', { en: [-25, 0, -30], radio: 18, alto: 5, color: '#f0b062' }],
    ['colina', { en: [30, 0, -36], radio: 22, alto: 7, color: '#eba55a' }],
    ['cactus', { dispersa: { n: 8, zona: [-40, -40, 40, -8], semilla: 9, separa: 8 } }],
    ['roca', { dispersa: { n: 6, zona: [-30, -20, 30, 6], semilla: 7, libre: [[-3, 0, 9]], escala: [0.4, 1], color: '#c98a5a' } }],
  ],
  banco: { centro: [-1, 0, 0], amplitud: 14 },
};
