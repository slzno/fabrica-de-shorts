// Puente colgante de tablas y cuerdas (pieza compartida por los platós barranco, invierno, torno y rio).
// Cruza a lo largo de X, de x = −largo/2 a +largo/2; los anclajes (y el tablero en los extremos) en y = 0; cuelga `flecha` m
// en el centro. Portales de dos postes en cada extremo, con sus vientos al suelo.
//
// La forma se cambia en cada fotograma con `g.userData.forma(g, opciones)` desde un `alFotograma` (todo vuelve solo a su
// reposo antes de cada fotograma, porque la pieza lleva `id`):
//   forma(g, { flecha, vaiven, vibra, hielo, rotura, t })
//     flecha  metros de panza en el centro (por defecto, la de montaje)
//     vaiven  grados de columpio de lado (gira la curva alrededor de la línea de los anclajes)
//     vibra   metros de vibración (zumbido) en el centro; usa `t` (segundos absolutos)
//     hielo   0..1: fundas de hielo y carámbanos que crecen en cuerdas y tablas
//     rotura  segundos desde que el cable se parte en el centro (null = entero): las dos mitades caen colgando de sus
//             anclajes con un latigazo y las tablas se sueltan una a una, del centro hacia fuera
// `g.userData.tablero(x, flecha)` → la y del tablero en x (para poner a alguien encima).
import { Pieza, registrar } from '../motor/src/motor.js';
import { THREE } from '../motor/src/motor.js';

const G = Math.PI / 180;

