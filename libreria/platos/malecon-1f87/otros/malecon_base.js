// Lo común de malecon_dia y malecon: el paseo marítimo (z −6..6) con barandilla en z = −6, el mar detrás (más bajo,
// con su muro y su escollera), farolas cada 6 m en z = −5,5 y la fila de alcorques en z = −3 (x = −9, −6, −3, 0, 3, 6).
import '../piezas/malecon-paseo.js';
import '../piezas/malecon-mobiliario.js';
import '../piezas/malecon-mar.js';

export const MAR_Y = -1.6;
export const ALCORQUES = [-9, -6, -3, 0, 3, 6];

/** Piezas comunes. `noche`: farolas con luz y faro encendido. `colorMar`, `velMar`: el agua. `alcorques`: { 2: { monton: true } }. */
export function piezasMalecon({ noche = false, colorMar = '#1f9be6', velMar = 0.6, alcorques = {} } = {}) {
  return [
    ['malecon_paseo', { en: [0, 0, 0], borde: -6.3, mar: MAR_Y }],
    ['mar', { en: [0, MAR_Y + 0.25, -6.6 - 150], ancho: 500, fondo: 300, color: colorMar, velocidad: velMar }],
    ['malecon_escollera', { en: [0, MAR_Y, -7.6], largo: 90, semilla: 5 }],
    ['malecon_barandilla', { en: [0, 0, -6.0], largo: 90 }],
    // farolas cada 6 m, con el brazo hacia el paseo (+Z): el charco cae sobre la fila de alcorques
    ...[-24, -18, -12, -6, 0, 6, 12, 18, 24].map((x) => ['farola', { en: [x, 0, -5.5], gira: -90, alto: 4.6, color: '#1f3a5a', luz: noche, fuerza: 3.4, alcance: 13, colorLuz: noche ? '#ffcf86' : '#fff1c8' }]),
    ...ALCORQUES.map((x, i) => ['malecon_alcorque', { en: [x, 0, -3], radio: 0.6, semilla: i + 1, id: 'alcorque' + (i + 1), ...(alcorques[i + 1] || {}) }]),
    // bancos contra la barandilla, mirando al paseo
    ['banco_calle', { en: [-15, 0, -5.15], largo: 1.8, color: '#2f8f6e', metal: '#1f2a3a' }],
    ['banco_calle', { en: [-3, 0, -5.15], largo: 1.8, color: '#2f8f6e', metal: '#1f2a3a' }],
    ['banco_calle', { en: [9, 0, -5.15], largo: 1.8, color: '#2f8f6e', metal: '#1f2a3a' }],
    ['contenedor', { en: [-20.6, 0, -5.0], color: '#2f8f6e', escala: 0.7 }],
    ['malecon_salvavidas', { en: [-10.5, 0, -5.7] }],
    ['malecon_salvavidas', { en: [15, 0, -5.7] }],
    // bolardos en el borde de delante del paseo
    ['malecon_bolardo', { fila: { desde: [-21, 0, 5.6], hasta: [21, 0, 5.6], n: 15 } }],
    // al otro lado: el faro en su espigón
    ['malecon_faro', { en: [-34, MAR_Y, -62], alto: 12, noche }],
    ['malecon_escollera', { en: [-34, MAR_Y, -40], largo: 40, gira: 80, semilla: 9 }],
  ];
}

export const FONDOS_MALECON = (noche) => [
  { tipo: 'montanas', distancia: 520, alto: 70, base: -8, color: noche ? '#3d4a86' : '#7f93c9', semilla: 4, bruma: noche ? 0.75 : 0.45 },
  { tipo: 'pueblo', distancia: 380, alto: 26, base: -4, semilla: 6, luces: noche, encendidas: 0.35, bruma: noche ? 0.55 : 0.3 },
];
