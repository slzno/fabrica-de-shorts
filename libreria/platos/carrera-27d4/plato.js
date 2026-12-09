// Plató «carrera»: la carrera de prueba en mar abierto (planos 8 y 9). Luz de día con el sol algo bajo y cálido.
// El navío (id navio) corre hacia +X hacia la boya de meta (id boya); la sopera (id sopera) se bambolea más cerca.
// La estela (id estela) va con el navío; la de la sopera (id estela_sopera), con la sopera: si los actos mueven un barco
// en X, que muevan su estela igual (misma x).
import '../piezas/barcos.js';
import '../piezas/carrera-boya.js';
import '../piezas/carrera-estela.js';
import '../piezas/carrera-gaviota.js';

const NAVIO = [2, 0, -3], SOPERA = [-4, 0, 2];

// Las cámaras de los planos (también las usa el banco de pruebas).
const CAM = {
  p8: { pos: [16, 2.0, 7], mira: [3, 4.0, -3.5], focal: 24 },                    // lateral bajo del navío, boya delante
  p9: { pos: [-2.8, 2.6, 11.5], mira: [-4, 2.5, 2.5], focal: 30 },                 // conjunto de la sopera con los dos
  p9primer: { a: 'cocinero', plano: 'primer', lado: -12, focal: 50 },              // primer del cocinero (p100)
  maestro: { a: 'maestro', plano: 'entero', lado: 22, focal: 40 },                 // comprobación: el maestro en cubierta
};
const camaras = [CAM.p8, CAM.p9, CAM.p9primer, CAM.maestro];
const actores = {
  maestro: { en: 'maestro', mira: 'der', pose: 'celebrar', expresion: 'risa' },
  chico: { en: 'chico', mira: 'der', pose: 'sostener', expresion: 'nervioso' },
  cocinero: { en: 'cocinero', mira: 'izq', pose: 'abajo', expresion: 'mareado' },
};

