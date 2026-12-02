(function () {
  'use strict';
  var G = GRAFO;
  var YS = 1.6; /* separação vertical das camadas */
  var $ = function (s) { return document.querySelector(s); };
  var estilo = getComputedStyle(document.documentElement);
  function varCss(n) { return estilo.getPropertyValue(n).trim(); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  /* Movimento: 'reduz' começa no que o aparelho pede e muda pelo botão Movimento do tocador */
  var mmMov = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var pedeMenos = !!(mmMov && mmMov.matches), reduz = pedeMenos, escolheuMov = false;
  function estreito() { return app.clientWidth <= 760; }

  /* ---------- Modelo ---------- */
  var porId = {}, viz = {}, arestasDe = {};
  G.nos.forEach(function (n) { porId[n.id] = n; viz[n.id] = {}; arestasDe[n.id] = []; });
  G.arestas.forEach(function (e, i) {
    e.i = i;
    viz[e.a][e.b] = true; viz[e.b][e.a] = true;
    arestasDe[e.a].push(e); arestasDe[e.b].push(e);
  });
  var ENTRA = {
    base: 'Fundamenta este item', carga: 'É carregada neste item', altera: 'Altera este item',
    regra: 'Lê regras deste item', dado: 'Lê e grava neste item', prazo: 'Acompanha o prazo deste item',
    le: 'Lê o histórico deste item', acomp: 'Acompanha este item',
    fluxo: 'Vem antes deste item', volta: 'Devolve para este item', gera: 'Gera este item',
    confere: 'Confere este item', conduz: 'Conduz este item', apoia: 'Apoia este item',
    controla: 'Controla este item', age: 'Age neste item', cobre: 'Age neste item quando o Núcleo está sobrecarregado', pede: 'Marca a aprovação deste item',
    usa: 'Usa este item', testa: 'Testa este item', ciclo: 'Repete este item', insumo: 'Serve de insumo a este item', troca: 'É substituída por este item'
  };
  var ROTULO_BASE = {
    norma: 'Origem e situação', fund: 'Base normativa', prep: 'Base normativa', pos: 'Base normativa',
    peca: 'Modelo', sis: 'Base', etapa: 'Prazo na norma', fase: 'Base', ator: 'Base', leg: 'Destino proposto',
    cond: 'Base', pil: 'Base', rot: 'Base', dec: 'Base'
  };
  var ORDEM_G = ['fund', 'prep', 'pos', 'cond', 'dec', 'peca', 'norma', 'etapa', 'ator', 'fase', 'sis', 'pil', 'rot', 'leg'];
  var RAIO = { fund: 0.86, prep: 0.64, pos: 0.64, norma: 0.62, etapa: 0.46, ator: 0.46, peca: 0.5, sis: 0.44, cond: 0.5, fase: 0.62, pil: 0.5, rot: 0.5, leg: 0.42, dec: 0.6 };
  var NIVEL = { fund: 0, prep: 0, pos: 0, etapa: 1, norma: 1, fase: 1, pil: 1, dec: 1, cond: 2, peca: 2, sis: 2, ator: 2, rot: 2, leg: 2 };

  var app = $('#app'), canvas = $('#gl');
  var foco = null;      /* { no: id } ou { grupo: g }; o grupo '?' reúne os itens com pergunta em aberto */
  var trilha = null;    /* null, 'I', 'II' ou 'III' */
  var voltaFoco = null; /* quem tinha o foco do teclado antes de a ficha abrir */
  function noDoGrupo(n, g) { return g === '?' ? !!n.aberto : n.g === g; }
  var sobre = null;     /* id sob o ponteiro */
  var famLigada = {};
  Object.keys(G.FAMILIAS).forEach(function (f) { famLigada[f] = true; });

  /* ---------- Interface em texto (funciona sem a cena) ---------- */
  var nMotores = G.nos.filter(function (n) { return NIVEL[n.g] === 0; }).length;
  $('#contagem').textContent = G.nos.length + ' itens · ' + G.arestas.length + ' ligações · ' + nMotores + ' motores · ' + G.VERSAO.split(',')[0].toLowerCase();

  var botoesTipo = {}, botoesFam = {}, botoesNo = {};
  (function legenda() {
    var ul = $('#tipos');
    ORDEM_G.forEach(function (g) {
      var qt = G.nos.filter(function (n) { return n.g === g; }).length;
      var li = el('li'), b = el('button', 'lin');
      b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.style.setProperty('--cor', 'var(' + G.GRUPOS[g].cor + ')');
      b.appendChild(el('span', 'cor'));
      b.appendChild(el('span', 'nome', G.GRUPOS[g].nome));
      b.appendChild(el('span', 'n', String(qt)));
      b.title = 'Forma na cena: ' + G.GRUPOS[g].forma;
      b.addEventListener('click', function () {
        pararPasseio();
        if (foco && foco.grupo === g) limpar(); else focarGrupo(g);
      });
      li.appendChild(b); ul.appendChild(li); botoesTipo[g] = b;
    });
    var qa = G.nos.filter(function (n) { return n.aberto; }).length;
    var lia = el('li'), ba = el('button', 'lin');
    ba.type = 'button'; ba.setAttribute('aria-pressed', 'false');
    ba.appendChild(el('span', 'cor anel'));
    ba.appendChild(el('span', 'nome', 'Pergunta em aberto'));
    ba.appendChild(el('span', 'n', String(qa)));
    ba.title = 'Na cena: anel tracejado branco e sinal de interrogação no rótulo';
    ba.addEventListener('click', function () {
      pararPasseio();
      if (foco && foco.grupo === '?') limpar(); else focarGrupo('?');
    });
    lia.appendChild(ba); $('#marcas').appendChild(lia); botoesTipo['?'] = ba;
    G.NAO_MOSTRA.forEach(function (t) { $('#nao-mostra').appendChild(el('li', '', t)); });
    $('#fontes').textContent = G.FONTES_GERAIS;
    $('#versao').textContent = G.VERSAO + '.';
    var uf = $('#familias');
    Object.keys(G.FAMILIAS).forEach(function (f) {
      var qt = G.arestas.filter(function (e) { return G.REL[e.rel].fam === f; }).length;
      var li = el('li'), b = el('button', 'lin fam');
      b.type = 'button'; b.setAttribute('aria-pressed', 'true');
      b.style.setProperty('--cor', 'var(' + G.FAMILIAS[f].cor + ')');
      b.appendChild(el('span', 'cor traco'));
      b.appendChild(el('span', 'nome', G.FAMILIAS[f].nome));
      b.appendChild(el('span', 'n', String(qt)));
      b.title = 'Mostrar ou esconder estas ligações';
      b.addEventListener('click', function () {
        famLigada[f] = !famLigada[f];
        b.setAttribute('aria-pressed', String(famLigada[f]));
        aplicarEstados();
      });
      li.appendChild(b); uf.appendChild(li); botoesFam[f] = b;
    });
  })();

  /* Prazos por trilha: as palavras vêm de G.PRAZOS, e a soma é calculada aqui */
  var ETAPAS_SOMA = ['E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10'];
  function janela(txt) {
    var m = /^até (\d+) /.exec(txt); if (m) return [0, +m[1]];
    m = /^(\d+) a (\d+) /.exec(txt); if (m) return [+m[1], +m[2]];
    return null;
  }
  function somaTrilha(t) {
    var a = 0, b = 0;
    ETAPAS_SOMA.forEach(function (id) { var j = janela(G.PRAZOS[id][t]); if (j) { a += j[0]; b += j[1]; } });
    return [a, b];
  }
  var botoesTrilha = {};
  function textoTrilha() {
    var p = $('#trilha-txt'); p.textContent = '';
    if (!trilha) { p.textContent = 'Escolha uma trilha para ver o prazo de cada etapa do art. 4º.'; return; }
    var s = somaTrilha(trilha);
    p.appendChild(el('strong', '', G.TRILHAS[trilha] + '.'));
    p.appendChild(document.createTextNode(' Soma das janelas da E03 à E10: de ' + s[0] + ' a ' + s[1] + ' dias. A soma mistura dias e dias úteis, não conta E01 e E02 e não conta congelamento. Serve só de ordem de grandeza.'));
  }
  function escolherTrilha(t) {
    trilha = t;
    Object.keys(botoesTrilha).forEach(function (k) { botoesTrilha[k].setAttribute('aria-pressed', String(k === trilha)); });
    textoTrilha();
    if (cena) cena.trilha();
    if (foco && foco.no) fichaDe(foco.no);
    else if (trilha && !foco && !toc) { marcarVista('tramite'); if (cena) cena.vista('tramite'); }
    if (toc) pintarTocador(false);
  }
  Object.keys(G.TRILHAS).forEach(function (t) {
    var b = el('button', '', 'Trilha ' + t);
    b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.title = G.TRILHAS[t];
    b.setAttribute('aria-label', 'Trilha ' + t + ': ' + G.TRILHAS[t]);
    b.addEventListener('click', function () { escolherTrilha(trilha === t ? null : t); });
    $('#trilhas').appendChild(b); botoesTrilha[t] = b;
  });
  textoTrilha();

  function montarLista(filtro) {
    var cx = $('#lista'); cx.textContent = '';
    var f = (filtro || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    var achou = 0;
    ORDEM_G.forEach(function (g) {
      var itens = G.nos.filter(function (n) {
        if (n.g !== g) return false;
        if (!f) return true;
        var t = (n.rot + ' ' + n.desc + ' ' + G.GRUPOS[g].nome).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
        return t.indexOf(f) >= 0;
      });
      if (!itens.length) return;
      cx.appendChild(el('h3', '', G.GRUPOS[g].nome));
      var ul = el('ul');
      itens.forEach(function (n) {
        achou++;
        var li = el('li'), b = el('button', 'lin');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(!!(foco && foco.no === n.id)));
        b.style.setProperty('--cor', 'var(' + G.GRUPOS[g].cor + ')');
        b.appendChild(el('span', 'cor'));
        b.appendChild(el('span', 'nome', n.rot));
        b.addEventListener('click', function () { interromper(); selecionar(n.id, null, true); fecharPainelSeEstreito(); });
        li.appendChild(b); ul.appendChild(li); botoesNo[n.id] = b;
      });
      cx.appendChild(ul);
    });
    if (!achou) cx.appendChild(el('p', 'vazio', 'Nenhum item com esse texto.'));
  }
  montarLista('');
  $('#busca').addEventListener('input', function (ev) { montarLista(ev.target.value); });

  function aba(qual, focar) {
    var leg = qual === 'leg';
    $('#t-leg').setAttribute('aria-selected', String(leg));
    $('#t-ind').setAttribute('aria-selected', String(!leg));
    $('#t-leg').tabIndex = leg ? 0 : -1; $('#t-ind').tabIndex = leg ? -1 : 0;
    $('#aba-leg').hidden = !leg; $('#aba-ind').hidden = leg;
    if (focar) $(leg ? '#t-leg' : '#t-ind').focus();
  }
  $('.abas').addEventListener('keydown', function (ev) {
    var k = ev.key;
    if (k !== 'ArrowLeft' && k !== 'ArrowRight' && k !== 'Home' && k !== 'End') return;
    var leg = $('#t-leg').getAttribute('aria-selected') === 'true';
    aba(k === 'Home' ? 'leg' : (k === 'End' ? 'ind' : (leg ? 'ind' : 'leg')), true);
    ev.preventDefault();
  });
  $('#t-leg').addEventListener('click', function () { aba('leg'); });
  $('#t-ind').addEventListener('click', function () { aba('ind'); });
  $('#abre').addEventListener('click', function () {
    var p = $('#painel'), ab = !p.classList.contains('aberto');
    p.classList.toggle('aberto', ab);
    this.setAttribute('aria-expanded', String(ab));
    this.textContent = ab ? 'Fechar' : 'Legenda';
  });
  function fecharPainelSeEstreito() {
    if (!estreito()) return;
    $('#painel').classList.remove('aberto');
    $('#abre').setAttribute('aria-expanded', 'false');
    $('#abre').textContent = 'Legenda';
  }

  function chip(n) {
    var b = el('button', 'chip', n.rot);
    b.type = 'button';
    b.style.setProperty('--cor', 'var(' + G.GRUPOS[n.g].cor + ')');
    b.addEventListener('click', function () { interromper(); selecionar(n.id, null, true); });
    return b;
  }
  function gruposDeLigacao(id, saida) {
    var mapa = {}, ordem = [];
    arestasDe[id].forEach(function (e) {
      if (saida ? e.a !== id : e.b !== id) return;
      if (!mapa[e.rel]) { mapa[e.rel] = []; ordem.push(e.rel); }
      mapa[e.rel].push(e);
    });
    return ordem.map(function (r) { return { rel: r, itens: mapa[r] }; });
  }
  function fichaDe(id, passo) {
    var n = porId[id], g = G.GRUPOS[n.g], cx = $('#ficha-corpo');
    cx.textContent = '';
    $('#ficha').style.setProperty('--cor', 'var(' + g.cor + ')');
    if (passo) cx.appendChild(el('p', 'passo', 'Ciclo do processo · passo ' + passo.i + ' de ' + passo.n));
    var tp = el('p', 'tipo'); tp.appendChild(el('i')); tp.appendChild(el('span', '', g.nome)); cx.appendChild(tp);
    var h2 = el('h2', '', n.rot); h2.tabIndex = -1; cx.appendChild(h2);
    cx.appendChild(el('p', 'desc', n.desc));
    if (n.base) {
      var dl = el('dl', 'base');
      dl.appendChild(el('dt', '', ROTULO_BASE[n.g] || 'Base'));
      dl.appendChild(el('dd', '', n.base));
      if (n.prazos && trilha) {
        dl.appendChild(el('dt', '', 'Na trilha ' + trilha + ' · ' + G.TRILHAS[trilha]));
        dl.appendChild(el('dd', '', n.prazos[trilha].charAt(0).toUpperCase() + n.prazos[trilha].slice(1)));
      }
      cx.appendChild(dl);
    }
    if (n.aberto) {
      var da = el('dl', 'aberto');
      da.appendChild(el('dt', '', 'Em aberto'));
      da.appendChild(el('dd', '', n.aberto));
      cx.appendChild(da);
    }
    var fontes = {};
    [[true, 'O que este item faz'], [false, 'O que chega a este item']].forEach(function (par) {
      var grupos = gruposDeLigacao(id, par[0]);
      if (!grupos.length) return;
      cx.appendChild(el('h3', '', par[1]));
      grupos.forEach(function (gr) {
        var R = G.REL[gr.rel], bloco = el('div', 'grupo-lig');
        bloco.style.setProperty('--cor', 'var(' + R.cor + ')');
        var t = par[0] ? R.txt.charAt(0).toUpperCase() + R.txt.slice(1) : ENTRA[gr.rel];
        var rl = el('p', 'rel'); rl.style.margin = '0 0 4px'; rl.appendChild(el('i')); rl.appendChild(el('span', '', t + ':'));
        bloco.appendChild(rl);
        var fs = el('div', 'fichas');
        gr.itens.forEach(function (e) {
          fontes[e.fonte] = true;
          fs.appendChild(chip(porId[par[0] ? e.b : e.a]));
        });
        bloco.appendChild(fs); cx.appendChild(bloco);
      });
    });
    var lf = Object.keys(fontes).map(function (k) { return G.FONTES[k]; });
    if (lf.length) cx.appendChild(el('p', 'fonte', 'Fonte das ligações: ' + lf.join('; ') + '.'));
    $('#ficha').hidden = false;
    cx.scrollTop = 0;
  }
  function fichaDeGrupo(g) {
    var gr = G.GRUPOS[g], cx = $('#ficha-corpo');
    cx.textContent = '';
    if (g === '?') {
      $('#ficha').style.setProperty('--cor', '#ffffff');
      var ta = el('p', 'tipo'); ta.appendChild(el('i')); ta.appendChild(el('span', '', 'Marca na cena')); cx.appendChild(ta);
      var ha = el('h2', '', 'Perguntas em aberto'); ha.tabIndex = -1; cx.appendChild(ha);
      cx.appendChild(el('p', 'desc', 'Cada item abaixo espera uma resposta ou uma decisão. Na cena, ele leva um anel tracejado branco.'));
      G.nos.forEach(function (n) {
        if (!n.aberto) return;
        var d = el('div', 'pend'); d.appendChild(chip(n)); d.appendChild(el('p', '', n.aberto)); cx.appendChild(d);
      });
      $('#ficha').hidden = false; cx.scrollTop = 0;
      return;
    }
    $('#ficha').style.setProperty('--cor', 'var(' + gr.cor + ')');
    var tp = el('p', 'tipo'); tp.appendChild(el('i')); tp.appendChild(el('span', '', 'Tipo de item')); cx.appendChild(tp);
    var hg = el('h2', '', gr.nome); hg.tabIndex = -1; cx.appendChild(hg);
    cx.appendChild(el('p', 'desc', 'Forma na cena: ' + gr.forma + '. Escolha um item para ver a ficha.'));
    if (gr.nota) cx.appendChild(el('p', 'desc', gr.nota));
    var fs = el('div', 'fichas');
    G.nos.forEach(function (n) { if (n.g === g) fs.appendChild(chip(n)); });
    cx.appendChild(fs);
    $('#ficha').hidden = false;
  }
  $('#fecha').addEventListener('click', function () {
    if (toc && toc.prog === 'motion') { fecharFichaNoMotion(true); return; }
    pararPasseio(); limpar();
  });

  /* ---------- Seleção ---------- */
  function marcarBotoes() {
    Object.keys(botoesTipo).forEach(function (g) { botoesTipo[g].setAttribute('aria-pressed', String(!!(foco && foco.grupo === g))); });
    Object.keys(botoesNo).forEach(function (id) { botoesNo[id].setAttribute('aria-pressed', String(!!(foco && foco.no === id))); });
  }
  function selecionar(id, passo, focar) {
    var ativo = document.activeElement;
    if (focar && ativo && !$('#ficha').contains(ativo)) voltaFoco = ativo;
    foco = { no: id };
    fichaDe(id, passo);
    marcarBotoes(); marcarVista(null);
    aplicarEstados();
    if (cena) cena.voarPara(id);
    if (focar) { var h = $('#ficha h2'); if (h) h.focus({ preventScroll: true }); }
    else $('#voz').textContent = 'Ficha aberta: ' + porId[id].rot + '.';
  }
  function focarGrupo(g) {
    foco = { grupo: g };
    fichaDeGrupo(g);
    marcarBotoes(); aplicarEstados();
    if (g === '?') { marcarVista('geral'); if (cena) cena.vista('geral'); }
  }
  function limpar() {
    var dentro = $('#ficha').contains(document.activeElement);
    foco = null;
    $('#ficha').hidden = true;
    marcarBotoes(); aplicarEstados();
    if (dentro) {
      var v = (voltaFoco && document.contains(voltaFoco) && voltaFoco.offsetParent !== null) ? voltaFoco : (cena ? canvas : $('#t-ind'));
      v.focus({ preventScroll: true });
    }
    voltaFoco = null;
  }
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (toc) { sairTocador(); limpar(); }
    else if (foco) limpar();
    else if (estreito() && $('#painel').classList.contains('aberto')) fecharPainelSeEstreito();
  });
  function aplicarEstados() { if (cena) cena.estados(); }

  /* ---------- Tocador: "Percorrer o ciclo" e "Visão em motion" ----------
     Um só tocador para os dois programas. O relógio anda com o tempo de cada quadro desenhado,
     e por isso para sozinho quando a aba fica oculta. Sem a cena, um temporizador faz o mesmo papel. */
  var toc = null;
  var VELS = G.MOVIMENTO.velocidades;
  var nAbertos = G.nos.filter(function (n) { return n.aberto; }).length;
  function contarPalavras(t) { return t ? t.trim().split(/\s+/).length : 0; }
  /* tempo de um quadro: o voo da câmera mais a leitura da legenda, a cerca de 200 palavras por minuto */
  function duracao(txt) { var t = G.TEMPO; return Math.max(t.min, Math.min(t.max, t.base + t.porPalavra * contarPalavras(txt))); }
  function programa(nome) {
    if (nome === 'motion') {
      return G.MOTION.map(function (q) {
        var conj = null;
        if (q.conj) { conj = {}; q.conj.forEach(function (id) { conj[id] = true; }); }
        var txt = q.txt.replace('{abertos}', String(nAbertos));
        return { id: q.id, cap: G.CAPITULOS[q.cap], capId: q.cap, titulo: q.titulo || porId[q.foco].rot, txt: txt, foco: q.foco || null, conj: conj, lig: q.lig || null, cam: q.cam, enq: q.enq || q.conj || null, dur: q.dur || duracao(txt) };
      });
    }
    return G.ROTEIRO.map(function (id) {
      return { id: id, cap: 'Ciclo do processo', capId: 'ciclo', titulo: porId[id].rot, txt: '', foco: id, ficha: true, dur: duracao(porId[id].desc) };
    });
  }
  var tocEl = $('#toc'), tocBarra = $('#toc-barra');
  function abrirTocador(nome) {
    if (nome === 'motion' && !cena) return;
    var abridor = document.activeElement;
    sairTocador(true);
    limpar();
    toc = { prog: nome, q: programa(nome), i: -1, t: 0, tocando: true, vel: 1, pausaAuto: null, fim: false, segs: [], seg: null, pAnt: -1, timer: null, abridor: abridor };
    tocBarra.textContent = '';
    toc.q.forEach(function (q, k) {
      var sp = el('span'), i = el('i');
      if (k > 0 && q.capId !== toc.q[k - 1].capId) sp.className = 'novo';
      sp.title = q.titulo;
      sp.appendChild(i);
      sp.addEventListener('click', function () { irPara(k); });
      tocBarra.appendChild(sp); toc.segs.push(sp);
    });
    app.classList.add('tocando'); app.classList.toggle('em-motion', nome === 'motion');
    tocEl.setAttribute('aria-label', nome === 'motion' ? 'Visão em motion' : 'Percorrer o ciclo');
    $('#toc-leg').setAttribute('aria-live', nome === 'motion' ? 'polite' : 'off');
    $('#toc-ficha').hidden = nome !== 'motion';
    $('#toc-vel').textContent = '1×'; $('#toc-vel').setAttribute('aria-label', 'Velocidade: 1 vez. Mudar');
    $('#vistas').hidden = true; tocEl.hidden = false;
    pintarMov();
    $('#dica').classList.add('some');
    fecharPainelSeEstreito();
    if (!cena) toc.timer = setInterval(function () { if (!document.hidden) tique(0.25); }, 250);
    irPara(0);
    $('#toc-play').focus({ preventScroll: true });
  }
  function sairTocador(calado) {
    if (!toc) return;
    var era = toc; toc = null;
    clearInterval(era.timer);
    var dentro = tocEl.contains(document.activeElement);
    app.classList.remove('tocando', 'em-motion');
    tocEl.hidden = true; $('#vistas').hidden = false;
    if (cena) cena.filmeFim();
    if (era.prog === 'motion') { foco = null; $('#ficha').hidden = true; marcarBotoes(); }
    aplicarEstados();
    if (dentro && !calado) {
      var v = era.prog === 'motion' ? $('#motion-abre') : $('#passeio');
      if (v.offsetParent === null) v = cena ? canvas : $('#t-ind');
      v.focus({ preventScroll: true });
    }
  }
  var pararPasseio = sairTocador;
  /* quem escolhe outro item: no motion, pausa e mantém o tocador; no ciclo, sai */
  function pintarMov() {
    var b = $('#toc-mov'), a = $('#toc-aviso');
    b.setAttribute('aria-pressed', reduz ? 'false' : 'true');
    b.setAttribute('aria-label', reduz ? 'Movimento desligado. Ligar' : 'Movimento ligado. Desligar');
    b.title = b.getAttribute('aria-label');
    var mostra = reduz && !!toc && toc.prog === 'motion';
    $('#toc-aviso-txt').textContent = !mostra ? '' : (pedeMenos && !escolheuMov
      ? 'O seu aparelho pede menos movimento. Por isso o motion abriu com o movimento desligado: os quadros trocam por corte.'
      : 'Movimento desligado. Os quadros trocam por corte.');
    a.hidden = !mostra;
    if (reduz) $('#toc-leg').classList.remove('entra');
  }
  function aplicarMovimento() {
    pintarMov();
    if (cena) cena.movimento();
    if (toc) {
      pintarTocador(false);
      if (toc.prog === 'motion' && cena) cena.filme(toc.q[toc.i], { corte: reduz, curto: true });
    }
  }
  function definirMovimento(liga) { reduz = !liga; escolheuMov = true; aplicarMovimento(); }
  $('#toc-mov').addEventListener('click', function () { definirMovimento(reduz); });
  $('#toc-ligar').addEventListener('click', function () { definirMovimento(true); $('#toc-mov').focus({ preventScroll: true }); });
  if (mmMov) {
    var ouvirMov = function (ev) { pedeMenos = !!ev.matches; if (!escolheuMov) { reduz = pedeMenos; aplicarMovimento(); } };
    if (mmMov.addEventListener) mmMov.addEventListener('change', ouvirMov); else if (mmMov.addListener) mmMov.addListener(ouvirMov);
  }
  function interromper() {
    if (toc && toc.prog === 'motion') pausar('ficha'); else sairTocador(true);
  }
  function aplicarQuadro(corte, curto) {
    var q = toc.q[toc.i];
    if (q.ficha) { selecionar(q.foco, { i: toc.i + 1, n: toc.q.length }); return; }
    $('#ficha').hidden = true;
    foco = q.foco ? { no: q.foco } : (q.conj ? { conj: q.conj } : null);
    marcarBotoes(); marcarVista(null); aplicarEstados();
    if (cena) cena.filme(q, { corte: !!corte || reduz, curto: !!curto });
  }
  function irPara(i, corte) {
    if (!toc) return;
    toc.i = Math.max(0, Math.min(toc.q.length - 1, i));
    toc.t = 0; toc.fim = false; toc.pAnt = -1;
    pintarTocador(true); /* antes do quadro: a altura da legenda entra no enquadramento */
    aplicarQuadro(corte, false);
  }
  function pintarTocador(novo) {
    if (!toc) return;
    var q = toc.q[toc.i], n = q.foco ? porId[q.foco] : null, L = $('#toc-leg');
    $('#toc-cap').textContent = q.cap + ' · ' + (estreito() ? '' : (toc.prog === 'motion' ? 'quadro ' : 'passo ')) + (toc.i + 1) + ' de ' + toc.q.length;
    $('#toc-tit').textContent = q.titulo;
    $('#toc-txt').textContent = q.txt;
    $('#toc-prazo').textContent = (toc.prog === 'motion' && n && n.prazos && trilha) ? 'Prazo na trilha ' + trilha + ': ' + n.prazos[trilha] + '.' : '';
    if (novo) {
      if (!reduz) { L.classList.remove('entra'); void L.offsetWidth; L.classList.add('entra'); }
      toc.segs.forEach(function (sp, k) {
        sp.classList.toggle('feito', k < toc.i); sp.classList.toggle('atual', k === toc.i);
        if (k !== toc.i) sp.firstChild.style.transform = '';
      });
      toc.seg = toc.segs[toc.i].firstChild;
      toc.seg.style.transform = 'scaleX(0)';
    }
    $('#toc-ant').disabled = toc.i === 0;
    $('#toc-prox').disabled = toc.i === toc.q.length - 1;
    $('#toc-ficha').disabled = !q.foco;
    var b = $('#toc-play'), e = toc.fim ? 'fim' : (toc.tocando ? 'tocando' : 'pausado');
    b.setAttribute('data-e', e);
    b.setAttribute('aria-label', e === 'fim' ? 'Recomeçar' : (e === 'tocando' ? 'Pausar' : 'Continuar'));
    b.title = b.getAttribute('aria-label');
    app.style.setProperty('--pe', (tocEl.offsetHeight + (estreito() ? 16 : 22)) + 'px');
    if (cena) cena.medir();
  }
  function tique(dt) {
    if (!toc || !toc.tocando) return;
    var q = toc.q[toc.i];
    toc.t += dt * toc.vel;
    var p = Math.min(1, toc.t / q.dur);
    if (toc.seg && Math.abs(p - toc.pAnt) > 0.004) { toc.pAnt = p; toc.seg.style.transform = 'scaleX(' + p.toFixed(3) + ')'; }
    if (toc.t < q.dur) return;
    if (toc.i < toc.q.length - 1) { irPara(toc.i + 1); return; }
    toc.tocando = false; toc.fim = true;
    pintarTocador(false);
    $('#voz').textContent = toc.prog === 'motion' ? 'Fim da visão em motion.' : 'Fim do ciclo.';
  }
  function pausar(motivo) {
    if (!toc || !toc.tocando) return;
    if (apRodando) apRodando.pausou = true;
    toc.tocando = false; toc.pausaAuto = motivo || null;
    pintarTocador(false);
  }
  function tocar() {
    if (!toc || toc.tocando) return;
    toc.pausaAuto = null;
    if (toc.fim) { toc.tocando = true; irPara(0); return; }
    toc.tocando = true;
    if (toc.prog === 'motion') aplicarQuadro(false, true);
    else if (cena) cena.voarPara(toc.q[toc.i].foco);
    pintarTocador(false);
  }
  /* no motion, fechar a ficha devolve o destaque ao quadro e mantém a pausa */
  function fecharFichaNoMotion(devolverFoco) {
    var q = toc.q[toc.i];
    $('#ficha').hidden = true;
    foco = q.foco ? { no: q.foco } : (q.conj ? { conj: q.conj } : null);
    marcarBotoes(); aplicarEstados();
    if (devolverFoco) $('#toc-ficha').disabled ? $('#toc-play').focus({ preventScroll: true }) : $('#toc-ficha').focus({ preventScroll: true });
    voltaFoco = null;
  }
  $('#passeio').addEventListener('click', function () { abrirTocador('ciclo'); });
  $('#motion-abre').addEventListener('click', function () { abrirTocador('motion'); });
  $('#toc-play').addEventListener('click', function () { if (toc && toc.tocando) pausar(); else tocar(); });
  $('#toc-ant').addEventListener('click', function () { if (toc) irPara(toc.i - 1); });
  $('#toc-prox').addEventListener('click', function () { if (toc) irPara(toc.i + 1); });
  $('#toc-vel').addEventListener('click', function () {
    if (!toc) return;
    toc.vel = VELS[(VELS.indexOf(toc.vel) + 1) % VELS.length];
    var t = String(toc.vel).replace('.', ',');
    this.textContent = t + '×'; this.setAttribute('aria-label', 'Velocidade: ' + t + (toc.vel === 1 ? ' vez' : ' vezes') + '. Mudar');
  });
  $('#toc-ficha').addEventListener('click', function () {
    if (!toc || !toc.q[toc.i].foco) return;
    pausar('ficha');
    selecionar(toc.q[toc.i].foco, null, true);
  });
  $('#toc-sai').addEventListener('click', function () { var m = toc && toc.prog === 'motion'; sairTocador(); if (!m) limpar(); });
  document.addEventListener('keydown', function (ev) {
    if (!toc || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var a = ev.target, tag = a && a.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (ev.key === ' ' && tag !== 'BUTTON') { ev.preventDefault(); if (toc.tocando) pausar(); else tocar(); }
    else if (a !== canvas && ev.key === 'ArrowRight') { ev.preventDefault(); irPara(toc.i + 1); }
    else if (a !== canvas && ev.key === 'ArrowLeft') { ev.preventDefault(); irPara(toc.i - 1); }
  });
  document.addEventListener('visibilitychange', function () {
    if (!toc) return;
    if (document.hidden) pausar('aba');
    else if (toc.pausaAuto === 'aba') tocar();
  });

  /* ---------- Vistas ---------- */
  var VISTAS = {
    geral: { alvo: [-1.5, -2.6, -0.5], r: 58, teta: -0.36, fi: 1.2 },
    normas: { alvo: [0.5, -9.6, 0], r: 25, teta: -0.3, fi: 1.02 },
    fundacao: { alvo: [0, -3.2, 0], r: 24, teta: -0.3, fi: 1.05 },
    prep: { alvo: [-8, 3.6, -0.5], r: 23, teta: -0.2, fi: 1.02 },
    tramite: { alvo: [3.6, 9.6, 0], r: 22, teta: -0.15, fi: 0.98 },
    pos: { alvo: [12.4, 6.2, 0.6], r: 19, teta: 0.35, fi: 1.1 }
  };
  function marcarVista(v) {
    Array.prototype.forEach.call(document.querySelectorAll('#vistas [data-v]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v));
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('#vistas [data-v]'), function (b) {
    b.addEventListener('click', function () {
      pararPasseio(); limpar();
      var v = b.getAttribute('data-v');
      marcarVista(v);
      if (cena) cena.vista(v);
    });
  });

  /* ---------- Cena ---------- */
  var cena = null;
  function semCena(msg) {
    cena = null;
    if (msg) $('#aviso-txt').textContent = msg;
    $('#aviso').hidden = false;
    $('#rotulos').hidden = true;
    canvas.style.visibility = 'hidden';
    $('#dica').classList.add('some');
    Array.prototype.forEach.call(document.querySelectorAll('#vistas [data-v], #vistas .sep, #motion-abre'), function (e) { e.hidden = true; });
    if (toc && toc.prog === 'motion') sairTocador(true);
    else if (toc && !toc.timer) toc.timer = setInterval(function () { if (!document.hidden) tique(0.25); }, 250);
    aba('ind');
    $('#painel').classList.add('aberto');
    $('#abre').setAttribute('aria-expanded', 'true'); $('#abre').textContent = 'Fechar';
  }
  try { cena = montarCena(); } catch (erro) {
    if (window.console) console.error(erro);
    semCena(null);
  }

  function montarCena() {
    if (!window.THREE) throw new Error('three.js não carregou');
    var T = THREE;
    var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: false, alpha: false, powerPreference: 'default' });
    var gl2 = renderer.capabilities.isWebGL2;
    /* Falhas depois de a cena abrir: erro de shader e perda do contexto gráfico */
    var morta = false, perdida = false, tPerda = null;
    function falha(msg, detalhe) {
      if (morta) return; morta = true;
      if (window.console && detalhe) console.error(detalhe);
      semCena(msg);
    }
    renderer.debug.onShaderError = function (gl, programa) {
      falha('A placa de vídeo deste aparelho não aceitou os efeitos da cena. O índice traz todos os itens e as ligações em texto.', 'Erro de shader: ' + (gl.getProgramInfoLog(programa) || 'sem detalhe'));
    };
    canvas.addEventListener('webglcontextlost', function (ev) {
      ev.preventDefault();
      if (morta) return;
      perdida = true;
      $('#aviso-txt').textContent = 'A cena em três dimensões parou e está tentando voltar. O índice continua disponível.';
      $('#aviso').hidden = false;
      tPerda = setTimeout(function () {
        if (perdida) falha('A cena em três dimensões parou e não voltou. Recarregue a página para tentar de novo. O índice traz todos os itens e as ligações em texto.');
      }, 6000);
    });
    canvas.addEventListener('webglcontextrestored', function () {
      if (morta) return;
      perdida = false; clearTimeout(tPerda);
      $('#aviso').hidden = true;
      redimensionar(); estados(); sinal();
    });
    renderer.outputColorSpace = T.LinearSRGBColorSpace;
    renderer.autoClear = true;
    renderer.setClearColor(0x000000, 1);
    var tipoRT = (gl2 && renderer.extensions.has('EXT_color_buffer_float')) ? T.HalfFloatType : T.UnsignedByteType;

    var scene = new T.Scene();
    var camera = new T.PerspectiveCamera(38, 1, 0.5, 600);
    function cor(v) { return new T.Color(varCss(v) || '#ffffff'); }

    var RUIDO = [
      'float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }',
      'float ruido(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);',
      '  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),',
      '             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }'
    ].join('\n');

    var uTempo = { value: 0 };
    var uNevoa = { value: new T.Vector2(60, 120) };

    /* Fundo */
    var fundo = new T.Mesh(new T.SphereGeometry(300, 32, 20), new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false, depthTest: false,
      uniforms: { uTempo: uTempo },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: [
        'uniform float uTempo; varying vec3 vDir;', RUIDO,
        'float fbm(vec3 p){ return ruido(p) * 0.55 + ruido(p * 2.1) * 0.3 + ruido(p * 4.3) * 0.15; }',
        'void main(){',
        '  vec3 d = normalize(vDir);',
        '  float h = d.y * 0.5 + 0.5;',
        '  vec3 c = mix(vec3(0.0025, 0.004, 0.010), vec3(0.008, 0.016, 0.040), smoothstep(0.0, 1.0, h));',
        '  float n = fbm(d * 2.4 + vec3(0.0, uTempo * 0.006, 0.0));',
        '  c += vec3(0.010, 0.030, 0.060) * pow(n, 2.2) * 1.1;',
        '  c += vec3(0.020, 0.040, 0.075) * exp(-abs(d.y + 0.05) * 6.0) * 0.5;',
        '  gl_FragColor = vec4(c, 1.0);',
        '}'
      ].join('\n')
    }));
    fundo.renderOrder = -10; fundo.frustumCulled = false;
    scene.add(fundo);

    /* Placas das camadas */
    var RET = { cx: 0.5, cz: -0.5, hw: 19.5, hd: 10 };
    var placas = [];
    var gPlaca = new T.PlaneGeometry(RET.hw * 2, RET.hd * 2);
    gPlaca.rotateX(-Math.PI / 2);
    G.CAMADAS.forEach(function (c, i) {
      var m = new T.ShaderMaterial({
        transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, extensions: { derivatives: true },
        uniforms: { uCor: { value: cor(c.cor) }, uTempo: uTempo, uRet: { value: new T.Vector4(RET.cx, RET.cz, RET.hw, RET.hd) }, uFase: { value: i * 0.07 }, uForca: { value: 1 } },
        vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: [
          'uniform vec3 uCor; uniform float uTempo; uniform vec4 uRet; uniform float uFase; uniform float uForca; varying vec3 vW;',
          'float grade(vec2 p, float s){ vec2 q = p / s; vec2 fw = fwidth(q); vec2 g = abs(fract(q - 0.5) - 0.5) / max(fw, vec2(1e-5));',
          '  float l = 1.0 - min(min(g.x, g.y), 1.0); return l * (1.0 - smoothstep(0.2, 0.55, max(fw.x, fw.y))); }',
          'void main(){',
          '  vec2 p = vW.xz;',
          '  vec2 d = abs(p - uRet.xy) - uRet.zw;',
          '  float borda = max(d.x, d.y);',
          '  float fwb = fwidth(borda) * 1.5 + 0.02;',
          '  float linhaBorda = 1.0 - smoothstep(0.0, fwb, abs(borda + 0.06));',
          '  float halo = smoothstep(-2.6, 0.0, borda);',
          '  float g1 = grade(p, 1.0), g5 = grade(p, 5.0);',
          '  float xs = mix(-21.0, 22.0, fract(uTempo / 16.0 + uFase));',
          '  float v = exp(-pow((p.x - xs) * 0.55, 2.0));',
          '  float cantos = step(uRet.z - 1.2, abs(p.x - uRet.x)) * step(uRet.w - 1.2, abs(p.y - uRet.y));',
          '  float a = 0.016 + g1 * 0.045 + g5 * 0.13 + linhaBorda * 0.75 + halo * 0.05 + cantos * 0.10;',
          '  a += v * (0.035 + g1 * 0.22 + g5 * 0.2);',
          '  float dist = length(vW - cameraPosition);',
          '  a *= mix(1.0, 0.45, smoothstep(40.0, 110.0, dist));',
          '  gl_FragColor = vec4(uCor * a * uForca, 1.0);',
          '}'
        ].join('\n')
      });
      var p = new T.Mesh(gPlaca, m);
      p.position.set(RET.cx, c.y * YS - 0.95, RET.cz);
      p.renderOrder = -5;
      scene.add(p); placas.push(p);
    });

    /* Linhas técnicas: pilares, prumos e marcas de pé */
    var matLinha = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uAlfa: { value: 1 } },
      vertexShader: 'attribute vec3 aCor; varying vec3 vC; void main(){ vC = aCor; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uAlfa; varying vec3 vC; void main(){ gl_FragColor = vec4(vC * uAlfa, 1.0); }'
    });
    (function linhasTecnicas() {
      var pos = [], cores = [];
      function seg(ax, ay, az, bx, by, bz, c, k) {
        pos.push(ax, ay, az, bx, by, bz);
        cores.push(c.r * k, c.g * k, c.b * k, c.r * k, c.g * k, c.b * k);
      }
      var azul = cor('--c-fund');
      var yb = G.CAMADAS[0].y * YS - 0.95, yt = G.CAMADAS[G.CAMADAS.length - 1].y * YS - 0.95;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) {
        var x = RET.cx + s[0] * RET.hw, z = RET.cz + s[1] * RET.hd;
        seg(x, yb, z, x, yt, z, azul, 0.22);
        for (var y = yb; y <= yt + 0.01; y += 1.6) seg(x - 0.18 * s[0], y, z, x, y, z, azul, 0.3);
      });
      G.nos.forEach(function (n) {
        var c = cor(G.GRUPOS[n.g].cor);
        var cam = G.CAMADAS[0];
        G.CAMADAS.forEach(function (k) { if (k.y <= n.y + 0.01 && k.y > cam.y) cam = k; });
        var yp = cam.y * YS - 0.95, yn = n.y * YS;
        seg(n.x, yn - RAIO[n.g] * 0.9, n.z, n.x, yp, n.z, c, 0.16);
        var r = RAIO[n.g] * 0.75, S = 20;
        for (var i = 0; i < S; i++) {
          var a0 = i / S * Math.PI * 2, a1 = (i + 1) / S * Math.PI * 2;
          seg(n.x + Math.cos(a0) * r, yp + 0.01, n.z + Math.sin(a0) * r, n.x + Math.cos(a1) * r, yp + 0.01, n.z + Math.sin(a1) * r, c, 0.34);
        }
      });
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('aCor', new T.Float32BufferAttribute(cores, 3));
      var l = new T.LineSegments(g, matLinha);
      l.frustumCulled = false; l.renderOrder = -4;
      scene.add(l);
    })();

    /* Poeira */
    var uEscalaPt = { value: 800 };
    (function poeira() {
      var N = 1400, pos = new Float32Array(N * 3), sem = new Float32Array(N);
      var s = 1234567;
      function rnd() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
      for (var i = 0; i < N; i++) {
        pos[i * 3] = (rnd() - 0.5) * 90; pos[i * 3 + 1] = (rnd() - 0.5) * 50; pos[i * 3 + 2] = (rnd() - 0.5) * 70;
        sem[i] = rnd();
      }
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      g.setAttribute('aSem', new T.BufferAttribute(sem, 1));
      var m = new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        uniforms: { uTempo: uTempo, uEscala: uEscalaPt },
        vertexShader: [
          'attribute float aSem; uniform float uTempo; uniform float uEscala; varying float vA;',
          'void main(){ vec3 p = position; p.y += sin(uTempo * 0.11 + aSem * 6.283) * 0.7; p.x += cos(uTempo * 0.07 + aSem * 9.1) * 0.5;',
          '  vec4 mv = modelViewMatrix * vec4(p, 1.0); float d = -mv.z;',
          '  gl_PointSize = clamp((0.05 + aSem * 0.09) * uEscala / max(d, 0.1), 1.0, 14.0);',
          '  vA = (0.25 + 0.75 * aSem) * smoothstep(2.0, 9.0, d) * (1.0 - smoothstep(60.0, 120.0, d));',
          '  gl_Position = projectionMatrix * mv; }'
        ].join('\n'),
        fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(0.35, 0.6, 1.0) * a * a * vA * 0.55, 1.0); }'
      });
      var p = new T.Points(g, m); p.frustumCulled = false; p.renderOrder = -3;
      scene.add(p);
    })();

    /* Nós */
    var geo = {
      fund: new T.IcosahedronGeometry(0.82, 1),
      prep: new T.IcosahedronGeometry(0.62, 1),
      pos: new T.IcosahedronGeometry(0.62, 1),
      norma: new T.BoxGeometry(1.9, 0.34, 1.1),
      etapa: new T.CylinderGeometry(0.42, 0.42, 0.5, 6),
      ator: new T.OctahedronGeometry(0.48, 0),
      peca: new T.BoxGeometry(0.62, 0.84, 0.05),
      sis: new T.BoxGeometry(0.62, 0.62, 0.62),
      cond: new T.TetrahedronGeometry(0.6, 0),
      fase: new T.DodecahedronGeometry(0.66, 0),
      pil: new T.IcosahedronGeometry(0.5, 2),
      rot: new T.TorusGeometry(0.42, 0.1, 8, 28),
      leg: new T.BoxGeometry(0.7, 0.42, 0.7),
      dec: new T.OctahedronGeometry(0.6, 0)
    };
    geo.dec.scale(0.82, 1.3, 0.82);
    var gMarca = (function () {
      var pts = [], S = 26;
      [1, 1.045].forEach(function (r) {
        for (var i = 0; i < S; i++) {
          var a0 = i / S * Math.PI * 2, a1 = (i + 0.55) / S * Math.PI * 2;
          pts.push(Math.cos(a0) * r, Math.sin(a0) * r, 0, Math.cos(a1) * r, Math.sin(a1) * r, 0);
        }
      });
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
      return g;
    })();
    var VS_NO = [
      'varying vec3 vVista; varying vec3 vObj;',
      'void main(){ vObj = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vVista = mv.xyz; gl_Position = projectionMatrix * mv; }'
    ].join('\n');
    var FS_NO = [
      'uniform vec3 uCor; uniform float uTempo; uniform float uSem; uniform float uQuente; uniform float uApaga; uniform float uParado; uniform vec2 uNevoa;',
      'varying vec3 vVista; varying vec3 vObj;', RUIDO,
      'void main(){',
      '  vec3 N = normalize(cross(dFdx(vVista), dFdy(vVista)));',
      '  vec3 V = normalize(-vVista);',
      '  float ndv = clamp(dot(N, V), 0.0, 1.0);',
      '  float fres = pow(1.0 - ndv, 3.0);',
      '  float dif = max(dot(N, normalize(vec3(0.35, 0.85, 0.4))), 0.0) * 0.8 + 0.2;',
      '  float t = uTempo * (1.0 - uParado);',
      '  float n = ruido(vObj * 3.4 + vec3(0.0, t * 0.35, uSem * 17.0));',
      '  float s = fract(vObj.y * 1.5 - t * 0.22 + uSem);',
      '  float faixa = smoothstep(0.0, 0.05, s) * smoothstep(0.14, 0.05, s) * (1.0 - uParado);',
      '  vec3 c = uCor;',
      '  vec3 col = c * (0.10 + 0.40 * dif);',
      '  col += c * (0.18 + 0.62 * n) * 0.42;',
      '  col += c * faixa * 0.45;',
      '  col += mix(c, vec3(1.0), 0.45) * fres * 1.25;',
      '  float cinza = dot(col, vec3(0.3, 0.6, 0.1));',
      '  col = mix(col, vec3(cinza) * 0.7, uParado * 0.7);',
      '  col *= mix(1.0, 0.09, uApaga);',
      '  col += c * uQuente * (0.38 + 1.5 * fres + 0.7 * faixa);',
      '  col *= mix(1.0, 0.4, smoothstep(uNevoa.x, uNevoa.y, length(vVista)));',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n');
    var VS_FIO = 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
    var FS_FIO = 'uniform vec3 uCor; uniform float uQuente; uniform float uApaga; uniform float uAlfa; void main(){ gl_FragColor = vec4(uCor * uAlfa * mix(1.0, 0.08, uApaga) * (1.0 + uQuente * 2.5), 1.0); }';

    var P = {}, malhas = {}, listaNos = [];
    var gFioFund = new T.EdgesGeometry(new T.IcosahedronGeometry(1.08, 1));
    var gFioMotor = new T.EdgesGeometry(new T.IcosahedronGeometry(0.82, 1));
    var gAnel = new T.TorusGeometry(1.42, 0.022, 6, 64);
    G.nos.forEach(function (n, i) {
      var p = new T.Vector3(n.x, n.y * YS, n.z);
      P[n.id] = p;
      var c = cor(G.GRUPOS[n.g].cor);
      if (n.g === 'dec') c.multiplyScalar(0.6); /* branco puro estoura no brilho */
      var u = {
        uCor: { value: c }, uTempo: uTempo, uSem: { value: (i * 0.6180339) % 1 }, uQuente: { value: 0 }, uApaga: { value: 0 },
        uParado: { value: n.g === 'leg' ? 1 : 0 }, uNevoa: uNevoa
      };
      var m = new T.Mesh(geo[n.g], new T.ShaderMaterial({ uniforms: u, vertexShader: VS_NO, fragmentShader: FS_NO, extensions: { derivatives: true } }));
      m.position.copy(p);
      if (n.g === 'peca') m.rotation.set(-0.18, 0.3, 0);
      if (n.g === 'rot') m.rotation.x = Math.PI / 2;
      if (n.g === 'etapa') m.rotation.y = Math.PI / 6;
      var extras = [];
      if (NIVEL[n.g] === 0) {
        var fu = { uCor: u.uCor, uQuente: u.uQuente, uApaga: u.uApaga, uAlfa: { value: 0.3 } };
        var casca = new T.LineSegments(n.g === 'fund' ? gFioFund : gFioMotor,
          new T.ShaderMaterial({ uniforms: fu, vertexShader: VS_FIO, fragmentShader: FS_FIO, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
        casca.position.copy(p); scene.add(casca); extras.push(casca);
        if (n.g === 'fund') {
          var au = { uCor: u.uCor, uQuente: u.uQuente, uApaga: u.uApaga, uAlfa: { value: 0.55 } };
          var anel = new T.Mesh(gAnel, new T.ShaderMaterial({ uniforms: au, vertexShader: VS_FIO, fragmentShader: FS_FIO, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
          anel.position.copy(p); anel.rotation.x = Math.PI / 2; scene.add(anel); extras.push(anel);
          var anel2 = new T.Mesh(gAnel, anel.material);
          anel2.position.copy(p); anel2.scale.setScalar(0.86); anel2.rotation.set(1.1, 0.4, 0); scene.add(anel2); extras.push(anel2);
        }
      }
      var marca = null;
      if (n.aberto) {
        var mu = { uCor: { value: new T.Color(1, 1, 1) }, uQuente: { value: 0 }, uApaga: u.uApaga, uAlfa: { value: 0.6 } };
        marca = new T.LineSegments(gMarca, new T.ShaderMaterial({ uniforms: mu, vertexShader: VS_FIO, fragmentShader: FS_FIO, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
        marca.position.copy(p); marca.scale.setScalar(n.g === 'fund' ? 1.7 : RAIO[n.g] * 1.5 + 0.3);
        marca.renderOrder = 6; scene.add(marca);
      }
      scene.add(m);
      malhas[n.id] = m;
      listaNos.push({ n: n, m: m, u: u, extras: extras, marca: marca, quente: 0, apaga: 0, altQuente: 0, altApaga: 0, giro: 0.12 + ((i * 7) % 5) * 0.03 });
    });

    /* Ligações: um só corpo de tubos, com pulso de fluxo no shader */
    var SEG = 28, LADOS = 5;
    var ordemRel = Object.keys(G.REL);
    var arestaGeo = new T.BufferGeometry();
    var attrEstado, vertsPorAresta = (SEG + 1) * LADOS;
    var setaGeo = new T.BufferGeometry(), attrEstSeta, VS_SETA = 6;
    var curvas = [], idxLig = {};
    (function ligacoes() {
      var nA = G.arestas.length, nV = nA * vertsPorAresta;
      var sPos = new Float32Array(nA * VS_SETA * 3), sCen = new Float32Array(nA * VS_SETA * 3), sCor = new Float32Array(nA * VS_SETA * 3);
      var sTam = new Float32Array(nA * VS_SETA), sEst = new Float32Array(nA * VS_SETA), sIdx = new Uint16Array(nA * 15);
      var sP = new T.Vector3(), sT = new T.Vector3(), sN = new T.Vector3(), sB = new T.Vector3();
      var pos = new Float32Array(nV * 3), des = new Float32Array(nV * 3), corA = new Float32Array(nV * 3);
      var aT = new Float32Array(nV), aSem = new Float32Array(nV), aComp = new Float32Array(nV), aRaio = new Float32Array(nV), aEst = new Float32Array(nV);
      var idx = new Uint32Array(nA * SEG * LADOS * 6);
      var t = new T.Vector3(), nrm = new T.Vector3(), bin = new T.Vector3(), pt = new T.Vector3(), tmp = new T.Vector3();
      G.arestas.forEach(function (e, ei) {
        var a = P[e.a], b = P[e.b], dy = b.y - a.y, d = a.distanceTo(b);
        var dh = new T.Vector3(b.x - a.x, 0, b.z - a.z), lh = dh.length();
        var perp = lh > 1e-3 ? new T.Vector3(-dh.z, 0, dh.x).normalize() : new T.Vector3(1, 0, 0);
        var lado = ((ordemRel.indexOf(e.rel) + 0.5) / ordemRel.length - 0.5) * 1.1;
        var curva;
        if (Math.abs(dy) > 2.0) {
          var c1 = a.clone(); c1.y += dy * 0.55; c1.addScaledVector(perp, lado);
          var c2 = b.clone(); c2.y -= dy * 0.55; c2.addScaledVector(perp, lado);
          curva = new T.CubicBezierCurve3(a, c1, c2, b);
        } else {
          var mid = a.clone().add(b).multiplyScalar(0.5);
          mid.y += e.rel === 'volta' ? -(0.9 + 0.14 * d) : (0.45 + 0.16 * d);
          mid.addScaledVector(perp, lado * 1.3);
          curva = new T.QuadraticBezierCurve3(a, mid, b);
        }
        curva.arcLengthDivisions = 48;
        var comp = curva.getLength();
        curvas[ei] = curva; if (idxLig[e.a + '>' + e.b] == null) idxLig[e.a + '>' + e.b] = ei;
        var c = cor(G.REL[e.rel].cor);
        var raio = e.rel === 'fluxo' ? 0.05 : (e.rel === 'volta' ? 0.042 : 0.02);
        var sem = (ei * 0.754877) % 1;
        var v0 = ei * vertsPorAresta;
        for (var i = 0; i <= SEG; i++) {
          var u = i / SEG;
          curva.getPointAt(u, pt); curva.getTangentAt(u, t);
          if (i === 0) {
            tmp.set(0, 1, 0); if (Math.abs(t.y) > 0.9) tmp.set(1, 0, 0);
            nrm.crossVectors(t, tmp).normalize();
          } else {
            nrm.addScaledVector(t, -nrm.dot(t)).normalize();
          }
          bin.crossVectors(t, nrm).normalize();
          for (var j = 0; j < LADOS; j++) {
            var ang = j / LADOS * Math.PI * 2, k = v0 + i * LADOS + j;
            var cx = Math.cos(ang), sx = Math.sin(ang);
            pos[k * 3] = pt.x; pos[k * 3 + 1] = pt.y; pos[k * 3 + 2] = pt.z;
            des[k * 3] = nrm.x * cx + bin.x * sx; des[k * 3 + 1] = nrm.y * cx + bin.y * sx; des[k * 3 + 2] = nrm.z * cx + bin.z * sx;
            corA[k * 3] = c.r; corA[k * 3 + 1] = c.g; corA[k * 3 + 2] = c.b;
            aT[k] = u; aSem[k] = sem; aComp[k] = comp; aRaio[k] = raio; aEst[k] = 1;
          }
        }
        /* seta: um cone curto, logo antes do item de destino */
        var tamS = e.rel === 'fluxo' ? 0.56 : (e.rel === 'volta' ? 0.5 : 0.36), raioS = tamS * 0.34;
        var folga = RAIO[porId[e.b].g] * 1.05 + 0.14;
        var uP = Math.max(0.55, 1 - folga / comp);
        curva.getPointAt(uP, sP); curva.getTangentAt(uP, sT);
        tmp.set(0, 1, 0); if (Math.abs(sT.y) > 0.9) tmp.set(1, 0, 0);
        sN.crossVectors(sT, tmp).normalize(); sB.crossVectors(sT, sN).normalize();
        var s0 = ei * VS_SETA;
        for (var sv = 0; sv < VS_SETA; sv++) {
          var kx = sP.x, ky = sP.y, kz = sP.z;
          if (sv > 0) {
            var an = (sv - 1) / 5 * Math.PI * 2, ca = Math.cos(an) * raioS, sa = Math.sin(an) * raioS;
            kx += -sT.x * tamS + sN.x * ca + sB.x * sa; ky += -sT.y * tamS + sN.y * ca + sB.y * sa; kz += -sT.z * tamS + sN.z * ca + sB.z * sa;
          }
          var si = (s0 + sv) * 3;
          sPos[si] = kx; sPos[si + 1] = ky; sPos[si + 2] = kz;
          sCen[si] = sP.x - sT.x * tamS * 0.5; sCen[si + 1] = sP.y - sT.y * tamS * 0.5; sCen[si + 2] = sP.z - sT.z * tamS * 0.5;
          sCor[si] = c.r; sCor[si + 1] = c.g; sCor[si + 2] = c.b;
          sTam[s0 + sv] = tamS; sEst[s0 + sv] = 1;
        }
        for (var sj = 0; sj < 5; sj++) { sIdx[ei * 15 + sj * 3] = s0; sIdx[ei * 15 + sj * 3 + 1] = s0 + 1 + sj; sIdx[ei * 15 + sj * 3 + 2] = s0 + 1 + (sj + 1) % 5; }
        var q = ei * SEG * LADOS * 6;
        for (var s = 0; s < SEG; s++) {
          for (var l = 0; l < LADOS; l++) {
            var l2 = (l + 1) % LADOS;
            var A = v0 + s * LADOS + l, B = v0 + s * LADOS + l2, C = v0 + (s + 1) * LADOS + l, D = v0 + (s + 1) * LADOS + l2;
            idx[q++] = A; idx[q++] = C; idx[q++] = B; idx[q++] = B; idx[q++] = C; idx[q++] = D;
          }
        }
      });
      arestaGeo.setAttribute('position', new T.BufferAttribute(pos, 3));
      arestaGeo.setAttribute('aDes', new T.BufferAttribute(des, 3));
      arestaGeo.setAttribute('aCor', new T.BufferAttribute(corA, 3));
      arestaGeo.setAttribute('aT', new T.BufferAttribute(aT, 1));
      arestaGeo.setAttribute('aSem', new T.BufferAttribute(aSem, 1));
      arestaGeo.setAttribute('aComp', new T.BufferAttribute(aComp, 1));
      arestaGeo.setAttribute('aRaio', new T.BufferAttribute(aRaio, 1));
      attrEstado = new T.BufferAttribute(aEst, 1); attrEstado.setUsage(T.DynamicDrawUsage);
      arestaGeo.setAttribute('aEst', attrEstado);
      arestaGeo.setIndex(new T.BufferAttribute(idx, 1));
      setaGeo.setAttribute('position', new T.BufferAttribute(sPos, 3));
      setaGeo.setAttribute('aCentro', new T.BufferAttribute(sCen, 3));
      setaGeo.setAttribute('aCor', new T.BufferAttribute(sCor, 3));
      setaGeo.setAttribute('aTam', new T.BufferAttribute(sTam, 1));
      attrEstSeta = new T.BufferAttribute(sEst, 1); attrEstSeta.setUsage(T.DynamicDrawUsage);
      setaGeo.setAttribute('aEst', attrEstSeta);
      setaGeo.setIndex(new T.BufferAttribute(sIdx, 1));
    })();
    var uPix = { value: 0.001 };
    var matAresta = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.FrontSide,
      uniforms: { uTempo: uTempo, uPix: uPix, uNevoa: uNevoa },
      vertexShader: [
        'attribute vec3 aDes; attribute vec3 aCor; attribute float aT; attribute float aSem; attribute float aComp; attribute float aRaio; attribute float aEst;',
        'uniform float uPix; varying vec3 vCor; varying float vT; varying float vSem; varying float vComp; varying float vEst; varying float vDist;',
        'void main(){',
        '  vCor = aCor; vT = aT; vSem = aSem; vComp = aComp; vEst = aEst;',
        '  vec4 mc = modelViewMatrix * vec4(position, 1.0);',
        '  float d = -mc.z;',
        '  float w = aRaio * (aEst > 1.5 ? 1.35 : 1.0);',
        '  w = max(w, d * uPix * (aEst > 1.5 ? 1.0 : 0.6));',
        '  vec4 mv = modelViewMatrix * vec4(position + aDes * w, 1.0);',
        '  vDist = -mv.z;',
        '  gl_Position = aEst < -0.5 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTempo; uniform vec2 uNevoa;',
        'varying vec3 vCor; varying float vT; varying float vSem; varying float vComp; varying float vEst; varying float vDist;',
        'void main(){',
        '  float s = vT * vComp;',
        '  float cab = fract(s * 0.16 - uTempo * 0.42 + vSem);',
        '  float pulso = pow(cab, 7.0);',
        '  float base = vEst < 0.5 ? 0.028 : (vEst < 1.5 ? 0.15 : 0.42);',
        '  float forca = vEst < 0.5 ? 0.0 : (vEst < 1.5 ? 1.1 : 2.0);',
        '  float pontas = smoothstep(0.0, 0.05, vT) * smoothstep(1.0, 0.95, vT);',
        '  float rumo = mix(0.55, 1.3, vT);',
        '  vec3 col = vCor * (base * rumo + pulso * forca) * pontas;',
        '  col *= mix(1.0, 0.45, smoothstep(uNevoa.x, uNevoa.y, vDist));',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n')
    });
    var malhaArestas = new T.Mesh(arestaGeo, matAresta);
    malhaArestas.frustumCulled = false; malhaArestas.renderOrder = 5;
    scene.add(malhaArestas);
    var matSeta = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
      uniforms: { uPix: uPix, uNevoa: uNevoa },
      vertexShader: [
        'attribute vec3 aCentro; attribute vec3 aCor; attribute float aTam; attribute float aEst;',
        'uniform float uPix; varying vec3 vCor; varying float vEst; varying float vDist;',
        'void main(){',
        '  vCor = aCor; vEst = aEst;',
        '  float d = -(modelViewMatrix * vec4(aCentro, 1.0)).z;',
        '  float k = max(aEst > 1.5 ? 1.3 : 1.0, 6.0 * d * uPix / aTam);',
        '  vec4 mv = modelViewMatrix * vec4(aCentro + (position - aCentro) * k, 1.0);',
        '  vDist = -mv.z;',
        '  gl_Position = aEst < -0.5 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec2 uNevoa; varying vec3 vCor; varying float vEst; varying float vDist;',
        'void main(){',
        '  float b = vEst < 0.5 ? 0.03 : (vEst < 1.5 ? 0.3 : 1.1);',
        '  vec3 col = vCor * b * mix(1.0, 0.45, smoothstep(uNevoa.x, uNevoa.y, vDist));',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n')
    });
    var malhaSetas = new T.Mesh(setaGeo, matSeta);
    malhaSetas.frustumCulled = false; malhaSetas.renderOrder = 5;
    scene.add(malhaSetas);

    /* Cometa: um rastro de pontos que percorre a ligação do quadro, da origem ao destino */
    var NC = 22, cPos = new Float32Array(NC * 3), cK = new Float32Array(NC);
    for (var ck = 0; ck < NC; ck++) { cK[ck] = ck / (NC - 1); cPos[ck * 3 + 1] = 1e5; }
    var cGeo = new T.BufferGeometry();
    var cAttr = new T.BufferAttribute(cPos, 3); cAttr.setUsage(T.DynamicDrawUsage);
    cGeo.setAttribute('position', cAttr);
    cGeo.setAttribute('aK', new T.BufferAttribute(cK, 1));
    var cMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uCor: { value: new T.Color(1, 1, 1) }, uAlfa: { value: 0 }, uEscala: uEscalaPt },
      vertexShader: [
        'attribute float aK; uniform float uEscala; varying float vK;',
        'void main(){ vK = aK; vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  gl_PointSize = clamp(mix(0.62, 0.14, aK) * uEscala / max(-mv.z, 0.1), 2.0, 48.0);',
        '  gl_Position = projectionMatrix * mv; }'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uCor; uniform float uAlfa; varying float vK;',
        'void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d);',
        '  vec3 c = mix(vec3(1.0), uCor, 0.5 + 0.5 * vK);',
        '  gl_FragColor = vec4(c * a * a * (1.0 - vK * 0.88) * uAlfa * 1.7, 1.0); }'
      ].join('\n')
    });
    var cometa = new T.Points(cGeo, cMat);
    cometa.frustumCulled = false; cometa.renderOrder = 7; cometa.visible = false;
    scene.add(cometa);
    var com = null, vCom = new T.Vector3();
    function cometaOff() { com = null; cometa.visible = false; }
    function cometaOn(lig, dur) {
      var ei = idxLig[lig[0] + '>' + lig[1]];
      if (ei == null || reduz) { cometaOff(); return; }
      com = { c: curvas[ei], t: -0.25, dur: Math.max(1.4, dur) }; /* depois da primeira volta, segue em laço */
      cMat.uniforms.uCor.value.copy(cor(G.REL[G.arestas[ei].rel].cor));
      cMat.uniforms.uAlfa.value = 0;
      cometa.visible = true;
    }
    function moverCometa(dt) {
      com.t += dt;
      var p = Math.max(0, Math.min(1, com.t / com.dur)); p = p * p * (3 - 2 * p);
      for (var i = 0; i < NC; i++) {
        var u = p - i * 0.012;
        if (u < 0 || com.t < 0) { cPos[i * 3] = 0; cPos[i * 3 + 1] = 1e5; cPos[i * 3 + 2] = 0; continue; }
        com.c.getPointAt(u, vCom);
        cPos[i * 3] = vCom.x; cPos[i * 3 + 1] = vCom.y; cPos[i * 3 + 2] = vCom.z;
      }
      cAttr.needsUpdate = true;
      var sobra = com.t - com.dur;
      cMat.uniforms.uAlfa.value = com.t < 0 ? 0 : (sobra > 0 ? Math.max(0, 1 - sobra / 0.6) : Math.min(1, 0.2 + com.t / 0.3));
      if (sobra > 0.6) {
        /* enquanto o quadro está na tela, o ponto de luz refaz o caminho */
        if (toc && toc.tocando && toc.prog === 'motion' && !reduz) { com.t = -G.MOVIMENTO.luz.pausa; com.dur = G.MOVIMENTO.luz.volta; cMat.uniforms.uAlfa.value = 0; }
        else cometaOff();
      }
    }

    /* Estados visuais de nós e ligações */
    function estados() {
      var grupoNos = null;
      if (foco && foco.grupo) {
        grupoNos = {};
        G.nos.forEach(function (n) { if (noDoGrupo(n, foco.grupo)) grupoNos[n.id] = true; });
      } else if (foco && foco.conj) grupoNos = foco.conj;
      ultimoSinal = performance.now();
      listaNos.forEach(function (o) {
        var id = o.n.id, q = 0, a = 0;
        if (foco && foco.no) {
          if (id === foco.no) q = 1; else if (viz[foco.no][id]) q = 0.22; else a = 1;
        } else if (grupoNos) {
          if (grupoNos[id]) q = 0.3;
          else {
            var liga = false;
            for (var k in viz[id]) { if (grupoNos[k]) { liga = true; break; } }
            if (!liga) a = 1;
          }
        }
        if (sobre === id) { q = Math.max(q, 0.55); a = 0; }
        else if (sobre && !foco && viz[sobre][id]) q = Math.max(q, 0.15);
        o.altQuente = q; o.altApaga = a;
      });
      var arr = attrEstado.array, arrS = attrEstSeta.array;
      G.arestas.forEach(function (e, ei) {
        var st;
        if (!famLigada[G.REL[e.rel].fam]) st = -1;
        else if (foco && foco.no) st = (e.a === foco.no || e.b === foco.no) ? 2 : 0;
        else if (grupoNos) st = (grupoNos[e.a] || grupoNos[e.b]) ? 1 : 0;
        else if (sobre) st = (e.a === sobre || e.b === sobre) ? 2 : 1;
        else st = 1;
        if (sobre && foco && st === 0 && (e.a === sobre || e.b === sobre)) st = 1;
        var v0 = ei * vertsPorAresta;
        if (arr[v0] !== st) arr.fill(st, v0, v0 + vertsPorAresta);
        if (arrS[ei * VS_SETA] !== st) arrS.fill(st, ei * VS_SETA, (ei + 1) * VS_SETA);
      });
      attrEstado.needsUpdate = true; attrEstSeta.needsUpdate = true;
    }

    /* Rótulos projetados */
    var cxRot = $('#rotulos'), rotulos = [];
    G.nos.forEach(function (n) {
      var e = el('div', 'rot' + (NIVEL[n.g] === 0 ? ' motor' : '') + (n.aberto ? ' aberto' : ''));
      e.style.setProperty('--cor', 'var(' + G.GRUPOS[n.g].cor + ')');
      var b = el('b', '', n.curto); e.appendChild(b);
      cxRot.appendChild(e);
      rotulos.push({ el: e, b: b, id: n.id, n: n, tipo: 'no', p: new T.Vector3(n.x, n.y * YS + RAIO[n.g] + 0.28, n.z), nivel: n.g === 'dec' ? 0 : NIVEL[n.g], on: false, forte: false, w: 60, h: 14, cheio: false, s: null, sobe: 0 });
    });
    G.CAMADAS.forEach(function (c) {
      var e = el('div', 'rot camada');
      e.style.setProperty('--cor', 'var(' + c.cor + ')');
      e.appendChild(document.createTextNode(c.nome));
      e.appendChild(el('small', '', c.nota));
      cxRot.appendChild(e);
      rotulos.push({ el: e, tipo: 'camada', p: new T.Vector3(RET.cx - RET.hw + 0.4, c.y * YS - 0.95, RET.cz + RET.hd + 0.9), nivel: -1, on: false, forte: false, w: 150, h: 28, ancora: 'esq' });
    });
    [['Planejamento', -15, 'M'], ['Fase preparatória', -8, 'M'], ['Depois do protocolo', 12, 'M'], ['Trâmite na Secretaria de Saúde', 3.6, 'O'], ['Fase externa e contrato', 13.1, 'O']].forEach(function (a) {
      var e = el('div', 'rot eixo', a[0]);
      cxRot.appendChild(e);
      rotulos.push({ el: e, tipo: 'eixo', p: new T.Vector3(a[1], G.Y[a[2]] * YS - 0.95, RET.cz + RET.hd - 0.7), nivel: -1, on: false, forte: false, w: 150, h: 12 });
    });
    function medirRotulos() { rotulos.forEach(function (r) { r.w = r.el.offsetWidth || r.w; r.h = r.el.offsetHeight || r.h; }); }
    /* texto do rótulo de um item: nome curto ou inteiro e, com trilha escolhida, o prazo da etapa */
    function textoRot(r) {
      /* no motion a legenda já diz o nome inteiro; o rótulo fica curto para não cobrir os vizinhos */
      r.b.textContent = (r.forte && !(toc && toc.prog === 'motion')) ? r.n.rot : r.n.curto;
      var pz = (trilha && r.n.prazos) ? r.n.prazos[trilha] : '';
      if (pz) { if (!r.s) { r.s = el('small'); r.el.appendChild(r.s); } r.s.textContent = pz; }
      else if (r.s) { r.el.removeChild(r.s); r.s = null; }
      r.el.classList.toggle('comprazo', !!pz);
      r.w = r.el.offsetWidth || r.w; r.h = r.el.offsetHeight || r.h;
    }
    function rotulosTrilha() {
      var k = 0;
      rotulos.forEach(function (r) {
        if (r.tipo !== 'no' || !r.n.prazos) return;
        textoRot(r);
        r.sobe = (trilha && k % 2 === 1) ? 40 : 0; k++;
      });
    }
    medirRotulos();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirRotulos);

    var vProj = new T.Vector3(), tela = { w: 1, h: 1 }, caixas = [], ocupadas = [];
    function medirInterface() {
      ocupadas = [];
      var base = app.getBoundingClientRect();
      ['#topo', '#painel', '#ficha', '#vistas', '#toc'].forEach(function (s) {
        var e = $(s); if (!e || e.hidden) return;
        var b = e.getBoundingClientRect(); if (!b.width) return;
        ocupadas.push([b.left - base.left, b.top - base.top, b.right - base.left, b.bottom - base.top]);
      });
    }
    function atualizarRotulos() {
      var W = tela.w, H = tela.h, est = estreito(), alc = est ? 0.72 : 1;
      var i, r;
      for (i = 0; i < rotulos.length; i++) {
        r = rotulos[i];
        vProj.copy(r.p).project(camera);
        r.vis = vProj.z < 1 && vProj.z > -1 && vProj.x > -1.05 && vProj.x < 1.05 && vProj.y > -1.05 && vProj.y < 1.05;
        r.x = (vProj.x * 0.5 + 0.5) * W; r.y = (-vProj.y * 0.5 + 0.5) * H;
        r.d = camera.position.distanceTo(r.p);
        var pr, quer = false, forte = false;
        if (r.tipo !== 'no') { quer = !est || r.tipo === 'camada'; pr = r.tipo === 'camada' ? 3 : 6; }
        else if (foco && foco.no) {
          if (r.id === foco.no) { quer = true; forte = true; pr = 0; }
          else if (viz[foco.no][r.id]) { quer = true; pr = 2; }
          else if (r.id === sobre) { quer = true; pr = 1; }
        } else {
          if (r.id === sobre) { quer = true; forte = true; pr = 0; }
          else if (foco && foco.conj) { quer = !!foco.conj[r.id]; pr = 2; }
          else if (foco && foco.grupo) { quer = noDoGrupo(r.n, foco.grupo); pr = 2; }
          else if (trilha && r.n.prazos) { quer = true; pr = 2; }
          else if (r.nivel === 0) { quer = true; pr = 4; }
          else if (r.nivel === 1) { quer = r.d < 58 * alc; pr = 5; }
          else { quer = r.d < 34 * alc; pr = 7; }
        }
        r.quer = quer && r.vis; r.pr = pr; r.querForte = forte;
      }
      var ordem = rotulos.slice().sort(function (a, b) { return a.pr - b.pr || a.d - b.d; });
      caixas.length = 0;
      for (i = 0; i < ocupadas.length; i++) caixas.push(ocupadas[i]);
      for (i = 0; i < ordem.length; i++) {
        r = ordem[i];
        var mostra = r.quer;
        if (mostra) {
          var ry = r.y - (r.sobe || 0);
          var x0 = r.ancora === 'esq' ? r.x : (r.ancora === 'dir' ? r.x - r.w : r.x - r.w / 2), y0 = ry - r.h, x1 = x0 + r.w, y1 = ry;
          for (var c = 0; c < caixas.length; c++) {
            var k = caixas[c];
            if (x0 < k[2] + 4 && x1 > k[0] - 4 && y0 < k[3] + 2 && y1 > k[1] - 2) { mostra = false; break; }
          }
          if (mostra) caixas.push([x0, y0, x1, y1]);
        }
        if (mostra) {
          r.el.style.transform = 'translate3d(' + r.x.toFixed(1) + 'px,' + (r.y - (r.sobe || 0)).toFixed(1) + 'px,0) translate(' + (r.ancora === 'esq' ? '0' : (r.ancora === 'dir' ? '-100%' : '-50%')) + ',-100%)';
        }
        if (mostra !== r.on) { r.on = mostra; r.el.classList.toggle('v', mostra); }
        if (r.querForte !== r.forte) {
          r.forte = r.querForte; r.el.classList.toggle('forte', r.forte);
          if (r.tipo === 'no') textoRot(r);
        }
      }
    }

    /* Câmera em órbita, com amortecimento */
    var cam = { alvo: new T.Vector3(-1.5, -2.6, -0.5), r: 105, teta: -0.95, fi: 0.95 };
    var meta = { alvo: new T.Vector3(-1.5, -2.6, -0.5), r: 58, teta: -0.36, fi: 1.2 };
    var auto = !reduz, autoBase = meta.teta, autoT = 0, ultimaAcao = 0, ultimoSinal = 0;
    var voo = null, trav = null, dirTrav = 1, pv = { a: new T.Vector3(), r: 0, t: 0, f: 0 };
    function ajusteTela(r) {
      var asp = tela.w / Math.max(tela.h, 1);
      return asp < 1.35 ? r * Math.min(2.1, 1 + (1.35 - asp) * 0.95) : r;
    }
    function vista(nome) {
      var v = VISTAS[nome]; if (!v) return;
      meta.alvo.set(v.alvo[0], v.alvo[1], v.alvo[2]);
      meta.r = ajusteTela(v.r);
      meta.teta = v.teta; meta.fi = v.fi;
      if (nome === 'geral' && tela.w / tela.h < 0.9) { meta.teta = -1.0; meta.fi = 1.12; meta.r = 70; meta.alvo.set(0.5, -1.5, -0.5); }
      auto = false; ultimaAcao = performance.now(); voo = null; trav = null;
      if (nome === 'geral' && !reduz) { auto = true; autoBase = meta.teta; autoT = 0; }
    }
    function voarPara(id) {
      var p = P[id];
      var r = Math.min(Math.max(meta.r, 12), 30);
      if (meta.r > 30) r = estreito() ? 27 : 24;
      meta.alvo.copy(p);
      if (estreito()) meta.alvo.y -= r * 0.17;
      meta.r = r;
      auto = false; ultimaAcao = performance.now(); voo = null; trav = null;
    }
    /* Câmera de um quadro do motion. O quadro diz o assunto (os itens que têm de aparecer), o ângulo
       (t, f), a folga (zoom) e a distância mínima (dmin). Daqui sai a posição: a câmera mais próxima,
       naquele ângulo, em que o assunto inteiro cabe na área livre da tela, entre o título e a legenda.
       A conta é exata e não depende de tentativa: cada borda da área livre vira um plano, e a câmera
       recua até o assunto ficar atrás dos quatro. Serve a qualquer formato de tela. */
    var idsTodos = G.nos.map(function (n) { return n.id; });
    var vD = new T.Vector3(), vR = new T.Vector3(), vU = new T.Vector3(), vF = new T.Vector3();
    function areaLivre() {
      var est = estreito(), base = app.getBoundingClientRect();
      var cima = est ? $('#topo').getBoundingClientRect().bottom - base.top + 40 : 112;
      var baixo = (tocEl.hidden ? tela.h : tocEl.getBoundingClientRect().top - base.top) - 26;
      var lado = est ? 44 : 96;
      return [lado, cima, tela.w - lado, Math.max(cima + 140, baixo)];
    }
    function enquadrar(ids, t, f, zoom, dmin) {
      var al = areaLivre(), W = tela.w, H = Math.max(tela.h, 1);
      var tv = Math.tan(camera.fov * Math.PI / 360), th = tv * W / H;
      var cx = (al[0] + al[2]) / W - 1, cy = 1 - (al[1] + al[3]) / H;
      var hx = (al[2] - al[0]) / W * zoom, hy = (al[3] - al[1]) / H * zoom;
      var X0 = (cx - hx) * th, X1 = (cx + hx) * th, Y0 = (cy - hy) * tv, Y1 = (cy + hy) * tv;
      var sf = Math.sin(f);
      vF.set(-sf * Math.sin(t), -Math.cos(f), -sf * Math.cos(t));          /* para onde a câmera olha */
      vR.set(0, 1, 0); vR.crossVectors(vF, vR).normalize();                /* direita da tela */
      vU.crossVectors(vR, vF);                                             /* cima da tela */
      var Ax = -1e9, Bx = 1e9, Ay = -1e9, By = 1e9, zmin = 1e9, zs = 0, y0 = 1e9, y1 = -1e9;
      for (var i = 0; i < ids.length; i++) {
        var p = P[ids[i]], x = p.dot(vR), y = p.dot(vU), z = p.dot(vF);
        Ax = Math.max(Ax, x - X1 * z); Bx = Math.min(Bx, x - X0 * z);
        Ay = Math.max(Ay, y - Y1 * z); By = Math.min(By, y - Y0 * z);
        zmin = Math.min(zmin, z); zs += z; y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
      }
      var Cz = Math.min((Bx - Ax) / (X1 - X0), (By - Ay) / (Y1 - Y0), zmin - dmin);
      var Cx = (Ax + X1 * Cz + Bx + X0 * Cz) / 2, Cy = (Ay + Y1 * Cz + By + Y0 * Cz) / 2;
      var r = Math.max(dmin, zs / ids.length - Cz);
      var pos = new T.Vector3().addScaledVector(vR, Cx).addScaledVector(vU, Cy).addScaledVector(vF, Cz);
      /* assunto numa só camada: a câmera fica abaixo da camada de cima, para não olhar através dela */
      var teto = false;
      if (y1 - y0 < 3) G.CAMADAS.forEach(function (c) { var yc = c.y * YS; if (yc > y1 + 0.5 && yc < y1 + 9 && pos.y > yc - 1.7) teto = true; });
      return { a: pos.clone().addScaledVector(vF, r), r: r, t: t, f: f, teto: teto };
    }
    /* dT desloca o giro do roteiro; fFixo dispensa a regra da camada de cima */
    function camDoQuadro(q, dT, fFixo) {
      var c = q.cam, ids = q.enq || idsTodos, f = fFixo || c.f, d = null;
      for (var k = 0; k < 10; k++) {
        d = enquadrar(ids, c.t + (dT || 0), f, c.zoom || 0.6, c.dmin || 12);
        if (fFixo || !d.teto || c.livre || f >= 1.46) break;
        f = Math.min(1.46, f + 0.04);
      }
      return d;
    }
    /* Viagem: a câmera não para durante o quadro. Ela vai da pose A (um pouco antes do giro do roteiro
       e mais longe) à pose B (um pouco depois e na distância do enquadramento), no tempo do quadro. As
       duas poses são enquadradas pelo mesmo cálculo, e a pose A só recua a partir dele, então o assunto
       cabe na área livre do começo ao fim. */
    function poseViagem(u) {
      var A = trav.A, B = trav.B;
      pv.a.lerpVectors(A.a, B.a, u); pv.r = A.r + (B.r - A.r) * u; pv.t = A.t + (B.t - A.t) * u; pv.f = A.f + (B.f - A.f) * u;
      return pv;
    }
    function uViagem() { return (toc && trav && trav.dur > 0) ? Math.max(0, Math.min(1, toc.t / trav.dur)) : 0; }
    function filme(q, o) {
      var d = camDoQuadro(q);
      auto = false; ultimaAcao = performance.now();
      if (o.corte) {
        voo = null; trav = null; cometaOff();
        meta.alvo.copy(d.a); meta.r = d.r; meta.teta = d.t; meta.fi = d.f;
        cam.alvo.copy(d.a); cam.r = d.r; cam.teta = d.t; cam.fi = d.f;
        return;
      }
      cam.teta -= Math.round((cam.teta - d.t) / (2 * Math.PI)) * 2 * Math.PI; /* giro pelo caminho mais curto */
      var VG = G.MOVIMENTO.viagem, dq = q.dur || 6;
      var gv = Math.min(VG.giroMax, VG.giroPorSeg * dq), ap = Math.min(VG.aproxMax, VG.aproxPorSeg * dq);
      /* a viagem segue o sentido em que a câmera já vinha girando; ao retomar o mesmo quadro, mantém */
      if (!(trav && trav.q === q) && Math.abs(d.t - cam.teta) > 0.02) dirTrav = d.t > cam.teta ? 1 : -1;
      var B = camDoQuadro(q, dirTrav * gv / 2), A = camDoQuadro(q, -dirTrav * gv / 2, B.f);
      A.r = Math.max(A.r, B.r) * (1 + ap);
      trav = { q: q, A: A, B: B, dur: dq };
      d = poseViagem(uViagem());
      meta.alvo.copy(d.a); meta.r = d.r; meta.teta = d.t; meta.fi = d.f;
      var dist = cam.alvo.distanceTo(d.a), giro = Math.abs(cam.teta - d.t) + Math.abs(cam.fi - d.f);
      var V = G.MOVIMENTO.voo;
      var dur = o.curto ? V.curto : Math.max(V.min, Math.min(V.max, V.base + dist * V.porDistancia + giro * V.porGiro + Math.abs(cam.r - d.r) * V.porZoom));
      var perto = Math.max(cam.r, d.r) < 30;
      voo = { a0: cam.alvo.clone(), r0: cam.r, t0: cam.teta, f0: cam.fi, a1: d.a.clone(), r1: d.r, t1: d.t, f1: d.f, t: 0, dur: dur, arco: o.curto ? 0 : Math.min(V.arcoMax, dist * (perto ? 0.2 : 0.06)) };
      if (q.lig) cometaOn(q.lig, o.curto ? G.MOVIMENTO.luz.volta : dur); else cometaOff();
    }
    function filmeFim() { voo = null; trav = null; cometaOff(); meta.alvo.copy(cam.alvo); meta.r = cam.r; meta.teta = cam.teta; meta.fi = cam.fi; ultimaAcao = performance.now(); }
    function tocou() {
      auto = false; ultimaAcao = performance.now();
      if (voo) { voo = null; meta.alvo.copy(cam.alvo); meta.r = cam.r; meta.teta = cam.teta; meta.fi = cam.fi; }
      if (toc && toc.tocando) pausar('toque');
      $('#dica').classList.add('some');
    }
    var vDir = new T.Vector3(), vLado = new T.Vector3(), vCima = new T.Vector3();
    function mover(dx, dy) {
      var k = meta.r * 2 * Math.tan(camera.fov * Math.PI / 360) / Math.max(tela.h, 1);
      camera.getWorldDirection(vDir);
      vLado.crossVectors(vDir, camera.up).normalize();
      vCima.crossVectors(vLado, vDir).normalize();
      meta.alvo.addScaledVector(vLado, -dx * k).addScaledVector(vCima, dy * k);
      meta.alvo.x = Math.max(-24, Math.min(24, meta.alvo.x));
      meta.alvo.y = Math.max(-14, Math.min(14, meta.alvo.y));
      meta.alvo.z = Math.max(-14, Math.min(14, meta.alvo.z));
    }
    function girar(dx, dy) {
      meta.teta -= dx * 0.0052;
      meta.fi = Math.max(0.18, Math.min(2.75, meta.fi - dy * 0.0052));
    }
    function aproximar(f) { meta.r = Math.max(5, Math.min(120, meta.r * f)); }

    /* Escolha do nó sob o ponteiro, no espaço da tela */
    function apontar(px, py) {
      var melhor = null, nota = 1e9;
      var fpx = tela.h / (2 * Math.tan(camera.fov * Math.PI / 360));
      for (var i = 0; i < listaNos.length; i++) {
        var o = listaNos[i];
        vProj.copy(o.m.position).project(camera);
        if (vProj.z > 1 || vProj.z < -1) continue;
        var x = (vProj.x * 0.5 + 0.5) * tela.w, y = (-vProj.y * 0.5 + 0.5) * tela.h;
        var d = camera.position.distanceTo(o.m.position);
        var rpx = Math.max(RAIO[o.n.g] * fpx / d * 1.25, 16);
        var dist = Math.hypot(x - px, y - py);
        if (dist > rpx) continue;
        var s = dist / rpx + d * 0.004;
        if (s < nota) { nota = s; melhor = o.n.id; }
      }
      return melhor;
    }

    var pont = {}, nPont = 0, inicio = null, pinca = 0, meio = null;
    function posLocal(ev) { var b = canvas.getBoundingClientRect(); return { x: ev.clientX - b.left, y: ev.clientY - b.top }; }
    canvas.addEventListener('pointerdown', function (ev) {
      try { canvas.setPointerCapture(ev.pointerId); } catch (x) { /* sem captura */ }
      var p = posLocal(ev);
      pont[ev.pointerId] = p; nPont = Object.keys(pont).length;
      inicio = { x: p.x, y: p.y, t: performance.now(), moveu: false, botao: ev.button, shift: ev.shiftKey };
      pinca = 0; meio = null;
      canvas.classList.add('arrasta');
      tocou();
    });
    canvas.addEventListener('pointermove', function (ev) {
      var p = posLocal(ev), ant = pont[ev.pointerId];
      if (!ant) {
        if (ev.pointerType === 'mouse') {
          var id = apontar(p.x, p.y);
          if (id !== sobre) { sobre = id; canvas.classList.toggle('sobre', !!id); estados(); }
        }
        return;
      }
      var dx = p.x - ant.x, dy = p.y - ant.y;
      pont[ev.pointerId] = p;
      if (inicio && Math.hypot(p.x - inicio.x, p.y - inicio.y) > 6) inicio.moveu = true;
      var ids = Object.keys(pont);
      if (ids.length === 1) {
        if (!inicio || !inicio.moveu) return;
        if (inicio.botao === 2 || inicio.botao === 1 || inicio.shift) mover(dx, dy); else girar(dx, dy);
      } else if (ids.length >= 2) {
        var a = pont[ids[0]], b = pont[ids[1]];
        var dist = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        if (pinca > 0) aproximar(pinca / Math.max(dist, 1));
        if (meio) mover(mx - meio.x, my - meio.y);
        pinca = dist; meio = { x: mx, y: my };
        if (inicio) inicio.moveu = true;
      }
      tocou();
    });
    function soltar(ev) {
      var p = pont[ev.pointerId];
      delete pont[ev.pointerId]; nPont = Object.keys(pont).length;
      pinca = 0; meio = null;
      if (nPont === 0) canvas.classList.remove('arrasta');
      if (ev.type === 'pointerup' && p && inicio && !inicio.moveu && performance.now() - inicio.t < 600 && nPont === 0) {
        var id = apontar(p.x, p.y);
        if (toc && toc.prog === 'motion') { if (id) selecionar(id); }
        else { pararPasseio(); if (id) selecionar(id); else if (foco) limpar(); }
      }
    }
    canvas.addEventListener('pointerup', soltar);
    canvas.addEventListener('pointercancel', soltar);
    canvas.addEventListener('pointerleave', function () { if (sobre) { sobre = null; canvas.classList.remove('sobre'); estados(); } });
    canvas.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    canvas.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var dl = ev.deltaMode === 1 ? ev.deltaY * 32 : ev.deltaY;
      aproximar(Math.exp(Math.max(-240, Math.min(240, dl)) * 0.0013));
      tocou();
    }, { passive: false });
    canvas.addEventListener('keydown', function (ev) {
      var k = ev.key, ok = true;
      if (k === 'ArrowLeft') girar(40, 0); else if (k === 'ArrowRight') girar(-40, 0);
      else if (k === 'ArrowUp') girar(0, 30); else if (k === 'ArrowDown') girar(0, -30);
      else if (k === '+' || k === '=') aproximar(0.88); else if (k === '-' || k === '_') aproximar(1.14);
      else ok = false;
      if (ok) { ev.preventDefault(); tocou(); }
    });

    /* Pós-processamento: bloom em três níveis, aberração cromática, ACES, vinheta e grão */
    var camTela = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    var cenaTela = new T.Scene();
    var quad = new T.Mesh(new T.PlaneGeometry(2, 2), null);
    quad.frustumCulled = false; cenaTela.add(quad);
    var VS_TELA = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
    function matTela(uniforms, fs) { return new T.ShaderMaterial({ uniforms: uniforms, vertexShader: VS_TELA, fragmentShader: fs, depthTest: false, depthWrite: false }); }
    var mClaro = matTela({ tCena: { value: null }, uLimiar: { value: 0.72 }, uJoelho: { value: 0.55 } },
      'uniform sampler2D tCena; uniform float uLimiar; uniform float uJoelho; varying vec2 vUv; void main(){ vec3 c = texture2D(tCena, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(min(c, vec3(12.0)) * smoothstep(uLimiar, uLimiar + uJoelho, l), 1.0); }');
    var mBorra = matTela({ tEnt: { value: null }, uDir: { value: new T.Vector2() } }, [
      'uniform sampler2D tEnt; uniform vec2 uDir; varying vec2 vUv;',
      'void main(){',
      '  vec3 c = texture2D(tEnt, vUv).rgb * 0.227027;',
      '  c += (texture2D(tEnt, vUv + uDir * 1.3846).rgb + texture2D(tEnt, vUv - uDir * 1.3846).rgb) * 0.316216;',
      '  c += (texture2D(tEnt, vUv + uDir * 3.2308).rgb + texture2D(tEnt, vUv - uDir * 3.2308).rgb) * 0.070270;',
      '  gl_FragColor = vec4(c, 1.0);',
      '}'
    ].join('\n'));
    var mFinal = matTela({
      tCena: { value: null }, tB1: { value: null }, tB2: { value: null }, tB3: { value: null },
      uBloom: { value: 0.8 }, uExp: { value: 1.08 }, uAC: { value: 0.0045 }, uTempo: uTempo, uRes: { value: new T.Vector2(1, 1) }
    }, [
      'uniform sampler2D tCena; uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tB3;',
      'uniform float uBloom; uniform float uExp; uniform float uAC; uniform float uTempo; uniform vec2 uRes; varying vec2 vUv;',
      'vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }',
      'float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
      'void main(){',
      '  vec2 c = vUv - 0.5; float r2 = dot(c, c);',
      '  vec2 des = c * r2 * uAC;',
      '  vec3 col = vec3(texture2D(tCena, vUv + des).r, texture2D(tCena, vUv).g, texture2D(tCena, vUv - des).b);',
      '  vec3 bl = texture2D(tB1, vUv).rgb * 0.5 + texture2D(tB2, vUv).rgb * 0.75 + texture2D(tB3, vUv).rgb * 0.95;',
      '  col += bl * uBloom;',
      '  col = aces(col * uExp);',
      '  col *= mix(0.5, 1.0, smoothstep(0.95, 0.3, length(c * vec2(1.05, 1.15))));',
      '  col = mix(col * 12.92, 1.055 * pow(col, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, col));',
      '  col += (h21(vUv * uRes + fract(uTempo) * 61.7) - 0.5) * 0.022;',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n'));
    function alvoRT(amostras) {
      var o = { type: tipoRT, depthBuffer: !!amostras, minFilter: T.LinearFilter, magFilter: T.LinearFilter };
      if (amostras && gl2) o.samples = amostras;
      return new T.WebGLRenderTarget(4, 4, o);
    }
    var rtCena = alvoRT(4), rtA = [alvoRT(0), alvoRT(0), alvoRT(0)], rtB = [alvoRT(0), alvoRT(0), alvoRT(0)];
    function passe(mat, destino) { quad.material = mat; renderer.setRenderTarget(destino); renderer.render(cenaTela, camTela); }

    var razao = 1;
    function redimensionar() {
      var w = Math.max(app.clientWidth, 2), h = Math.max(app.clientHeight, 2);
      tela.w = w; tela.h = h;
      renderer.setPixelRatio(razao);
      renderer.setSize(w, h, false);
      var W = Math.round(w * razao), H = Math.round(h * razao);
      rtCena.setSize(W, H);
      for (var i = 0; i < 3; i++) {
        var d = 2 << i;
        rtA[i].setSize(Math.max(2, W / d | 0), Math.max(2, H / d | 0));
        rtB[i].setSize(Math.max(2, W / d | 0), Math.max(2, H / d | 0));
      }
      mFinal.uniforms.uRes.value.set(W, H);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      uPix.value = Math.tan(camera.fov * Math.PI / 360) / (h / 2);
      uEscalaPt.value = H / (2 * Math.tan(camera.fov * Math.PI / 360));
      medirInterface(); sujo = true;
    }
    function razaoIdeal() { return Math.min(window.devicePixelRatio || 1, 1.5); }
    razao = razaoIdeal();
    redimensionar();
    if (window.ResizeObserver) new ResizeObserver(function () {
      redimensionar();
      /* a tela mudou de formato no meio do motion: o quadro atual é enquadrado de novo */
      if (toc && toc.prog === 'motion' && toc.tocando) filme(toc.q[toc.i], { corte: reduz, curto: true });
    }).observe(app);
    else window.addEventListener('resize', redimensionar);

    /* Vista inicial */
    vista('geral');
    if (reduz) { cam.alvo.copy(meta.alvo); cam.r = meta.r; cam.teta = meta.teta; cam.fi = meta.fi; }
    estados();

    /* Economia de energia.
       Ativo: alguém mexeu há pouco, o tocador está andando ou a câmera voa. Desenha a cada quadro da tela,
       até cerca de 90 por segundo. Ocioso: depois de LIM.ocio sem ação, desenha a cerca de 30 por segundo.
       Repouso: depois de LIM.repouso sem ação, para de desenhar até alguém mexer. Aba oculta: o navegador
       já não chama este laço. */
    var LIM = { ocio: G.MOVIMENTO.energia.ocioMs, repouso: G.MOVIMENTO.energia.repousoMs }, folgaOcio = 1000 / G.MOVIMENTO.energia.quadrosOcioso - 3;
    var ultimo = performance.now(), somaDt = 0, nDt = 0, quadros = 0;
    var ultimoRender = 0, ativoAntes = false, repouso = false, sujo = true, teto = 9, tAlta = -1e9, nBom = 0, modo = 'ativo';
    function sinal() { ultimoSinal = performance.now(); if (repouso) { repouso = false; $('#repouso').hidden = true; } }
    ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'focusin'].forEach(function (t) {
      window.addEventListener(t, sinal, { passive: true, capture: true });
    });
    function quadro(agora) {
      if (morta) return;
      requestAnimationFrame(quadro);
      if (perdida) { ultimo = agora; return; }
      var parado = agora - Math.max(ultimaAcao, ultimoSinal);
      var ativo = !!(toc && toc.tocando) || !!voo || !!com || nPont > 0 || parado < LIM.ocio;
      if (!ativo && !sujo) {
        if (parado > LIM.repouso) {
          if (!repouso) { repouso = true; $('#repouso').hidden = false; }
          modo = 'repouso'; ultimo = agora; ativoAntes = false; return;
        }
        if (agora - ultimoRender < folgaOcio) return;
      } else if (agora - ultimoRender < 10.5) return;
      modo = ativo ? 'ativo' : 'ocioso';
      /* dt amortece a cena e tem teto baixo; dtR é o tempo de relógio, para o tocador e o voo não
         ficarem lentos em aparelho que desenha devagar */
      var dtR = Math.min(0.5, Math.max(0.001, (agora - ultimo) / 1000)), dt = Math.min(0.06, dtR);
      ultimo = agora; quadros++;
      if (!reduz) uTempo.value += dt;

      /* qualidade adaptativa, medida só entre dois quadros ativos seguidos: se o quadro passa de 30 ms,
         baixa a resolução interna; se sobra folga por um tempo, tenta subir de volta, uma vez */
      if (ativo && ativoAntes) { somaDt += (agora - ultimoRender) / 1000; nDt++; }
      ativoAntes = ativo; ultimoRender = agora; sujo = false;
      if (nDt >= 50) {
        var med = somaDt / nDt; somaDt = 0; nDt = 0;
        if (quadros > 60 && med > 0.03 && razao > 0.75) {
          razao = Math.max(0.75, razao - 0.25); nBom = 0;
          if (agora - tAlta < 8000) teto = razao;
          redimensionar();
        } else if (med < 0.02 && razao < Math.min(razaoIdeal(), teto)) {
          if (++nBom >= 4) { nBom = 0; razao = Math.min(razaoIdeal(), teto, razao + 0.25); tAlta = agora; redimensionar(); }
        } else nBom = 0;
      }

      var velF = toc ? toc.vel : 1;
      if (toc && cena) tique(dtR);
      if (auto) { autoT += dt; meta.teta = autoBase + Math.sin(autoT * 0.16) * 0.2; }
      else if (!reduz && !foco && !toc && agora - ultimaAcao > 30000 && nPont === 0) { auto = true; autoBase = meta.teta; autoT = 0; }

      /* com o motion tocando, o destino da câmera é a pose da viagem neste instante do quadro. A meta
         e o destino do voo acompanham essa pose: quem pausa vê a câmera parar onde ela ia chegar */
      var viaja = !!(trav && toc && toc.tocando && toc.prog === 'motion' && !reduz);
      if (viaja) {
        poseViagem(uViagem());
        meta.alvo.copy(pv.a); meta.r = pv.r; meta.teta = pv.t; meta.fi = pv.f;
        if (voo) { voo.a1.copy(pv.a); voo.r1 = pv.r; voo.t1 = pv.t; voo.f1 = pv.f; }
      }
      if (voo) {
        /* voo dirigido: curva suave de aceleração e freio, com um leve recuo no meio do caminho. O voo
           chega numa pose que já está andando, então a câmera não para quando ele acaba */
        voo.t += dtR * velF;
        var uv = Math.min(1, voo.t / voo.dur), ev = uv * uv * uv * (uv * (6 * uv - 15) + 10);
        cam.alvo.lerpVectors(voo.a0, voo.a1, ev);
        cam.r = voo.r0 + (voo.r1 - voo.r0) * ev + voo.arco * Math.sin(Math.PI * ev);
        cam.teta = voo.t0 + (voo.t1 - voo.t0) * ev; cam.fi = voo.f0 + (voo.f1 - voo.f0) * ev;
        if (uv >= 1) voo = null;
      } else if (viaja) {
        cam.alvo.copy(pv.a); cam.r = pv.r; cam.teta = pv.t; cam.fi = pv.f;
      } else {
        var k = reduz ? 1 : 1 - Math.exp(-dt * 4.2);
        cam.alvo.lerp(meta.alvo, k);
        cam.r += (meta.r - cam.r) * k; cam.teta += (meta.teta - cam.teta) * k; cam.fi += (meta.fi - cam.fi) * k;
      }
      if (com) moverCometa(dtR * velF);
      var sf = Math.sin(cam.fi);
      camera.position.set(cam.alvo.x + cam.r * sf * Math.sin(cam.teta), cam.alvo.y + cam.r * Math.cos(cam.fi), cam.alvo.z + cam.r * sf * Math.cos(cam.teta));
      camera.lookAt(cam.alvo);
      camera.updateMatrixWorld();
      fundo.position.copy(camera.position);
      uNevoa.value.set(cam.r + 14, cam.r + 70);

      var kn = reduz ? 1 : 1 - Math.exp(-dt * 9);
      for (var i = 0; i < listaNos.length; i++) {
        var o = listaNos[i];
        o.quente += (o.altQuente - o.quente) * kn; o.apaga += (o.altApaga - o.apaga) * kn;
        o.u.uQuente.value = o.quente; o.u.uApaga.value = o.apaga;
        if (o.marca) o.marca.quaternion.copy(camera.quaternion);
        if (!reduz && o.n.g !== 'leg' && o.n.g !== 'peca' && o.n.g !== 'norma') {
          if (o.n.g === 'rot') o.m.rotation.z += dt * 0.9;
          else o.m.rotation.y += dt * o.giro;
          if (o.extras.length) {
            o.extras[0].rotation.y -= dt * o.giro * 0.6;
            if (o.extras[1]) o.extras[1].rotation.z += dt * 0.25;
            if (o.extras[2]) o.extras[2].rotation.y += dt * 0.4;
          }
        }
      }

      renderer.setRenderTarget(rtCena);
      renderer.render(scene, camera);
      mClaro.uniforms.tCena.value = rtCena.texture;
      passe(mClaro, rtA[0]);
      var ent = rtA[0];
      for (var n = 0; n < 3; n++) {
        mBorra.uniforms.tEnt.value = ent.texture;
        mBorra.uniforms.uDir.value.set(1 / ent.width, 0);
        passe(mBorra, rtB[n]);
        mBorra.uniforms.tEnt.value = rtB[n].texture;
        mBorra.uniforms.uDir.value.set(0, 1 / rtB[n].height);
        passe(mBorra, rtA[n]);
        ent = rtA[n];
      }
      mFinal.uniforms.tCena.value = rtCena.texture;
      mFinal.uniforms.tB1.value = rtA[0].texture; mFinal.uniforms.tB2.value = rtA[1].texture; mFinal.uniforms.tB3.value = rtA[2].texture;
      passe(mFinal, null);

      atualizarRotulos();
    }
    requestAnimationFrame(quadro);
    setTimeout(function () { $('#dica').classList.add('some'); }, 14000);

    return { estados: function () { estados(); medirInterface(); sujo = true; }, medir: function () { medirInterface(); sujo = true; }, voarPara: voarPara, vista: vista, filme: filme, filmeFim: filmeFim, limites: LIM,
      /* para conferência: põe a câmera no ponto u (de 0 a 1) da viagem do quadro atual */
      viagemEm: function (u) { if (!trav) return false; voo = null; poseViagem(Math.max(0, Math.min(1, u))); cam.alvo.copy(pv.a); cam.r = pv.r; cam.teta = pv.t; cam.fi = pv.f; meta.alvo.copy(pv.a); meta.r = pv.r; meta.teta = pv.t; meta.fi = pv.f; sujo = true; return true; },
      movimento: function () { if (reduz) { voo = null; trav = null; cometaOff(); auto = false; } sujo = true; ultimoSinal = performance.now(); },
      projetar: function (id) { vProj.copy(P[id]).project(camera); return { x: (vProj.x * 0.5 + 0.5) * tela.w, y: (-vProj.y * 0.5 + 0.5) * tela.h, z: vProj.z }; },
      trilha: rotulosTrilha, info: function () { return { morta: morta, perdida: perdida, razao: razao, quadros: quadros, modo: modo, voo: !!voo, cometa: !!com, viagem: !!(trav && toc && toc.tocando && !reduz), reduz: reduz, tipo: tipoRT === T.HalfFloatType ? 'half' : 'byte', render: renderer.info.render, cam: cam }; } };
  }

  /* ---------- Teste neste aparelho ----------
     Abre o motion, mede por G.TESTE.seg segundos e diz se passou. Os limites estão em G.TESTE.
     Nada sai do aparelho: o resultado aparece no fim da legenda e pode ser copiado. */
  var apRodando = null, apUltimo = null;
  var AP_PAROU = 'O motion parou antes do fim do teste. Toque em "Testar de novo" e não toque na tela até o resultado aparecer.';
  var AP_CTL = ['toc-ant', 'toc-play', 'toc-prox', 'toc-mov', 'toc-vel', 'toc-ficha', 'toc-sai'];
  $('#ap-nota').textContent = 'O teste abre a visão em motion por ' + G.TESTE.seg + ' segundos e mede se ela roda bem neste aparelho. Nada sai do aparelho. Não toque na tela durante o teste.';
  function apDoisDig(n) { return (n < 10 ? '0' : '') + n; }
  function apAmbiente() {
    return { w: window.innerWidth, h: window.innerHeight, dpr: Math.round((window.devicePixelRatio || 1) * 100) / 100,
      toque: (navigator.maxTouchPoints || 0) > 0, menos: pedeMenos };
  }
  function apMostrar(r) {
    var d = new Date(), amb = r.amb;
    r.linhas.push('Aparelho: tela de ' + amb.w + ' por ' + amb.h + ', densidade ' + String(amb.dpr).replace('.', ',') + ', ' + (amb.toque ? 'com toque' : 'sem toque') + ', ' + (amb.menos ? 'com pedido de menos movimento' : 'sem pedido de menos movimento') + '.');
    r.linhas.push('Feito em ' + apDoisDig(d.getDate()) + '/' + apDoisDig(d.getMonth() + 1) + '/' + d.getFullYear() + ', às ' + apDoisDig(d.getHours()) + 'h' + apDoisDig(d.getMinutes()) + ', na ' + G.VERSAO.split(',')[0].toLowerCase() + ' da página. O resultado fica só neste aparelho.');
    r.texto = ['Teste do motion neste aparelho: ' + r.veredito].concat(r.linhas).join('\n');
    apUltimo = r;
    var caixa = $('#ap-res');
    caixa.textContent = '';
    caixa.appendChild(el('p', 'ap-v ' + (r.estado === 'passou' ? 'ok' : 'nao'), r.veredito));
    r.linhas.forEach(function (t) { caixa.appendChild(el('p', '', t)); });
    $('#ap-copia').hidden = false; $('#ap-copia').textContent = 'Copiar o resultado';
    $('#ap-testar').disabled = false; $('#ap-testar').textContent = 'Testar de novo';
    $('#ap-faixa').hidden = true;
    /* o resultado fica no fim da legenda: abre o painel, se ele estiver fechado, e leva o foco até lá */
    aba('leg');
    if (estreito()) { $('#painel').classList.add('aberto'); $('#abre').setAttribute('aria-expanded', 'true'); $('#abre').textContent = 'Fechar'; }
    caixa.scrollIntoView({ block: 'nearest' });
    caixa.focus({ preventScroll: true });
    $('#voz').textContent = 'Teste do motion: ' + r.veredito;
  }
  function apFim(estado, veredito, linhas, medidas) {
    if (apRodando) { clearInterval(apRodando.timer); apRodando = null; }
    sairTocador(true);
    apMostrar({ estado: estado, veredito: veredito, linhas: linhas, medidas: medidas || {}, amb: apAmbiente() });
  }
  function testarAparelho() {
    if (apRodando) return;
    var T = G.TESTE;
    $('#ap-testar').disabled = true; $('#ap-copia').hidden = true; $('#ap-res').textContent = '';
    if (!cena || cena.info().morta) {
      apFim('nao', 'Não passou.', ['Cena: este aparelho não abriu a cena em três dimensões. Por isso o motion não roda aqui.']);
      return;
    }
    abrirTocador('motion');
    var t0 = performance.now(), ant = null, q0 = cena.info().quadros;
    var m = { amostras: 0, andou: 0, iMax: 0, caiu: false, fora: null, nCtl: 0, legenda: null, semMov: reduz };
    var faixa = $('#ap-faixa');
    faixa.hidden = false;
    function pintarFaixa(falta) { faixa.textContent = 'Teste do motion: faltam ' + falta + ' s. Não toque na tela.'; }
    pintarFaixa(T.seg);
    apRodando = { pausou: false, timer: setInterval(function () {
      /* a cena caiu e não voltou: o programa já trocou a cena pelo aviso, e não há mais o que medir */
      if (!cena) { apFim('nao', 'Não passou.', ['Cena: caiu durante o teste e não voltou. Não passou.']); return; }
      var agora = performance.now(), dt = (agora - t0) / 1000, inf = cena.info();
      if (inf.morta || inf.perdida) m.caiu = true;
      /* uma pausa conta mesmo que o motion já tenha voltado a tocar: o tempo parado estragaria as medidas */
      if (apRodando.pausou || !toc || toc.prog !== 'motion' || !toc.tocando || document.hidden) {
        apFim('interrompido', 'Teste interrompido.', [AP_PAROU]);
        return;
      }
      m.iMax = Math.max(m.iMax, toc.i);
      if (reduz) m.semMov = true;
      var pts = T.pontos.map(function (id) { var p = cena.projetar(id); return [p.x, p.y]; });
      if (ant) {
        var soma = 0;
        for (var j = 0; j < pts.length; j++) soma += Math.hypot(pts[j][0] - ant.pts[j][0], pts[j][1] - ant.pts[j][1]);
        m.amostras++;
        if (soma / pts.length / ((agora - ant.t) / 1000) > T.pxPorSeg) m.andou++;
      }
      ant = { t: agora, pts: pts };
      /* depois de um segundo, com o tocador assentado, confere se os controles e a legenda cabem na tela */
      if (m.fora === null && dt > 1) {
        var w = window.innerWidth, h = window.innerHeight;
        var cabe = function (e) { var r = e.getBoundingClientRect(); return r.width > 0 && r.left >= -1 && r.top >= -1 && r.right <= w + 1 && r.bottom <= h + 1; };
        var vis = AP_CTL.map(function (id) { return document.getElementById(id); }).filter(function (e) { return e && !e.hidden && e.offsetParent !== null; });
        m.nCtl = vis.length;
        m.fora = vis.filter(function (e) { return !cabe(e); }).map(function (e) { return e.getAttribute('aria-label') || e.textContent.trim(); });
        m.legenda = !!$('#toc-txt').textContent && cabe($('#toc-txt'));
      }
      pintarFaixa(Math.max(0, Math.ceil(T.seg - dt)));
      if (dt < T.seg) return;
      m.qps = Math.round((inf.quadros - q0) / dt);
      m.mov = m.amostras ? Math.round(100 * m.andou / m.amostras) : 0;
      m.resolucao = Math.round(inf.razao * 100);
      var okQps = m.qps >= T.qpsMin, okMov = m.semMov || m.mov >= T.movMin, okAv = m.iMax >= 1;
      var okCtl = m.fora !== null && m.fora.length === 0 && m.legenda, okCena = !m.caiu;
      var L = [];
      L.push('Fluidez: ' + m.qps + ' quadros por segundo. O mínimo é ' + T.qpsMin + '.' + (okQps ? '' : ' Não passou.'));
      L.push(m.semMov ? 'Movimento: está desligado' + (pedeMenos && !escolheuMov ? ', porque o aparelho pede menos movimento' : '') + '. O teste conferiu a troca de quadros por corte.'
        : 'Movimento: a cena andou em ' + m.mov + '% do tempo. O mínimo é ' + T.movMin + '%.' + (okMov ? '' : ' Não passou.'));
      L.push(okAv ? 'Avanço: o motion foi do quadro 1 ao quadro ' + (m.iMax + 1) + '.' : 'Avanço: o motion não saiu do primeiro quadro. Não passou.');
      L.push(okCtl ? 'Controles: os ' + m.nCtl + ' botões e a legenda couberam na tela.'
        : 'Controles: ' + (m.fora && m.fora.length ? 'ficaram fora da tela: ' + m.fora.join('; ') + '.' : 'a legenda do quadro não coube na tela.') + ' Não passou.');
      L.push(okCena ? 'Cena: não caiu durante o teste.' : 'Cena: caiu durante o teste. Não passou.');
      var ok = okQps && okMov && okAv && okCtl && okCena;
      apFim(ok ? 'passou' : 'nao', ok ? 'Passou.' : 'Não passou.', L, m);
    }, T.passoMs) };
  }
  $('#ap-testar').addEventListener('click', testarAparelho);
  /* com a aba oculta o navegador pode suspender o relógio do teste. Por isso a troca de aba encerra o teste na hora */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && apRodando) apFim('interrompido', 'Teste interrompido.', [AP_PAROU]);
  });
  $('#ap-copia').addEventListener('click', function () {
    if (!apUltimo) return;
    var b = this, feito = function () { b.textContent = 'Resultado copiado'; };
    var marcar = function () {
      var s = window.getSelection(), r = document.createRange();
      r.selectNodeContents($('#ap-res')); s.removeAllRanges(); s.addRange(r);
      b.textContent = 'Resultado marcado. Copie pelo aparelho';
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(apUltimo.texto).then(feito, marcar);
    else marcar();
  });

  window.__grafo = { selecionar: selecionar, limpar: limpar, cena: function () { return cena; },
    teste: { rodar: testarAparelho, rodando: function () { return !!apRodando; }, ultimo: function () { return apUltimo; } },
    toc: { abrir: abrirTocador, sair: sairTocador, ir: irPara, tique: tique, tocar: tocar, pausar: pausar, movimento: definirMovimento,
      estado: function () { return toc ? { prog: toc.prog, i: toc.i, n: toc.q.length, t: toc.t, dur: toc.q[toc.i].dur, tocando: toc.tocando, fim: toc.fim, vel: toc.vel, mov: !reduz, pausaAuto: toc.pausaAuto, foco: toc.q[toc.i].foco, lig: toc.q[toc.i].lig, enq: toc.q[toc.i].enq, conj: toc.q[toc.i].conj ? Object.keys(toc.q[toc.i].conj) : null } : null; } } };
})();
