// El campamento de la organización, de noche: la carpa del juez, su mesa con la radio y la hoguera.
export default {
  luz: 'noche',
  cielo: { nubes: 3 },
  suelo: '#c99a5c',
  fondos: [{ tipo: 'dunas', distancia: 300, alto: 50, base: -4, color: '#8a6a7a' }],
  marcas: { juez: [0, 0, 0.6], mesa: [1.2, 0, 0], hoguera: [-2.4, 0, 1.2] },
  piezas: [
    ['tienda', { en: [0.5, 0, -3.2], radio: 2.4, alto: 3.6, color2: '#e0262b' }],
    ['mesa_simple', { en: 'mesa', ancho: 1.2, fondo: 0.7, mantel: '#e0262b' }],
    ['telefono', { en: [1.2, 0.76, 0], alto: 0.42, pantalla: 'texto', texto: 'RADIO', id: 'radio', luz: true }],
    ['jarra', { en: [0.8, 0.76, 0.05], tipo: 'copa' }],
    ['hoguera', { en: 'hoguera' }],
    ['farola', { en: [3.5, 0, -1.5], alto: 3.6, brazo: -1.1 }],
    ['banderines', { en: [0.5, 3.6, -1.4], largo: 6, n: 10 }],
    ['cactus', { dispersa: { n: 6, zona: [-30, -30, 30, -6], semilla: 3, separa: 7 } }],
  ],
  banco: { centro: [0, 0, 0], amplitud: 9 },
};