export default {
  luz: {
    base: 'dia',
    sol: { az: 62, el: 27, color: [1.0, 0.84, 0.64], fuerza: 1.12 },
    cielo: { horizonte: '#f3e2c6', medio: '#6fb0f0' },
    niebla: { color: '#e9e2d6', cerca: 60, lejos: 520 },
    grado: { saturacion: 1.18, contraste: 1.08, vineta: 0.2 },
  },
  cielo: { nubes: 9 },
  suelo: false,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 95, base: -6, color: '#8a8fd0', bruma: 0.5, semilla: 4 },
    { tipo: 'colinas', distancia: 320, alto: 34, base: -4, color: '#3f9a45', bruma: 0.22, semilla: 2 },
  ],
  marcas: {
    navio: NAVIO,
    sopera: SOPERA,
    meta: [10, 0, -2],
    maestro: [2.5, 2.44, -2.4],
    cocinero: [-3.0, 1.34, 3.7],
    chico: [-5.0, 1.34, 3.7],
  },
  piezas: [
    // el mar, hasta el horizonte por todos lados
    ['mar', { en: [0, 0, -100], ancho: 900, fondo: 500, color: '#1f86d9', velocidad: 0.9 }],
    // los barcos de la historia y su espuma
    ['navio', { en: NAVIO, id: 'navio' }],
    ['carrera_estela', { en: NAVIO, id: 'estela' }],
    ['sopera', { en: SOPERA, id: 'sopera' }],
    ['carrera_estela', { en: SOPERA, id: 'estela_sopera', proa: 4.6, popa: -4.6, manga: 2.5, largo: 5, ancho: 3.2, semilla: 8 }],
    // la meta
    ['carrera_boya', { en: [10, 0, -2], id: 'boya' }],
    // balizas del recorrido: una fila detrás del navío y otra delante de la sopera
    ['carrera_boya', { fila: { desde: [-22, 0, -11], hasta: [26, 0, -11], n: 9 }, escala: 0.38, bandera: false, color: '#ffc21f', alto: 2.2 }],
    ['carrera_boya', { fila: { desde: [-17, 0, 7.5], hasta: [7, 0, 7.5], n: 5 }, escala: 0.34, bandera: false, color: '#ffc21f', alto: 2.2, fase: 1.3 }],
    // primer término: cosas que flotan
    ['carrera_boya', { en: [12.5, 0, 3], escala: 0.38, bandera: false, color: '#ffc21f', alto: 2.2, fase: 2.4 }],
    ['barril', { en: [-9.5, 0, 6.2], gira: [0, 25, 90], color: '#b3743a' }],
    ['barril', { en: [10.5, 0, 4.2], gira: [0, -40, 90], color: '#a9703c' }],
    ['caja', { en: [-0.6, -0.35, 6.6], gira: [8, 30, 6], tam: 0.8 }],
    // barcos de mirones cerca de la meta
    ['barco', { en: [18, 0, -13], gira: 200, color: '#9a6535', color2: '#2a9d5c', vela: '#f6eedb' }],
    ['barco', { en: [23, 0, -4], gira: 160, escala: 0.85, color: '#7a4f2e', color2: '#8e44ad' }],
    // veleros a lo lejos
    ['barco', { en: [-26, 0, -38], gira: 12, escala: 1.1, color2: '#c0392b' }],
    ['barco', { en: [34, 0, -48], gira: 180, color2: '#2456c8' }],
    ['barco', { en: [-6, 0, -62], escala: 1.2, color2: '#f2c230' }],
    ['barco', { en: [14, 0, -86], gira: 170, escala: 1.3, color2: '#2a9d5c' }],
    ['barco', { en: [-52, 0, -70], gira: 20, escala: 1.4, color2: '#e2672b' }],
    // montañas de la costa, a media distancia
    ['montana', { en: [-90, 0, -175], radio: 38, alto: 52, color: '#7f8fd0', semilla: 3 }],
    ['montana', { en: [25, 0, -200], radio: 30, alto: 40, color: '#8a94cf', semilla: 6 }],
    ['montana', { en: [120, 0, -170], radio: 42, alto: 58, color: '#7686c8', semilla: 8 }],
    // islote con su faro
    ['colina', { en: [-34, 0, -82], radio: 13, alto: 5, fondo: 0.7, color: '#6aa84a' }],
    ['roca', { en: [-24, 0, -78], tam: 5, semilla: 2 }],
    ['roca', { en: [-44, 0, -80], tam: 6.5, semilla: 5, musgo: true }],
    ['roca', { en: [-30, 0, -73], tam: 3.2, semilla: 9 }],
    ['roca', { en: [-38, 0, -74], tam: 2.4, semilla: 11 }],
    ['torre', { en: [-35, 3.2, -84], radio: 1.6, alto: 11, color: '#f6f1e6', tejado: '#d8342c', ventanas: 2 }],
    ['roca', { en: [42, 0, -60], tam: 4, semilla: 13 }],
    ['roca', { en: [47, 0, -63], tam: 2.6, semilla: 14 }],
    // gaviotas
    ['carrera_gaviota', { en: [6, 9, -4], vuelta: 3.5, fase: 0 }],
    ['carrera_gaviota', { en: [9, 11, -6], vuelta: 2.5, fase: 2.1 }],
    ['carrera_gaviota', { en: [-2, 12, -8], vuelta: 4, fase: 4.3 }],
    ['carrera_gaviota', { en: [-6, 8, -2], vuelta: 3, fase: 1.2 }],
    ['carrera_gaviota', { en: [-3, 10.5, 0], vuelta: 2.2, fase: 5.5 }],
    ['carrera_gaviota', { en: [14, 13, -14], vuelta: 4, fase: 3.3 }],
    ['carrera_gaviota', { en: [-14, 14, -20], vuelta: 5, fase: 0.7 }],
  ],
  banco: {
    centro: [0, 1, 0],
    amplitud: 18,
    camaras,
    corto: {
      reparto: {
        maestro: { altura: 1.85, ropa: { color: '#2456c8', patron: 'chaleco', color2: '#f3e6c4' }, sombrero: 'boina', bigote: 'grande', barba: 'corta', colorBarba: '#9a9aa5' },
        chico: { altura: 1.45, ropa: { color: '#ff8c1a', cinturon: '#5b3a29' }, sombrero: 'gorro', pelo: 'flequillo', colorPelo: '#c4501d' },
        cocinero: { ropa: { color: '#f6f6f2', patron: 'delantal', color2: '#dfe6ee' }, sombrero: 'cocinero', bigote: 'fino' },
      },
      planos: camaras.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores, desenfoque: 0 })),
    },
  },
};
