// malecon_dia: el paseo marítimo a pleno sol, con la fila de alcorques todavía vacíos (plano 2).
// Carretilla con tierra, sacos y vallas de obra: van a plantar.
import '../piezas/arbolito.js';
import { piezasMalecon, FONDOS_MALECON, ALCORQUES } from './malecon_base.js';

export default {
  luz: { base: 'dia', sol: { az: 35, el: 48 }, grado: { saturacion: 1.18, contraste: 1.08 } },
  cielo: { nubes: 9, semilla: 4 },
  suelo: false,
  fondos: FONDOS_MALECON(false),
  marcas: {
    alcalde_dia: [1, 0, 1],
    ...Object.fromEntries(ALCORQUES.map((x, i) => ['alcorque' + (i + 1), [x, 0, -3]])),
  },
  piezas: [
    ...piezasMalecon({ noche: false, colorMar: '#1f9be6', velMar: 0.5, alcorques: { 2: { monton: true, pala: true }, 5: { monton: true } } }),
    // la obra: tierra al lado de dos alcorques, una pala clavada, la carretilla con tierra y los sacos
    ['carretilla_oro', { en: [-7.6, 0, -1.6], oro: false, color: '#e0b31f', gira: 20, id: 'carretilla' }],
    ['saco', { en: [-4.4, 0, -1.9], alto: 0.75, color: '#c9ab78' }],
    ['saco', { en: [-4.0, 0, -2.4], alto: 0.7, color: '#b99a66', tumbado: true, gira: 30 }],
    ['fardo', { en: [-11.2, 0, -2.2], n: 4, color: '#c9ab78', semilla: 3 }],
    ['saco', { en: [4.5, 0, -1.9], alto: 0.75, color: '#c9ab78' }],
    ['saco', { en: [1.6, 0, -2.0], alto: 0.6, color: '#b99a66', tumbado: true, gira: -20 }],
    ['valla', { en: [-12.8, 0, -1.3], largo: 2.2, alto: 1.0, tipo: 'obra', gira: 70 }],
    ['valla', { en: [8.2, 0, -1.5], largo: 2.2, alto: 1.0, tipo: 'obra', gira: -70 }],
    ['cubo', { en: [-2.3, 0, -1.9], agua: '#6b4428', color: '#3d7fd9' }],
    // al fondo: dos veleros
    ['malecon_velero', { en: [16, -1.4, -48], escala: 0.9, fase: 1 }],
    ['malecon_velero', { en: [-8, -1.4, -95], escala: 0.9, gira: 180, franja: '#d6283a', fase: 3 }],
    // primer término: flores en macetones junto a los bolardos
    ['flores', { en: [-4.5, 0, 4.6], ancho: 1.3, colores: ['#ff5d73', '#ffd23f', '#ffffff'] }],
    ['flores', { en: [7.5, 0, 4.6], ancho: 1.3, colores: ['#ff5d73', '#b06cff', '#ffffff'], semilla: 2 }],
  ],
  banco: {
    centro: [1, 0, 1],
    figurantes: [[1, 0, 1], [-4.6, 0, 0.8]],
    camaras: [
      // plano 2: general desde arriba, recorriendo la fila (empieza a la izquierda...)
      { a: [-5, 0, -2.5], alto: 15, apunta: 0.3, lado: -10, altura: 18, focal: 30 },
      // ...y acaba a la derecha
      { a: [2.5, 0, -2.5], alto: 15, apunta: 0.3, lado: -10, altura: 18, focal: 30 },
      // en p15: conjunto del alcalde señalando los huecos
      { a: 'figurante1', plano: 'conjunto', lado: -12, altura: 8, focal: 35 },
    ],
  },
};
