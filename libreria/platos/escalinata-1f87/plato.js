// escalinata: escalera de piedra empinada del pueblo, de noche (plano 18). Sube hacia −Z.
export default {
  luz: { base: 'noche', grado: { exposicion: 1.15 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#9a93a8' } },
  fondos: [{ tipo: 'pueblo', distancia: 160, alto: 30, base: -2, luces: true, encendidas: 0.4 },
           { tipo: 'montanas', distancia: 400, alto: 80, base: -8 }],
  marcas: { pie: [0, 0, 1], arriba: [0, 2.8, -4.6] },
  piezas: [
    ['escalera', { en: [0, 0, 0], peldanos: 14, huella: 0.33, contrahuella: 0.2, ancho: 2.4, color: '#c9bfae', textura: 'sillares' }],
    ['casa', { en: [-4.0, 0, -2.5], gira: 90, pisos: 2, ancho: 6, color: '#f2d7a6', luces: true, semilla: 2 }],
    ['casa', { en: [0, 2.8, -9], pisos: 2, color: '#f6e7c6', luces: true, semilla: 7 }],
    ['farola', { en: [-1.6, 0, 1.2], alto: 3.6 }],
    ['farola', { en: [1.6, 2.8, -4.8], gira: 180, alto: 3.6 }],
    ['maceta', { en: [1.5, 0, 1.4], semilla: 2 }],
    ['arbusto', { en: [2.6, 0, -1.5], flores: '#ff5d73' }], ['arbusto', { en: [2.4, 0, -4.5], semilla: 3 }],
  ],
  banco: { centro: [0, 1.4, -2], figurantes: [[0, 0, 1], [0, 2.8, -4.6]],
    camaras: [{ a: [0, 1.5, -2], plano: 'conjunto', lado: 35, altura: 5, focal: 30 }] },
};
