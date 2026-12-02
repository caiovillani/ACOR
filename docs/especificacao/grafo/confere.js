/* Confere o modelo do grafo (grafo-data.js) contra a especificação da fundação e o macrofluxo.
   Uso: node confere.js [pasta da especificação]. Sem argumento, usa a pasta acima desta.
   Sai com código 1 se houver falha. Não confere o documento central nem a Resolução 07:
   essas ligações foram lidas por pessoa e por IA, e a fonte de cada uma está na ficha do item. */
const fs = require('fs');
const path = require('path');
const G = require('./grafo-data.js');
const dir = process.argv.slice(2).find(a => !a.startsWith('--')) || path.join(__dirname, '..');
const esp = fs.readFileSync(path.join(dir, 'fundacao-m1-m3.md'), 'utf8');
const mac = fs.readFileSync(path.join(dir, 'macrofluxo.md'), 'utf8');

const falhas = [];
const avisos = [];
let feitas = 0;
function confere(ok, msg) { feitas++; if (!ok) falhas.push(msg); }
const ids = new Set(G.nos.map(n => n.id));
const tem = (a, b, rel) => G.arestas.some(e => e.a === a && e.b === b && (!rel || e.rel === rel));
const origens = (b, rel) => G.arestas.filter(e => e.b === b && e.rel === rel).map(e => e.a).sort();
const destinos = (a, rel) => G.arestas.filter(e => e.a === a && e.rel === rel).map(e => e.b).sort();
const igual = (x, y) => JSON.stringify(x) === JSON.stringify(y);

