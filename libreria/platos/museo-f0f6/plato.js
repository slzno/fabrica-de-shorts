// Plató «museo»: la cámara de piedra donde está, en su pedestal, la armadura micénica de Dendra (y la cola de camarón
// de la comparación en el pedestal de al lado). Luz interior_calido (planos 3, 4, 5, 17) y noche (13, 14, la pone el acto).
import { Pieza, tex } from '../motor/src/motor.js';
import '../piezas/dendra.js';

const PIEDRA = '#c9a77c', ORO = '#f2c230';

// Pedestal de piedra escalonado (base + dado + losa) con filo dorado y placa delante.
function pedestal(o) {
  const p = new Pieza('museo_pedestal');
  const [w, d] = [o.ancho ?? 1.3, o.fondo ?? 1.3], h = o.alto ?? 0.4;
  p.caja({ tam: [w + 0.2, 0.1, d + 0.2], color: '#8e6f55' });
  p.caja({ tam: [w, h - 0.16, d], en: [0, 0.1, 0], textura: tex.marmol({ color: '#e8dcc8' }) });
  p.caja({ tam: [w + 0.08, 0.06, d + 0.08], en: [0, h - 0.06, 0], color: ORO });
  if (o.texto) p.cartel({ texto: o.texto, tam: [Math.min(w * 0.7, 0.9), 0.16], en: [0, 0.1 + (h - 0.16) / 2, d / 2 + 0.01], fondo: '#2a1a12', colorTexto: '#f6d58a' });
  return p.fin();
}

// Poste de latón con cordón rojo hacia el siguiente (barrera de museo).
function poste(o) {
  const p = new Pieza('museo_poste');
  p.cilindro({ radio: 0.14, radio2: 0.11, alto: 0.05, lados: 12, color: '#b8862a' });
  p.cilindro({ radio: 0.025, alto: 0.9, lados: 8, color: ORO });
  p.esfera({ radio: 0.05, en: [0, 0.95, 0], color: ORO });
  if (o.hasta) {
    const [dx, dz] = o.hasta;
    p.tubo({ puntos: [[0, 0.88, 0], [dx / 2, 0.66, dz / 2], [dx, 0.88, dz]], radio: 0.022, color: '#c0242c', curva: true });
  }
  return p.fin();
}

// Luz de vitrina sin cuerpo: ilumina la armadura de frente para el plano detalle.
function foco(o) {
  const p = new Pieza('museo_foco');
  p.luz({ en: [0, 0, 0], color: o.color || '#ffe0a8', fuerza: o.fuerza ?? 1.6, alcance: o.alcance ?? 4.5 });
  return p.fin();
}

// Alfombra (pegada al suelo, 1,5 cm).
function alfombra(o) {
  const p = new Pieza('museo_alfombra', { tinta: 'suelo' });
  p.plano({ suelo: true, tam: o.tam, en: [0, 0.015, 0], textura: tex.alfombra({ color: o.color || '#9c2430' }), sombra: false });
  return p.fin();
}

