// Viagem da câmera no motion: o assunto fica na área livre da tela no começo, no meio e no fim de cada quadro?
// A câmera anda entre as três medidas? O teste toca o motion na ordem, com o voo de verdade entre os quadros.
// Uso: node teste4-viagem.js [desk|fone|tablet]
const L = require('./lib3.js');
(async () => {
  const alvo = process.argv[2] || 'desk';
  const { b, p, logs } = await L.abrir(alvo);
  await p.click('#motion-abre');
  await p.waitForTimeout(300);
  const n = (await L.est(p)).n;
  const medir = () => p.evaluate(() => {
    const g = window.__grafo, c = g.cena(), e = g.toc.estado(), cam = c.info().cam;
    const topo = document.getElementById('topo').getBoundingClientRect().bottom;
    const toc = document.getElementById('toc').getBoundingClientRect();
    const W = document.getElementById('app').clientWidth;
    const pr = id => { const q = c.projetar(id); return { id, x: Math.round(q.x), y: Math.round(q.y), z: q.z }; };
    const est = W <= 760; const dentro = q => q.z < 1 && q.x > 24 && q.x < W - 24 && q.y > (est ? topo + 16 : 92) && q.y < toc.top - 14 && !(q.x < 350 && q.y < topo + 10);
    const pts = [];
    if (e.foco) pts.push(pr(e.foco));
    if (e.lig) e.lig.forEach(id => { if (!pts.some(q => q.id === id)) pts.push(pr(id)); });
    (e.enq || []).forEach(id => { if (!pts.some(q => q.id === id)) pts.push(pr(id)); });
    (e.conj || []).forEach(id => { if (!pts.some(q => q.id === id)) pts.push(pr(id)); });
    return { i: e.i, u: +(e.t / e.dur).toFixed(2), teta: cam.teta, r: cam.r, fora: pts.filter(q => !dentro(q)).map(q => q.id + '@' + q.x + ',' + q.y), n: pts.length };
  });
  const quadroDesenhado = async () => { const f = (await L.info(p)).frame; await p.waitForFunction(f => window.__grafo.cena().info().render.frame > f + 9, f, { timeout: 8000 }); };
  let ruins = 0, parados = 0, pos = 0, neg = 0;
  for (let i = 0; i < n; i++) {
    // o voo de verdade, a partir do fim do quadro anterior, até o começo da viagem deste quadro
    await p.evaluate(i => { const t = window.__grafo.toc; t.tocar(); t.ir(i); t.pausar(); }, i);
    await p.waitForFunction(() => !window.__grafo.cena().info().voo, null, { timeout: 9000 });
    await quadroDesenhado();
    const a = await medir();
    const em = async u => { const ok = await p.evaluate(u => { const c = window.__grafo.cena(); c.viagemEm(u); return true; }, u); await quadroDesenhado(); return medir(); };
    const m = await em(0.5), z = await em(1);
    const fora = a.fora.length + m.fora.length + z.fora.length;
    const giro = z.teta - a.teta, aprox = 1 - z.r / a.r;
    if (giro > 0) pos++; else if (giro < 0) neg++;
    const andou = Math.abs(giro) > 0.1 && aprox > 0.04 && [a, m, z].every(s => s.i === i);
    if (fora) ruins++; if (!andou) parados++;
    console.log(String(i + 1).padStart(2, '0'), 'giro', giro.toFixed(3), 'aproximação', (aprox * 100).toFixed(1) + '%', 'itens', a.n,
      fora ? 'FORA começo [' + a.fora.join(' ') + '] meio [' + m.fora.join(' ') + '] fim [' + z.fora.join(' ') + ']' : 'tudo dentro', andou ? '' : 'NÃO ANDOU ' + JSON.stringify([a.i, m.i, z.i]));
  }
  console.log(alvo + ': quadros com algo fora da área livre:', ruins, 'de', n, '| quadros em que a câmera não andou:', parados, '| giro para um lado:', pos, 'para o outro:', neg);
  console.log(logs.join('\n') || 'sem log');
  await b.close();
  process.exit(ruins || parados ? 1 : 0);
})();