/* 1. Integridade do modelo */
confere(ids.size === G.nos.length, 'há identificador de item repetido');
G.nos.forEach(n => {
  confere(!!G.GRUPOS[n.g], 'item ' + n.id + ' com tipo desconhecido: ' + n.g);
  confere(!!n.rot && !!n.desc, 'item ' + n.id + ' sem nome ou sem descrição');
});
const vistos = new Set();
G.arestas.forEach(e => {
  confere(ids.has(e.a) && ids.has(e.b), 'ligação com ponta inexistente: ' + e.a + ' > ' + e.b);
  confere(!!G.REL[e.rel], 'ligação com relação desconhecida: ' + e.rel);
  confere(!!G.FONTES[e.fonte], 'ligação sem fonte válida: ' + e.a + ' > ' + e.b);
  confere(e.a !== e.b, 'ligação de um item com ele mesmo: ' + e.a);
  const k = e.a + '>' + e.b + ':' + e.rel;
  confere(!vistos.has(k), 'ligação repetida: ' + k); vistos.add(k);
});
Object.keys(G.REL).forEach(r => confere(!!G.FAMILIAS[G.REL[r].fam], 'relação ' + r + ' sem família'));
/* cada relação precisa do texto de chegada que a ficha mostra em "O que chega a este item" */
const entra = (fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8').match(/var ENTRA = \{([\s\S]*?)\};/) || [])[1] || '';
Object.keys(G.REL).forEach(r => confere(new RegExp('\\b' + r + ": '").test(entra), 'relação ' + r + ' sem o texto de chegada (ENTRA) em app.js'));
G.ROTEIRO.forEach(id => confere(ids.has(id), 'roteiro com item inexistente: ' + id));
const ligados = new Set(); G.arestas.forEach(e => { ligados.add(e.a); ligados.add(e.b); });
G.nos.forEach(n => confere(ligados.has(n.id), 'item sem nenhuma ligação: ' + n.id));
let menor = Infinity;
for (let i = 0; i < G.nos.length; i++) for (let j = i + 1; j < G.nos.length; j++) {
  const a = G.nos[i], b = G.nos[j];
  menor = Math.min(menor, Math.hypot(a.x - b.x, (a.y - b.y) * 1.6, a.z - b.z));
}
confere(menor >= 1.0, 'há dois itens a menos de 1,0 de distância na cena: ' + menor.toFixed(2));
for (let m = 1; m <= 12; m++) confere(ids.has('M' + m), 'falta o motor M' + m);

/* 2. Etapas do art. 4º: prazos e quem age, contra a tabela 6.3 da especificação */
const QUEM = [
  ['Setor Orçamentário e Financeiro', 'fin'], ['Área requisitante', 'req'], ['Secretária de Saúde', 'gab'],
  ['Diretoria Geral', 'dg'], ['Núcleo temático', 'nuc'], ['Ordenadora de despesas', 'ord'],
  ['setor de compras', 'nuc'], ['área técnica', 'req']
];
const linhas = esp.split('\n').filter(l => /^\| E\d\d /.test(l));
confere(linhas.length === 11, 'a tabela 6.3 deveria ter 11 etapas, tem ' + linhas.length);
linhas.forEach(l => {
  const c = l.split('|').map(s => s.trim());
  const id = c[1].slice(0, 3);
  const p = G.PRAZOS[id];
  confere(!!p, 'etapa da especificação sem prazo no modelo: ' + id);
  if (!p) return;
  ['I', 'II', 'III'].forEach((t, i) => confere(p[t] === c[3 + i], id + ', trilha ' + t + ': modelo diz "' + p[t] + '", especificação diz "' + c[3 + i] + '"'));
  let resto = c[2];
  const esperados = new Set();
  QUEM.forEach(([frase, no]) => { if (resto.includes(frase)) { esperados.add(no); resto = resto.replace(frase, ''); } });
  confere(resto.replace(/\be\b/g, '').trim() === '', id + ': não reconheci quem age em "' + c[2] + '"');
  confere(igual([...esperados].sort(), origens(id, 'age')), id + ': quem age no modelo (' + origens(id, 'age') + ') difere da especificação (' + [...esperados].sort() + ')');
});
confere(Object.keys(G.PRAZOS).length === 11, 'o modelo deveria ter prazos de 11 etapas');

/* 3. Soma das janelas da E03 à E10, contra a frase da especificação */
function janela(t) {
  let m = /^até (\d+) /.exec(t); if (m) return [0, +m[1]];
  m = /^(\d+) a (\d+) /.exec(t); if (m) return [+m[1], +m[2]];
  return null;
}
const soma = {};
['I', 'II', 'III'].forEach(t => {
  let a = 0, b = 0;
  ['E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10'].forEach(id => {
    const j = janela(G.PRAZOS[id][t]);
    confere(!!j, id + ', trilha ' + t + ': prazo sem janela legível: ' + G.PRAZOS[id][t]);
    if (j) { a += j[0]; b += j[1]; }
  });
  soma[t] = [a, b];
});
const fs1 = /de (\d+) a (\d+) dias nas trilhas I e III, e de (\d+) a (\d+) dias na trilha II/.exec(esp);
confere(!!fs1, 'não achei a frase da soma das janelas na especificação');
if (fs1) {
  confere(igual(soma.I, [+fs1[1], +fs1[2]]) && igual(soma.III, [+fs1[1], +fs1[2]]), 'soma das trilhas I e III: modelo ' + soma.I + ' e ' + soma.III + ', especificação ' + fs1[1] + ' a ' + fs1[2]);
  confere(igual(soma.II, [+fs1[3], +fs1[4]]), 'soma da trilha II: modelo ' + soma.II + ', especificação ' + fs1[3] + ' a ' + fs1[4]);
}

/* 4. Normas do primeiro carregamento, contra a tabela 4.2 */
const NORMAS = [['Lei 14.133/2021', 'lei'], ['Decreto federal 12.807/2025', 'd12807'], ['Decreto Municipal 4.441/2023', 'd4441'],
  ['Decreto Municipal 4.483/2023', 'd4483'], ['Decreto Municipal 5.062/2026', 'd5062'], ['Resolução SMS nº 07/2026', 'res07'], ['Checklists da Gerência', 'chk']];
const sec42 = esp.slice(esp.indexOf('### 4.2'), esp.indexOf('### 4.3'));
const lin42 = sec42.split('\n').filter(l => /^\| /.test(l) && !/^\| (Norma|---)/.test(l));
confere(lin42.length === 7, 'a tabela 4.2 deveria ter 7 normas, tem ' + lin42.length);
const carga = [];
lin42.forEach(l => {
  const achou = NORMAS.find(([frase]) => l.includes(frase));
  confere(!!achou, 'norma da especificação sem item no modelo: ' + l.slice(0, 60));
  if (achou) carga.push(achou[1]);
});
confere(igual(carga.sort(), origens('M1', 'carga')), 'normas carregadas no M1: modelo (' + origens('M1', 'carga') + ') difere da especificação (' + carga + ')');

/* 5. Como os três motores da fundação se ligam, contra a seção 7 */
confere(/Ele não grava nada no processo/.test(esp), 'a especificação deixou de dizer que o M3 não grava no processo');
confere(tem('M3', 'M2', 'le') && !tem('M3', 'M2', 'dado'), 'o M3 deve só ler o histórico do M2');
confere(tem('M3', 'M1', 'regra') && tem('M2', 'M1', 'regra'), 'M2 e M3 devem ler regras do M1');

/* 6. O que a CMSMRI controla, contra a seção 6.5 */
confere(/A CMSMRI age em E01, nas correções depois de uma devolução, na pesquisa de preços da E06 quando o Núcleo está sobrecarregado \(informação do coordenador, de 28\/11\/2026; ver o macrofluxo, seção 3\), e no acompanhamento da E11/.test(esp), 'a seção 6.5 mudou de texto');
confere(tem('req', 'E01', 'age') && tem('req', 'E06', 'cobre') && tem('req', 'E11', 'age'), 'faltam ligações da área requisitante com E01, E06 ou E11');

/* 7. Perguntas em aberto, contra a seção 8 */
const sec8 = esp.slice(esp.indexOf('## 8. Perguntas em aberto'), esp.indexOf('## 9.'));
const nPerg = sec8.split('\n').filter(l => /^\d+\. /.test(l)).length;
confere(nPerg === 9, 'a seção 8 deveria ter 9 perguntas, tem ' + nPerg);
const abertos = G.nos.filter(n => n.aberto);
for (let q = 2; q <= nPerg; q++) {
  const n = abertos.filter(x => x.aberto.includes('(especificação, pergunta ' + q + ')')).length;
  confere(n === 1, 'a pergunta ' + q + ' da especificação aparece ' + n + ' vez(es) no modelo');
}
confere(G.NAO_MOSTRA.filter(t => t.includes('(especificação, pergunta 1)')).length === 1, 'a pergunta 1 da especificação deveria estar em "o que o grafo não mostra"');

/* 8. Setas do macrofluxo */
const MAPA = {
  A0: ['pca'], B1: ['M4'], B2: ['M5'], B3: ['M6'], B4: ['M7'], B5: ['M8'], B6: ['aprov'], B7: ['M9', 'E01'],
  C1: ['E02'], C2: ['E03'], C3: ['E04', 'E05'], C4: ['E06'], C5: ['E07'], C6: ['E08'], C7: ['E09'], C8: ['E10'], C9: ['E10'],
  D1: ['fext'], D2: ['M11'], D3: ['contrato'], E1: ['contrato', 'M12'], M10: ['M10'], F1: ['M1'], F2: ['M2'], F3: ['M3']
};
const bloco = /```mermaid\n([\s\S]*?)```/.exec(mac);
confere(!!bloco, 'não achei o desenho do macrofluxo');
const setas = [];
if (bloco) {
  bloco[1].split('\n').forEach(l => {
    l.replace(/(\w+)\[[^\]]*\]|(\w+)\{[^}]*\}/g, (m, a, b) => { const id = a || b; if (id !== 'PLAN' && id !== 'REQ' && id !== 'SMS' && id !== 'EXT' && id !== 'EXE' && id !== 'FUND') confere(!!MAPA[id], 'caixa do macrofluxo sem item no modelo: ' + id); return m; });
    const s = l.trim().replace(/\s*--\s*"[^"]*"\s*-->\s*/g, ' --> ').replace(/\s*-\.->\s*/g, ' --> ');
    if (!/-->/.test(s) || /[\[{]/.test(s)) return;
    const p = s.split('-->').map(x => x.trim());
    for (let i = 0; i + 1 < p.length; i++) setas.push([p[i], p[i + 1]]);
  });
}
confere(setas.length === 24, 'esperava 24 setas no macrofluxo, li ' + setas.length);
setas.forEach(([x, y]) => {
  const A = MAPA[x] || [], B = MAPA[y] || [];
  const ok = A.some(a => B.some(b => a === b || tem(a, b)));
  confere(ok, 'seta do macrofluxo sem ligação no modelo: ' + x + ' > ' + y);
});
G.arestas.filter(e => e.fonte === 'MAC' && (e.rel === 'fluxo' || e.rel === 'volta' || e.rel === 'acomp')).forEach(e => {
  const ok = setas.some(([x, y]) => (MAPA[x] || []).includes(e.a) && (MAPA[y] || []).includes(e.b)) ||
    Object.keys(MAPA).some(k => MAPA[k].includes(e.a) && MAPA[k].includes(e.b));
  confere(ok, 'ligação do modelo atribuída ao macrofluxo, mas sem seta lá: ' + e.a + ' > ' + e.b);
});
confere(tem('M12', 'contrato', 'controla'), 'falta M12 controla o contrato');
confere(tem('M8', 'aprov', 'fluxo') && tem('aprov', 'M9', 'fluxo') && !tem('M8', 'M9'), 'a aprovação humana deve ficar entre o M8 e o M9');
/* 8b. A cadeia das etapas segue a ordem da tabela 6.3: E01 > E02 > ... > E11, sem salto */
for (let i = 1; i <= 10; i++) {
  const a = 'E' + String(i).padStart(2, '0'), b = 'E' + String(i + 1).padStart(2, '0');
  confere(tem(a, b, 'fluxo'), 'falta a ligação de fluxo ' + a + ' > ' + b);
}
confere(G.arestas.filter(e => e.rel === 'fluxo' && /^E\d\d$/.test(e.a) && /^E\d\d$/.test(e.b)).length === 10, 'há ligação de fluxo entre etapas fora da ordem E01 a E11');

/* 9. Rotinas cíclicas, contra a tabela da seção 4 do macrofluxo */
const ROT = { 'Maturação de peça': 'r1', 'Acompanhamento semanal': 'r2', 'Vigilância normativa': 'r3', 'Prazos de contrato': 'r4' };
const sec4 = mac.slice(mac.indexOf('## 4. Rotinas cíclicas'), mac.indexOf('## 5.'));
const linRot = sec4.split('\n').filter(l => /^\| /.test(l) && !/^\| (Rotina|---)/.test(l));
confere(linRot.length === 4, 'esperava 4 rotinas no macrofluxo, li ' + linRot.length);
linRot.forEach(l => {
  const c = l.split('|').map(s => s.trim());
  const no = ROT[c[1]];
  confere(!!no, 'rotina do macrofluxo sem item no modelo: ' + c[1]);
  if (no) confere(igual((c[2].match(/M\d+/g) || []).sort(), destinos(no, 'ciclo')), 'rotina ' + c[1] + ': motores no modelo (' + destinos(no, 'ciclo') + ') diferem do macrofluxo (' + c[2] + ')');
});

/* 9b. Nomes dos motores, contra a tabela da seção 6 do macrofluxo */
const sec6 = mac.slice(mac.indexOf('## 6. Nomes dos motores'), mac.indexOf('## 7.'));
const linNomes = sec6.split('\n').filter(l => /^\| M\d+ /.test(l));
const motores = G.nos.filter(n => /^M\d+$/.test(n.id));
confere(linNomes.length === 12 && motores.length === 12, 'esperava 12 motores na seção 6 do macrofluxo e no modelo, li ' + linNomes.length + ' e ' + motores.length);
linNomes.forEach(l => {
  const c = l.split('|').map(s => s.trim());
  const n = G.nos.find(x => x.id === c[1]);
  confere(!!n && n.rot === c[1] + ' · ' + c[2], 'motor ' + c[1] + ': o nome no modelo (' + (n ? n.rot : 'não existe') + ') difere do macrofluxo (' + c[2] + ')');
});
/* cada caixa de motor no desenho começa pelo código do motor que ela representa */
if (bloco) (bloco[1].match(/"M\d+ [^"]*"/g) || []).forEach(t => {
  const id = t.slice(1, t.indexOf(' '));
  confere(motores.some(n => n.id === id), 'caixa do macrofluxo com motor que não está no modelo: ' + t);
});

