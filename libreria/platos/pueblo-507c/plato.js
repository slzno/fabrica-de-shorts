 v1 (python herramientas/libreria.py ver pueblo-507c)
// Plató «pueblo» (plano 12): la calle mayor del pueblo, casas a los dos lados, puestos y banderines, los vecinos
// riéndose del chico en medio; al fondo, por encima de los tejados, la pagoda (z = −40).
// La calle va a lo largo de Z (el fondo en −Z); el chico en [0, 0, 0] con un claro de unos 2 m alrededor.
import '../piezas/pagoda.js';

// casas de un lado de la calle: la fachada mira a la calle (izq: +X, der: −X)
const casas = (lado) => {
  const x = lado < 0 ? -8.3 : 8.3, gira = lado < 0 ? 90 : -90;
  const zs = [4.2, -1.4, -7.2, -13.0, -18.8, -24.6];
  const paredes = ['#f4e2c4', '#f7d3a8', '#efe6d6', '#f2c9a0', '#f6e9cf', '#ead6b8'];
  const tejados = ['#b8402f', '#7d3b8c', '#c4562c', '#8a3426', '#a8452a', '#6c3d7d'];
  return zs.map((z, i) => ['casa', {
    en: [x + (i % 2 ? lado * 0.4 : 0), 0, z], gira, ancho: 5.4, fondo: 4.6,
    pisos: (i + (lado > 0 ? 1 : 0)) % 3 === 0 ? 2 : 1,
    color: paredes[(i + (lado > 0 ? 3 : 0)) % 6], tejado: tejados[(i * 2 + (lado > 0 ? 1 : 0)) % 6],
    madera: '#5e3a22', semilla: i * 3 + (lado > 0 ? 11 : 2),
  }]);
};

