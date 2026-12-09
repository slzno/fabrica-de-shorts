// La bodega del barco de roble: el carpintero ante un trozo del casco (tabla_sana o tabla_comida, en el mismo sitio).
import '../piezas/navio.js';
export default {
  luz: 'interior_calido',
  sala: { ancho: 6, fondo: 5, alto: 3, pared: '#8a5a33', suelo: 'tablones', techo: '#5b3a29' },
  marcas: { carpintero: [-1.0, 0, -1.2], tabla: [0.5, 0.55, -2.4] },
  piezas: [
    ['navio', { tabla: true, en: 'tabla', color: '#c48a4a', id: 'tabla_sana' }],
    ['navio', { tabla: true, en: 'tabla', color: '#a7743d', agujeros: true, semilla: 7, id: 'tabla_comida' }],
    ['lampara', { tipo: 'techo', en: [0, 3, -0.8], alto: 0.9, color: '#c9962f' }],
    ['barril', { en: [2.3, 0, -1.6] }], ['barril', { en: [2.4, 0, -0.6], alto: 0.8 }],
    ['saco', { en: [-2.4, 0, -1.8] }], ['saco', { en: [-2.5, 0, -1], tumbado: true }],
    ['cubo', { en: [1.3, 0, -1.2] }],
  ],
  banco: { centro: [0, 1, -1.5], amplitud: 6 },
};