/* 9c. Qual condutor chama cada motor, contra a tabela da seção 7 do macrofluxo */
const sec7 = mac.slice(mac.indexOf('## 7. Qual condutor chama cada motor'));
const linCond = sec7.split('\n').filter(l => /^\| Condutor d/.test(l));
const condutores = G.nos.filter(n => n.g === 'cond');
confere(linCond.length === condutores.length, 'condutores: o macrofluxo tem ' + linCond.length + ' e o modelo tem ' + condutores.length);
linCond.forEach(l => {
  const c = l.split('|').map(s => s.trim());
  const n = condutores.find(x => x.rot === c[1]);
  confere(!!n, 'condutor do macrofluxo sem item no modelo: ' + c[1]);
  if (n) confere(igual((c[2].match(/M\d+/g) || []).sort(), destinos(n.id, 'conduz')), c[1] + ': motores no modelo (' + destinos(n.id, 'conduz') + ') diferem do macrofluxo (' + c[2] + ')');
});
const conduzidos = G.arestas.filter(e => e.rel === 'conduz').map(e => e.b);
motores.forEach(n => confere(/^M[123]$/.test(n.id) || conduzidos.includes(n.id), 'motor ' + n.id + ' sem condutor'));
confere(igual(origens('M10', 'conduz'), ['c_ext', 'c_prep']), 'o M10 deve ser chamado pelo condutor da fase preparatória e pelo condutor da fase externa');
confere(/M10, do protocolo até a publicação do edital/.test(sec7) && /M10, depois da publicação do edital/.test(sec7), 'o macrofluxo deixou de dizer quando cada condutor chama o M10');
const descM10 = (G.nos.find(n => n.id === 'M10') || {}).desc || '';
confere(/condutor da fase preparatória chama o M10 do protocolo até a publicação do edital/.test(descM10) && /condutor da fase externa/.test(descM10), 'a descrição do M10 deixou de dizer qual condutor o chama');
confere(!abertos.some(n => n.id === 'M10'), 'o M10 ainda tem pergunta em aberto sobre o condutor');

