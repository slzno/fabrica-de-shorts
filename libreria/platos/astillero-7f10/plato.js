// El astillero del puerto, de día: los dos barcos en seco sobre sus calzos, el de cobre (izquierda) y el de roble (derecha).
import '../piezas/navio.js';
export default {
  luz: 'dia',
  cielo: { nubes: 10 },
  suelo: { textura: { tipo: 'tablones', color: '#c49a64' } },
  fondos: [
    { tipo: 'colinas', distancia: 320, alto: 50, base: -3, color: '#5fae4a' },
    { tipo: 'pueblo', distancia: 150, alto: 22, base: -2 },
  ],
  marcas: { aprendiz: [-3.2, 0, 1.4], maestro: [4.6, 0, 1.3], almirante: [0.6, 0, 2.4], cobre: [-5, 0, -1.5], roble: [6, 0, -2], gente: [0.5, 0, -7.5] },
  piezas: [
    ['mar', { en: [0, 0, -168] }],
    ['navio', { en: 'cobre', escala: 1.5, calado: -0.45, forro: '#ef7d3a', color: '#9a6535', vela: '#f6eedb', color2: '#2a9d8f', id: 'cobre' }],
    ['navio', { en: 'roble', escala: 1.5, calado: -0.45, color: '#c48a4a', vela: '#fff6e0', color2: '#c0392b', id: 'roble' }],
    ['caja', { fila: { desde: [-8.5, 0, -1.5], hasta: [-1.5, 0, -1.5], n: 4 }, tam: [0.5, 0.45, 1.2] }],
    ['caja', { fila: { desde: [2.5, 0, -2], hasta: [9.5, 0, -2], n: 4 }, tam: [0.5, 0.45, 1.2] }],
    ['escalera_mano', { en: [-2.2, 0, -0.3], alto: 2.6 }],
    ['barril', { en: [-8.6, 0, 1.6] }], ['barril', { en: [-9.3, 0, 2.2], alto: 0.8 }],
    ['fardo', { en: [9.5, 0, 1.8], n: 4 }],
    ['cubo', { en: [-2.8, 0, 2.2], agua: '#c96f3a' }],
    ['banderines', { en: [0, 4.6, -6], largo: 14, n: 18 }],
    ['estandarte', { en: [0.6, 4, -6.5], mastil: true, color: '#2456c8', emblema: 'corona' }],
    ['canon', { en: [8.5, 0, 4.5], gira: 200 }],
  ],
  multitudes: {
    gente: { tipo: 'grupo', en: 'gente', n: 22, zona: [12, 3], accion: 'quieto', variantes: 6, semilla: 4,
             base: { ropa: { color: '#7f8fa6' }, sombrero: 'gorro', variantes: { sombreros: ['gorro', 'boina', 'sombrero', null], colores: ['#7f8fa6', '#a37b5b', '#5d7d5a', '#9c5b7a'] } },
             estado: { expresion: 'risa' } },
  },
  banco: { centro: [0, 1.5, -1], amplitud: 18 },
};
