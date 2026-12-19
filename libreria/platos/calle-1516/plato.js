 v2 (python herramientas/libreria.py ver calle-1516)
// v1 (python herramientas/libreria.py ver calle-1516)
// Plató «calle»: la calle empedrada de una ciudad antigua delante del hospital grande (fachada de piedra clara con pórtico,
// rótulo HOSPITAL y escalinata). Planos 1 (día) y 18 (atardecer).
import '../piezas/calle-hospital.js';

const HX = 1.8, HZ = -4.6; // pie de la fachada del hospital (centro de la puerta)

export default {
  luz: { base: 'dia', sol: { az: -48, el: 30 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#b7a9a0' } },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 46, base: -4, color: '#9fa9c9', bruma: 0.5, semilla: 3 },
    { tipo: 'ciudad', distancia: 120, alto: 28, base: -2, color: '#c79a86', bruma: 0.25, semilla: 8 },
  ],
  marcas: {
    // ni-quejido: el patio del pabellón. Banco de los enfermos a la izquierda, tendedero de sábanas a la derecha.
    enfermo1: [-2.6, 0, 1.6], enfermo2: [-1.6, 0, 1.6], nino: [HX - 0.35, 0.9, -3.75], contadedos: [HX + 0.9, 0.9, -3.35],
    lavadero: [2.6, 0, 2.2], tendedero: [3.2, 0, 0.6],
    madre: [-2.2, 0, 2.5],
    vecina: [-1.0, 0, 2.8],
    escalinata: [HX, 0.9, -3.2],
    doctor1: [HX - 0.8, 0.9, -3.4],
    doctor2: [HX + 0.8, 0.9, -3.4],
    puerta: [HX, 0.9, -4.25],
    jefe: [HX + 0.6, 0.9, -3.7],
    caida: [0.5, 0, 2.2],
    cartel100: [-1.2, 0, 0.4],
    sano: [0.4, 0, 1.6],
  },
  piezas: [
    // el hospital
    ['calle_hospital', { en: [HX, 0, HZ], id: 'hospital', rotulo: 'HOSPITAL', fondoRotulo: '#2456c8' }],
    ['puerta', { en: [HX, 0.9, HZ - 0.3], ancho: 2.4, alto: 3.4, color: '#7a4a2a', id: 'puerta_hospital' }],
    ['escalera', { en: [HX, 0, -1.5], ancho: 5, peldanos: 5, huella: 0.3, contrahuella: 0.18, color: '#d8cbb0', id: 'escalinata' }],
    ['estandarte', { en: [HX - 5.0, 4.7, HZ + 0.02], color: '#ffffff', color2: '#d62f2f', emblema: 'cruz', ancho: 1.0, alto: 2.2 }],
    ['estandarte', { en: [HX + 5.0, 4.7, HZ + 0.02], color: '#ffffff', color2: '#d62f2f', emblema: 'cruz', ancho: 1.0, alto: 2.2 }],
    ['antorcha', { en: [HX - 2.8, 2.9, HZ + 0.01], fuerza: 2.4 }],
    ['antorcha', { en: [HX + 2.8, 2.9, HZ + 0.01], fuerza: 2.4 }],
    ['maceta', { en: [HX - 4.2, 0.9, -3.4], alto: 1.2, semilla: 2 }],
    ['maceta', { en: [HX + 4.2, 0.9, -3.4], alto: 1.2, semilla: 4 }],
    ['flores', { en: [HX - 6.5, 1.36, HZ + 0.32], ancho: 1.3, colores: ['#ff5d73', '#ffffff', '#b06cff'] }],
    ['flores', { en: [HX + 6.5, 1.36, HZ + 0.32], ancho: 1.3, colores: ['#ff5d73', '#ffffff', '#ff9f43'], semilla: 2 }],
    ['banco_madera', { en: [HX + 8.0, 0, HZ + 0.6], largo: 1.8 }],
    ['tablon', { en: [HX - 8.0, 0, HZ + 0.5], texto: 'AVISO' }],
    ['cartel', { en: [-1.2, 0, 0.4], texto: '1 DE CADA 100', ancho: 2.4, altoCartel: 0.8, alto: 2.4, fondo: '#2a8f6f', colorTexto: '#ffffff', id: 'cartel100' }],
    // casas a los lados
    ['casa', { en: [-9.7, 0, -6.4], pisos: 2, ancho: 5, color: '#e9b7a8', tejado: '#9c3d30', semilla: 2 }],
    ['casa', { en: [-15.0, 0, -6.0], pisos: 2, ancho: 5.4, color: '#bcd3e8', tejado: '#7a3b2e', semilla: 5 }],
    ['casa', { en: [13.3, 0, -6.4], pisos: 2, ancho: 5, color: '#c9e0c0', tejado: '#a5442f', semilla: 3 }],
    ['casa', { en: [18.6, 0, -6.0], pisos: 2, ancho: 5.4, color: '#e9b7a8', tejado: '#8a3a2a', semilla: 7 }],
    ['casa', { en: [-21, 0, -5], pisos: 2, ancho: 5, color: '#d6c7ee', tejado: '#9c3d30', semilla: 9, gira: 20 }],
    ['casa', { en: [24.5, 0, -5], pisos: 2, ancho: 5, color: '#bcd3e8', tejado: '#9c3d30', semilla: 11, gira: -20 }],
    // ni-quejido: el banco de los enfermos, el tendedero con sábanas y la tina de lavar
    ['banco_madera', { en: [-2.1, 0, 1.25], largo: 2.0, id: 'banco_enfermos' }],
    ['valla', { en: [3.4, 0, 0.0], largo: 3.6, alto: 0.1, tipo: 'madera', color: '#a9703c' }],
    ['cortina', { en: [2.5, 0.6, -0.05], ancho: 1.2, alto: 1.4, color: '#f6f3ea', id: 'sabana1' }],
    ['cortina', { en: [4.2, 0.6, -0.05], ancho: 1.2, alto: 1.4, color: '#eef4ff', id: 'sabana2' }],
    ['cubo', { en: [2.6, 0, 1.9], alto: 0.45, escala: [2.2, 1, 2.2], color: '#9aa4b2', agua: '#cfe9ff', id: 'tina' }],
    // la calle
    ['carro', { en: [-7.6, 0, -0.6], carga: 'heno', gira: 15 }],
    ['farola', { en: [-4.6, 0, -1.6], alto: 4.4, color: '#2f3340' }],
    ['farola', { en: [6.4, 0, -1.6], alto: 4.4, color: '#2f3340', gira: 180 }],
    ['puesto', { en: [9.2, 0, 0.4], gira: -25, color: '#2a8f6f', genero: 'fruta' }],
    ['barril', { en: [-8.6, 0, -2.6] }],
    ['barril', { en: [-7.9, 0, -3.3], alto: 0.9 }],
    ['fardo', { en: [7.6, 0, -2.6], n: 3 }],
    ['saco', { en: [8.3, 0, -2.0], tumbado: true }],
    ['caja', { en: [-9.2, 0, -1.4], tam: 0.8 }],
    
    ['charco', { en: [3.4, 0.012, 1.4], ancho: 1.8, fondo: 1.0, color: '#7fb6e6', borde: '#8f8478' }],
    ['charco', { en: [-5.0, 0.012, 3.6], ancho: 1.2, fondo: 0.7, color: '#7fb6e6', borde: '#8f8478' }],
    ['arbol', { en: [-12.4, 0, -2.0], alto: 6, semilla: 3 }],
    ['arbol', { en: [15.6, 0, -2.2], alto: 6.5, semilla: 6 }],
    ['pozo', { en: [12.0, 0, 2.2], conTejado: true }],
    ['hierba', { en: [-6.2, 0, -4.1], ancho: 0.9 }],
    ['hierba', { en: [10.2, 0, -4.0], ancho: 0.8 }],
    ['roca', { en: [4.8, 0, 3.4], tam: 0.4, semilla: 2 }],
    
    // a los pies del pórtico, a los lados de la escalinata
    ['barril', { en: [-1.7, 0, -2.3], alto: 0.85 }],
    ['saco', { en: [-1.1, 0, -1.9], alto: 0.7 }],
    ['fardo', { en: [5.4, 0, -2.2], n: 2, semilla: 3 }],
    ['cubo', { en: [4.9, 0, -1.3], agua: '#7fb6e6' }],
    ['hierba', { en: [-0.9, 0, -1.4], ancho: 0.6, alto: 0.35 }],
    ['hierba', { en: [4.7, 0, -1.6], ancho: 0.5, alto: 0.3, semilla: 3 }],
    ['roca', { en: [-0.6, 0, 1.0], tam: 0.3, semilla: 5 }],
  ],
  banco: {
    centro: [HX, 0, -2],
    figurantes: [[-2.2, 0, 2.5], [HX + 0.6, 0.9, -3.7]],
    camaras: [
      { a: 'madre', plano: 'medio', lado: -15, altura: 4 },                 // p1 abre: medio bajo de la madre, hospital detrás
      { a: 'escalinata', plano: 'conjunto', altura: -12 },                  // p1 ráfaga contrapicada a la escalinata
      { a: [1.8, 1.5, -2.5], alto: 15, altura: 8, focal: 28 },                 // p1 cierre: la calle con la puerta
      { a: 'jefe', plano: 'primer', altura: -18 },                          // p18: primer contrapicado del jefe
      { a: 'caida', plano: 'entero', balanceo: -8 },                        // p18: entero del joven en los adoquines
    ],
  },
};