/* 10. Forma e dado pessoal nos textos que a página mostra */
const textos = [];
G.nos.forEach(n => textos.push(n.rot, n.desc, n.base, n.aberto, n.curto));
textos.push(...G.NAO_MOSTRA, G.FONTES_GERAIS, G.VERSAO, ...Object.values(G.FONTES), ...Object.values(G.TRILHAS));
G.MOTION.forEach(q => textos.push(q.txt, q.titulo || ''));
textos.push(...Object.values(G.CAPITULOS));
['app.js', 'shell.html'].forEach(f => { const p = path.join(__dirname, f); if (fs.existsSync(p)) textos.push(fs.readFileSync(p, 'utf8')); });
const tudo = textos.join('\n');
confere(!/\d{3}\.\d{3}\.\d{3}-\d{2}/.test(tudo), 'há algo com formato de CPF');
confere(!/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/.test(tudo), 'há algo com formato de CNPJ');
confere(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tudo), 'há algo com formato de e-mail');
confere(!/\(\d{2}\)\s?\d{4,5}-?\d{4}/.test(tudo), 'há algo com formato de telefone');
confere(!/\\\\\\\\[\w.-]+\\\\/.test(tudo) && !/[A-Z]:\\\\Users/.test(tudo), 'há caminho de rede ou de pasta pessoal');
confere(!/\b(Dr|Dra|Sr|Sra)\.\s/.test(tudo), 'há tratamento pessoal, que costuma vir antes de um nome');
confere(!textos.slice(0, G.nos.length * 5 + G.NAO_MOSTRA.length + 2).join('\n').includes('—'), 'há travessão nos textos do modelo');

