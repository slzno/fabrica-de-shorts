// Plató `invierno` (planos 13-20): el MISMO barranco que `barranco` (piezas/barranco-geo.js), nevado. Luz propia: día de
// invierno gris-azul, frío pero con color (planos 13-15); los planos 16-20 le ponen 'noche'.
// La lluvia helada (id `lluvia`) está oculta en reposo: la sacan los planos 17-20 (`piezas.lluvia.visible = true`).
import '../piezas/puente-colgante.js';
import '../piezas/medalla.js';
import '../piezas/invierno-lluvia.js';
import '../piezas/invierno-farol.js';
import { geografia, MARCAS, CAMARAS } from '../piezas/barranco-geo.js';

const geo = geografia({ nieve: true });

export default {
  luz: {
    base: 'dia',
    sol: { az: 38, el: 17, color: [1.0, 0.9, 0.8], fuerza: 0.95 },
    ambiente: { cielo: [0.46, 0.56, 0.84], suelo: [0.4, 0.42, 0.6] },
    cielo: { arriba: '#3f6fbf', medio: '#86aee0', horizonte: '#dbe7f6', disco: '#fff3dc', tamDisco: 2.2, halo: 0.6, estrellas: 0 },
    niebla: { color: '#d3e1f2', cerca: 45, lejos: 400 },
    nubes: { luz: '#f2f6ff', sombra: '#9fb0d8' },
    tarjeta: { dir: 0.45, amb: 1.6 },
    fondo: { tinte: '#e4ecff', bruma: 0.42 },
    grado: { exposicion: 1.0, saturacion: 1.14, contraste: 1.08, vineta: 0.2, resplandor: 0.55 },
  },
  cielo: geo.cielo,
  suelo: geo.suelo,
  fondos: geo.fondos,
  marcas: { ...MARCAS, farolA: MARCAS.anclaA },
  piezas: [
    ...geo.piezas,
    ['puente-colgante', { id: 'puenteA', en: [0, 0, 5], largo: 30, flecha: 8, madera: '#b07a45', cuerda: '#6b4a2c', poste: '#8a5a33' }],
    ['puente-colgante', { id: 'puenteM', en: [0, 0, -5], largo: 30, flecha: 0.08, cordel: true, madera: '#d9a066', cuerda: '#3f4254', poste: '#c0392b', remate: '#f2c230' }],
    ['medalla', { id: 'medalla', en: [-15.35, 1.66, -4.02] }],
    // farol colgado del travesaño del portal del aprendiz (el charco de luz de su anclaje en las noches)
    ['invierno_farol', { id: 'farol', en: [-15.35, 2.05, 5.0] }],
    ['invierno_lluvia', { id: 'lluvia', en: [0, -22, 0], ancho: 40, alto: 30, fondo: 20 }],
  ],
  montar(plato) {
    plato.piezas.lluvia.visible = false;   // la sacan los planos 17-20
  },
  banco: {
    centro: [-16, 0, 1], figurantes: [[-16, 0, 6.2], [-16, 0, -3.8]],
    camaras: CAMARAS,
  },
};
