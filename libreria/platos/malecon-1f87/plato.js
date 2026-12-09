// malecon: el mismo paseo en la noche del huracán (planos 19-22). Árboles plantados en los alcorques:
// los del aprendiz (t1-t3, bajos y gordos), los del famoso (f1, f2, altos y flacos) y el gigante, que cae sobre el auto.
import '../piezas/arbolito.js';
import '../piezas/malecon-lluvia.js';
import { piezasMalecon, FONDOS_MALECON } from './malecon_base.js';

export default {
  luz: { base: 'noche', sol: { az: 60, el: 35, fuerza: 1.1 }, cielo: { estrellas: 0 },
         grado: { exposicion: 1.12, saturacion: 1.12, contraste: 1.08, vineta: 0.24 } },
  cielo: { nubes: 18, semilla: 7 },
  suelo: false,
  fondos: FONDOS_MALECON(true),
  marcas: { terremoto_t: [-4.6, 0, 0.8], famoso_t: [1.6, 0, 1.0], alcalde_t: [10.5, 0, 0.9] },
  piezas: [
    ...piezasMalecon({ noche: true, colorMar: '#1d5d9e', velMar: 1.8 }).filter((p) => p[0] !== 'malecon_bolardo'),   // sin bolardos: tapaban el primer término
    ['arbolito', { en: [-9, 0, -3], alto: 3.2, grosor: 0.22, copa: 1.0, semilla: 3, id: 't1' }],
    ['arbolito', { en: [-6, 0, -3], alto: 3.1, grosor: 0.23, copa: 1.0, semilla: 5, id: 't2' }],
    ['arbolito', { en: [-3, 0, -3], alto: 3.3, grosor: 0.22, copa: 1.05, semilla: 8, id: 't3' }],
    ['arbolito', { en: [0, 0, -3], alto: 8, grosor: 0.07, copa: 0.7, semilla: 11, id: 'f1' }],
    ['arbolito', { en: [3, 0, -3], alto: 8, grosor: 0.07, copa: 0.7, semilla: 13, id: 'f2' }],
    ['arbolito', { en: [6, 0, -3], alto: 10, grosor: 0.08, copa: 0.8, semilla: 17, rotura: 0.05, id: 'gigante' }],
    ['coche', { en: [11.5, 0, -2.6], color: '#e23b3b', faros: true, id: 'auto' }],
    ['malecon_lluvia', { id: 'lluvia', en: [0, 0, 0], zona: [-18, -9, 20, 4], alto: 13, n: 1100 }],
  ],
  banco: { centro: [1, 0, -1], figurantes: [[-4.6, 0, 0.8], [10.5, 0, 0.9]],
    camaras: [
      { a: [0, 2, -2], alto: 14, apunta: 0.3, lado: -10, altura: 12, focal: 28 },
      { a: [-6, 1.5, -3], plano: 'general', lado: -15, focal: 35 },
      { pos: [9, 1.2, 8], mira: [9, 3.5, -3], focal: 24 },
    ] },
};