/* 11. Visão em motion: o roteiro, quadro a quadro */
const R = require('./roteiro.js');
const M = G.MOTION, caps = Object.keys(G.CAPITULOS);
const porId = {}; G.nos.forEach(n => { porId[n.id] = n; });
const vizinhos = id => new Set(G.arestas.filter(e => e.a === id || e.b === id).map(e => e.a === id ? e.b : e.a));
confere(M.length > 0 && new Set(M.map(q => q.id)).size === M.length, 'motion: há quadro sem identificador ou com identificador repetido');
confere(G.TEMPO.min > 0 && G.TEMPO.max > G.TEMPO.min && G.TEMPO.porPalavra > 0, 'motion: a regra de tempo é inválida');
/* a viagem tem de ser vista e não pode enjoar: o giro de um quadro fica entre 0,1 e 0,4 radiano, e a aproximação entre 4% e 20% */
const VG = G.MOVIMENTO.viagem, LZ = G.MOVIMENTO.luz;
confere(!!VG && VG.giroPorSeg > 0 && VG.aproxPorSeg > 0 && VG.giroMax <= 0.4 && VG.aproxMax <= 0.2, 'motion: a regra da viagem da câmera é inválida');
confere(!!VG && VG.giroPorSeg * G.TEMPO.min >= 0.1 && VG.aproxPorSeg * G.TEMPO.min >= 0.04, 'motion: no quadro mais curto a viagem da câmera é pequena demais para ser vista');
confere(!!LZ && LZ.volta >= 1.4 && LZ.volta <= G.TEMPO.min && LZ.pausa >= 0 && LZ.pausa <= 2, 'motion: a regra do ponto de luz é inválida');
confere(!G.MOVIMENTO.deriva, 'motion: a regra antiga de deriva voltou; a viagem a substitui');
let capAnt = 0, tAnt = null, durTotal = 0, comAbertos = 0;
const durs = [];
M.forEach((q, i) => {
  const onde = 'motion ' + q.id + ': ';
  confere(q.id === 'Q' + String(i + 1).padStart(2, '0'), onde + 'identificador fora da ordem');
  const ci = caps.indexOf(q.cap);
  confere(ci >= 0, onde + 'capítulo desconhecido: ' + q.cap);
  confere(ci >= capAnt, onde + 'capítulo fora da ordem'); capAnt = Math.max(capAnt, ci);
  confere(!(q.foco && q.conj), onde + 'tem foco e conjunto ao mesmo tempo');
  if (q.foco) confere(ids.has(q.foco), onde + 'foco sem item no modelo: ' + q.foco);
  if (q.conj) confere(q.conj.length > 0 && q.conj.every(id => ids.has(id)), onde + 'conjunto vazio ou com item fora do modelo');
  if (!q.foco && !q.conj) confere(i === 0 || i === M.length - 1, onde + 'só o primeiro e o último quadro podem ficar sem destaque');
  confere(!!(q.titulo || q.foco), onde + 'sem título e sem foco');
  if (q.laco) confere(!!q.titulo && !!q.lig, onde + 'quadro de volta precisa de título e de caminho');
  if (q.lig) {
    confere(q.lig.length === 2 && tem(q.lig[0], q.lig[1]), onde + 'o caminho não é uma ligação do modelo: ' + q.lig.join(' > '));
    confere(q.lig.includes(q.foco), onde + 'o caminho não toca o item em foco');
    const e = G.arestas.find(x => x.a === q.lig[0] && x.b === q.lig[1]);
    if (e) confere(q.laco ? e.rel === 'volta' : e.rel !== 'volta', onde + (q.laco ? 'quadro de volta com ligação que não é de volta' : 'ligação de volta fora de um quadro de volta'));
    if (q.laco) confere(i > 0 && M[i - 1].foco === q.lig[0], onde + 'a volta tem de vir logo depois do quadro do item de origem');
  }
  if (q.enq) {
    confere(q.enq.every(id => ids.has(id)), onde + 'assunto do enquadramento com item fora do modelo');
    confere(q.enq.includes(q.foco) && (!q.lig || q.lig.every(id => q.enq.includes(id))), onde + 'o assunto do enquadramento não inclui o foco e as pontas do caminho');
  } else confere(!q.foco, onde + 'quadro com foco precisa dizer o assunto do enquadramento');
  const c = q.cam || {};
  confere(c.t >= -0.6 && c.t <= 0.6, onde + 'giro da câmera fora do limite');
  confere(c.f >= 0.85 && c.f <= 1.4, onde + 'altura da câmera fora do limite');
  confere(c.zoom > 0.3 && c.zoom <= 0.95, onde + 'folga do enquadramento fora do limite');
  confere(c.dmin === undefined || (c.dmin >= 10 && c.dmin <= 20), onde + 'distância mínima fora do limite');
  if (tAnt !== null) confere(Math.abs(c.t - tAnt) <= 0.35, onde + 'giro maior que 0,35 radiano de um quadro para o outro');
  tAnt = c.t;
  const txt = q.txt || '';
  confere(txt.length > 0 && txt.length <= 200 && R.palavras(txt) <= 40, onde + 'legenda vazia ou longa demais');
  confere(/[.!?]$/.test(txt) && !/[—–]/.test(txt) && !/\s{2}/.test(txt), onde + 'legenda com travessão, espaço duplo ou sem ponto final');
  if (txt.includes('{abertos}')) comAbertos++;
  /* a legenda só nomeia motores e etapas que estão no quadro ou ligados ao item em foco */
  const perto = new Set([q.foco, ...(q.lig || []), ...(q.enq || []), ...(q.conj || [])].filter(Boolean));
  if (q.foco) vizinhos(q.foco).forEach(v => perto.add(v));
  (txt.match(/\b(M\d{1,2}|E\d{2})\b/g) || []).forEach(m => confere(perto.has(m), onde + 'a legenda cita ' + m + ', que não está no quadro nem ligado ao foco'));
  const d = R.duracao(G, txt.replace('{abertos}', String(abertos.length)));
  confere(d >= G.TEMPO.min && d <= G.TEMPO.max, onde + 'tempo fora do limite');
  durs.push(d); durTotal += d;
});
confere(comAbertos === 1, 'motion: a contagem de perguntas em aberto deve aparecer em um só quadro');
confere(caps.every(c => M.some(q => q.cap === c)), 'motion: há capítulo sem quadro');
/* os quadros do processo, fora as voltas, seguem o roteiro do ciclo, na mesma ordem */
const passosMotion = M.filter(q => q.foco && !q.laco).map(q => q.foco);
confere(igual(passosMotion, G.ROTEIRO), 'motion: os quadros com foco não seguem o roteiro do ciclo: ' + passosMotion.join(' '));
/* cada passo do roteiro segue uma ligação do modelo a partir do passo anterior ou chega nele */
M.filter(q => q.foco && !q.laco && q.lig).forEach(q => {
  confere(q.lig[1] === q.foco || q.lig[0] === q.foco, 'motion ' + q.id + ': o caminho não chega ao foco nem sai dele');
});
/* As legendas foram lidas contra o modelo, uma a uma. O arquivo legendas-lidas.json guarda a marca de
   cada leitura: um resumo da legenda e da descrição do item em foco. Se a legenda ou a descrição mudar,
   a marca deixa de bater e a conferência falha, até alguém reler e rodar: node confere.js --legendas-lidas */
