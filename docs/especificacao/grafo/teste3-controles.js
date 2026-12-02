// Tocador: abre, anda sozinho, pausa, retoma, anterior e próximo, velocidade, ficha, aba oculta, fim e saída.
const L=require('./lib3.js');
const VER=require('./grafo-data.js').VERSAO.split(',')[0].toLowerCase();
const falhas=[];let n=0;
function ok(c,msg,extra){n++;if(!c){falhas.push(msg+(extra!==undefined?' ['+JSON.stringify(extra)+']':''));console.log('  FALHA',msg,extra!==undefined?JSON.stringify(extra):'')}else console.log('  ok',msg)}
(async()=>{
  const alvo=process.argv[2]||'desk';
  const {b,p,logs}=await L.abrir(alvo);
  const E=()=>L.est(p), I=()=>L.info(p);
  const at=(sel,a)=>p.evaluate(([s,a])=>document.querySelector(s).getAttribute(a),[sel,a]);
  const vis=sel=>p.evaluate(s=>{const e=document.querySelector(s);return !!e&&!e.hidden&&e.offsetParent!==null},sel);
  const foco=()=>p.evaluate(()=>document.activeElement&&(document.activeElement.id||document.activeElement.tagName));
  ok((await p.evaluate(()=>document.getElementById('contagem').textContent)).includes(VER),'a contagem diz a versão do modelo: '+VER);
  if(alvo==='fone'){await p.click('#abre');await p.waitForTimeout(300)}
  // trilha escolhida antes, para ver o prazo na legenda
  await p.evaluate(()=>{const b=document.querySelectorAll('#trilhas button')[0];b.click()});
  ok(await vis('#motion-abre'),'o botão Visão em motion aparece');
  const t0=Date.now();
  const vooAbre=await p.evaluate(()=>{document.getElementById('motion-abre').click();return window.__grafo.cena().info().voo});
  const f0=(await I()).frame;
  await p.waitForTimeout(400);
  let e=await E();
  ok(e&&e.prog==='motion'&&e.i===0&&e.tocando&&e.n===33,'abre no quadro 1 de 33, tocando',e);
  ok(await vis('#toc')&&!(await vis('#vistas')),'o tocador aparece e a barra de vistas some');
  if(alvo==='desk')ok(!(await vis('#painel')),'no computador a legenda lateral some no motion');
  else ok(!(await p.evaluate(()=>document.getElementById('painel').classList.contains('aberto'))),'no celular o painel fecha ao abrir o motion');
  ok((await foco())==='toc-play','o foco vai para o botão de pausa',await foco());
  ok((await at('#toc-play','aria-label'))==='Pausar','o botão diz Pausar');
  ok(vooAbre,'a câmera voa ao abrir');
  // avanço sozinho
  const dur0=e.dur;
  await p.waitForFunction(()=>window.__grafo.toc.estado().i===1,null,{timeout:20000});
  const dt=(Date.now()-t0)/1000;
  console.log('  (passes de desenho por segundo neste teste: '+(((await I()).frame-f0)/dt).toFixed(1)+'; cada quadro da cena usa 9 passes)');
  ok(Math.abs(dt-dur0)<1.6,'o quadro 1 dura o tempo previsto ('+dur0.toFixed(1)+' s; medido '+dt.toFixed(1)+' s)');
  ok(await p.evaluate(()=>{const s=document.querySelectorAll('#toc-barra span');return s[0].classList.contains('feito')&&s[1].classList.contains('atual')}),'a barra marca o quadro feito e o atual');
  // cometa e voo
  await p.evaluate(()=>window.__grafo.toc.ir(5));
  await p.waitForTimeout(700);
  let i=await I();
  ok(i.voo&&i.cometa,'no quadro 6 a câmera voa e o cometa percorre a ligação',i);
  await p.waitForTimeout(4200);
  i=await I();
  ok(!i.voo&&i.cometa&&i.viagem,'o voo termina, a câmera segue em viagem e o ponto de luz refaz o caminho',i);
  {const a=await I();await p.waitForTimeout(600);const z=await I();ok(a.teta!==z.teta||a.r!==z.r,'com o quadro na tela, a câmera continua andando',[a,z]);}
  ok(/Prazo na trilha/.test(await p.evaluate(()=>{window.__grafo.toc.ir(17);return document.getElementById('toc-prazo').textContent})),'com trilha escolhida, a legenda da etapa mostra o prazo');
  // pausa e retomada pelo botão
  await p.click('#toc-play');
  e=await E();const tA=e.t,iA=e.i;
  ok(!e.tocando&&(await at('#toc-play','data-e'))==='pausado'&&(await at('#toc-play','aria-label'))==='Continuar','o botão pausa',e);
  await p.waitForTimeout(1500);
  ok((await E()).t===tA,'pausado, o tempo não anda');
  await p.waitForTimeout(3600);
  {const a=await I();await p.waitForTimeout(700);const z=await I();ok(a.teta===z.teta&&a.r===z.r&&!z.voo&&!z.cometa&&!z.viagem,'pausado, a câmera para e o ponto de luz some',[a,z]);}
  await p.click('#toc-play');
  await p.waitForTimeout(800);
  e=await E();
  ok(e.tocando&&(e.i>iA||e.t>tA),'o botão retoma',e);
  // teclado
  await p.evaluate(()=>document.activeElement.blur());
  await p.keyboard.press('Space');
  ok(!(await E()).tocando,'Espaço pausa');
  await p.keyboard.press('Space');
  ok((await E()).tocando,'Espaço retoma');
  const i0=(await E()).i;
  await p.keyboard.press('ArrowRight');
  ok((await E()).i===i0+1,'seta para a direita avança');
  await p.keyboard.press('ArrowLeft');await p.keyboard.press('ArrowLeft');
  ok((await E()).i===i0-1,'seta para a esquerda volta');
  // velocidade
  await p.click('#toc-vel');
  ok((await E()).vel===1.5&&(await p.evaluate(()=>document.getElementById('toc-vel').textContent))==='1,5×','a velocidade passa a 1,5×');
  await p.click('#toc-vel');await p.click('#toc-vel');
  ok((await E()).vel===1,'a velocidade volta a 1×');
  // segmento
  await p.evaluate(()=>document.querySelectorAll('#toc-barra span')[9].click());
  ok((await E()).i===9,'clicar num trecho da barra leva ao quadro 10');
  // toque na cena pausa
  await p.waitForTimeout(3200);
  const cx=alvo==='fone'?200:720, cy=alvo==='fone'?250:300;
  if(alvo==='fone'){await p.touchscreen.tap(cx,120)}else{await p.mouse.move(cx,cy);await p.mouse.down();await p.mouse.move(cx+60,cy+10,{steps:4});await p.mouse.up()}
  e=await E();
  ok(!e.tocando&&e.pausaAuto==='toque','mexer na cena pausa o motion',e);
  ok(await vis('#toc'),'e o tocador continua aberto');
  await p.evaluate(()=>window.__grafo.toc.tocar());
  // ficha
  await p.evaluate(()=>window.__grafo.toc.ir(8,true));
  await p.waitForTimeout(600);
  await p.click('#toc-ficha');
  await p.waitForTimeout(300);
  e=await E();
  ok(!e.tocando&&await vis('#ficha'),'o botão Ficha pausa e abre a ficha do item',e);
  ok((await p.evaluate(()=>document.querySelector('#ficha h2').textContent)).startsWith('M7'),'a ficha é a do item em foco');
  const caixa=await p.evaluate(()=>{const f=document.getElementById('ficha').getBoundingClientRect(),t=document.getElementById('toc').getBoundingClientRect();return {fb:Math.round(f.bottom),ft:Math.round(f.top),fl:Math.round(f.left),fr:Math.round(f.right),tt:Math.round(t.top),tl:Math.round(t.left),tr:Math.round(t.right)}});
  ok(caixa.fb<=caixa.tt||caixa.fl>=caixa.tr||caixa.fr<=caixa.tl,'a ficha não cobre o tocador',caixa);
  await p.click('#fecha');
  await p.waitForTimeout(200);
  e=await E();
  ok(e&&e.i===8&&!(await vis('#ficha'))&&(await foco())==='toc-ficha','fechar a ficha mantém o motion no quadro e devolve o foco',[e&&e.i,await foco()]);
  // clique num item da cena durante o motion
  if(alvo==='desk'){
    await p.waitForTimeout(1500);
    const q=await p.evaluate(()=>window.__grafo.cena().projetar('M8'));
    await p.mouse.click(q.x,q.y);
    await p.waitForTimeout(400);
    ok(await vis('#ficha')&&(await p.evaluate(()=>document.querySelector('#ficha h2').textContent)).startsWith('M8')&&!!(await E()),'clicar num item durante o motion abre a ficha dele e mantém o tocador');
    await p.click('#fecha');
  }
  // aba oculta
  await p.evaluate(()=>window.__grafo.toc.tocar());
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});
  e=await E();
  ok(!e.tocando&&e.pausaAuto==='aba','aba oculta pausa',e);
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))});
  ok((await E()).tocando,'aba de volta retoma');
  // pausa manual não retoma com a aba
  await p.click('#toc-play');
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))});
  ok(!(await E()).tocando,'pausa feita pela pessoa não é desfeita pela volta da aba');
  // fim
  await p.evaluate(()=>{const t=window.__grafo.toc;t.tocar();t.ir(32,true);t.tique(60)});
  e=await E();
  ok(e.fim&&!e.tocando&&(await at('#toc-play','data-e'))==='fim'&&(await at('#toc-play','aria-label'))==='Recomeçar','no fim o motion para e o botão diz Recomeçar',e);
  ok((await p.evaluate(()=>document.getElementById('voz').textContent))==='Fim da visão em motion.','o fim é anunciado ao leitor de tela');
  ok(await p.evaluate(()=>document.getElementById('toc-prox').disabled),'no último quadro o botão Próximo fica desligado');
  await p.click('#toc-play');
  e=await E();
  ok(e.i===0&&e.tocando,'Recomeçar volta ao quadro 1',e);
  // saída
  await p.evaluate(()=>document.getElementById('toc-play').focus());
  await p.keyboard.press('Escape');
  await p.waitForTimeout(300);
  ok((await E())===null&&!(await vis('#toc'))&&await vis('#vistas'),'Esc sai do motion e a barra de vistas volta');
  if(alvo==='desk')ok((await foco())==='motion-abre','o foco volta ao botão que abriu',await foco());
  ok(!(await I()).voo&&!(await I()).cometa,'ao sair, o voo e o cometa param');
  console.log(alvo+':',n,'conferências,',falhas.length,'falhas');
  console.log(logs.join('\n')||'sem log no console');
  await b.close();
  process.exit(falhas.length?1:0);
})();