registrar('puente-colgante', {
  mundo: 'comun',
  desc: 'Puente colgante de tablas y cuerdas sobre un barranco (largo 30 m a lo largo de X, anclajes en y = 0, cuelga `flecha`). userData.forma(g, { flecha, vaiven, vibra, hielo, rotura, t }).',
  op: { largo: 30, ancho: 1.3, flecha: 1, tablas: 30, barandilla: 1.0, madera: '#b07a45', cuerda: '#5a4030', poste: '#8a5a33', remate: null, cordel: false, hielo: 0 },
}, (o) => {
  const p = new Pieza('puente-colgante');
  const L = o.largo, W = o.ancho, H = o.barandilla, n = o.tablas % 2 ? o.tablas + 1 : o.tablas;
  const paso = L / n;
  const xs = []; for (let j = 0; j <= n; j++) xs.push(-L / 2 + j * paso);
  const hieloCol = '#dff4ff', hieloCol2 = '#bfe6ff';

  // ---- portales (fijos en la pieza; con su parte para poder tirarlos) ----
  for (const lado of [-1, 1]) {
    const pp = p.parte(lado < 0 ? 'portal_izq' : 'portal_der', { en: [lado * (L / 2 + 0.35), 0, 0] });
    for (const s of [-1, 1]) {
      pp.cilindro({ radio: 0.14, radio2: 0.12, alto: 2.4, lados: 8, en: [0, 0, s * (W / 2 + 0.12)], color: o.poste });
      if (o.remate) pp.esfera({ radio: 0.17, lados: 10, en: [0, 2.5, s * (W / 2 + 0.12)], color: o.remate });
      // viento: de lo alto del poste a una estaca en el suelo, hacia fuera
      pp.tubo({ puntos: [[0, H + 0.02, s * (W / 2 + 0.12)], [lado * 2.2, 0.05, s * (W / 2 + 0.6)]], radio: 0.03, lados: 5, color: o.cuerda });
      pp.cilindro({ radio: 0.07, alto: 0.4, lados: 6, en: [lado * 2.2, 0, s * (W / 2 + 0.6)], color: o.poste });
    }
    pp.caja({ tam: [0.22, 0.22, W + 0.6], en: [0, 2.05, 0], color: o.poste });
  }

  // ---- tablas (cada una su parte, con sus péndolas y su hielo) ----
  for (let i = 0; i < n; i++) {
    const xc = (xs[i] + xs[i + 1]) / 2;
    const t = p.parte('tabla' + i, { en: [xc, 0, 0] });
    t.caja({ tam: [paso * 0.84, 0.08, W], en: [0, -0.04, 0], color: i % 3 === 1 ? shade(o.madera, 0.9) : o.madera });
    for (const s of [-1, 1]) t.cilindro({ radio: 0.014, alto: H, lados: 4, en: [0, 0, s * W / 2], color: o.cuerda, tinta: false });
    const h = t.parte('hielo_t' + i, { en: [0, 0, 0] });
    h.caja({ tam: [paso * 0.86, 0.06, W * 1.02], en: [0, 0.0, 0], color: hieloCol });
    for (let k = 0; k < 3; k++) h.cilindro({ radio: 0.035, radio2: 0.0, alto: 0.22 + 0.08 * ((i + k) % 3), lados: 5, gira: [180, 0, 0], en: [(k - 1) * paso * 0.28, -0.06, (k - 1) * W * 0.3], color: hieloCol2, tinta: false });
  }

  // ---- cuerdas de barandilla, tramo a tramo (cada tramo su parte; a lo largo de su X local, largo nominal = paso) ----
  for (let j = 0; j < n; j++) for (const s of [-1, 1]) {
    const nom = `c${s < 0 ? 'a' : 'd'}${j}`;
    const c = p.parte(nom, { en: [(xs[j] + xs[j + 1]) / 2, H, s * W / 2] });
    c.cilindro({ radio: 0.03, alto: paso * 1.02, lados: 6, gira: [0, 0, 90], centro: true, color: o.cuerda });
    const h = c.parte('hielo_' + nom, { en: [0, 0, 0] });
    h.cilindro({ radio: 0.07, alto: paso * 1.0, lados: 6, gira: [0, 0, 90], centro: true, color: hieloCol });
    h.cilindro({ radio: 0.03, radio2: 0, alto: 0.3 + 0.12 * (j % 3), lados: 5, gira: [180, 0, 0], en: [paso * 0.2, -0.05, 0], color: hieloCol2, tinta: false });
    if (j % 2) h.cilindro({ radio: 0.025, radio2: 0, alto: 0.2, lados: 5, gira: [180, 0, 0], en: [-paso * 0.25, -0.05, 0], color: hieloCol2, tinta: false });
  }

  // ---- cordel rojo de referencia (recto, a la altura de los anclajes, por delante) ----
  if (o.cordel) p.tubo({ puntos: [[-L / 2 - 0.35, 0.02, W / 2 + 0.22], [L / 2 + 0.35, 0.02, W / 2 + 0.22]], radio: 0.022, lados: 5, color: '#ff2d2d', sombra: false });

  const g = p.fin();
  const partes = g.userData.partes;

  // ---- la forma ----
  const base = { flecha: o.flecha, hielo: o.hielo };
  const yDe = (x, f) => -f * (1 - Math.pow((2 * x) / L, 2));
  const modo = (x) => Math.max(0, 1 - Math.pow((2 * x) / L, 2));
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), _X = new THREE.Vector3(1, 0, 0), _q = new THREE.Quaternion(), _qr = new THREE.Quaternion();

  // punto del puente (x a lo largo, sobre = altura sobre el tablero, z lateral) ya deformado
  function punto(out, x, sobre, z, f, st, mitad) {
    let y = yDe(x, f) + sobre;
    if (st.vibra) y += st.vibra * modo(x) * Math.sin(st.t * 2 * Math.PI * 4.3) ;
    // columpio: gira (y, z) alrededor del eje de los anclajes, más en el centro
    const th = (st.vaiven || 0) * G * modo(x);
    let yy = y * Math.cos(th) - z * Math.sin(th), zz = y * Math.sin(th) + z * Math.cos(th);
    let xx = x;
    if (st.rotura != null && mitad) {
      // cada mitad cuelga de su anclaje: gira alrededor de (±L/2, 0)
      const s = st.rotura;
      const ang = (Math.PI / 2) * (1 - Math.exp(-2.6 * s) * Math.cos(6.5 * s)) * 1.02;
      const ax = mitad < 0 ? -L / 2 : L / 2, sg = mitad < 0 ? -1 : 1;
      const dx = xx - ax, dy = yy, c = Math.cos(sg * ang), sn = Math.sin(sg * ang);
      xx = ax + dx * c - dy * sn; yy = dx * sn + dy * c;
    }
    return out.set(xx, yy, zz);
  }

  function forma(gr, st = {}) {
    const f = st.flecha ?? base.flecha, hi = st.hielo ?? base.hielo;
    const s = { vaiven: st.vaiven || 0, vibra: st.vibra || 0, t: st.t || 0, rotura: st.rotura ?? null };
    const ps = gr.userData.partes;
    for (let i = 0; i < n; i++) {
      const tb = ps['tabla' + i]; if (!tb) continue;
      const xc = (xs[i] + xs[i + 1]) / 2, mitad = xc < 0 ? -1 : 1;
      punto(_a, xs[i] + paso * 0.08, 0, 0, f, s, mitad); punto(_b, xs[i + 1] - paso * 0.08, 0, 0, f, s, mitad);
      punto(_d, xc, 0, 0, f, s, mitad);
      tb.position.copy(_d);
      _q.setFromUnitVectors(_X, _b.clone().sub(_a).normalize());
      const th = (s.vaiven || 0) * G * modo(xc);
      _qr.setFromAxisAngle(_X, th);
      tb.quaternion.copy(_q).multiply(_qr);
      if (s.rotura != null) {
        // se suelta del centro hacia fuera: tabla por tabla
        const d = Math.abs(xc) / (L / 2), suelta = 0.12 + d * 1.9, k = s.rotura - suelta;
        if (k > 0) {
          tb.position.y -= 4.9 * k * k;
          tb.position.z += (i % 2 ? 1 : -1) * 0.6 * k;
          tb.rotateZ((i % 2 ? 1 : -1) * k * 3.1); tb.rotateX(k * 2.2);
        }
      }
      const h = ps['hielo_t' + i];
      if (h) { h.visible = hi > 0.01; h.scale.set(1, Math.max(0.001, hi), 1); }
    }
    for (let j = 0; j < n; j++) for (const sd of [-1, 1]) {
      const nom = `c${sd < 0 ? 'a' : 'd'}${j}`, c = ps[nom]; if (!c) continue;
      const xm = (xs[j] + xs[j + 1]) / 2, mitad = xm < 0 ? -1 : 1;
      punto(_a, xs[j], H, sd * W / 2, f, s, mitad); punto(_b, xs[j + 1], H, sd * W / 2, f, s, mitad);
      if (s.rotura != null) {
        // el último tramo de cada mitad da el latigazo: se dobla hacia atrás un momento
        const cerca = j === n / 2 - 1 || j === n / 2;
        if (cerca) { const w = Math.exp(-3 * s.rotura) * Math.sin(14 * s.rotura) * 1.2; _b.y += w * (j === n / 2 ? 0 : 1); _a.y += w * (j === n / 2 ? 1 : 0); }
      }
      c.position.copy(_a).add(_b).multiplyScalar(0.5);
      _d.copy(_b).sub(_a); const lg = _d.length();
      c.quaternion.setFromUnitVectors(_X, _d.normalize());
      c.scale.set(lg / paso, 1, 1);
      const h = ps['hielo_' + nom];
      if (h) { h.visible = hi > 0.01; h.scale.set(1, Math.max(0.001, hi), Math.max(0.001, hi)); }
    }
  }

  g.userData.forma = forma;
  g.userData.tablero = (x, f = base.flecha) => yDe(x, f);
  g.userData.largo = L;
  forma(g, {});            // la forma de montaje es su reposo
  return g;
});

function shade(hex, k) {
  const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString();
}