const marca = q => require('crypto').createHash('sha1').update(q.txt + '|' + (q.foco ? porId[q.foco].desc : '') + '|' + (q.lig || []).join('>')).digest('hex').slice(0, 10);
const arqLidas = path.join(__dirname, 'legendas-lidas.json');
if (process.argv.includes('--legendas-lidas')) {
  const o = { lidasEm: new Date().toISOString().slice(0, 10), quadros: {} };
  M.forEach(q => { o.quadros[q.id] = marca(q); });
  fs.writeFileSync(arqLidas, JSON.stringify(o, null, 2) + '\n');
}
if (fs.existsSync(arqLidas)) {
  const lidas = JSON.parse(fs.readFileSync(arqLidas, 'utf8')).quadros;
  M.forEach(q => confere(lidas[q.id] === marca(q), 'motion ' + q.id + ': a legenda ou a descrição de ' + (q.foco || 'o quadro') + ' mudou depois da última leitura. Releia a legenda contra o modelo e rode node confere.js --legendas-lidas'));
  confere(Object.keys(lidas).length === M.length, 'motion: legendas-lidas.json tem quadro que não existe mais');
} else avisos.push('legendas-lidas.json não existe. Leia as legendas contra o modelo e rode node confere.js --legendas-lidas.');
/* o roteiro em Markdown está em dia com o modelo */
const arqRot = path.join(__dirname, 'roteiro-motion.md');
if (fs.existsSync(arqRot)) confere(fs.readFileSync(arqRot, 'utf8') === R.gerar(G), 'roteiro-motion.md está diferente do modelo. Rode node build.js');
else avisos.push('roteiro-motion.md não existe. Rode node build.js.');

