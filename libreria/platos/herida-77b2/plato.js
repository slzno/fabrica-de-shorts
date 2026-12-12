// La herida en macro, a escala de bicho: carne viva rosa, charcos de tejido muerto, larvas gigantes comiendo,
// bacterias verdes, y a la derecha (x ≈ +8) la zona bajo la venda (techo de tela a 1,3 m).
import '../piezas/medicina.js';
import '../piezas/herida-gusano.js';
import '../piezas/herida-bacteria.js';
import '../piezas/herida-mancha.js';
import '../piezas/herida-venda.js';
import { texturaPropia } from '../motor/src/motor.js';

// carne viva: rosa con manchas suaves más claras y más oscuras, y poros
const carne = () => texturaPropia('herida-carne', 3, 512, (g, w, h, r) => {
  g.fillStyle = '#f08a96'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    const x = r() * w, y = r() * h, R = 14 + r() * 46;
    const gr = g.createRadialGradient(x, y, 0, x, y, R);
    const c = r() < 0.5 ? '255,176,186' : '214,92,116';
    gr.addColorStop(0, `rgba(${c},0.45)`); gr.addColorStop(1, `rgba(${c},0)`);
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.save(); g.translate(dx, dy); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); g.restore(); }
  }
  for (let i = 0; i < 160; i++) { g.fillStyle = r() < 0.5 ? 'rgba(190,70,96,0.35)' : 'rgba(255,214,220,0.5)'; g.beginPath(); g.arc(r() * w, r() * h, 1.5 + r() * 3, 0, 7); g.fill(); }
});

