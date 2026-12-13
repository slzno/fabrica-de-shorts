// Dentro del estómago (planos 6, 14 y 15): cueva rosa de 8 × 8 × 5 m. Al fondo, a la izquierda, la pared inflamada
// llena de bacterias; a la derecha, la capa de baba azul verdosa con bacterias dentro (varias con su burbuja); en el
// suelo, delante, el lago de ácido que brilla y burbujea (sin bacterias); del techo baja el endoscopio con su luz.
import '../piezas/bacteria.js';
import '../piezas/estomago-piezas.js';

// azar determinista para repartir las bacterias
const azar = (s) => { let x = (s * 9301 + 49297) % 233280; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };

const bacterias = [];
{
  const r = azar(11);
  // pegadas a la pared inflamada (fondo izquierda); la superficie va en z ≈ −3,72
  const sitiosPared = [[-3.4, 0.6], [-2.7, 1.1], [-3.3, 2.0], [-2.2, 2.6], [-1.6, 0.7], [-2.9, 3.3], [-1.4, 3.6], [-2.0, 1.7],
    [-0.6, 3.0], [-3.5, 3.9], [-1.1, 2.3], [-2.4, 4.1], [-0.5, 0.6], [-1.8, 4.4]];
  sitiosPared.forEach(([x, y], i) => {
    const e = 1.2 + r() * 0.8;
    bacterias.push(['bacteria', { en: [x, y - 0.15 * e, -3.72 + 0.15 * e], escala: e, semilla: i + 2, gira: [0, r() * 30 - 15, r() * 70 - 35] }]);
  });
  // dentro de la baba (fondo derecha), la mitad con su burbuja
  const sitiosBaba = [[0.5, 0.5], [3.4, 0.7], [1.2, 3.1], [3.3, 2.4], [0.6, 2.0], [2.6, 3.7], [3.6, 3.9], [0.9, 4.0], [2.9, 0.4], [3.6, 1.5]];
  sitiosBaba.forEach(([x, y], i) => {
    const b = i % 2 === 0;
    const e = b ? 1.15 + r() * 0.3 : 1.3 + r() * 0.6;
    bacterias.push(['bacteria', { en: [x, y - 0.15 * e, -3.45], escala: e, semilla: i + 20, burbuja: b, gira: [0, r() * 30 - 15, r() * 60 - 30] }]);
  });
  // en la pared de la izquierda, mirando hacia dentro (+X)
  [[-3.0, 1.2], [-2.0, 2.6], [-1.2, 0.8], [-2.6, 3.8]].forEach(([z, y], i) => {
    const e = 1.3 + r() * 0.5;
    bacterias.push(['bacteria', { en: [-3.72 + 0.15 * e, y - 0.15 * e, z], escala: e, semilla: i + 40, gira: [0, 90, r() * 60 - 30] }]);
  });
}

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 30, el: 58, color: [1.0, 0.74, 0.72], fuerza: 0.72 },
    ambiente: { cielo: [0.66, 0.38, 0.44], suelo: [0.42, 0.18, 0.26] },
    tarjeta: { dir: 0.5, amb: 1.6 },
    niebla: { color: '#7a1c3a', cerca: 30, lejos: 300 },
    grado: { exposicion: 1.05, saturacion: 1.18, contraste: 1.08, vineta: 0.3, resplandor: 1.0 },
  },
  sala: {
    ancho: 8, fondo: 8, alto: 5,
    pared: { tipo: 'enlucido', color: '#f08aa0' },
    suelo: { tipo: 'enlucido', color: '#e9748e' },
    techo: { tipo: 'enlucido', color: '#c84a6c' },
    zocalo: '#d65a7c', zocaloAlto: 0.05,
  },
  marcas: {
    pared: [-0.9, 1.6, -3.4],     // centro de bacteria_detalle, contra la pared inflamada
    baba: [2.0, 1.6, -3.05],      // centro de bacteria_burbuja, metida en la baba
    lago: [0.4, 0.1, 1.0],        // centro del lago de ácido
    entrada: [-1.0, 4.6, 0.8],    // bajo el cardias, por donde baja el tubo
    punta: [-0.1, 2.1, 0.4],      // la punta del endoscopio (su luz)
  },
  piezas: [
    // pliegues de la mucosa en las paredes y el suelo
    ['estomago_pliegues', { en: [-3.99, 0, 0], gira: 90, ancho: 8, alto: 5, n: 7, semilla: 1 }],
    ['estomago_pliegues', { en: [3.99, 0, 0], gira: -90, ancho: 8, alto: 5, n: 7, semilla: 2 }],
    ['estomago_pliegues', { en: [0, 0.0, -1.7], gira: [-90, 0, 0], ancho: 7.8, alto: 1.4, n: 3, radio: 0.16, semilla: 3, color: '#e8627f', color2: '#d9506f' }],
    ['estomago_pliegues', { en: [0, 0.0, 3.9], gira: [-90, 0, 0], ancho: 7.8, alto: 0.9, n: 2, radio: 0.16, semilla: 4, color: '#e8627f', color2: '#d9506f' }],
    ['estomago_pliegues', { en: [0, 4.99, -3.99], gira: [180, 0, 0], ancho: 8, alto: 0.6, n: 1, radio: 0.2, semilla: 5 }],
    // la zona inflamada (fondo izquierda) y la capa de baba (fondo derecha)
    ['estomago_inflamada', { en: [-1.95, 0, -3.97], ancho: 4.0, alto: 4.8, id: 'inflamada' }],
    ['estomago_baba', { en: [2.0, 0, -3.98], ancho: 4.0, alto: 4.6, grueso: 0.95, id: 'capa_baba' }],
    // las dos bacterias de detalle
    ['bacteria', { en: [-0.9, 1.6 - 0.375, -3.4], escala: 2.5, semilla: 7, gira: [0, -8, 12], id: 'bacteria_detalle' }],
    ['bacteria', { en: [2.0, 1.6 - 0.33, -3.05], escala: 2.2, semilla: 9, burbuja: true, gira: [0, 10, -10], id: 'bacteria_burbuja' }],
    ...bacterias,
    // el lago de ácido
    ['estomago_lago', { en: [0.4, 0.015, 1.0], ancho: 5.0, fondo: 3.4, id: 'lago' }],
    ['roca', { en: [1.6, -0.25, 1.5], tam: 0.6, color: '#e7b65a', semilla: 3 }],
    ['roca', { en: [-1.0, -0.2, 0.4], tam: 0.45, color: '#d9a54a', semilla: 5 }],
    // trozos de comida en las orillas
    ['roca', { en: [-3.0, 0, 2.2], tam: 0.7, color: '#e8b860', semilla: 7 }],
    ['roca', { en: [3.2, 0, 2.6], tam: 0.55, color: '#9bcf5a', semilla: 2 }],
    ['roca', { en: [3.3, 0, -1.4], tam: 0.5, color: '#f0c070', semilla: 9 }],
    ['roca', { en: [-3.1, 0, -1.0], tam: 0.4, color: '#c98a3e', semilla: 4 }],
    // la entrada de arriba y el endoscopio
    ['estomago_esfinter', { en: [-1.0, 4.97, 0.8], id: 'cardias' }],
    ['endoscopio', { puntos: [[-1.0, 5.4, 0.8], [-1.0, 4.3, 0.8], [-0.8, 3.4, 0.55], [-0.4, 2.6, 0.3], [-0.1, 2.15, 0.4]], radio: 0.06, luz: true, id: 'endoscopio' }],
    // goterones de moco en el techo
    ['estomago_moco', { en: [1.8, 5, -0.5], largo: 0.9 }],
    ['estomago_moco', { en: [2.6, 5, 1.6], largo: 0.6 }],
    ['estomago_moco', { en: [-2.4, 5, -1.8], largo: 1.1 }],
    ['estomago_moco', { en: [-2.9, 5, 1.5], largo: 0.7 }],
    ['estomago_moco', { en: [0.6, 5, -2.6], largo: 0.8 }],
    ['estomago_moco', { en: [3.2, 5, -2.2], largo: 1.0 }],
  ],
  banco: {
    centro: [0.4, 0, 0],
    figurantes: [[-3.0, 0, 3.2], [3.2, 0, 3.3]],
    camaras: [
      // 6: detalle de la bacteria contra la pared rosa
      { pos: [-0.2, 1.75, -1.3], mira: [-0.45, 1.6, -3.4], focal: 40 },
      // 6, final: retrocede y gira, aparecen muchas
      { pos: [2.0, 2.3, 1.8], mira: [-1.3, 2.1, -3.6], focal: 26 },
      // 14, inicio: baja desde la entrada siguiendo el tubo
      { pos: [-1.7, 4.5, 2.6], mira: [-0.4, 2.3, -0.6], focal: 24 },
      // 14, medio: rozando las bacterias de la pared inflamada
      { pos: [-3.1, 2.5, -2.5], mira: [1.0, 1.4, -3.4], focal: 22 },
      // 14, final: el lago de ácido
      { pos: [0.4, 2.8, 4.2], mira: [0.4, 0.1, 0.6], focal: 26 },
      // 15: detalle de la bacteria con su burbuja en la baba
      { pos: [1.6, 1.8, -0.2], mira: [2.0, 1.6, -3.05], focal: 34 },
      // 15, final: retrocede, muchas con burbuja
      { pos: [-0.4, 2.1, 2.6], mira: [2.0, 2.0, -3.5], focal: 28 },
    ],
  },
};
