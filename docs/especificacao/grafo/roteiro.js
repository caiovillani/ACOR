/* Gera o roteiro da visão em motion, quadro a quadro, a partir de grafo-data.js.
   build.js grava o resultado em roteiro-motion.md, e confere.js confere se o arquivo está em dia. */
function palavras(t) { return t.trim().split(/\s+/).length; }
function duracao(G, txt) { const t = G.TEMPO; return Math.max(t.min, Math.min(t.max, t.base + t.porPalavra * palavras(txt))); }
function seg(x) { return x.toFixed(1).replace('.', ',') + ' s'; }
function minSeg(x) { const s = Math.round(x); return Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') + ' s'; }
function graus(rad) { return (Math.round(rad * 180 / Math.PI) + '°').replace('-', '−'); }
function gerar(G) {
  const por = {}; G.nos.forEach(n => { por[n.id] = n; });
  const nAbertos = G.nos.filter(n => n.aberto).length;
  const curto = id => por[id].curto || por[id].rot;
  const Q = G.MOTION.map(q => {
    const txt = q.txt.replace('{abertos}', String(nAbertos));
    return Object.assign({}, q, { txt, titulo: q.titulo || por[q.foco].rot, dur: duracao(G, txt) });
  });
  const total = Q.reduce((a, q) => a + q.dur, 0);
  const V = G.MOVIMENTO.voo, E = G.MOVIMENTO.energia, VG = G.MOVIMENTO.viagem, LZ = G.MOVIMENTO.luz, T = G.TEMPO;
  const num = x => String(x).replace('.', ',');
  const L = [];
  L.push('# Roteiro da visão em motion');
  L.push('');
  L.push('Este arquivo é gerado por `build.js` a partir de `grafo-data.js`. Não edite à mão: mude o roteiro em `grafo-data.js` (lista `MOTION`) e rode `node build.js`.');
  L.push('');
  L.push('A visão em motion conta o sistema novo em ' + Q.length + ' quadros. Na velocidade normal ela dura ' + minSeg(total) + '. Cada quadro tem um destaque, um caminho, um enquadramento, uma legenda e um tempo. ' + G.VERSAO + '.');
  L.push('');
  L.push('## Como ler um quadro');
  L.push('');
  L.push('- **Destaque**: o item em foco, ou o conjunto de itens que acende.');
  L.push('- **Caminho**: a ligação do modelo que um ponto de luz percorre, da origem ao destino, e refaz enquanto o quadro está na tela.');
  L.push('- **Enquadramento**: os itens que têm de caber na área livre da tela (o assunto), o giro da câmera em torno da cena, a altura da câmera acima do horizonte, a folga (a fração da área livre que o assunto ocupa) e a distância mínima. A página calcula a posição da câmera para a tela de quem vê. Por isso o mesmo quadro serve ao computador e ao celular.');
  L.push('- **Legenda**: o texto que aparece no tocador. Ela só repete o que o modelo diz.');
  L.push('- **Tempo**: quanto o quadro fica na tela na velocidade normal.');
  L.push('');
  L.push('## Regras que valem para todos os quadros');
  L.push('');
  L.push('- Tempo do quadro: ' + String(T.base).replace('.', ',') + ' s mais ' + String(T.porPalavra).replace('.', ',') + ' s por palavra da legenda (cerca de 200 palavras por minuto), com mínimo de ' + String(T.min).replace('.', ',') + ' s e máximo de ' + T.max + ' s.');
  L.push('- Voo da câmera: de ' + String(V.min).replace('.', ',') + ' a ' + String(V.max).replace('.', ',') + ' s, conforme a distância, o giro e a mudança de aproximação. A câmera acelera e freia de modo suave e recua um pouco no meio do caminho. Ao retomar de uma pausa, o voo leva ' + V.curto + ' s.');
  L.push('- Viagem: a câmera não para durante o quadro. Ela gira em torno do assunto a ' + num(VG.giroPorSeg) + ' radiano por segundo, até ' + num(VG.giroMax) + ' radiano no quadro, e se aproxima a ' + num(Math.round(VG.aproxPorSeg * 1000) / 10) + '% da distância por segundo, até ' + Math.round(VG.aproxMax * 100) + '%. O giro do roteiro fica no meio da viagem, e a folga do roteiro é a do fim. O voo chega numa câmera que já está andando.');
  L.push('- Ponto de luz: enquanto o quadro está na tela, o ponto de luz refaz o caminho a cada ' + num(LZ.volta) + ' s, com ' + num(LZ.pausa) + ' s de pausa entre as voltas.');
  L.push('- Camada de cima: quando o assunto está numa só camada, a câmera baixa até ficar sob a camada de cima, para não olhar através dela.');
  L.push('- Botão Movimento: liga e desliga o movimento no tocador. Com o movimento desligado, o quadro entra por corte, sem voo, sem viagem e sem ponto de luz. Se o aparelho pede menos movimento, o motion abre com o movimento desligado e avisa na tela.');
  L.push('- Velocidades: ' + G.MOVIMENTO.velocidades.map(v => String(v).replace('.', ',') + '×').join(', ') + '.');
  L.push('- Pausa: mexer na cena, abrir uma ficha ou esconder a aba pausa o motion. Só a pausa por aba oculta se desfaz sozinha.');
  L.push('- Energia: sem ação por ' + E.ocioMs / 1000 + ' s, a cena desenha a cerca de ' + E.quadrosOcioso + ' quadros por segundo. Sem ação por ' + E.repousoMs / 60000 + ' minutos, ela para de desenhar até alguém mexer. Com a aba oculta, nada é desenhado e o relógio do tocador para.');
  L.push('');
  L.push('## Quadros');
  Object.keys(G.CAPITULOS).forEach(cap => {
    const qs = Q.filter(q => q.cap === cap);
    if (!qs.length) return;
    L.push('');
    L.push('### ' + G.CAPITULOS[cap] + ' (' + qs.length + (qs.length === 1 ? ' quadro, ' : ' quadros, ') + minSeg(qs.reduce((a, q) => a + q.dur, 0)) + ')');
    L.push('');
    L.push('| Quadro | Título | Destaque | Caminho | Enquadramento | Tempo | Legenda |');
    L.push('| --- | --- | --- | --- | --- | --- | --- |');
    qs.forEach(q => {
      const dest = q.foco ? 'Item ' + curto(q.foco) : (q.conj ? 'Conjunto de ' + q.conj.length + ' itens' : 'Cena inteira, sem destaque');
      const cam = q.lig ? curto(q.lig[0]) + ' → ' + curto(q.lig[1]) + (q.laco ? ' (volta)' : '') : 'Sem caminho';
      const ass = q.enq ? q.enq.map(curto).join(', ') : (q.conj ? 'o conjunto em destaque' : 'a cena inteira');
      const enq = 'Assunto: ' + ass + '. Giro ' + graus(q.cam.t) + ', altura ' + graus(Math.PI / 2 - q.cam.f) + ', folga ' + Math.round(q.cam.zoom * 100) + '%' + (q.cam.dmin ? ', distância mínima ' + q.cam.dmin : '') + (q.cam.livre ? ', sem a regra da camada de cima' : '') + '.';
      L.push('| ' + [q.id, q.titulo, dest, cam, enq, seg(q.dur), q.txt].join(' | ') + ' |');
    });
  });
  L.push('');
  return L.join('\n');
}
module.exports = { gerar, duracao, palavras };
