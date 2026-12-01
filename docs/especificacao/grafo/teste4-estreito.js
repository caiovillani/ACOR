// Tocador em celular estreito: os botões cabem no tocador e na tela, de 320 a 400 px de largura?
// O teste abre o motion com o aviso de movimento desligado, que é o caso mais apertado.
// Uso: node teste4-estreito.js
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let falhas = 0;
  for (const w of [320, 340, 360, 375, 390, 400]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 740 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); const erros = [];
    p.on('pageerror', e => erros.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'teste.html')); await p.waitForTimeout(3000);
    await p.evaluate(() => window.__grafo.toc.abrir('motion')); await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const c = document.getElementById('toc-ctl'), t = document.getElementById('toc').getBoundingClientRect();
      const bs = [...c.querySelectorAll('button'), document.getElementById('toc-ligar')].filter(x => !x.hidden && x.offsetParent);
      const cx = bs.map(x => x.getBoundingClientRect());
      return { sobra: c.scrollWidth - c.clientWidth, linhas: new Set(cx.slice(0, -1).map(q => Math.round(q.top))).size, fora: bs.filter((x, k) => cx[k].left < t.left - 0.5 || cx[k].right > t.right + 0.5 || cx[k].right > innerWidth || cx[k].bottom > innerHeight).map(x => x.id),
        menor: Math.min(...cx.map(q => Math.round(q.width))), alto: Math.min(...cx.map(q => Math.round(q.height))), aviso: !document.getElementById('toc-aviso').hidden, pagina: document.documentElement.scrollWidth - innerWidth };
    });
    const ok = r.sobra <= 0 && r.fora.length === 0 && r.linhas === 1 && r.menor >= 34 && r.alto >= 32 && r.aviso && r.pagina <= 0 && !erros.length;
    if (!ok) falhas++;
    console.log(w + ' px', ok ? 'ok' : 'FALHA', JSON.stringify(r), erros.join(' | '));
    await ctx.close();
  }
  console.log('larguras com falha:', falhas, 'de 6');
  await b.close();
  process.exit(falhas ? 1 : 0);
})();