const hacia = (de, a) => Math.atan2(-(a[2] - de[2]), a[0] - de[0]) * 180 / Math.PI;
const G1 = [1.95, 0, 1.05], G2 = [-1.75, 0, 0.35], G3 = [-2.55, 0, -1.55];
const M2 = [-4.1, 0, -2.6];

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 40, el: 38, fuerza: 0.95 },
    cielo: { arriba: '#3a0c1c', medio: '#5e1630', horizonte: '#8a2a44', disco: '#ffd9c0', tamDisco: 0, halo: 0, estrellas: 0 },
    niebla: { color: '#7a2a40', cerca: 14, lejos: 60 },
    fondo: { tinte: '#c86a7e', bruma: 0.3 },
    grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.3 },
  },
  cielo: { nubes: 0 },
  get suelo() { return carne(); },
  fondos: [
    { tipo: 'colinas', distancia: 70, alto: 22, base: -2, color: '#8e2c48', color2: '#6e1f38', semilla: 4 },
    { tipo: 'colinas', distancia: 45, alto: 12, base: -1, color: '#c25670', color2: '#a8435e', semilla: 9 },
  ],
  marcas: {
    gusano: [2.6, 0, 1.7],
    mancha: [0, 0, 0],
    bajo_venda: [8, 0, 0.2],
  },
  piezas: [
    // lo de la historia
    ['herida-mancha', { en: [0, 0, 0], radio: 1.7, negra: 0.7, semilla: 1, id: 'mancha' }],
    ['herida-mancha', { en: M2, radio: 1.15, negra: 0.6, semilla: 2, gira: 40, id: 'mancha2' }],
    ['herida-mancha', { en: [8, 0, -0.2], radio: 1.6, negra: 0.95, semilla: 3, id: 'mancha_venda' }],
    ['herida-gusano', { en: G1, gira: hacia(G1, [0, 0, 0]), largo: 1.1, fase: 0, id: 'gusano1' }],
    ['herida-gusano', { en: G2, gira: hacia(G2, [0, 0, 0]), largo: 0.95, fase: 2.1, id: 'gusano2' }],
    ['herida-gusano', { en: G3, gira: hacia(G3, M2), largo: 1.0, fase: 4.2, id: 'gusano3' }],
    ['herida-bacterias', { en: [0, 0.08, 0], n: 9, radio: 0.9, semilla: 2, id: 'bacterias' }],
    ['herida-bacterias', { en: [-4.1, 0.08, -2.6], n: 5, radio: 0.6, semilla: 5, id: 'bacterias2' }],
    ['herida-bacterias', { en: [8, 0.1, -0.2], n: 14, radio: 1.5, semilla: 7, id: 'bacterias_venda' }],
    ['herida-venda', { en: [8.6, 0, -0.6], ancho: 6, fondo: 7, alto: 1.3, id: 'venda' }],
    // más larvas, comiendo lejos
    ['herida-gusano', { en: [0.4, 0, -1.95], gira: hacia([0.4, 0, -1.95], [0, 0, 0]), largo: 0.9, fase: 1.3 }],
    ['herida-gusano', { en: [-5.4, 0, -1.6], gira: hacia([-5.4, 0, -1.6], M2), largo: 0.85, fase: 3.3 }],
    ['herida-gusano', { en: [-3.0, 0, -3.9], gira: hacia([-3.0, 0, -3.9], M2), largo: 0.8, fase: 5.0 }],
    ['herida-gusano', { en: [3.2, 0, -4.2], gira: 200, largo: 0.9, fase: 0.7 }],
    // migas de tejido muerto sueltas y gotas de pus
    ['herida-mancha', { en: [3.6, 0, -1.8], radio: 0.45, negra: 0.4, semilla: 8 }],
    ['herida-mancha', { en: [-1.2, 0, -4.6], radio: 0.6, negra: 0.5, semilla: 9 }],
    ['herida-mancha', { en: [-6.5, 0, 0.8], radio: 0.5, negra: 0.3, semilla: 11 }],
    ['herida-gota', { en: [1.0, 0, 2.6], tam: 0.28 }],
    ['herida-gota', { en: [-2.6, 0, 1.9], tam: 0.22 }],
    ['herida-gota', { en: [4.4, 0, 0.6], tam: 0.3 }],
    ['herida-gota', { en: [-6.0, 0, -4.2], tam: 0.35 }],
    ['herida-gota', { en: [6.9, 0, 1.9], tam: 0.2 }],
    // venas que cruzan el suelo
    ['herida-vena', { en: [-1.5, 0, 3.4], largo: 6, gira: 8, semilla: 1 }],
    ['herida-vena', { en: [4.0, 0, -3.2], largo: 5, gira: -30, semilla: 2, color: '#8e2a5a' }],
    ['herida-vena', { en: [-6.5, 0, -1.0], largo: 4, gira: 70, semilla: 3 }],
    ['herida-vena', { en: [2.2, 0, -6.5], largo: 7, gira: 5, semilla: 4, color: '#8e2a5a' }],
    // coágulos
    ['roca', { en: [-3.3, 0, 1.4], tam: 0.45, color: '#b0283c', semilla: 2 }],
    ['roca', { en: [2.9, 0, -2.8], tam: 0.55, color: '#9a2036', semilla: 4 }],
    ['roca', { en: [5.0, 0, 2.4], tam: 0.35, color: '#b0283c', semilla: 6 }],
    // pelos: troncos oscuros en el borde, rompen las líneas
    ['herida-pelo', { en: [-7.5, 0, -6], alto: 6, semilla: 1 }],
    ['herida-pelo', { en: [-9.5, 0, -2], alto: 5, semilla: 2 }],
    ['herida-pelo', { en: [-2, 0, -9.5], alto: 7, semilla: 3 }],
    ['herida-pelo', { en: [4.5, 0, -8], alto: 5.5, semilla: 4 }],
    ['herida-pelo', { en: [-8, 0, 3.5], alto: 4, semilla: 5 }],
    // borde de la herida: piel levantada alrededor
    ['colina', { en: [-14, 0, -10], radio: 7, alto: 3.5, color: '#e88a8a' }],
    ['colina', { en: [0, 0, -16], radio: 9, alto: 4.5, color: '#e5868c' }],
    ['colina', { en: [14, 0, -12], radio: 8, alto: 4, color: '#de7f88' }],
    ['colina', { en: [-16, 0, 4], radio: 7, alto: 3, color: '#e88a8a' }],
    // bultitos de carne viva por todo el suelo
    ['herida-bulto', { dispersa: { n: 70, zona: [-12, -10, 6, 8], semilla: 3, escala: [0.6, 1.6], gira: true,
      libre: [[0, 0, 2.3], [-4.1, -2.6, 1.6], [8, 0, 4], [1.95, 1.05, 0.8], [-1.75, 0.35, 0.8], [-2.55, -1.55, 0.8], [3.6, -1.8, 0.6], [-1.2, -4.6, 0.8], [-6.5, 0.8, 0.7]] } }],
    ['herida-bulto', { dispersa: { n: 18, zona: [5.6, -3.8, 11, 2.6], semilla: 8, escala: [0.5, 1.1], gira: true, libre: [[8, -0.2, 1.8]] } }],
  ],
  banco: {
    centro: [1, 0, 0],
    amplitud: 12,
    figurantes: [[0, 0, 40], [2, 0, 40]],
    camaras: [
      { pos: [0.9, 0.38, 2.1], mira: [1.35, 0.14, 0.75], focal: 32 },                 // p12 a ras de gusano1
      { a: 'gusano2', alto: 2.4, lado: 60, altura: 20, apunta: 0.2 },                // p13 giro
      { a: 'gusano3', alto: 3.2, lado: -70, altura: 30, apunta: 0.1 },                 // p14 seguir
      { pos: [7.7, 0.95, 2.4], mira: [8, 0.1, -0.4], focal: 26 },                      // p10 entra por la venda
      { pos: [6.6, 0.32, 2.3], mira: [9, 0.4, -1.6], focal: 22 },                    // p15 rasante bajo la venda
      { pos: [3, 5, 9.5], mira: [2, 0, -0.5], focal: 24 },                            // general
    ],
  },
};
