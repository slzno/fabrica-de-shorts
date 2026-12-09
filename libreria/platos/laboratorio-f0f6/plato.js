// Plató «laboratorio»: el laboratorio de fisiología donde miden a Bronce (planos 2, 6 y 10). Se mira desde +Z.
import '../piezas/laboratorio-piezas.js';

const FRIO = '#dff1ff';

export default {
  luz: 'interior_frio',
  sala: {
    ancho: 9, fondo: 7, alto: 3.2,
    pared: '#9cc9ee', techo: '#d9e6f2',
    suelo: { tipo: 'baldosa', color: '#dfe9ee' },
    zocalo: '#2f5f9e', zocaloAlto: 0.14,
  },
  marcas: {
    bronce: [0, 0, 0],
    doc: [1.6, 0, -0.4],
    risas: [-1.7, 0, 0.5],
    monitor: [0, 1.6, -3.4],
  },
  piezas: [
    // pared del fondo: el monitor protagonista y lo que lo rodea
    ['laboratorio_ecg', { id: 'monitor', en: [0, 0.95, -3.49], ancho: 2.3, alto: 1.3 }],
    ['cartel', { tipo: 'pared', texto: 'FISIOLOGÍA', en: [0, 2.75, -3.49], ancho: 2.0, altoCartel: 0.38, fondo: '#e8553d', colorTexto: '#ffffff' }],
    ['pizarra', { pie: false, en: [-2.9, 1.0, -3.49], ancho: 1.7, alto: 1.05, semilla: 3 }],
    ['archivador', { en: [-1.65, 0, -3.15], color: '#e8553d' }],
    ['libros', { en: [-1.65, 1.32, -3.15], n: 4, semilla: 2 }],
    ['escritorio', { en: [2.55, 0, -3.05], color: '#f0f2f5', patas: '#3a3d4a' }],
    ['ordenador', { en: [2.4, 0.75, -3.15], pantalla: 'grafica', acento: '#3dff8a', luz: true, colorLuz: '#8fe8ff', fuerza: 1.2 }],
    ['lampara_flexo', { en: [3.15, 0.75, -3.15], color: '#f2c230', luz: true, colorLuz: '#fff2d0' }],
    ['impresora', { en: [1.95, 0.75, -3.15], gira: 15 }],
    ['silla_oficina', { en: [2.6, 0, -2.35], gira: 160, color: '#e8553d' }],
    ['rack', { en: [3.95, 0, -3.0], luz: true, fuerza: 1.0 }],
    ['rack', { en: [3.95, 0, -2.15], semilla: 4 }],
    ['reloj_pared', { en: [2.55, 2.45, -3.49] }],
    ['estante', { en: [-2.9, 2.3, -3.49], ancho: 1.6, semilla: 4 }],

    // pared izquierda: la cinta de correr y cajas
    ['laboratorio_cinta', { en: [-3.6, 0.01, -1.6] }],
    ['cuadro', { tipo: 'mapa', en: [-4.49, 1.9, -1.4], gira: 90, ancho: 1.2, alto: 0.9 }],
    ['caja', { en: [-4.0, 0, 0.4], tam: [0.6, 0.5, 0.5], tipo: 'carton' }],
    ['caja', { en: [-4.0, 0.5, 0.4], tam: [0.45, 0.35, 0.4], tipo: 'carton', gira: 12 }],
    ['planta', { en: [-4.0, 0, 1.4], alto: 1.3, maceta: '#e8553d', semilla: 2 }],

    // pared derecha: banco de trabajo con instrumentos
    ['mesa_simple', { en: [3.95, 0, 0.3], gira: 90, ancho: 1.8, fondo: 0.8, color: '#f0f2f5' }],
    ['portatil', { en: [3.85, 0.75, -0.1], gira: -90, pantalla: 'tabla', semilla: 5 }],
    ['jarra', { en: [4.05, 0.75, 0.55], tipo: 'jarra', color: '#4fc3ff' }],
    ['libros', { en: [4.05, 0.75, 0.95], n: 3, semilla: 7 }],
    ['estante', { en: [4.49, 1.8, 0.3], gira: -90, ancho: 1.6, semilla: 9 }],
    ['planta', { en: [4.0, 0, 1.8], alto: 1.0, maceta: '#2f5f9e', semilla: 5 }],

    // el sitio de la prueba: pie de constantes, cubo de agua, toallas
    ['laboratorio_soporte', { id: 'soporte', en: [-0.85, 0, -1.15], gira: 20 }],
    ['cubo', { id: 'cubo', en: [0.75, 0.01, 0.55], agua: '#4a9fe0' }],
    ['alfombra', { en: [0, 0.012, -0.1], ancho: 1.6, largo: 1.6, redonda: true, color: '#2f5f9e', borde: '#f2c230', motivo: '#2f5f9e' }],
    ['papelera', { en: [1.6, 0, -2.4] }],
    ['camara_seguridad', { en: [-4.49, 2.85, -3.2], gira: 60 }],

    // techo: tubos fríos (charcos de luz)
    ['lampara', { tipo: 'techo', en: [-1.4, 3.2, 1.0], alto: 0.35, color: '#e9ecf2', colorLuz: FRIO, fuerza: 1.6, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.8, 3.2, 1.2], alto: 0.35, color: '#e9ecf2', colorLuz: FRIO, fuerza: 1.4, alcance: 6 }],

    // primer término
    ['silla', { en: [-2.6, 0, 1.6], gira: 30, color: '#e8553d' }],
    ['regleta', { en: [-0.6, 0.012, -1.6] }],
  ],
  banco: {
    centro: [0, 0, -0.5],
    figurantes: [[0, 0, 0], [-1.7, 0, 0.5]],
    camaras: [
      // plano 2: americano de Bronce y Doc (doc en [1.6,0,-0.4])
      { a: [0.8, 0.95, -0.2], alto: 3.0, lado: 0, altura: 4, focal: 35 },
      // plano 10: detalle del monitor
      { a: 'monitor', plano: 'detalle', focal: 50 },
      // plano 6: medio de Risas
      { a: 'figurante2', plano: 'medio', lado: 15, focal: 50 },
      // plano 6: Bronce medio en picado
      { a: 'figurante1', plano: 'medio', altura: 28, focal: 45 },
      // plano 10: medio de Doc ante el monitor
      { a: [1.6, 1.25, -0.4], alto: 2.2, lado: 28, altura: 4, focal: 50 },
    ],
  },
};
