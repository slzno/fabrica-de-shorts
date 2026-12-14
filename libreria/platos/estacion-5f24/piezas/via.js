// Vía de tren de dibujos a lo largo de Z (centrada en el origen: de +largo/2 a −largo/2), sobre balasto.
// Pieza del vídeo «dejo-hueco-entre-cada-riel». Exporta doblaVia() para deformarla en alFotograma.
import { Pieza, registrar } from '../motor/src/motor.js';

const ALTO_RIEL = 0.38; // y de la cabeza del riel (balasto 0,12 + durmiente 0,12 + riel 0,14)

registrar('via', {
  mundo: 'comun',
  desc: 'Vía de tren a lo largo de Z (centrada; largo m), balasto, durmientes y dos rieles. hueco: separación entre riel y riel (m) cada `riel` m, con bridas; 0 = soldada lisa. `doblable: true` la hace en rodajas (partes s0..sN) para doblaVia(). placa: z de una placa dorada atornillada al riel derecho (parte «placa»). La cabeza del riel queda a y = 0,38.',
  op: { largo: 40, ancho: 1.1, riel: 3.2, hueco: 0, paso: 0.8, color: '#a9b3c4', durmiente: '#8a5a33', balasto: '#9b8f86', doblable: false, placa: null, textoPlaca: '1er LUGAR' },
}, (o) => {
  const p = new Pieza('via');
  const L = o.largo, a2 = o.ancho / 2;
  // balasto (fijo)
  p.caja({ tam: [o.ancho + 1.4, 0.12, L], en: [0, 0, 0], color: o.balasto });
  const n = Math.round(L / o.paso), paso = L / n;
  const porRiel = Math.max(1, Math.round(o.riel / paso));
  const rodajas = [];
  const hazRodaja = (q, k, zc) => {
    // durmiente
    q.caja({ tam: [o.ancho + 0.8, 0.12, 0.24], en: [0, 0.12, 0], color: o.durmiente });
    const finRiel = o.hueco > 0 && (k + 1) % porRiel === 0;
    const largoSeg = finRiel ? paso - o.hueco : paso + 0.02;
    const dz = finRiel ? o.hueco / 2 : 0;
    for (const sx of [-1, 1]) {
      q.caja({ tam: [0.1, 0.14, largoSeg], en: [sx * a2, 0.24, dz], color: o.color });
      q.caja({ tam: [0.2, 0.03, largoSeg], en: [sx * a2, 0.24, dz], color: o.color, funde: true });
      if (finRiel) { // brida y tornillos junto al hueco
        q.caja({ tam: [0.04, 0.1, 0.5], en: [sx * (a2 + 0.08), 0.26, -paso / 2], color: '#4a4a60' });
        q.caja({ tam: [0.04, 0.1, 0.5], en: [sx * (a2 - 0.08), 0.26, -paso / 2], color: '#4a4a60' });
      }
    }
  };
  for (let k = 0; k < n; k++) {
    const zc = L / 2 - paso * (k + 0.5);
    if (o.doblable) {
      // durmiente en su parte sK; los rieles de la rodaja en rK (ocultos en reposo: en reposo se ve el riel «lisos», sin juntas)
      const q = p.parte('s' + k, { en: [0, 0, zc] });
      q.caja({ tam: [o.ancho + 0.8, 0.12, 0.24], en: [0, 0.12, 0], color: o.durmiente });
      const r = p.parte('r' + k, { en: [0, 0, zc] });
      for (const sx of [-1, 1]) {
        r.caja({ tam: [0.1, 0.14, paso + 0.03], en: [sx * a2, 0.24, 0], color: o.color });
        r.caja({ tam: [0.2, 0.03, paso + 0.03], en: [sx * a2, 0.24, 0], color: o.color, funde: true });
      }
      rodajas.push({ nombre: 's' + k, riel: 'r' + k, z: zc });
    } else {
      const q = new Pieza('tmp');
      // sin partes: se dibuja directamente desplazado
      const caja = (c) => p.caja({ ...c, en: [c.en[0], c.en[1], c.en[2] + zc] });
      hazRodaja({ caja }, k, zc);
    }
  }
  if (o.doblable) {
    const li = p.parte('lisos');
    for (const sx of [-1, 1]) {
      li.caja({ tam: [0.1, 0.14, L], en: [sx * a2, 0.24, 0], color: o.color });
      li.caja({ tam: [0.2, 0.03, L], en: [sx * a2, 0.24, 0], color: o.color, funde: true });
    }
  }
  if (o.placa != null) {
    // separada 2 cm del pie del riel (que llega a a2 + 0,10): pegada a él, la cara del cartel caía en el mismo plano que el
    // extremo del pie y la tarjeta los pintaba a ratos uno y a ratos otro (una franja negra que parpadeaba; el riel, 14-12-2026)
    const pl = p.parte('placa', { en: [a2 + 0.14, 0.3, o.placa] });
    pl.caja({ tam: [0.04, 0.32, 0.7], en: [0, -0.16, 0], color: '#f2c230', emite: '#5a4000', fuerza: 0.4 });
    pl.cartel({ texto: o.textoPlaca, tam: [0.62, 0.24], fondo: '#f6c32c', colorTexto: '#5a3a00', en: [0.03, 0, 0], gira: [0, 90, 0] });
    for (const z of [-0.3, 0.3]) pl.cilindro({ radio: 0.03, alto: 0.03, gira: [0, 0, 90], centro: true, en: [0.03, 0.1, z], color: '#8a6a10' });
  }
  const g = p.fin();
  g.userData.rodajas = rodajas;
  for (const r of rodajas) g.userData.partes[r.riel].visible = false;
  g.userData.altoRiel = ALTO_RIEL;
  return g;
});

const campana = (u) => (Math.abs(u) >= 1 ? 0 : Math.cos((u * Math.PI) / 2) ** 2);

/**
 * Dobla una vía `doblable` (llámalo en alFotograma; las partes vuelven solas a su reposo en cada fotograma).
 * alto: cuánto sube el riel en el centro (m); lado: amplitud de la serpiente hacia los lados (m);
 * centro: z (local de la vía) del centro del bulto; ancho: largo de la zona doblada (m); ondas: medias ondas de la serpiente.
 */
export function doblaVia(via, { alto = 0, lado = 0, centro = 0, ancho = 10, ondas = 3 } = {}) {
  const rs = via?.userData?.rodajas; if (!rs) return;
  const partes = via.userData.partes;
  if (!alto && !lado) return;
  if (partes.lisos) partes.lisos.visible = false;
  const f = (z) => {
    const u = (z - centro) / (ancho / 2);
    const env = campana(u);
    return [lado * env * Math.sin((u * ondas * Math.PI) / 2), alto * env];
  };
  for (const r of rs) {
    const g = partes[r.nombre]; if (!g) continue;
    const [x, y] = f(r.z), e = 0.05;
    const [x1, y1] = f(r.z + e), [x0, y0] = f(r.z - e);
    g.position.x = x; g.position.y = y;
    g.rotation.y = Math.atan((x1 - x0) / (2 * e));
    g.rotation.x = -Math.atan((y1 - y0) / (2 * e));
    const rr = r.riel && partes[r.riel];
    if (rr) { rr.visible = true; rr.position.copy(g.position); rr.rotation.copy(g.rotation); }
  }
}