export default {
  luz: { base: 'dia', sol: { az: 62, el: 30 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'tierra', color: '#c9a476' } },
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -8, semilla: 4 },
    { tipo: 'colinas', distancia: 220, alto: 40, base: -3, color: '#5fae4a', semilla: 2 },
    { tipo: 'pueblo', distancia: 95, alto: 9, base: -1, semilla: 7 },
  ],
  marcas: {
    chico: [0, 0, 0],
    vecina: [0, 0.62, 0],
    cajon: [0, 0, 0],
    hijo: [0.8, 0, 1],
    pagoda: [0, 0, -40],
  },
  piezas: [
    // la calle empedrada y la plaza del fondo
    ['caja', { en: [0, 0, -0.05], tam: [0.9, 0.62, 0.7], tipo: 'madera', id: 'cajon' }],
    ['camino', { en: [0, 0.012, -12], largo: 44, ancho: 6.4, textura: 'adoquin', color: '#c7b49a' }],
    // casas a los dos lados
    ...casas(-1),
    ...casas(1),
    // la pagoda al fondo, asomando por encima de los tejados
    ['pagoda', { en: [0, 0, -40], id: 'pagoda' }],
    ['arbol', { en: [-6.5, 0, -36], alto: 6.5, tipo: 'pino', color: '#3f8f3a', semilla: 3 }],
    ['arbol', { en: [6.8, 0, -35], alto: 7, tipo: 'pino', color: '#3a8a40', semilla: 5 }],
    ['arbol', { dispersa: { n: 14, zona: [-30, -50, 30, 8], semilla: 9, libre: [[0, -20, 12.5], [0, 0, 12.5], [0, -40, 8]], separa: 5, escala: [0.9, 1.5] }, color: '#4aa53a' }],
    // banderines de lado a lado
    ['banderines', { en: [0, 4.6, -2.6], largo: 11.5, n: 15, caida: 0.7, colores: ['#e23b3b', '#f6c32c', '#ffffff', '#e8742a', '#b04fd1'] }],
    ['banderines', { en: [0, 4.9, -9.6], largo: 11.5, n: 15, caida: 0.8, colores: ['#f6c32c', '#e23b3b', '#ff8fb1', '#ffffff', '#e8742a'] }],
    ['banderines', { en: [0, 5.1, -16.4], largo: 11.5, n: 15, caida: 0.7, colores: ['#e23b3b', '#ffffff', '#f6c32c', '#b04fd1'] }],
    ['banderines', { en: [0, 5.3, -22.6], largo: 11.5, n: 13, caida: 0.6 }],
    // puestos de mercado, mirando a la calle
    ['puesto', { en: [-4.9, 0, -4.2], gira: 90, color: '#d6322b', genero: 'fruta', semilla: 1 }],
    ['puesto', { en: [5.0, 0, -6.0], gira: -90, color: '#f2a516', genero: 'pan', semilla: 2 }],
    ['puesto', { en: [-5.0, 0, -11.0], gira: 90, color: '#9b3fc2', genero: 'telas', semilla: 3 }],
    ['puesto', { en: [5.0, 0, -13.4], gira: -90, color: '#e2572a', genero: 'jarras', semilla: 4 }],
    ['puesto', { en: [-5.0, 0, -18.4], gira: 90, color: '#d4b21f', genero: 'pan', semilla: 5 }],
    // género y trastos junto a los puestos y las casas
    ['barril', { en: [-5.6, 0, 1.4] }],
    ['barril', { en: [-5.9, 0, 0.4], alto: 0.8, radio: 0.32 }],
    ['fardo', { en: [5.6, 0, -2.4], semilla: 2 }],
    ['saco', { en: [5.3, 0, -9.4] }],
    ['saco', { en: [5.75, 0, -9.0], tumbado: true }],
    ['caja', { en: [-5.6, 0, -7.6], tam: 0.7 }],
    ['caja', { en: [-5.6, 0.7, -7.6], tam: 0.5, gira: 20 }],
    ['jarra', { en: [-5.4, 0, -14.6], tipo: 'anfora', color: '#c76a3a' }],
    ['carro', { en: [5.4, 0, -19.0], gira: -90, carga: 'sacos', color: '#9a6535' }],
    ['pozo', { en: [-4.6, 0, -25.6], tejado: '#8a3426' }],
    ['flores', { en: [-5.7, 0, 3.4], colores: ['#ff5d73', '#ffd23f', '#ffffff'], semilla: 2 }],
    ['flores', { en: [5.8, 0, 2.0], colores: ['#ffd23f', '#ff8fb1', '#b06cff'], semilla: 4 }],
    ['arbusto', { en: [5.9, 0, -16.2], flores: '#ff5d73', semilla: 3 }],
    ['estandarte', { en: [-3.9, 0, -28.5], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.9, 0, -28.5], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'sol' }],
    // primer término (cerca de la cámara)
    ['barril', { en: [2.3, 0, 6.7] }],
    ['caja', { en: [3.0, 0, 6.3], tam: 0.8, gira: 15 }],
    ['saco', { en: [1.6, 0, 7.2], tumbado: true, color: '#d9b880' }],
    ['fardo', { en: [-2.4, 0, 6.6], n: 4, semilla: 5 }],
    ['cubo', { en: [-1.6, 0, 7.2], agua: null, color: '#a9703c' }],
    ['flores', { en: [-3.0, 0, 6.0], colores: ['#ffd23f', '#ff5d73'], semilla: 7 }],
  ],
  multitudes: {
    // dos hileras (x ≈ ±2,9) a lo largo de la calle, de z = −8,5 a z = +5,3: el centro queda libre para el chico
    vecinos: {
      tipo: 'formacion', en: [0, 0, -1.6], filas: 17, columnas: 2, separa: [5.8, 0.86], desorden: 0.18,
      accion: 'vitorea', mira: 'mezcla', variantes: 8, semilla: 12, tallas: 0.1,
      base: {
        ropa: { color: '#e2574c', patron: 'liso' }, pelo: 'corto',
        variantes: { colores: ['#e2574c', '#f2b632', '#9b59b6', '#e67e22', '#3d5bd9', '#5aa83c', '#8d5a3b', '#f06292'], sombreros: [null, 'sombrero', 'cinta', 'gorro'], pelos: ['corto', 'coleta', 'rizado', 'mono', 'calvo', 'flequillo'] },
      },
      estado: { expresion: 'risa' },
    },
  },
  banco: {
    centro: [0, 0, 0],
    amplitud: 16,
    figurantes: [[-1.6, 0, 1.6], [0, 0, 0]],   // figurante2 (túnica azul) hace de chico en su marca
    camaras: [
      // general de la calle desde arriba, con la pagoda al fondo (plano 12, inicio)
      { pos: [0, 5, 12], mira: [0, 1.6, -6], focal: 24 },
      // ráfaga a medio del chico (plano 12, p96)
      { a: 'figurante2', plano: 'medio', lado: 0, altura: 8, focal: 45 },
      // general alto de tres cuartos (alternativa)
      { a: [0, 1, -4], alto: 20, lado: 25, altura: 32, apunta: 0.5, focal: 28 },
    ],
  },
};
