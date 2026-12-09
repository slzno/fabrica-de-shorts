// patio (primavera): el vivero del aprendiz al amanecer (plano 1) y de día (planos 5-8). Lo común, en patio_base.js.
// Marcas: terremoto, alcalde_puerta, alcalde, valla_alcalde. Piezas con id: heroe, reloj, porton (partes.hoja), caseta,
// fila<f>_<n> (los 12 arbolitos). Multitud `mirones` tras la valla (solo para el plano 8).
import { patio } from './patio_base.js';

const base = patio({ verano: false });

export default {
  ...base,
  luz: 'amanecer',
  multitudes: {
    mirones: {
      tipo: 'grupo', en: [0, 0, -6.6], n: 14, zona: [10, 1.6], accion: 'vitorea', mira: 'mezcla', semilla: 4, variantes: 7,
      base: {
        ropa: { color: '#d1495b' }, pelo: 'corto', colorPelo: '#4a3020',
        variantes: { colores: ['#d1495b', '#3fa34d', '#5fa8d3', '#9b5de5', '#2ec4b6', '#e05780', '#f2d03b', '#7bc96f'], sombreros: ['sombrero', 'boina', 'gorro', 'visera', null] },
      },
      estado: { expresion: 'risa' },
    },
  },
  banco: {
    centro: [0.5, 0, -1.5],
    figurantes: [[-0.25, 0, 0.6], [1.9, 0, 1.0]],
    camaras: [
      // 1 · plano 1: medio de terremoto + heroe (lado −15, altura 5)
      { a: [0.15, 0, 0.45], plano: 'medio', apunta: 0.5, lado: -15, altura: 5 },
      // 2 · plano 5: entero de terremoto (lado −20)
      { a: 'figurante1', plano: 'entero', lado: -20 },
      // 3 · plano 5/8: conjunto de las filas contra la valla (lado 0, altura 6)
      { a: [0.4, 0, -0.6], plano: 'conjunto', apunta: 0.35, lado: 0, altura: 6 },
      // 4 · plano 6: detalle del reloj
      { a: 'reloj', plano: 'detalle', lado: 0 },
      // 5 · plano 7: conjunto del alcalde en la puerta (lado −25)
      { a: [5.2, 0, -5.6], plano: 'conjunto', apunta: 0.4, lado: -25 },
      // 6 · plano 6: primer de terremoto + heroe (lado 18)
      { a: [0.15, 0, 0.45], plano: 'primer', apunta: 0.6, lado: 18 },
    ],
  },
};
