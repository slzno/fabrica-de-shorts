 v1 (python herramientas/libreria.py ver laboratorio-f0f6)
// Plató «hospital»: la sala de úlceras (planos 2, 3, 4, 10, 13, 16 y 17). Tres camas en fila con la cabecera al fondo,
// la TORRE de pastillas entre la cama 2 y la cama 1 con el contenedor delante, y a la derecha la camilla del endoscopio
// ante el monitor de pared. Se mira desde +Z.
import '../piezas/laboratorio-piezas.js';
import '../piezas/bacteria.js';
import '../piezas/hospital-torre.js';

const FRIO = '#dff1ff';
const CAMA = { gira: -90, color: '#3f7fd0', madera: '#dfe6ee', sabana: '#ffffff', almohadas: 1 };
const MESILLA = { ancho: 0.45, fondo: 0.4, alto: 0.6, color: '#f0f2f5' };

export default {
  luz: 'interior_frio',
  sala: {
    ancho: 11, fondo: 8, alto: 3.8,
    pared: '#9cc9ee', techo: '#d9e6f2',
    suelo: { tipo: 'baldosa', color: '#dfe9ee' },
    zocalo: '#2f5f9e', zocaloAlto: 0.14,
    huecos: [
      { pared: 'izq', x: -2.0, y: 1.0, ancho: 1.4, alto: 1.5 },
      { pared: 'izq', x: 1.2, y: 1.0, ancho: 1.4, alto: 1.5 },
    ],
  },
  fondos: [{ tipo: 'ciudad', distancia: 60, alto: 22, base: -2, luces: true, encendidas: 0.4 }],
  marcas: {
    cama1: [0.9, 0.5, -1.6],
    cama2: [-2.2, 0.5, -1.6],
    cama3: [-4.2, 0.5, -1.6],
    gran: [0.3, 0, 0.1],
    doctores: [-3.0, 0, -3.35],
    torre: [-0.65, 0, -2.3],
    basura: [-0.65, 0, -1.0],
    camilla: [3.4, 0.5, -2.6],
    tobias_camilla: [2.3, 0, -1.75],
    monitor: [3.3, 1.65, -3.9],
    endoscopio: [2.0, 0.9, -3.2],
  },
  piezas: [
    // pared del fondo: rótulo, monitor (pantalla del endoscopio en el plano 13), reloj, estante
    ['cartel', { tipo: 'pared', texto: 'HOSPITAL', en: [-2.6, 3.05, -3.99], ancho: 2.4, altoCartel: 0.45, fondo: '#e8553d', colorTexto: '#ffffff' }],
    ['laboratorio_ecg', { id: 'monitor', en: [3.3, 1.0, -3.99], ancho: 2.3, alto: 1.3 }],
    ['cartel', { tipo: 'pared', texto: 'GASTRO', en: [3.3, 2.75, -3.99], ancho: 1.4, altoCartel: 0.32, fondo: '#2f5f9e', colorTexto: '#ffffff' }],
    ['reloj_pared', { en: [0.9, 2.75, -3.99] }],
    ['cuadro', { tipo: 'abstracto', en: [-4.6, 2.2, -3.99], ancho: 0.8, alto: 0.6, semilla: 4 }],
    ['estante', { en: [-1.0, 2.35, -3.99], ancho: 1.0, semilla: 6 }],
    ['cartel', { tipo: 'pared', texto: 'SILENCIO', en: [-3.6, 2.25, -3.99], ancho: 1.0, altoCartel: 0.26, fondo: '#2f5f9e', colorTexto: '#ffffff' }],
    ['estante', { en: [5.49, 2.2, -2.6], gira: -90, ancho: 1.4, semilla: 9 }],
    ['archivador', { en: [5.15, 0, -3.65], color: '#e8553d' }],
    ['camara_seguridad', { en: [5.49, 3.4, -3.8], gira: -60 }],

    // las tres camas (cabecera al fondo) con su mesilla y su vaso de leche
    ['cama', { id: 'cama1', en: [0.9, 0, -1.7], ...CAMA }],
    ['cama', { id: 'cama2', en: [-2.2, 0, -1.7], ...CAMA }],
    ['cama', { id: 'cama3', en: [-4.2, 0, -1.7], ...CAMA }],
    ['mesa_simple', { en: [1.85, 0, -2.45], ...MESILLA }],
    ['mesa_simple', { en: [-1.2, 0, -2.45], ...MESILLA, ancho: 0.4 }],
    ['mesa_simple', { en: [-3.2, 0, -2.45], ...MESILLA, ancho: 0.42 }],
    ['hospital_vaso', { id: 'leche', en: [1.8, 0.6, -2.4] }],
    ['hospital_vaso', { en: [-1.2, 0.6, -2.4] }],
    ['hospital_vaso', { en: [-3.2, 0.6, -2.4] }],
    ['jarra', { en: [1.95, 0.6, -2.55], tipo: 'jarra', color: '#4fc3ff' }],

    // la TORRE de pastillas (caja0..caja19) y el contenedor donde acabará
    ['hospital_torre', { id: 'torre', en: [-0.65, 0, -2.3] }],
    ['contenedor', { id: 'basura', en: [-0.65, 0, -1.0], gira: 90, color: '#2fa866' }],

    // goteros (pies de constantes) junto a las camas
    ['laboratorio_soporte', { en: [-3.2, 0, -0.45], gira: -20 }],
    ['laboratorio_soporte', { en: [-5.05, 0, -0.9], gira: 20 }],

    // la camilla del endoscopio, ante el monitor, con su carrito
    ['cama', { id: 'camilla', en: [3.4, 0, -2.6], ancho: 0.9, color: '#2fb3a0', madera: '#c9d2dc', sabana: '#d8fff4', almohadas: 1 }],
    ['mesa_simple', { en: [2.0, 0, -3.25], ancho: 0.6, fondo: 0.45, alto: 0.9, color: '#c9d2dc' }],
    ['endoscopio', { id: 'endoscopio', en: [2.0, 0, -3.25], puntos: [[0, 0.92, 0], [0.12, 1.08, 0.08], [0.3, 0.95, 0.25], [0.38, 0.72, 0.4]] }],
    ['caja', { en: [1.85, 0.9, -3.35], tam: [0.22, 0.12, 0.18], tipo: 'carton' }],

    // pared derecha: planta y caja de suministros
    ['planta', { en: [5.0, 0, 0.6], alto: 1.2, maceta: '#2f5f9e', semilla: 5 }],
    ['caja', { en: [5.0, 0, -0.6], tam: [0.6, 0.45, 0.5], tipo: 'carton' }],
    ['caja', { en: [5.0, 0.45, -0.6], tam: [0.45, 0.3, 0.4], tipo: 'carton', gira: 12 }],

    // pared izquierda: ventanas (día / noche) y cuadro
    ['ventana', { en: [-5.625, 1.0, -2.0], gira: 90, ancho: 1.4, alto: 1.5, cortinas: '#7fd3c8' }],
    ['ventana', { en: [-5.625, 1.0, 1.2], gira: 90, ancho: 1.4, alto: 1.5, cortinas: '#7fd3c8' }],

    // techo: tubos fríos (charcos de luz sobre las camas)
    ['lampara', { tipo: 'techo', en: [-3.2, 3.8, -1.4], alto: 0.35, color: '#e9ecf2', colorLuz: FRIO, fuerza: 1.5, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [0.2, 3.8, -1.4], alto: 0.35, color: '#e9ecf2', colorLuz: FRIO, fuerza: 1.5, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [3.4, 3.8, -1.8], alto: 0.35, color: '#e9ecf2', colorLuz: FRIO, fuerza: 1.4, alcance: 6 }],

    // primer término
    ['silla', { en: [-1.3, 0, 0.9], gira: 25, color: '#e8553d' }],
    ['papelera', { en: [1.9, 0, 0.3] }],
    ['planta', { en: [-5.0, 0, 2.6], alto: 1.3, maceta: '#e8553d', semilla: 2 }],
    ['silla', { en: [3.2, 0, 0.4], gira: -30, color: '#2f5f9e' }],
  ],
  multitudes: {
    doctores: {
      tipo: 'fila', en: [-4.7, 0, -3.35], hasta: [-1.3, 0, -3.35], n: 6, accion: 'quieto', variantes: 4, semilla: 2,
      base: { cuerpo: 'tubo', ropa: { color: '#f6f8fb', patron: 'botones' }, piernas: '#2f5f9e', gafas: 'redondas',
              variantes: { colores: ['#f6f8fb', '#eef3f8'] } },
    },
  },
  banco: {
    centro: [-0.5, 0, -1.8],
    amplitud: 12,
    figurantes: [[0.3, 0, 0.1], [2.3, 0, -1.75]],
    camaras: [
      // plano 2 / 16: general de la sala, la fila de camas en diagonal
      { a: [-1.6, 1.0, -1.8], alto: 6.5, lado: 35, altura: 12, focal: 28 },
      // plano 3: lateral por la fila de doctores, camas delante
      { a: [-3.0, 1.2, -3.1], alto: 3.6, lado: 30, altura: 5, focal: 35 },
      // plano 4 / 17: contrapicado de la torre con el Gran Doctor y el contenedor
      { a: [-0.4, 1.5, -1.5], alto: 4.2, lado: 25, altura: -8, focal: 24 },
      // plano 10: cama 2 junto a la torre
      { a: [-1.6, 0.9, -1.8], alto: 3.4, lado: -20, altura: 15, focal: 35 },
      // plano 13: la camilla, el endoscopio y el monitor
      { a: [2.9, 0.9, -2.4], alto: 3.4, lado: -20, altura: 8, focal: 35 },
    ],
  },
};
