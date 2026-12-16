// Plató `tormenta`: el mismo `cerro` de noche con aguacero. Mismas marcas y mismos id (liso, colador, terraplen, monton,
// carretilla, farola, cubo); además `lluvia` (piezas.lluvia.visible = false la oculta en un plano).
import cerro from './cerro.js';
import '../piezas/malecon-lluvia.js';

const mojado = ([nombre, o]) => {
  if (nombre === 'cerro_terraplen') return [nombre, { ...o, color: '#5a3a22', hierba: '#2f7a34' }];
  if (nombre === 'casa') return [nombre, { ...o, luces: true }];
  if (nombre === 'farola') return [nombre, { ...o, fuerza: 3.2, alcance: 14 }];
  return [nombre, o];
};

export default {
  ...cerro,
  luz: {
    base: 'noche',
    sol: { az: 150, el: 48, fuerza: 0.7 },
    cielo: { arriba: '#0a0f34', medio: '#1a2468', horizonte: '#34418f', tamDisco: 0.4, halo: 0.12, estrellas: 0 },
    nubes: { luz: '#4c5696', sombra: '#1d2458' },
    niebla: { color: '#243070', cerca: 20, lejos: 170 },
    tarjeta: { dir: 0.6, amb: 3.0 },
  },
  cielo: { nubes: 22 },
  fondos: cerro.fondos.map((f) => (f.tipo === 'pueblo' ? { ...f, luces: true, encendidas: 0.45 } : f)),
  piezas: [
    ...cerro.piezas.map(mojado),
    ['malecon_lluvia', { id: 'lluvia', zona: [-16, -7, 16, 13], alto: 13, n: 1200 }],
    // luces para que los muros y la gente se vean
    ['farola', { id: 'farola2', en: [-8.9, 0, 1.0] }],
    ['antorcha', { en: [0.95, 0, 0.75], pie: true }],
    ['antorcha', { en: [-9.4, 0, 3.6], pie: true }],
    // charcos
    ['charco', { en: [4.6, 0.01, 4.3], ancho: 2.4, fondo: 1.3 }],
    ['charco', { en: [2.6, 0.01, 8.2], ancho: 1.8, fondo: 1.1 }],
    ['charco', { en: [-10.5, 0.01, 5.6], ancho: 2.2, fondo: 1.2 }],
    ['charco', { en: [8.8, 0.01, 5.8], ancho: 1.6, fondo: 1 }],
    ['charco', { en: [0.5, 0.01, 12.5], ancho: 2.6, fondo: 1.5 }],
  ],
  banco: {
    ...cerro.banco,
    camaras: [
      // P15: final de la bajada, los dos muros bajo la lluvia
      { a: [0, 1.4, 0.5], alto: 24, apunta: 0.35, lado: 10, altura: 10, focal: 24 },
      // P16: medio del colador con el figurante
      { a: 'figurante1', plano: 'medio', lado: 12, altura: 3, focal: 40 },
      // P17: arriba-detrás del liso, mirando la hoya del charco
      { pos: [-3.9, 5.2, -5.5], mira: [-3.9, 1.6, 1.2], focal: 26 },
      // P17: los trozos salen hacia +Z (vista del recorrido)
      { a: [-3.9, 1, 4], alto: 9, lado: 35, altura: 12, focal: 30 },
    ],
  },
};
