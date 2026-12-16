 v2 (python herramientas/libreria.py ver feria-cd48)
// v1 (python herramientas/libreria.py ver feria-cd48)
// Plató «plaza»: plaza de pueblo en fiesta de verano, de día. Tarima del alcalde a la derecha del fondo,
// público vitoreando a la izquierda y en medio; la marca del Tortuga delante, con el público detrás.
export default {
  luz: { base: 'dia', sol: { az: 55, el: 32 }, grado: { saturacion: 1.12, contraste: 1.08 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'adoquin', color: '#d8b48a' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -8 },
    { tipo: 'colinas', distancia: 160, alto: 30, base: -3 },
    { tipo: 'pueblo', distancia: 48, alto: 14, base: 0 },
  ],
  marcas: {
    alcalde: [2.5, 0.5, -4.6],      // encima de la tarima
    maestro: [-0.9, 0, 3],          // los dos rivales delante, con el público detrás
    aprendiz: [0.9, 0, 3],
    joven: [0.9, 0, 3],
    salida: [9, 0, 6],              // el camino fuera del pueblo
    cartel: [5.3, 0, -2.8],         // el cartel «1er GRANERO LLENO GANA»
    tarima: [2.5, 0, -4.5],
    publico: [-2.7, 0, -0.3],         // centro de la multitud
    centro: [0.5, 0, -2],
  },
  piezas: [
    // lo grande al fondo: casas alrededor de la plaza
    ['casa', { en: [-12, 0, -15], pisos: 2, semilla: 2, color: '#f6e2b8', tejado: '#c4472f' }],
    ['casa', { en: [-6, 0, -16], pisos: 1, semilla: 5, color: '#e9f0f6', tejado: '#3d7fd9' }],
    ['casa', { en: [0.5, 0, -16.5], pisos: 2, semilla: 3, color: '#f3d6d0', tejado: '#bf4a38' }],
    ['casa', { en: [7, 0, -16], pisos: 1, semilla: 7, color: '#e8f2d8', tejado: '#2f8f6a' }],
    ['casa', { en: [13, 0, -15], pisos: 2, semilla: 9, color: '#fbeec8', tejado: '#a8443a' }],
    ['casa', { en: [-14.5, 0, -6], gira: 90, pisos: 2, semilla: 4, color: '#f2e4c6' }],
    ['casa', { en: [-14.5, 0, 1.5], gira: 90, pisos: 1, semilla: 11, color: '#dfe9f3', tejado: '#3a6fb0' }],
    ['casa', { en: [15, 0, -6], gira: -90, pisos: 2, semilla: 6, color: '#f6dcc0' }],
    ['casa', { en: [15, 0, 1.5], gira: -90, pisos: 1, semilla: 8, color: '#e6f0d6', tejado: '#c4472f' }],
    ['arbol', { en: [-10, 0, -10.5], alto: 6, semilla: 3 }],
    ['arbol', { en: [10.5, 0, -10.5], alto: 6.5, semilla: 6 }],
    ['arbol', { en: [-11.5, 0, 5], alto: 5, semilla: 9 }],

    // la fiesta: pancarta, banderines
    ['pancarta', { id: 'pancarta', en: [0, 0, -9.5], ancho: 8.5, alto: 5.8, texto: '¡UN SOLO MURO!', fondo: '#fff3d1', colorTexto: '#c0392b' }],
    ['banderines', { en: [0.5, 6.6, -8], largo: 26, n: 44, caida: 0.8 }],
    ['banderines', { en: [0.5, 5.0, -2.5], largo: 28, n: 46, caida: 1.3 }],
    ['banderines', { en: [0.5, 4.6, 2], largo: 28, n: 46, caida: 1.0 }],
    ['banderines', { en: [-9.5, 4.7, -4], gira: 90, largo: 16, n: 26, caida: 0.9 }],
    ['banderines', { en: [10, 4.7, -4], gira: 90, largo: 16, n: 26, caida: 0.9 }],

    // la tarima del alcalde y su cartel
    ['tarima', { id: 'tarima', en: [2.5, 0, -4.5], ancho: 5, fondo: 3, faldon: '#c0392b' }],
    ['cortina', { en: [2.5, 0.5, -5.95], ancho: 5, alto: 3.2, color: '#f2c230', abierta: false }],
    ['jarron', { en: [0.45, 0.5, -5.5], alto: 0.6, color: '#3d7fd9' }],
    ['jarron', { en: [4.55, 0.5, -5.5], alto: 0.6, color: '#3d7fd9' }],
    ['cartel', { id: 'cartel', en: [5.3, 0, -2.8], gira: -12, tipo: 'poste', texto: '¡EL QUE PIERDA PALEA!', ancho: 3.2, altoCartel: 1.2, alto: 3.2, fondo: '#1f6fd0', colorTexto: '#fff6a8' }],

    // puestos y género a los lados
    ['puesto', { en: [-8.6, 0, -4], gira: 35, genero: 'fruta', color: '#2f8f6a', semilla: 2 }],
    ['puesto', { en: [9.2, 0, -0.5], gira: -40, genero: 'pan', color: '#3d7fd9', semilla: 4 }],
    ['puesto', { en: [-9.5, 0, 0.5], gira: 60, genero: 'jarras', color: '#c0392b', semilla: 5 }],
    ['barril', { en: [-7, 0, -5.8] }],
    ['barril', { en: [-6.3, 0, -6.4], alto: 0.9 }],
    ['barril', { en: [7.6, 0, -2.6] }],
    ['caja', { en: [10.6, 0, -2.2], gira: 20 }],
    ['caja', { en: [10.3, 0.8, -2.1], tam: 0.6, gira: 40 }],
    ['saco', { en: [-7.6, 0, -2.2] }],
    ['saco', { en: [-7.1, 0, -1.6], tumbado: true }],
    ['mesa_simple', { en: [7.4, 0, -6.6], mantel: '#f6eedb' }],
    ['jarra', { en: [7.2, 0.77, -6.6] }],
    ['jarra', { en: [7.7, 0.77, -6.5], tipo: 'copa' }],
    ['banco_madera', { en: [-4.6, 0, -6.8] }],
    ['farola', { en: [-5.2, 0, -8.6], luz: false }],
    ['farola', { en: [9, 0, -8.6], luz: false, gira: 180 }],
    ['maceta', { en: [-3.2, 0, -8.8], color: '#e2457a' }],
    ['maceta', { en: [5.4, 0, -8.8], semilla: 3 }],
    ['carro', { en: [12, 0, -9.5], gira: -25, carga: 'heno' }],

    // primer término (a los lados, la marca del Tortuga libre)
    ['barril', { en: [-4.2, 0, 5.6] }],
    ['caja', { en: [4.6, 0, 5.8], gira: 25, tipo: 'carton' }],
    ['saco', { en: [5.2, 0, 5.2] }],
    ['valla', { en: [-6.5, 0, 6.5], largo: 3, gira: 10 }],
    ['barril', { en: [-2.3, 0, 7], alto: 0.9 }],
    ['caja', { en: [-1.7, 0, 7.6], tam: 0.6, gira: 30 }],
    ['saco', { en: [3.4, 0, 7.4] }],
    ['maceta', { en: [2.6, 0, 7.8], color: '#e2457a', semilla: 5 }],
  ],
  multitudes: {
    publico: {
      tipo: 'formacion', en: [-2.7, 0, -0.3], filas: 4, columnas: 8, separa: [0.85, 0.9], escalon: 0.1,
      accion: 'vitorea', mira: 'mezcla', variantes: 8, semilla: 4, tresbolillo: true,
      base: { ropa: { color: '#3d7fd9' }, variantes: { colores: ['#3d7fd9', '#4faa3c', '#c0392b', '#8e44c9', '#e2457a', '#2f8f6a', '#f6eedb', '#5b6c88'], sombreros: [null, 'boina', 'gorra', 'sombrero', 'cinta'] } },
      estado: { expresion: 'risa' },
    },
  },
  banco: {
    centro: [0.5, 0, -2],
    figurantes: [[0, 0, 3], [2.5, 0.5, -4.6]],
    camaras: [
      // plano 2: general de la plaza
      { a: [2, 1.8, -3], alto: 13, apunta: 0, lado: 0, altura: 9, focal: 30 },
      // plano 2: ráfaga al alcalde en la tarima (con el cartel)
      { a: 'figurante2', plano: 'americano', lado: 12, altura: 4, focal: 40 },
      // plano 7: conjunto del Tortuga con el público detrás
      { a: 'figurante1', plano: 'conjunto', lado: 12, altura: 2, focal: 35 },
      // plano 7: primer del Tortuga
      { a: 'figurante1', plano: 'primer', lado: 0, focal: 50 },
    ],
  },
};
