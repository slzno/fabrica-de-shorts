 v2 (python herramientas/libreria.py ver laboratorio-f0f6)
// Plató «oxigeno»: la sala de prematuros del hospital (años 50, de dibujos), mirada desde +Z. Sala de 11 × 8 m, pared del
// fondo en z = −4. Cinco incubadoras en fila (inc1, inc2, hija, vecino sin tanque, inc5), el letrero «1 DE CADA 6» (y el
// «1 DE CADA 20», oculto), la pila de tanques de guardia a la izquierda y el atril (oculto, plano 19).
import '../piezas/laboratorio-piezas.js';
import '../piezas/incubadora.js';
import '../piezas/oxigeno-tanque.js';

const FRIO = '#dff1ff';

export default {
  luz: { base: 'interior_frio', grado: { exposicion: 1.08, saturacion: 1.12 } },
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
    ojitos: [-0.4, 0, -0.4],
    jefe: [1.6, 0, 0.4],
    enfermera: [-2.6, 0, -1.0],
    ojitos_hija: [0.9, 0, -0.7],
    ojitos_guardia: [-4.2, 0, 0.4],
    jefe_atril: [1.6, 0, 0.6],
    hija: [0.9, 0, -1.6],
    vecino: [2.9, 0, -1.6],
    inc1: [-3.6, 0, -2.0],
    inc2: [-1.5, 0, -2.0],
    inc5: [4.4, 0, -2.6],
    tanques: [-5.0, 0, -0.4],
    atril: [1.6, 0, 1.2],
    letrero: [-2.5, 2.9, -3.99],
    doctores: [-3.0, 0, -3.35],
  },
  piezas: [
    // pared del fondo: los letreros, el reloj, cuadros y estantes
    ['cartel', { id: 'letrero6', tipo: 'pared', texto: '1 DE CADA 6', en: [-2.5, 2.9, -3.99], ancho: 2.6, altoCartel: 0.7, fondo: '#e23b3b', colorTexto: '#ffffff' }],
    ['cartel', { id: 'letrero20', tipo: 'pared', texto: '1 DE CADA 20', en: [-2.5, 2.9, -3.97], ancho: 2.6, altoCartel: 0.7, fondo: '#2fa866', colorTexto: '#ffffff' }],
    ['cartel', { tipo: 'pared', texto: 'SALA DEL OXÍGENO', en: [2.6, 3.0, -3.99], ancho: 2.4, altoCartel: 0.42, fondo: '#2f5f9e', colorTexto: '#ffffff' }],
    ['reloj_pared', { en: [0.6, 2.85, -3.99] }],
    ['cuadro', { tipo: 'abstracto', en: [-4.85, 2.0, -3.99], ancho: 0.7, alto: 0.55, semilla: 4 }],
    ['cartel', { tipo: 'pared', texto: 'SILENCIO', en: [0.6, 2.2, -3.99], ancho: 1.0, altoCartel: 0.26, fondo: '#2f5f9e', colorTexto: '#ffffff' }],
    ['cuadro', { tipo: 'abstracto', en: [2.0, 1.75, -3.99], ancho: 0.6, alto: 0.75, semilla: 8 }],
    ['estante', { en: [3.9, 2.1, -3.99], ancho: 1.0, semilla: 6 }],
    ['estante', { en: [5.49, 2.2, -2.6], gira: -90, ancho: 1.4, semilla: 9 }],
    ['archivador', { en: [5.15, 0, -3.65], color: '#e8553d' }],
    ['archivador', { en: [3.0, 0, -3.65], color: '#f2c14e' }],

    // la fila de incubadoras (el objeto del chiste)
    ['incubadora', { id: 'inc1', en: [-3.6, 0, -2.0], ojos: 'nublados', gorro: '#8fd3ff' }],
    ['incubadora', { id: 'inc2', en: [-1.5, 0, -2.0], ojos: 'nublados', gorro: '#7fe0c0' }],
    ['incubadora', { id: 'hija', en: [0.9, 0, -1.6], ojos: 'abiertos', lazo: '#ff5fa2', gorro: '#ffb3d1' }],
    ['incubadora', { id: 'vecino', en: [2.9, 0, -1.6], tanque: false, ojos: 'abiertos', gorro: '#ffd23f' }],
    ['incubadora', { id: 'inc5', en: [4.4, 0, -2.6], ojos: 'nublados', gorro: '#3d7fd9' }],

    // la pila de tanques de guardia y su taburete
    ['oxigeno_tanque', { id: 'tanques', en: [-5.0, 0, -0.4], gira: 70 }],
    ['taburete', { en: [-4.35, 0, -1.05], color: '#2f5f9e' }],

    // el atril del descubrimiento (oculto en reposo: lo saca el plano 19)
    ['atril', { id: 'atril', en: [1.6, 0, 1.2], texto: 'DESCUBRIMIENTO', color: '#a56c3a' }],

    // pie de constantes junto a la hija
    ['laboratorio_soporte', { en: [1.95, 0, -2.55], gira: -15 }],

    // pared derecha: planta y cajas de suministros
    ['planta', { en: [5.0, 0, 0.6], alto: 1.2, maceta: '#2f5f9e', semilla: 5 }],
    ['caja', { en: [5.0, 0, -0.6], tam: [0.6, 0.45, 0.5], tipo: 'carton' }],
    ['caja', { en: [5.0, 0.45, -0.6], tam: [0.45, 0.3, 0.4], tipo: 'carton', gira: 12 }],

    // pared izquierda: ventanas
    ['ventana', { en: [-5.625, 1.0, -2.0], gira: 90, ancho: 1.4, alto: 1.5, cortinas: '#7fd3c8' }],
    ['ventana', { en: [-5.625, 1.0, 1.2], gira: 90, ancho: 1.4, alto: 1.5, cortinas: '#7fd3c8' }],

    // techo: tubos fríos (charcos de luz sobre las incubadoras)
    ['lampara', { tipo: 'techo', en: [-2.6, 3.8, -1.6], alto: 0.35, color: '#e9ecf2', colorLuz: FRIO, fuerza: 1.6, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [0.9, 3.8, -1.4], alto: 0.35, color: '#e9ecf2', colorLuz: '#fff1d6', fuerza: 1.6, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [3.8, 3.8, -1.8], alto: 0.35, color: '#e9ecf2', colorLuz: FRIO, fuerza: 1.4, alcance: 6 }],

    // primer término
    ['silla', { en: [-1.6, 0, 1.0], gira: 25, color: '#e8553d' }],
    ['papelera', { en: [2.9, 0, 0.9] }],
    ['planta', { en: [-5.0, 0, 2.6], alto: 1.3, maceta: '#e8553d', semilla: 2 }],
    ['silla', { en: [3.9, 0, 0.5], gira: -30, color: '#2f5f9e' }],
    ['cubo', { en: [-3.1, 0, 0.6], color: '#f2c14e' }],
  ],
  multitudes: {
    doctores: {
      tipo: 'fila', en: [-4.7, 0, -3.35], hasta: [-1.3, 0, -3.35], n: 6, accion: 'quieto', variantes: 4, semilla: 2,
      base: { cuerpo: 'tubo', ropa: { color: '#f6f8fb', patron: 'botones' }, piernas: '#2f5f9e', gafas: 'redondas',
              variantes: { colores: ['#f6f8fb', '#eef3f8'] } },
    },
  },
  montar(plato) {
    // se ocultan también a mano: el motor vuelve a apuntar el reposo de las piezas con id después de `montar`
    for (const id of ['letrero20', 'atril']) { plato.piezas[id].visible = false; plato.reposo(plato.piezas[id], { visible: false }); }
  },
  banco: {
    centro: [-0.5, 0, -1.8],
    amplitud: 12,
    figurantes: [[-0.4, 0, -0.4], [1.6, 0, 0.4]],
    camaras: [
      // planos 2 / 18: general de la fila de incubadoras con los letreros
      { pos: [0.4, 1.6, 5.6], mira: [-0.6, 1.45, -2.4], focal: 26 },
      // planos 1 / 9 / 20: detalle de la cara del bebé de inc1 (la cabeza en x − 0,25)
      { pos: [-3.8, 1.3, -0.85], mira: [-3.8, 1.07, -1.97], focal: 30 },
      // planos 11 / 12: tres cuartos de la hija y el vecino
      { pos: [3.6, 1.6, 0.9], mira: [1.8, 1.1, -1.6], focal: 26 },
      // plano 20: la pila de tanques de guardia
      { pos: [-2.6, 1.4, 2.6], mira: [-4.6, 0.9, -0.3], focal: 28 },
    ],
  },
};
