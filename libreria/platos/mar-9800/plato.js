// Plató «mar»: el Atlántico abierto con el convoy (planos 2, 3, 6, 17). Proas a +X; la cámara mira desde +Z.
//   vecina en el centro (0, 0, 0); heroe delante y a la derecha (14, 0, 10); los mercantes al fondo.
//   Flotación de las corbetas en y = 0, cubierta en y = 2.
import '../piezas/flota.js';
import '../piezas/mar-cresta.js';
import '../piezas/mar-estela.js';
import '../piezas/mar-humo.js';
import '../piezas/mar-gaviota.js';

const VECINA = [0, 0, 0], HEROE = [14, 0, 10], M1 = [-14, 0, -30], M2 = [22, 0, -44];
const mas = (a, b) => a.map((v, i) => v + b[i]);
const OXIDO = '#b5654a';

export default {
  luz: { base: 'dia', sol: { az: 58, el: 30 } },
  cielo: { nubes: 9 },
  suelo: false,
  marcas: {
    heroe: HEROE,
    vecina: VECINA,
    mercante1: M1,
    mercante2: M2,
    geiser: [-15, 0, -7],              // 9 m a popa de la vecina, al otro lado (se ve detrás de su popa desde +Z)
    geiser_heroe: [34, 0, 10],         // 20 m por delante de la proa del héroe (proa en x = 23)
    cubierta_vecina: [-3.3, 2, 0.9],   // en su cubierta, entre el cañón de popa y la chimenea
    cubierta_heroe: [18.2, 2, 10.9],   // en la cubierta del héroe, entre el puente y el erizo
  },
  piezas: [
    ['mar', { en: [0, 0, -120], ancho: 900, fondo: 700, color: '#2a83d8', velocidad: 0.5 }],
    // el convoy
    ['corbeta', { en: VECINA, id: 'vecina', cargas: true, numero: 'K-31', color: '#8fa6c8', franja: '#2456c8', bandera: '#2456c8' }],
    ['corbeta', { en: HEROE, id: 'heroe', erizo: true, numero: 'K-24', franja: '#f2a516' }],
    ['corbeta', { en: M1, id: 'mercante1', escala: 1.2, color: OXIDO, franja: '#f2c230', numero: '', bandera: '#3a8f4a' }],
    ['corbeta', { en: M2, id: 'mercante2', escala: 1.2, color: OXIDO, franja: '#f2c230', numero: '', bandera: '#3a8f4a' }],
    // el resto del convoy, lejos
    ['corbeta', { en: [-62, 0, -105], escala: 1.3, color: '#a85a44', franja: '#f2c230', numero: '' }],
    ['corbeta', { en: [48, 0, -120], escala: 1.3, color: '#7d6a5a', franja: '#e8e0c8', numero: '' }],
    ['corbeta', { en: [-10, 0, -165], escala: 1.3, color: OXIDO, franja: '#f2c230', numero: '' }],
    ['corbeta', { en: [-95, 0, -60], escala: 1.0, color: '#8fa0b4', numero: '' }],
    // espuma de los barcos
    ['mar_estela', { en: VECINA, largo: 24 }],
    ['mar_estela', { en: HEROE, largo: 24 }],
    ['mar_estela', { en: M1, eslora: 21.6, manga: 3.8, largo: 28 }],
    ['mar_estela', { en: M2, eslora: 21.6, manga: 3.8, largo: 28 }],
    ['mar_estela', { en: [-62, 0, -105], eslora: 23.4, manga: 4.2, largo: 30 }],
    ['mar_estela', { en: [48, 0, -120], eslora: 23.4, manga: 4.2, largo: 30 }],
    // humo de las chimeneas (boca a x −1,8, y 4,8 de la corbeta)
    ['mar_humo', { en: mas(VECINA, [-1.8, 4.8, 0]) }],
    ['mar_humo', { en: mas(HEROE, [-1.8, 4.8, 0]) }],
    ['mar_humo', { en: mas(M1, [-2.16, 5.76, 0]), escala: 0.55, color: '#5d6070', color2: '#9a9daa' }],
    ['mar_humo', { en: mas(M2, [-2.16, 5.76, 0]), escala: 0.55, color: '#5d6070', color2: '#9a9daa' }],
    ['mar_humo', { en: [-64.3, 6.2, -105], escala: 0.6, color: '#5d6070', color2: '#9a9daa', largo: 9 }],
    ['mar_humo', { en: [45.7, 6.2, -120], escala: 0.6, color: '#5d6070', color2: '#9a9daa', largo: 9 }],
    // olas con espuma por todo el mar (libres el convoy, los géiseres y el primer término de las cámaras)
    ['mar_cresta', { dispersa: { n: 34, zona: [-90, -150, 90, 45], semilla: 7, escala: [0.8, 1.6], separa: 7,
      libre: [[0, 0, 13], [14, 10, 13], [-14, -30, 14], [22, -44, 14], [-15, -7, 6], [34, 10, 7], [-8, 22, 7], [14, 30, 8]] } }],
    ['mar_cresta', { en: [-12, 0, 12], largo: 3, fase: 1 }],
    ['mar_cresta', { en: [3, 0, 14], largo: 2.6, fase: 2.4 }],
    ['mar_cresta', { en: [26, 0, 20], largo: 3, fase: 0.7 }],
    ['mar_cresta', { en: [-22, 0, 3], largo: 2.8, fase: 3.1 }],
    ['mar_cresta', { dispersa: { n: 10, zona: [-30, 22, 40, 50], semilla: 11, escala: [0.9, 1.4], separa: 8, libre: [[14, 42, 5]] } }],
    // gaviotas
    ['mar_gaviota', { en: [-6, 9.5, 2], gira: 15, fase: 0 }],
    ['mar_gaviota', { en: [-11, 11, -3], gira: -10, fase: 1.7 }],
    ['mar_gaviota', { en: [6, 12.5, 4], gira: 170, fase: 3.1 }],
    ['mar_gaviota', { en: [20, 10, 6], gira: 5, fase: 4.4 }],
    ['mar_gaviota', { en: [27, 13, 12], gira: -25, fase: 2.2 }],
  ],
  multitudes: {
    tripulacion: {
      tipo: 'fila', en: [3.9, 2, 0.95], hasta: [7.7, 2, 0.95], n: 7, mira: 'mezcla', accion: 'vitorea', variantes: 6, semilla: 4,
      base: { ropa: { color: '#ffffff', patron: 'liso' }, sombrero: 'gorro', variantes: { colores: ['#ffffff', '#f4f6fb'], sombreros: ['gorro'] } },
      estado: { expresion: 'risa' },
    },
  },
  banco: {
    centro: [4, 0, -8],
    amplitud: 40,
    figurantes: [[-3.3, 2, 0.9], [18.2, 2, 10.9]],
    camaras: [
      // plano 2: gran general del convoy desde algo de altura
      { pos: [10, 20, 56], mira: [4, 1, -16], focal: 26 },
      // plano 3: conjunto de la vecina de costado, el vecino en su popa y el mar del géiser detrás
      { pos: [-5, 4.5, 24], mira: [-5, 4, 0], focal: 28 },
      // plano 6: general de la vecina (tripulación a proa, géiseres detrás)
      { pos: [-4, 6, 34], mira: [-4, 5, -2], focal: 26 },
      // plano 17: general del héroe con geiser_heroe delante de su proa
      { pos: [14, 5, 42], mira: [21, 4, 9], focal: 26 },
    ],
  },
};
