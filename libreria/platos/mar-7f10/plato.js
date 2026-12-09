// El mar del Caribe: el roble delante (izquierda) y el de cobre detrás (derecha). Luz por plano: dia, atardecer, noche.
import '../piezas/navio.js';
const CUB = 1.45;   // altura de la cubierta con escala 1.4
export default {
  luz: 'dia',
  cielo: { nubes: 8 },
  suelo: false,
  fondos: [{ tipo: 'colinas', distancia: 420, alto: 34, base: -2, color: '#3f9d5a' }],
  marcas: { roble: [-4, 0, -3], cobre: [6, 0, -11], roble_cubierta: [-4.6, CUB, -2.6], roble_proa: [-1.6, CUB, -2.6], cobre_cubierta: [5.6, CUB, -10.6] },
  piezas: [
    ['mar', { en: [0, 0, 0], color: '#1f9bd0' }],
    ['navio', { en: 'roble', escala: 1.4, color: '#c48a4a', vela: '#fff6e0', color2: '#c0392b', id: 'roble' }],
    ['navio', { en: 'roble', escala: 1.4, color: '#c48a4a', vela: '#fff6e0', color2: '#c0392b', agujeros: true, semilla: 4, id: 'roble_roto' }],
    ['navio', { en: 'cobre', escala: 1.4, forro: '#ef7d3a', color: '#9a6535', color2: '#2a9d8f', id: 'cobre' }],
    ['navio', { en: 'cobre', escala: 1.4, forro: '#3fb58f', color: '#9a6535', color2: '#2a9d8f', id: 'cobre_verde' }],
    ['banderines', { en: [-4.2, 4.2, -3], largo: 8, n: 12, caida: 0.8 }],
    ['barril', { fila: { desde: [6.6, CUB, -11.2], hasta: [8.2, CUB, -11.2], n: 3 }, alto: 0.7 }],
    ['barril', { en: [7.4, CUB + 0.7, -11.2], alto: 0.7 }],
  ],
  banco: { centro: [0, 1.5, -6], amplitud: 22 },
};
