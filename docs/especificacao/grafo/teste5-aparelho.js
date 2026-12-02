// Teste do botão "Testar o motion neste aparelho", do fim da legenda.
// Abre a página com as medidas de aparelhos conhecidos (tela, densidade, toque e identificação do navegador),
// toca no botão como uma pessoa faria e confere o resultado que a página mostra.
// O navegador daqui desenha por software. Por isso a fluidez medida aqui não vale para o aparelho real:
// este teste confere se o resultado é coerente com as medidas, não se o aparelho da nuvem é rápido.
// Uso: node teste5-aparelho.js [nome do cenário]
const { chromium, devices } = require('playwright'); const path = require('path');
const G = require('./grafo-data.js');
const T = G.TESTE;
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const SEM_GL = ['--disable-gpu', '--disable-webgl', '--disable-webgl2'];
const ap = nome => { const d = Object.assign({}, devices[nome]); delete d.defaultBrowserType; return d; };
const CENARIOS = [
  { nome: 'iPhone 13', ctx: ap('iPhone 13') },
  { nome: 'iPhone SE', ctx: ap('iPhone SE') },
  { nome: 'Pixel 7', ctx: ap('Pixel 7') },
  { nome: 'Galaxy S9+', ctx: ap('Galaxy S9+') },
  { nome: 'iPad (gen 7)', ctx: ap('iPad (gen 7)') },
  { nome: 'computador 1440 por 900', ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { nome: 'iPhone 13 que pede menos movimento', ctx: Object.assign(ap('iPhone 13'), { reducedMotion: 'reduce' }), menos: true },
  { nome: 'iPhone 13 com pausa e retomada no meio', ctx: ap('iPhone 13'), pausa: true },
  { nome: 'iPhone 13 com troca de aba no meio', ctx: ap('iPhone 13'), oculta: true },
  { nome: 'computador com perda da cena no meio', ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, perde: true },
  { nome: 'computador sem cena em três dimensões', ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, semgl: true }
];
(async () => {
  const so = process.argv[2];
  let falhas = 0;
  for (const c of CENARIOS.filter(x => !so || x.nome === so)) {
    const b = await chromium.launch({ args: c.semgl ? SEM_GL : GL });
    const ctx = await b.newContext(c.ctx);
    const p = await ctx.newPage(); const erros = []; const pedidos = [];
    p.on('pageerror', e => erros.push(e.message));
    p.on('request', r => pedidos.push(r.url()));
    await p.goto('file://' + path.join(__dirname, 'teste.html')); await p.waitForTimeout(4000);
    const estreito = await p.evaluate(() => document.getElementById('app').clientWidth <= 760);
    if (estreito) await p.click('#abre');
    /* sem a cena, a página abre no índice: a pessoa toca em "Legenda" para chegar ao botão */
    if (await p.evaluate(() => document.getElementById('t-leg').getAttribute('aria-selected') !== 'true')) await p.click('#t-leg');
    const antes = pedidos.length;
    await p.click('#ap-testar');
    /* pausa e retoma em menos de um passo de medida: o teste tem de notar mesmo assim */
    if (c.pausa) { await p.waitForTimeout(3000); await p.evaluate(() => { const b = document.getElementById('toc-play'); b.click(); b.click(); }); }
    /* a aba fica oculta e volta: a página pausa e retoma sozinha, e o teste tem de parar */
    if (c.oculta) {
      await p.waitForTimeout(3000);
      await p.evaluate(async () => {
        const muda = v => { Object.defineProperty(document, 'hidden', { get: () => v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); };
        muda(true); await new Promise(r => setTimeout(r, 300)); muda(false);
      });
    }
    /* o contexto gráfico cai e não volta: depois de 6 s a página troca a cena pelo aviso */
    if (c.perde) { await p.waitForTimeout(3000); await p.evaluate(() => document.getElementById('gl').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()); }
    const t0 = Date.now();
    await p.waitForFunction(() => !window.__grafo.teste.rodando() && !!window.__grafo.teste.ultimo(), null, { timeout: (T.seg + 15) * 1000 });
    const seg = (Date.now() - t0) / 1000;
    await p.waitForTimeout(400);
    const r = await p.evaluate(() => {
      const u = window.__grafo.teste.ultimo(), caixa = document.getElementById('ap-res'), q = caixa.getBoundingClientRect();
      const copia = document.getElementById('ap-copia'), botao = document.getElementById('ap-testar');
      return { estado: u.estado, veredito: u.veredito, linhas: u.linhas, m: u.medidas, amb: u.amb, texto: u.texto,
        naTela: q.height > 0 && q.bottom > 0 && q.top < innerHeight && q.left >= 0 && q.right <= innerWidth,
        mostrado: caixa.innerText, foco: document.activeElement === caixa,
        painel: getComputedStyle(document.getElementById('painel')).display !== 'none' && (document.getElementById('app').clientWidth > 760 || document.getElementById('painel').classList.contains('aberto')),
        copia: !copia.hidden, botao: botao.textContent + (botao.disabled ? ' (desligado)' : ''), faixa: !document.getElementById('ap-faixa').hidden,
        tocador: !document.getElementById('toc').hidden, pagina: document.documentElement.scrollWidth - innerWidth };
    });
    const m = r.m || {}, L = r.linhas.join(' ');
    const conf = [];
    const confere = (ok, msg) => { if (!ok) conf.push(msg); };
    confere(!erros.length, 'erro na página: ' + erros.join(' | '));
    confere(pedidos.length === antes, 'a página fez pedido de rede depois do toque no botão: ' + pedidos.slice(antes).join(' '));
    confere(r.naTela && r.painel && r.foco, 'o resultado não ficou visível e com o foco');
    confere(r.copia && r.botao === 'Testar de novo' && !r.faixa && !r.tocador, 'depois do teste, os botões, a faixa ou o tocador não voltaram ao lugar');
    confere(r.pagina <= 0, 'a página ganhou rolagem para o lado');
    confere(r.mostrado.includes(r.veredito) && r.linhas.every(l => r.mostrado.includes(l)), 'o texto mostrado difere do resultado');
    confere(/O resultado fica só neste aparelho\.$/.test(L) && L.includes('tela de ' + c.ctx.viewport.width + ' por ' + c.ctx.viewport.height), 'faltou a linha do aparelho ou a do registro');
    confere(r.texto.startsWith('Teste do motion neste aparelho: ' + r.veredito), 'o texto para copiar não começa pelo resultado');
    confere(!/[—–]/.test(r.texto), 'há travessão no resultado');
    if (c.semgl) {
      confere(r.estado === 'nao' && /não abriu a cena em três dimensões/.test(L), 'sem cena, o teste deveria dizer que não passou e por quê');
    } else if (c.pausa || c.oculta) {
      confere(r.estado === 'interrompido' && /parou antes do fim/.test(L) && seg < 6, 'com a pausa ou a troca de aba, o teste deveria parar logo e dizer que foi interrompido');
    } else if (c.perde) {
      confere(r.estado === 'nao' && /Cena: caiu durante o teste e não voltou/.test(L) && seg < T.seg, 'com a perda da cena, o teste deveria dizer que não passou e por quê');
    } else {
      confere(seg >= T.seg - 4 && seg <= T.seg + 6, 'o teste durou ' + seg.toFixed(1) + ' s, e o previsto é ' + T.seg);
      confere(m.iMax >= 1, 'o motion não saiu do primeiro quadro');
      confere(m.fora && m.fora.length === 0 && m.legenda === true && m.nCtl === 7, 'controle ou legenda fora da tela: ' + JSON.stringify(m.fora) + ', ' + m.nCtl + ' botões');
      confere(m.caiu === false, 'a cena caiu');
      if (c.menos) confere(m.semMov === true && /porque o aparelho pede menos movimento/.test(L) && r.amb.menos === true, 'com pedido de menos movimento, o teste deveria dizer que o movimento está desligado');
      /* aqui a cena desenha poucos quadros por segundo, e duas medidas seguidas podem cair no mesmo quadro.
         Por isso, abaixo de 10 quadros por segundo, este teste aceita metade do tempo em movimento */
      else confere(m.semMov === false && m.mov >= (m.qps < 10 ? 50 : T.movMin), 'a cena andou em ' + m.mov + '% do tempo, com ' + m.qps + ' quadros por segundo');
      /* a fluidez depende da máquina que roda o teste: aqui se confere só a coerência do resultado */
      confere((r.estado === 'passou') === (m.qps >= T.qpsMin), 'o resultado (' + r.estado + ') não bate com a fluidez medida (' + m.qps + ' quadros por segundo)');
      confere(L.includes('Fluidez: ' + m.qps + ' quadros por segundo. O mínimo é ' + T.qpsMin + '.'), 'faltou a linha da fluidez');
    }
    if (conf.length) falhas++;
    console.log(c.nome + ':', conf.length ? 'FALHA' : 'ok', '| resultado: ' + r.veredito, '| ' + seg.toFixed(1) + ' s', '|', JSON.stringify({ qps: m.qps, mov: m.mov, quadro: m.iMax === undefined ? undefined : m.iMax + 1, botoes: m.nCtl, resolucao: m.resolucao, tela: r.amb.w + 'x' + r.amb.h, dpr: r.amb.dpr }));
    conf.forEach(f => console.log('   FALHA: ' + f));
    await b.close();
  }
  console.log('cenários com falha:', falhas);
  process.exit(falhas ? 1 : 0);
})();
