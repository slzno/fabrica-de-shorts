// Plató «plaza»: la plaza del pueblo con las dos torres de la competición (piedra a la izquierda, pagoda a la derecha).
// Planos 6, 7, 13, 14, 15, 18-25. Luz `dia`; los planos la cambian a `atardecer` y `noche` (antorchas y braseros dan los
// charcos cálidos). Libre: z de −4 a +3 delante de las torres (actores) y el suelo delante de la torre de piedra
// (x −8..−3, z −4,5..+5), donde acaba tendida su mitad de arriba.
import '../piezas/torre-piedra.js';
import '../piezas/pagoda.js';
import '../piezas/plaza-sillares.js';
import '../piezas/plaza-tablones.js';

const ROSA = '#f59ac4';

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'tierra', color: '#d9b07a' } },
  fondos: [
    { tipo: 'montanas', distancia: 320, alto: 120, base: -8, color: '#7d8fc0' },
    { tipo: 'colinas', distancia: 150, alto: 30, base: -3, color: '#5aa83e' },
    { tipo: 'pueblo', distancia: 60, alto: 14, base: -1, luces: true, encendidas: 0.4 },
  ],
  marcas: {
    senor: [0, 0, -1],
    maestro: [-3, 0, -0.6],
    chico: [3, 0, -0.6],
    puerta_piedra: [-5.5, 0, -3.8],      // delante de la puerta y la cinta de oro (la puerta está en z −4,5; el lazo a 2,1 m)
    puerta_pagoda: [5.5, 0.7, -4.3],     // el umbral del piso bajo (suelo a 0,7 m); por la puerta se ve la punta del tronco
    rotura: [-5.5, 8, -4.65],            // canto delantero de la rotura de la torre de piedra
    alero: [8.87, 7.4, -3.63],           // campanilla de la esquina delantera derecha del tercer tejado (partes.campana2_3)
    centro: [0, 0, -4],
  },
  piezas: [
    // las dos torres
    ['torre_piedra', { en: [-5.5, 0, -7], id: 'piedra' }],
    ['pagoda', { en: [5.5, 0, -7], id: 'pagoda' }],
    // la tarima del señor entre las dos, con su estandarte morado
    ['tarima', { en: [0, 0, -9.6], ancho: 3.2, fondo: 2, faldon: '#7b2d8e' }],
    ['estandarte', { en: [0, 0, -10.8], mastil: true, color: '#7b2d8e', color2: '#f2c230', emblema: 'torre' }],
    ['banderines', { en: [-0.6, 5.6, -6.2], largo: 4.6, n: 9, caida: 0.7 }],
    // obra: sillares y argamasa junto a la torre, tablones junto a la pagoda
    ['plaza_sillares', { en: [-9.2, 0, -4.2], gira: 15 }],
    ['plaza_tablones', { en: [9.6, 0, -1.8], gira: -20 }],
    ['caja', { en: [1.6, 0, -3.4], tipo: 'madera', tam: 0.7, gira: 20 }],
    ['escalera_mano', { en: [8.6, 0, -6.2], alto: 4, gira: -90 }],
    // luces: antorchas en las puertas, braseros junto a la tarima y delante
    ['antorcha', { en: [-8.4, 0, -3.8], pie: true }],
    ['antorcha', { en: [-2.6, 0, -3.8], pie: true }],
    ['antorcha', { en: [3.3, 0, -2.4], pie: true }],
    ['antorcha', { en: [7.7, 0, -2.4], pie: true }],
    ['brasero', { en: [-1.4, 0, -7.9] }],
    ['brasero', { en: [1.4, 0, -7.9] }],
    ['brasero', { en: [-8.6, 0, 3.4], fuerza: 2.4, alcance: 9 }],
    ['brasero', { en: [8.6, 0, 3.4], fuerza: 2.4, alcance: 9 }],
    // camino de adoquín por el centro
    ['camino', { en: [0, 0.015, 2], largo: 24, ancho: 3.2, textura: 'adoquin', color: '#b9aa9a' }],
    // casas del fondo (tejados oscuros) y de los lados
    ['casa', { en: [-15.5, 0, -17], pisos: 2, tejado: '#4b3f5e', color: '#f2e4c6', luces: true, semilla: 1 }],
    ['casa', { en: [-9.5, 0, -18.5], tejado: '#5a3b30', color: '#f6d9a8', luces: true, semilla: 2 }],
    ['casa', { en: [-3, 0, -19], pisos: 2, tejado: '#3f4a6e', color: '#efe2cf', luces: true, semilla: 3 }],
    ['casa', { en: [4, 0, -19], tejado: '#4b3f5e', color: '#f3d2b0', luces: true, semilla: 4 }],
    ['casa', { en: [10.5, 0, -18], pisos: 2, tejado: '#5a3b30', color: '#f2e4c6', luces: true, semilla: 5 }],
    ['casa', { en: [16.5, 0, -16], tejado: '#3f4a6e', color: '#f6d9a8', luces: true, semilla: 6 }],
    ['casa', { en: [-19, 0, -6], gira: 70, pisos: 2, tejado: '#5a3b30', luces: true, semilla: 7 }],
    ['casa', { en: [19, 0, -6], gira: -70, tejado: '#4b3f5e', luces: true, semilla: 8 }],
    // árboles (dos en flor) y vida de plaza
    ['arbol', { en: [-12.5, 0, -10.5], alto: 6, color: ROSA, semilla: 2 }],
    ['arbol', { en: [13, 0, -11], alto: 6.5, color: ROSA, semilla: 3 }],
    ['arbol', { en: [-20, 0, -12], alto: 7, semilla: 4 }],
    ['arbol', { en: [21, 0, -12], alto: 7, semilla: 5 }],
    ['arbol', { en: [-15, 0, -3.5], alto: 5, semilla: 6, frutos: '#ff5d73' }],
    ['arbol', { en: [15.5, 0, -3], alto: 5.5, color: ROSA, semilla: 7 }],
    ['pozo', { en: [-9.6, 0, -9.2] }],
    ['puesto', { en: [10.4, 0, -9.8], gira: -15, genero: 'fruta', color: '#c0392b' }],
    ['barril', { en: [12.2, 0, -7.4] }],
    ['barril', { en: [12.9, 0, -6.6], alto: 0.9 }],
    ['fardo', { en: [-11.6, 0, -6.6], n: 3 }],
    ['carro', { en: [-15, 0, 0.5], gira: 20, carga: 'heno' }],
    ['valla', { en: [-14, 0, -8.6], largo: 4 }],
    ['valla', { en: [15, 0, -8.6], largo: 4 }],
    // primer término: matas, flores y piedras que rompen las rectas
    ['flores', { en: [-2.2, 0, 10.2], semilla: 2 }],
    ['flores', { en: [2.3, 0, 10.8], semilla: 3 }],
    ['arbusto', { en: [-8.4, 0, 8], flores: ROSA, semilla: 2 }],
    ['arbusto', { en: [8.8, 0, 7.5], flores: '#ffd23f', semilla: 3 }],
    ['hierba', { en: [-1.5, 0, 13] }],
    ['fardo', { en: [-3.4, 0, 7.4], n: 4, semilla: 3 }],
    ['carro', { en: [5.2, 0, 6.2], gira: -25, carga: 'sacos' }],
    ['barril', { en: [-4.4, 0, 6.2] }],
    ['arbusto', { en: [-4.4, 0, 6], flores: '#ffd23f', semilla: 5 }],
    ['arbusto', { en: [5.2, 0, 5.4], flores: '#ff5d73', semilla: 6 }],
    ['barril', { en: [-2.7, 0, 8.8], alto: 0.8 }],
    ['caja', { en: [2.9, 0, 8.4], tipo: 'madera', tam: 0.8, gira: -25 }],
    ['hierba', { en: [1.6, 0, 13.4], semilla: 2 }],
    ['roca', { en: [2.2, 0, 12.4], tam: 0.6, musgo: true, semilla: 3 }],
    ['roca', { en: [-2.0, 0, 12], tam: 0.5, semilla: 4 }],
    ['hierba', { dispersa: { n: 14, zona: [-16, 4, 16, 14], semilla: 9, libre: [[0, 6, 4.5]], separa: 2.5 } }],
  ],
  multitudes: {
    pueblo_izq: {
      tipo: 'grupo', en: [-9.6, 0, 0.8], n: 8, zona: [3.4, 5], separa: 1.1, mira: 'der', accion: 'quieto', semilla: 4, variantes: 6,
      base: { ropa: { color: '#c0392b' }, variantes: { colores: ['#c0392b', '#e67e22', '#8e44ad', '#f1c40f', '#a0522d', '#2456c8', '#d35480'] } },
    },
    pueblo_der: {
      tipo: 'grupo', en: [9.8, 0, 0.8], n: 8, zona: [3.4, 5], separa: 1.1, mira: 'izq', accion: 'quieto', semilla: 7, variantes: 6,
      base: { ropa: { color: '#e67e22' }, variantes: { colores: ['#e67e22', '#c0392b', '#f1c40f', '#8e44ad', '#6d4c41', '#2456c8', '#d35480'] } },
    },
  },
  banco: {
    centro: [0, 4, -6],
    amplitud: 22,
    figurantes: [[-4.1, 0, -3.5], [0, 0, -1]],
    camaras: [
      // 14, 21: general bajo de las dos torres
      { pos: [0, 1.1, 16], mira: [0, 7.6, -7], focal: 22 },
      // 6, 7, 15, 18, 22: entero de una torre desde abajo (la pagoda)
      { a: 'pagoda', alto: 24, altura: -12, lado: -12, focal: 28 },
      // 13, 25: medio bajo de la puerta de piedra con la cinta
      { pos: [-4.4, 0.8, 1.8], mira: [-5.5, 2.1, -4.4], focal: 30 },
      // 23: medio de la puerta de la pagoda (el tronco por la puerta)
      { pos: [4.6, 1.0, 2.2], mira: [5.5, 2.0, -4.5], focal: 32 },
      // 19: americano del señor con la pagoda detrás
      { pos: [-2.6, 1.4, 4.2], mira: [0.8, 2.4, -1.5], focal: 32 },
    ],
  },
};
