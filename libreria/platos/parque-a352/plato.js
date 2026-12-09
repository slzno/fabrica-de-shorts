import '../piezas/parque-reflejo.js';

// Calle de ciudad de noche con un estanque a la derecha. Calle a lo largo de X: de z −4,7 a 4,7 con aceras (planas).
const AGUA = '#173a78';

export default {
  luz: { base: 'noche', grado: { vineta: 0.26 } },
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'hierba', color: '#3f7a3a' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 260, alto: 70, base: -4, luces: true, encendidas: 0.45, semilla: 3, color: '#3a3f73' },
    { tipo: 'ciudad', distancia: 150, alto: 42, base: -3, luces: true, encendidas: 0.35, semilla: 8, color: '#4b4f8a' },
  ],
  marcas: {
    recto_a: [-7, 0, 4.6], recto_b: [-7, 0, -4.6],
    diag_a: [-4, 0, 4.6], diag_b: [4, 0, -4.6],
    orilla: [7.5, 0, 2.2], lago: [12, 0, 1.5],
  },
  piezas: [
    // La calle (calzada 5 m + aceras planas de 2,2 m: de z −4,7 a 4,7)
    ['carretera', { en: [-5, 0, 0], largo: 22, ancho: 5, aceras: false, color: '#3e4152', id: 'calle' }],
    ['camino', { en: [-5, 0.004, -3.6], gira: 90, largo: 22, ancho: 2.2, textura: 'hormigon', color: '#aaa3a6' }],
    ['camino', { en: [-5, 0.004, 3.6], gira: 90, largo: 22, ancho: 2.2, textura: 'hormigon', color: '#aaa3a6' }],
    ['paso_cebra', { en: [-7, 0, 0], ancho: 4.6, largo: 3.4, rayas: 6, id: 'cebra' }],
    // Farolas de la calle (6 luces) y del parque (2): 8 puntuales
    ['farola', { en: [-13, 0, -4.4] }], ['farola', { en: [-2, 0, -4.4] }], ['farola', { en: [5, 0, -4.4], fuerza: 2.2 }],
    ['farola', { en: [-11.5, 0, 4.4], gira: 180 }], ['farola', { en: [-1, 0, 4.4], gira: 180 }],
    ['farola', { en: [9.2, 0, -1.9], brazo: 1.3, colorLuz: '#ffe0a8', fuerza: 3, id: 'farola_lago' }],
    ['farola', { en: [16.8, 0, 5.2], gira: 180, colorLuz: '#ffe0a8', fuerza: 2.4 }],
    ['semaforo', { en: [-9.4, 0, -4.2], estado: 'verde' }],
    ['semaforo', { en: [-4.8, 0, 4.2], gira: 180, estado: 'rojo' }],
    ['senal', { en: [-9.6, 0, 4.3], tipo: 'cartel', texto: 'P', alto: 2.4 }],
    // Fachadas al fondo, con ventanas encendidas
    ['edificio', { en: [-15, 0, -14], ancho: 10, fondo: 9, pisos: 5, color: '#c96f5a', ventana: '#2d3f6e', encendidas: 0.5, semilla: 2 }],
    ['edificio', { en: [-4.5, 0, -14], ancho: 10, fondo: 9, pisos: 7, color: '#d9c38f', ventana: '#2d3f6e', encendidas: 0.55, semilla: 4 }],
    ['edificio', { en: [5.5, 0, -14], ancho: 9, fondo: 9, pisos: 4, color: '#7f9ccf', ventana: '#2d3f6e', encendidas: 0.45, semilla: 6 }],
    ['edificio', { en: [-26, 0, -10], ancho: 10, fondo: 9, pisos: 6, color: '#9b7ab8', ventana: '#2d3f6e', encendidas: 0.4, semilla: 7 }],
    ['rascacielos', { en: [20, 0, -40], ancho: 14, fondo: 14, pisos: 20, encendidas: 0.4, semilla: 3 }],
    ['edificio', { en: [32, 0, -6], gira: -90, ancho: 14, fondo: 9, pisos: 6, color: '#d08f6a', ventana: '#2d3f6e', encendidas: 0.5, semilla: 9 }],
    // Acera de atrás: cosas de calle
    ['kiosco', { en: [-6, 0, -7.2] }],
    ['contenedor', { en: [-12, 0, -5.6], color: '#2fa866' }],
    ['contenedor', { en: [-10.6, 0, -5.6], color: '#f2c230' }],
    ['buzon', { en: [1.8, 0, -4.2] }],
    ['arbol', { en: [-0.5, 0, -6.6], alto: 5.5, semilla: 3, color: '#3f9a46' }],
    ['arbol', { en: [-15.5, 0, -6.5], alto: 5, semilla: 6, color: '#3f9a46' }],
    // Coches aparcados (sin luz) y uno que espera
    ['coche', { en: [-11.8, 0, -1.4], color: '#e23b3b', id: 'coche' }],
    ['coche', { en: [-14.2, 0, 1.5], gira: 180, color: '#f2c230', techo: 'taxi' }],
    // Acera de delante
    ['banco_calle', { en: [-13.5, 0, 4.2], gira: 180 }],
    ['papelera', { en: [-2.6, 0, 4.2], escala: 1.6 }],
    ['arbusto', { en: [-15, 0, 6.2], flores: '#ff5d73', semilla: 2 }],
    // El parque y el estanque
    ['charco', { en: [12, 0.01, 1.5], ancho: 8, fondo: 5, color: AGUA, borde: '#4a3a2e', id: 'lago' }],
    ['parque_reflejo', { en: [10.5, 0, -0.6], gira: -100, largo: 3.4, ancho: 0.4, id: 'reflejo' }],
    ['parque_reflejo', { en: [15.2, 0, 3.6], gira: 160, largo: 2.2, ancho: 0.3, fuerza: 1.2 }],
    ['juncos', { fila: { desde: [8.3, 0, -0.6], hasta: [9.4, 0, -1.2], n: 2 }, semilla: 2 }],
    ['juncos', { en: [15.6, 0, -0.4], alto: 1.5, semilla: 4 }],
    ['juncos', { en: [16.2, 0, 2.4], semilla: 5 }],
    ['juncos', { en: [8.2, 0, 4.0], alto: 1.1, semilla: 7 }],
    ['nenufar', { en: [13.8, 0.03, 0.2], flor: true }],
    ['nenufar', { en: [14.6, 0.03, 2.9], flor: false }],
    ['roca', { en: [7.9, 0, 3.4], tam: 0.5, semilla: 3, musgo: true }],
    ['roca', { en: [16.4, 0, 0.8], tam: 0.8, semilla: 5 }],
    ['banco_calle', { en: [12, 0, -2.6] }],
    ['arbol', { en: [14.5, 0, -4.5], alto: 6, semilla: 2, color: '#3a8f43' }],
    ['arbol', { en: [19, 0, 1.5], alto: 6.5, semilla: 8, color: '#2f7f3e' }],
    ['arbol', { en: [18.5, 0, -6], tipo: 'pino', alto: 7, semilla: 4, color: '#2f7a4a' }],
    ['arbol', { en: [10, 0, 7.6], alto: 5, semilla: 11, color: '#3f9a46' }],
    ['arbusto', { en: [17.8, 0, 4], flores: '#ffd23f', semilla: 3 }],
    ['arbusto', { en: [7.6, 0, -3.2], semilla: 5 }],
    ['flores', { en: [11, 0, 5.2], semilla: 2 }],
    ['valla', { en: [21, 0, -1], gira: 90, largo: 12, tipo: 'metal', color: '#2f3340' }],
    ['hierba', { dispersa: { n: 10, zona: [6.4, -4, 18, 7], semilla: 3, libre: [[12, 1.5, 4.8], [7.5, 2.2, 1]] } }],
  ],
  banco: {
    centro: [0, 0, 0],
    amplitud: 18,
    figurantes: [[4, 0, -4.6], [7.5, 0, 2.2]],
    camaras: [
      // plano 14: picado alto sobre la calle, los dos caminos de cruce
      { a: [-1.5, 0, 0], alto: 24, altura: 55, lado: 25, focal: 30 },
      // plano 14, p157: ráfaga baja al que llega en diagonal
      { a: [4, 0.9, -4.6], alto: 3.6, altura: 8, lado: -20, focal: 35 },
      // plano 16: a ras de agua desde la orilla hacia el estanque
      { pos: [4.8, 0.7, 3.6], mira: [12, 0.4, 1.4], focal: 28 },
    ],
  },
};