export default {
  luz: 'interior_calido',
  suelo: { textura: { tipo: 'baldosa', color: '#a5674a' }, y: -0.005 },
  sala: {
    ancho: 12, fondo: 10, alto: 5.2,
    pared: { tipo: 'sillares', color: PIEDRA },
    suelo: { tipo: 'baldosa', color: '#a5674a' },
    techo: { tipo: 'tablones', color: '#5a3a28' },
    zocalo: '#6e4a36', zocaloAlto: 0.3,
  },
  marcas: {
    vitrina: [0, 0, -1],
    profe: [-1.7, 0, 0.6],
    profa: [1.8, 0, 0.5],
    pedestal_camaron: [2.4, 0, -1.4],
    centro: [0, 0, -1],
  },
  piezas: [
    // lo de la historia
    [alfombra, { en: [0, 0, 1.6], tam: [2.2, 5] }],
    [pedestal, { en: [0, 0, -1], ancho: 1.3, fondo: 1.3, alto: 0.4, texto: 'DENDRA', id: 'pedestal' }],
    ['dendra', { id: 'armadura', en: [0, 0.4, -1], escala: 1.3 }],
    [pedestal, { en: [2.4, 0, -1.4], ancho: 1.8, fondo: 0.8, alto: 0.95, id: 'pedestal_camaron' }],
    ['dendra', { tipo: 'camaron', id: 'camaron', en: [2.5, 0.95 - 0.15, -1.4], escala: 1.2 }],
    [foco, { en: [0.2, 2.6, 0.9], fuerza: 1.8 }],
    [foco, { en: [2.4, 2.4, -0.2], fuerza: 1.0, alcance: 3, color: '#ffd6a0' }],
    // barrera de cordón delante de la armadura
    [poste, { en: [-0.95, 0, 0.0], hasta: [1.9, 0] }],
    [poste, { en: [0.95, 0, 0.0] }],
    // fondo: tapiz tras la armadura, estatua y columnas
    ['tapiz', { en: [0, 4.2, -4.98], ancho: 2.4, alto: 3.2, color: '#1f5a4a', color2: ORO, emblema: 'sol' }],
    ['estatua', { en: [-3.4, 0, -4.1], alto: 3.6 }],
    ['tapiz', { en: [3.6, 4.0, -4.98], ancho: 1.6, alto: 2.6, color: '#7b1a2c', color2: ORO, emblema: 'leon' }],
    ['columna', { en: [-1.9, 0, -3.7], alto: 5.2, radio: 0.3 }],
    ['columna', { en: [1.9, 0, -3.7], alto: 5.2, radio: 0.3 }],
    ['columna', { en: [-5.0, 0, -1.4], alto: 5.2, radio: 0.32 }],
    ['columna', { en: [5.0, 0, -0.6], alto: 5.2, radio: 0.32 }],
    ['columna', { en: [-5.2, 0, 2.4], alto: 2.3, radio: 0.32, rota: true }],
    // antorchas (4) y braseros
    ['antorcha', { en: [-1.0, 2.3, -4.98] }],
    ['antorcha', { en: [1.0, 2.3, -4.98] }],
    ['antorcha', { en: [-5.98, 2.3, -3.0], gira: 90 }],
    ['antorcha', { en: [5.98, 2.3, -2.4], gira: -90 }],
    ['brasero', { en: [-1.4, 0, -2.2], fuerza: 1.6, alcance: 5 }],
    ['brasero', { en: [4.6, 0, 1.6], fuerza: 1.4, alcance: 5 }],
    // ánforas y vasijas
    ['jarra', { tipo: 'anfora', en: [-4.4, 0, -4.3], escala: 1.3 }],
    ['jarra', { tipo: 'anfora', en: [-3.9, 0, -4.5], escala: 1.0, gira: 30 }],
    ['jarra', { tipo: 'anfora', en: [4.6, 0, -4.2], escala: 1.3, gira: -20 }],
    ['jarra', { tipo: 'anfora', en: [5.2, 0, -3.6], escala: 1.1 }],
    ['jarra', { tipo: 'anfora', en: [-2.9, 0, 1.8], escala: 1.2, gira: 15 }],
    ['jarra', { tipo: 'anfora', en: [3.3, 0, 2.2], escala: 1.15, gira: -35 }],
    ['jarra', { tipo: 'jarra', en: [3.75, 0, 2.0] }],
    // muebles de la sala
    ['armero', { en: [5.75, 0, 0.9], gira: -90 }],
    ['mesa', { en: [-4.6, 0, 0.0], gira: 90, largo: 1.6, mantel: '#c0392b' }],
    ['jarra', { tipo: 'copa', en: [-4.6, 0.78, -0.4] }],
    ['jarra', { tipo: 'jarra', en: [-4.55, 0.78, 0.3] }],
    ['cofre', { en: [-4.6, 0, 1.4], gira: 90, tesoro: true, abierto: 35 }],
    ['estandarte', { en: [-5.98, 4.2, 0.0], gira: 90, color: '#c0392b', emblema: 'torre', alto: 2.2 }],
    ['estandarte', { en: [5.98, 4.2, -4.0], gira: -90, color: '#d6761e', emblema: 'estrella', alto: 2.2 }],
    ['banco_madera', { en: [0, 0, 4.2], largo: 1.8 }],
  ],
  banco: {
    centro: [0, 0, -1],
    figurantes: [[-1.7, 0, 0.6], [1.8, 0, 0.5]],
    camaras: [
      // 3: general de la sala hacia la armadura
      { a: 'armadura', plano: 'general', altura: 8, focal: 28 },
      // 4: detalle de la gola
      { pos: [0.3, 2.45, 0.45], mira: [0, 2.3, -1], focal: 50 },
      // 5 / 17: conjunto de los dos con la armadura
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', focal: 30 },
      // 13: rodea la armadura (medio, lado 50)
      { a: 'armadura', plano: 'medio', lado: 50, focal: 40 },
      // 13: barrida al camarón
      { a: 'camaron', plano: 'entero', lado: 10, altura: 10, focal: 40 },
      // 14: detalle de los aros
      { pos: [-0.35, 1.45, 0.5], mira: [0, 1.2, -1], focal: 50 },
      // 17: armadura entera en contrapicado
      { a: 'armadura', plano: 'entero', altura: -14, focal: 28 },
    ],
  },
};