/* Resumo */
const porTipo = {}, porRel = {}, porFam = {};
G.nos.forEach(n => { porTipo[n.g] = (porTipo[n.g] || 0) + 1; });
G.arestas.forEach(e => { porRel[e.rel] = (porRel[e.rel] || 0) + 1; const f = G.REL[e.rel].fam; porFam[f] = (porFam[f] || 0) + 1; });
console.log('Itens: ' + G.nos.length + '. Ligações: ' + G.arestas.length + '. Passos do roteiro: ' + G.ROTEIRO.length + '. Itens com pergunta em aberto: ' + abertos.length + '.');
console.log('Itens por tipo: ' + JSON.stringify(porTipo));
console.log('Ligações por relação: ' + JSON.stringify(porRel));
console.log('Ligações por família: ' + JSON.stringify(porFam));
console.log('Soma das janelas E03 a E10: I ' + soma.I.join(' a ') + ', II ' + soma.II.join(' a ') + ', III ' + soma.III.join(' a ') + '.');
console.log('Setas lidas no macrofluxo: ' + setas.length + '. Menor distância entre itens: ' + menor.toFixed(2) + '.');
console.log('Visão em motion: ' + M.length + ' quadros, ' + Math.floor(durTotal / 60) + ' min ' + String(Math.round(durTotal % 60)).padStart(2, '0') + ' s na velocidade normal. Quadro mais curto: ' + Math.min(...durs).toFixed(1) + ' s. Mais longo: ' + Math.max(...durs).toFixed(1) + ' s.');
avisos.forEach(a => console.log('AVISO: ' + a));
console.log('Conferências feitas: ' + feitas + '. Falhas: ' + falhas.length + '. Avisos: ' + avisos.length + '.');
falhas.forEach(f => console.log('FALHA: ' + f));
process.exit(falhas.length ? 1 : 0);
