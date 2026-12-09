// patio_verano: el mismo vivero en verano, con los arbolitos bajos y de tronco gordísimo. Atardecer (planos 14-15) y
// noche (16-17). Lo común, en patio_base.js. Marcas e ids como en patio.js (sin multitud).
import { patio } from './patio_base.js';

const base = patio({ verano: true });

export default {
  ...base,
  luz: 'atardecer',
  banco: {
    centro: [0.5, 0, -1.5],
    figurantes: [[-0.25, 0, 0.6], [3.2, 0, -4.4]],
    camaras: [
      // 1 · plano 14: entero de terremoto + heroe (lado −12)
      { a: [0.15, 0, 0.45], plano: 'entero', apunta: 0.45, lado: -12 },
      // 2 · plano 14: primer del tronco gordo
      { a: 'heroe', plano: 'primer', apunta: 0.3 },
      // 3 · plano 15: conjunto (lado 20)
      { a: [1.2, 0, -0.6], plano: 'conjunto', apunta: 0.35, lado: 20 },
      // 4 · plano 15: medio del alcalde asomado a la valla (lado −10)
      { a: 'figurante2', plano: 'medio', lado: -10 },
      // 5 · plano 16: medio de terremoto (lado 15)
      { a: 'figurante1', plano: 'medio', lado: 15 },
      // 6 · plano 17: detalle del tronco
      { a: 'heroe', plano: 'detalle', apunta: 0.25, focal: 50 },
    ],
  },
};
