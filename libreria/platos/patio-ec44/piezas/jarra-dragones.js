// La jarra de los ocho dragones (el sismoscopio de bronce): el objeto del chiste. La comparten todos los platós.
// Medidas: cuerpo de 1,9 m de diámetro y 2,3 de alto (tapa hasta 2,75). Dragón i a i·45° alrededor del eje Y; el 0 mira a
// +Z (a cámara) y es «el del oeste», el que escupe la bola. Bola i en su boca a radio 1,36 y altura 1,86 (parte `bola0`…
// `bola7`, posición en coordenadas de la pieza); el sapo i debajo, con la boca abierta a radio 1,36 y altura 0,42.
// Para dejar caer la bola 0: partes.bola0.position.y de 1,86 a 0,46 (cae recta en la boca del sapo 0).
// `corte: true`: la mitad de delante del cuerpo desaparece y se ve dentro la columna pesada (parte `columna`, pivote en
// la base: rotation.x / rotation.z la inclinan) con sus ocho varillas hacia los dragones.
import { Pieza, registrar } from '../motor/src/motor.js';

const BRONCE = '#c9913f', BRONCE2 = '#8a5a26', VERDIN = '#3fae95', ORO = '#ffd23f';
const R_BOLA = 1.36, Y_BOLA = 1.86, Y_BOCA_SAPO = 0.42;

registrar('jarra_dragones', {
  mundo: 'antiguo',
  desc: 'Sismoscopio de bronce: jarra de 1,9 m de diámetro con ocho dragones (bola en la boca) y ocho sapos con la boca abierta. partes.bola0..7 (bola0 a +Z), partes.columna (con corte: true).',
  op: { corte: false, color: BRONCE },
}, (o) => {
  const p = new Pieza('jarra_dragones');
  const C = o.color;
  // peana redonda
  p.cilindro({ radio: 1.62, alto: 0.12, lados: 32, color: BRONCE2 });
  if (!o.corte) {
    // cuerpo: perfil de jarra de vino (酒尊) con tapa abombada y pomo
    p.torno({ perfil: [[0.001, 0.12], [0.78, 0.12], [0.88, 0.3], [0.95, 0.8], [0.96, 1.4], [0.9, 1.9], [0.8, 2.2], [0.82, 2.3], [0.6, 2.32], [0.5, 2.55], [0.2, 2.66], [0.001, 2.68]], lados: 32, color: C });
    p.esfera({ radio: 0.16, en: [0, 2.72, 0], lados: 14, color: VERDIN });
    // franjas decorativas de verdín y nubes en relieve
    for (const y of [0.5, 1.55]) p.cilindro({ radio: 0.965, alto: 0.08, en: [0, y, 0], lados: 32, color: VERDIN });
    for (let i = 0; i < 16; i++) {
      const a = (i + 0.5) / 16 * Math.PI * 2;
      p.esfera({ radio: 0.09, achata: 0.5, en: [Math.sin(a) * 0.95, 1.05, Math.cos(a) * 0.95], lados: 8, color: ORO });
    }
  } else {
    // corte: la mitad de atrás del cuerpo (pared oscura por dentro) y los aros de delante
    p.cilindro({ radio: 0.94, alto: 2.15, en: [0, 0.12, 0], lados: 32, arco: 180, gira: [0, 90, 0], color: C });
    p.plano({ tam: [1.86, 2.1], en: [0, 1.2, -0.02], dobleCara: true, color: '#3a2412' });
    p.cilindro({ radio: 0.9, alto: 0.02, en: [0, 0.13, 0], lados: 32, color: '#4a2e16' });
    for (const y of [0.12, 2.18]) p.cilindro({ radio: 0.97, alto: 0.1, en: [0, y, 0], lados: 32, abierto: true, color: VERDIN });
    // la columna pesada: pivote en la base
    const col = p.parte('columna', { en: [0, 0.14, 0.25] });
    col.cilindro({ radio: 0.1, alto: 1.5, lados: 12, color: '#6b6f80' });
    col.esfera({ radio: 0.32, en: [0, 1.55, 0], lados: 18, color: '#4c5062' });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      col.tubo({ puntos: [[0, 1.55, 0], [Math.sin(a) * 0.55, 1.62, Math.cos(a) * 0.55], [Math.sin(a) * 0.82, 1.7, Math.cos(a) * 0.82 - (Math.cos(a) > 0 ? 0.2 : 0)]], radio: 0.025, lados: 6, color: ORO });
    }
  }
  // ocho dragones y ocho sapos
  for (let i = 0; i < 8; i++) {
    const g = i * 45;
    const d = p.parte(`dragon${i}`, { gira: g });
    // cuerpo serpenteante pegado a la jarra y cabeza que asoma
    d.tubo({ puntos: [[0, 1.0, 0.93], [0.12, 1.35, 1.0], [-0.08, 1.65, 1.0], [0, 1.95, 1.04], [0, 2.02, 1.16]], radio: 0.075, lados: 8, color: VERDIN });
    d.caja({ tam: [0.24, 0.2, 0.3], en: [0, 1.95, 1.22], color: VERDIN });             // cráneo
    d.caja({ tam: [0.18, 0.06, 0.22], en: [0, 1.93, 1.4], color: BRONCE2 });            // mandíbula de arriba
    d.caja({ tam: [0.18, 0.05, 0.2], en: [0, 1.74, 1.38], gira: [12, 0, 0], color: BRONCE2 }); // mandíbula de abajo, abierta
    for (const s of [-1, 1]) {
      d.esfera({ radio: 0.045, en: [s * 0.08, 2.1, 1.3], lados: 8, color: '#ffffff' });   // ojos
      d.esfera({ radio: 0.022, en: [s * 0.08, 2.1, 1.34], lados: 6, color: '#1a1020' });
      d.cilindro({ radio: 0.03, radio2: 0, alto: 0.22, en: [s * 0.07, 2.12, 1.12], gira: [-35, 0, s * 15], lados: 6, color: ORO }); // cuernos
    }
    const s = p.parte(`sapo${i}`, { gira: g });
    s.esfera({ radio: 0.3, achata: 0.62, en: [0, 0.12, R_BOLA], lados: 14, color: '#5fae4a' });       // cuerpo
    s.esfera({ radio: 0.2, achata: 0.7, en: [0, 0.34, R_BOLA + 0.04], lados: 12, color: '#6cc254' });  // cabeza
    s.cilindro({ radio: 0.13, alto: 0.05, en: [0, Y_BOCA_SAPO - 0.04, R_BOLA + 0.04], lados: 14, color: '#2a1220' }); // boca abierta hacia arriba
    for (const k of [-1, 1]) {
      s.esfera({ radio: 0.07, en: [k * 0.12, 0.5, R_BOLA + 0.08], lados: 8, color: '#ffffff' });
      s.esfera({ radio: 0.035, en: [k * 0.12, 0.52, R_BOLA + 0.14], lados: 6, color: '#1a1020' });
    }
    const b = p.parte(`bola${i}`, { en: [Math.sin(g * Math.PI / 180) * R_BOLA, Y_BOLA, Math.cos(g * Math.PI / 180) * R_BOLA] });
    b.esfera({ radio: 0.085, lados: 14, color: ORO, emite: '#ffcf3a', fuerza: 0.5 });
  }
  const grupo = p.fin();
  grupo.userData.bocaSapo = (i) => [Math.sin(i * Math.PI / 4) * R_BOLA, Y_BOCA_SAPO + 0.04, Math.cos(i * Math.PI / 4) * R_BOLA];
  return grupo;
});
