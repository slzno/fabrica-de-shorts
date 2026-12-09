// Plató `barranco` (planos 1, 5-12): el barranco en verano. La geografía es la misma que la de `invierno`
// (piezas/barranco-geo.js). Los dos puentes cruzan a lo largo de X: el del aprendiz (puenteA, «U» de 8 m) delante en
// z = +5; el del maestro (puenteM, recto, con su cordel rojo) detrás en z = −5. Luz 'dia' (11-12: 'atardecer').
import '../piezas/puente-colgante.js';
import '../piezas/medalla.js';
import '../piezas/barranco-ropa.js';
import { geografia, barandillaY, MARCAS, CAMARAS } from '../piezas/barranco-geo.js';

const geo = geografia({ nieve: false });
const ROPA_X = -12.3;

export default {
  luz: 'dia',
  cielo: geo.cielo,
  suelo: geo.suelo,
  fondos: geo.fondos,
  marcas: MARCAS,
  piezas: [
    ...geo.piezas,
    ['puente-colgante', { id: 'puenteA', en: [0, 0, 5], largo: 30, flecha: 8, madera: '#b07a45', cuerda: '#6b4a2c', poste: '#8a5a33' }],
    ['puente-colgante', { id: 'puenteM', en: [0, 0, -5], largo: 30, flecha: 0.08, cordel: true, madera: '#d9a066', cuerda: '#3f4254', poste: '#c0392b', remate: '#f2c230' }],
    // colgada de un clavo en la punta del travesaño (lado +Z) del portal izquierdo de puenteM, sobre el poste delantero
    ['medalla', { id: 'medalla', en: [-15.35, 1.66, -4.02] }],
    ['barranco_ropa', { id: 'ropa', x: ROPA_X, en: [ROPA_X, barandillaY(ROPA_X), 5 + 0.65] }],
  ],
  multitudes: {
    gente: {
      tipo: 'grupo', en: [-22.5, 0, 1], n: 23, zona: [7, 6], separa: 0.8, mira: 'der', accion: 'quieto', variantes: 8, semilla: 7,
      base: {
        ropa: { color: '#8a6a3a', cinturon: '#5b3a29' }, sombrero: 'boina',
        variantes: { sombreros: ['boina', 'gorro', 'sombrero', 'boina', 'gorra', null], pelos: ['corto', 'largo', 'rizado', 'coleta', 'calvo'],
          colores: ['#8a6a3a', '#4f8a3c', '#3f86b8', '#c99a3c', '#6b4a2c', '#2f7d5b', '#7fa34a', '#b5803a', '#5a6f9c'] },
      },
      estado: { expresion: 'contento' },
    },
    // la misma gente partiéndose de risa (plano 9): cada plano del barranco elige una de las dos
    risa: {
      tipo: 'grupo', en: [-22.5, 0, 1], n: 23, zona: [7, 6], separa: 0.8, mira: 'der', accion: 'vitorea', variantes: 8, semilla: 7,
      base: {
        ropa: { color: '#8a6a3a', cinturon: '#5b3a29' }, sombrero: 'boina',
        variantes: { sombreros: ['boina', 'gorro', 'sombrero', 'boina', 'gorra', null], pelos: ['corto', 'largo', 'rizado', 'coleta', 'calvo'],
          colores: ['#8a6a3a', '#4f8a3c', '#3f86b8', '#c99a3c', '#6b4a2c', '#2f7d5b', '#7fa34a', '#b5803a', '#5a6f9c'] },
      },
      estado: { expresion: 'risa' },
    },
  },
  montar(plato) {
    plato.piezas.ropa.visible = false;   // la saca el plano 9 (p95)
  },
  banco: {
    centro: [-16, 0, 1], figurantes: [[-16, 0, 6.2], [-16, 0, -3.8]],
    camaras: CAMARAS,
  },
};
