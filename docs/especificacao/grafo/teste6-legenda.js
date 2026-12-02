// Teste da legenda com o tocador aberto: a legenda termina acima do tocador, e o botão "Testar o motion neste aparelho",
// no fim dela, pode ser tocado. Roda no motion e em "Percorrer o ciclo", em dois celulares, num tablet e em dois computadores.
// Uso: node teste6-legenda.js
const { chromium, devices } = require('playwright'); const path = require('path');
const dir = __dirname;
const ap = n => { const d = Object.assign({}, devices[n]); delete d.defaultBrowserType; return d; };
const TAM = [
  { nome: 'iPhone 13', ctx: ap('iPhone 13') },
  { nome: 'iPhone SE', ctx: ap('iPhone SE') },
  { nome: 'iPad (gen 7)', ctx: ap('iPad (gen 7)') },
  { nome: 'computador 1440x900', ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { nome: 'computador 1280x720', ctx: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 } }
];
(async () => {
  let ruins = 0;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const t of TAM) for (const prog of ['motion', 'ciclo']) {
    const ctx = await b.newContext(t.ctx); const p = await ctx.newPage(); const erros = [];
    p.on('pageerror', e => erros.push(e.message));
    await p.goto('file://' + path.join(dir, 'teste.html')); await p.waitForTimeout(3500);
    const estreito = await p.evaluate(() => document.getElementById('app').clientWidth <= 760);
    if (estreito) await p.click('#abre');
    await p.click(prog === 'motion' ? '#motion-abre' : '#passeio'); await p.waitForTimeout(1200);
    if (estreito && !(await p.evaluate(() => document.getElementById('painel').classList.contains('aberto')))) await p.click('#abre');
    await p.waitForTimeout(400);
    const r = await p.evaluate(() => {
      const vis = e => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0;
      const pn = document.getElementById('painel'), tc = document.getElementById('toc');
      if (!vis(pn)) return { painel: 'oculto' };
      const a = pn.getBoundingClientRect(), c = tc.getBoundingClientRect();
      const corpo = pn.querySelector('.corpo'); corpo.scrollTop = corpo.scrollHeight;
      const bt = document.getElementById('ap-testar').getBoundingClientRect();
      const x = bt.left + bt.width / 2, y = bt.top + bt.height / 2;
      const topo = document.elementFromPoint(x, y);
      return { painelFim: Math.round(a.bottom), tocTopo: Math.round(c.top), sobre: Math.round(a.bottom - c.top),
        botaoAlcancavel: topo === document.getElementById('ap-testar') || document.getElementById('ap-testar').contains(topo), alt: innerHeight };
    });
    const ruim = erros.length > 0 || (r.painel !== 'oculto' && (r.sobre > 0 || !r.botaoAlcancavel));
    if (ruim) ruins++;
    console.log((ruim ? 'COBRE ' : 'ok    ') + t.nome + ' | ' + prog + ' | ' + JSON.stringify(r) + (erros.length ? ' | erros: ' + erros.join(';') : ''));
    await ctx.close();
  }
  await b.close();
  console.log('casos em que o tocador cobre a legenda:', ruins);
  process.exit(ruins ? 1 : 0);
})();
