// Mede o movimento na tela durante a visão em motion, em tempo real.
// uso: node mede-movimento.js [desk|fone] [reduz] [segundos]
const L = require('./lib3.js');
(async () => {
  const alvo = process.argv[2] || 'desk', reduz = process.argv[3] === 'reduz', seg = +(process.argv[4] || 60);
  const { b, p, logs } = await L.abrir(alvo, { reduz, arq: process.env.ARQ || 'teste.html' });
  await p.evaluate(() => window.__grafo.toc.abrir('motion'));
  const ids = await p.evaluate(() => ['M1', 'M6', 'M12', 'E01', 'E10']);
  const am = []; const t0 = Date.now();
  while (Date.now() - t0 < seg * 1000) {
    const s = await p.evaluate((ids) => { const c = window.__grafo.cena(); const e = window.__grafo.toc.estado(); const i = c.info();
      return { i: e.i, toc: e.tocando, voo: i.voo, com: i.cometa, modo: i.modo, fr: i.render.frame, pts: ids.map(id => { const q = c.projetar(id); return q ? [q.x, q.y] : null; }) }; }, ids);
    s.t = (Date.now() - t0) / 1000; am.push(s); await p.waitForTimeout(200);
  }
  let mov = 0, tot = 0, vel = [], emVoo = 0, comCom = 0;
  for (let k = 1; k < am.length; k++) {
    const a = am[k - 1], c = am[k]; let d = 0, n = 0;
    for (let j = 0; j < ids.length; j++) if (a.pts[j] && c.pts[j]) { d += Math.hypot(c.pts[j][0] - a.pts[j][0], c.pts[j][1] - a.pts[j][1]); n++; }
    d = n ? d / n : 0; const v = d / (c.t - a.t); vel.push(v); tot++; if (v > 2) mov++; if (c.voo) emVoo++; if (c.com) comCom++;
  }
  vel.sort((x, y) => x - y);
  console.log(JSON.stringify({ alvo, reduz, seg, quadroFinal: am[am.length - 1].i, amostras: tot, 'tempo com a cena andando mais de 2 px/s (%)': Math.round(100 * mov / tot), 'tempo em voo (%)': Math.round(100 * emVoo / tot), 'tempo com o ponto de luz (%)': Math.round(100 * comCom / tot), velMediana: +vel[Math.floor(vel.length / 2)].toFixed(1), velP90: +vel[Math.floor(vel.length * 0.9)].toFixed(1), velMax: +vel[vel.length - 1].toFixed(1), modoFinal: am[am.length - 1].modo, tocando: am[am.length - 1].toc }), logs.slice(0, 3));
  await b.close();
})();
