// Economia de energia, movimento reduzido, "Percorrer o ciclo" e página sem a cena.
const L=require('./lib3.js');const path=require('path');
const falhas=[];let n=0;
function ok(c,msg,extra){n++;if(!c){falhas.push(msg);console.log('  FALHA',msg,extra!==undefined?JSON.stringify(extra):'')}else console.log('  ok',msg)}
const vis=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);return !!e&&!e.hidden&&e.offsetParent!==null},sel);
async function energia(){
  console.log('energia');
  // tela pequena, para o desenho por software passar de 30 quadros por segundo e o freio aparecer
  const {chromium}=require('playwright');
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const ctx=await b.newContext({viewport:{width:300,height:220},deviceScaleFactor:1});
  const p=await ctx.newPage();const logs=[];
  p.on('pageerror',e=>logs.push('PAGEERROR: '+e.message));
  await p.goto('file://'+path.join(__dirname,'teste.html'));
  await p.waitForTimeout(3000);
  const taxa=async ms=>{const a=(await L.info(p)).frame;const t=Date.now();await p.waitForTimeout(ms);const z=(await L.info(p)).frame;return (z-a)/9/((Date.now()-t)/1000)};
  await p.evaluate(()=>{const l=window.__grafo.cena().limites;l.ocio=2500;l.repouso=7000});
  await p.mouse.move(100,100);
  const ativa=await taxa(1500);
  let i=await L.info(p);
  ok(i.modo==='ativo','logo depois de mexer, o modo é ativo',i.modo);
  await p.waitForTimeout(1600);
  const ociosa=await taxa(2000);
  i=await L.info(p);
  ok(i.modo==='ocioso','sem ação, o modo passa a ocioso',i.modo);
  console.log('  (quadros por segundo: ativo '+ativa.toFixed(1)+', ocioso '+ociosa.toFixed(1)+')');
  ok(ociosa<=34,'ocioso, a cena desenha no máximo cerca de 30 vezes por segundo',ociosa);
  if(ativa>36)ok(ociosa<ativa*0.9,'ocioso desenha menos que ativo',[ativa,ociosa]);
  await p.waitForTimeout(3500);
  i=await L.info(p);
  const parada=await taxa(1500);
  ok(i.modo==='repouso'&&await vis(p,'#repouso'),'depois, a cena entra em repouso e avisa',i.modo);
  ok(parada===0,'em repouso a cena não desenha',parada);
  await p.mouse.move(150,120);
  await p.waitForTimeout(600);
  i=await L.info(p);
  ok(i.modo==='ativo'&&!(await vis(p,'#repouso')),'mover o ponteiro acorda a cena',i.modo);
  // o motion tocando não deixa a cena dormir
  await p.evaluate(()=>window.__grafo.toc.abrir('motion'));
  await p.waitForTimeout(8500);
  i=await L.info(p);
  ok(i.modo==='ativo','com o motion tocando a cena não entra em repouso',i.modo);
  await p.evaluate(()=>window.__grafo.toc.pausar());
  await p.waitForTimeout(8000);
  i=await L.info(p);
  ok(i.modo==='repouso','com o motion pausado e sem ação, a cena entra em repouso',i.modo);
  await p.keyboard.press('Space');
  await p.waitForTimeout(500);
  i=await L.info(p);
  ok(i.modo==='ativo'&&(await L.est(p)).tocando,'uma tecla acorda a cena e retoma o motion',i.modo);
  console.log(logs.join('\n')||'  sem erro de página');
  await b.close();
}
async function reduz(){
  console.log('movimento reduzido');
  const {b,p,logs}=await L.abrir('desk',{reduz:true});
  const r=await p.evaluate(()=>{window.__grafo.toc.abrir('motion');window.__grafo.toc.ir(5);const i=window.__grafo.cena().info();return {voo:i.voo,cometa:i.cometa}});
  ok(!r.voo&&!r.cometa,'com movimento reduzido não há voo nem cometa: o quadro entra por corte',r);
  await p.waitForTimeout(900);
  const q=await p.evaluate(()=>{const c=window.__grafo.cena(),a=c.projetar('M4');return {x:Math.round(a.x),y:Math.round(a.y)}});
  ok(q.x>96&&q.x<1344&&q.y>100&&q.y<700,'o assunto já está enquadrado',q);
  const t1=(await L.info(p)).teta;await p.waitForTimeout(1500);const t2=(await L.info(p)).teta;
  ok(t1===t2,'a câmera fica parada',[t1,t2]);
  const av=()=>p.evaluate(()=>{const a=document.getElementById('toc-aviso'),b=document.getElementById('toc-mov');return {aviso:a.hidden?'':document.getElementById('toc-aviso-txt').textContent,ligar:!a.hidden&&document.getElementById('toc-ligar').offsetParent!==null,press:b.getAttribute('aria-pressed'),rot:b.getAttribute('aria-label'),vis:!b.hidden&&b.offsetParent!==null}});
  let m=await av();
  ok(m.vis&&m.press==='false'&&/^Movimento desligado/.test(m.rot),'o botão Movimento aparece desligado',m);
  ok(/O seu aparelho pede menos movimento/.test(m.aviso)&&m.ligar,'o tocador avisa que o aparelho pede menos movimento e mostra o botão Ligar o movimento',m);
  ok((await L.est(p)).mov===false,'o estado diz movimento desligado');
  await p.click('#toc-ligar');
  await p.waitForTimeout(1600);
  m=await av();let i1=await L.info(p);
  ok(m.press==='true'&&m.aviso===''&&(await L.est(p)).mov===true,'um toque em Ligar o movimento liga e tira o aviso',m);
  ok((await p.evaluate(()=>document.activeElement.id))==='toc-mov','o foco vai para o botão Movimento');
  await p.waitForTimeout(900);let i2=await L.info(p);
  ok(i2.viagem&&!i2.reduz&&(i1.teta!==i2.teta||i1.r!==i2.r),'com o movimento ligado, a câmera anda',[i1,i2]);
  await p.evaluate(()=>window.__grafo.toc.ir(5));await p.waitForTimeout(500);i1=await L.info(p);
  ok(i1.voo&&i1.cometa,'e o voo e o ponto de luz voltam',i1);
  // volta ao começo do quadro 6 e desliga no mesmo instante, para as duas leituras caírem no mesmo quadro
  await p.evaluate(()=>{window.__grafo.toc.ir(5);document.getElementById('toc-mov').click()});
  await p.waitForTimeout(300);
  m=await av();i1=await L.info(p);await p.waitForTimeout(900);i2=await L.info(p);
  ok((await L.est(p)).i===5,'(as duas leituras caem no quadro 6)');
  ok(m.press==='false'&&m.aviso==='Movimento desligado. Os quadros trocam por corte.','outro toque desliga e o aviso diz que foi desligado',m);
  ok(!i2.voo&&!i2.cometa&&!i2.viagem&&i1.teta===i2.teta&&i1.r===i2.r,'desligado, a câmera para na hora',[i1,i2]);
  await p.evaluate(()=>window.__grafo.toc.ir(5));
  await p.evaluate(()=>window.__grafo.toc.tique(30));
  ok((await L.est(p)).i===6,'o motion continua avançando, quadro a quadro');
  ok(!(await p.evaluate(()=>document.getElementById('toc-leg').classList.contains('entra'))),'a legenda entra sem animação');
  console.log(logs.join('\n')||'  sem log no console');
  await b.close();
}
async function movimento(alvo){
  console.log('botão Movimento sem pedido do aparelho, '+alvo);
  const {b,p,logs}=await L.abrir(alvo);
  await p.evaluate(()=>window.__grafo.toc.abrir('motion'));
  await p.waitForTimeout(600);
  const m=await p.evaluate(()=>{const a=document.getElementById('toc-aviso'),b=document.getElementById('toc-mov'),r=b.getBoundingClientRect(),c=document.getElementById('toc-ctl').getBoundingClientRect(),pl=document.getElementById('toc-play').getBoundingClientRect();return {pw:Math.round(pl.width),ph:Math.round(pl.height),aviso:a.hidden,press:b.getAttribute('aria-pressed'),w:Math.round(r.width),h:Math.round(r.height),dentro:r.left>=c.left-1&&r.right<=c.right+1,sobra:document.getElementById('toc-ctl').scrollWidth-document.getElementById('toc-ctl').clientWidth}});
  ok(m.press==='true'&&m.aviso,'o motion abre com o movimento ligado e sem aviso',m);
  ok(m.w>=m.pw&&m.h>=m.ph&&m.dentro&&m.sobra<=0,'o botão Movimento cabe na barra do tocador e é do tamanho dos outros botões',m);
  await p.waitForTimeout(3200);
  const a=await L.info(p);await p.waitForTimeout(700);const z=await L.info(p);
  ok(!z.voo&&z.viagem&&(a.teta!==z.teta||a.r!==z.r),'depois do voo, a câmera continua andando',[a,z]);
  await p.evaluate(()=>window.__grafo.toc.movimento(false));
  await p.waitForTimeout(300);
  const d=await p.evaluate(()=>({aviso:document.getElementById('toc-aviso-txt').textContent,mov:window.__grafo.toc.estado().mov}));
  ok(d.mov===false&&d.aviso==='Movimento desligado. Os quadros trocam por corte.','desligar pelo botão vale mesmo sem pedido do aparelho',d);
  console.log(logs.join('\n')||'  sem log no console');
  await b.close();
}
async function ciclo(alvo){
  console.log('percorrer o ciclo, '+alvo);
  const {b,p,logs}=await L.abrir(alvo);
  if(alvo==='fone'){await p.click('#abre');await p.waitForTimeout(300)}
  await p.evaluate(()=>document.getElementById('passeio').click());
  await p.waitForTimeout(500);
  let e=await L.est(p);
  ok(e.prog==='ciclo'&&e.n===24&&e.i===0&&e.tocando,'abre no passo 1 de 24',e);
  ok(await vis(p,'#ficha')&&await vis(p,'#toc'),'a ficha e o tocador aparecem');
  ok(!(await vis(p,'#toc-ficha')),'o botão Ficha não aparece no ciclo');
  if(alvo==='fone')ok(!(await p.evaluate(()=>document.getElementById('painel').classList.contains('aberto'))),'no celular o painel fecha');
  const cx=await p.evaluate(()=>{const f=document.getElementById('ficha').getBoundingClientRect(),t=document.getElementById('toc').getBoundingClientRect();return {fb:Math.round(f.bottom),fl:Math.round(f.left),fr:Math.round(f.right),tt:Math.round(t.top),tl:Math.round(t.left),tr:Math.round(t.right),fh:Math.round(f.height)}});
  ok(cx.fb<=cx.tt||cx.fl>=cx.tr||cx.fr<=cx.tl,'a ficha não cobre o tocador nem é coberta por ele',cx);
  // duração proporcional ao texto
  const durs=await p.evaluate(()=>{const t=window.__grafo.toc,o=[];for(let k=0;k<24;k++){t.ir(k,true);o.push(+t.estado().dur.toFixed(1))}t.ir(0);return o});
  console.log('  (tempo de cada passo, em segundos: '+durs.join(' ')+'; soma '+durs.reduce((a,b)=>a+b,0).toFixed(0)+' s)');
  ok(Math.min(...durs)>=4.5&&Math.max(...durs)<=11&&new Set(durs).size>3,'o tempo de cada passo segue o tamanho do texto, de 4,5 a 11 s');
  // percorre os 24 passos pelo relógio do tocador
  const passos=await p.evaluate(()=>{const t=window.__grafo.toc,v=[];for(let k=0;k<24;k++){v.push([t.estado().foco,document.querySelector('#ficha h2').textContent,document.querySelector('#ficha .passo').textContent]);t.tique(11.5)}return v});
  const R=await p.evaluate(()=>window.__grafo.toc.estado());
  ok(passos.length===24&&passos.every((x,k)=>x[2].includes('passo '+(k+1)+' de 24')),'os 24 passos passam em ordem, cada um com a sua ficha');
  ok(R.fim&&!R.tocando&&R.i===23,'no fim o ciclo para no passo 24 e avisa',R);
  ok((await p.evaluate(()=>document.getElementById('voz').textContent))==='Fim do ciclo.','o fim é anunciado');
  await p.click('#toc-ant');
  e=await L.est(p);
  ok(e.i===22&&!e.fim,'Anterior volta um passo',e);
  await p.click('#toc-play');
  ok((await L.est(p)).tocando,'Continuar retoma');
  await p.click('#toc-sai');
  await p.waitForTimeout(300);
  ok((await L.est(p))===null&&!(await vis(p,'#ficha'))&&!(await vis(p,'#toc')),'Sair fecha o tocador e a ficha');
  // escolher item no índice sai do ciclo
  await p.evaluate(()=>document.getElementById('passeio').click());
  await p.evaluate(()=>window.__grafo.selecionar('M1'));
  console.log(logs.join('\n')||'  sem log no console');
  await b.close();
}
async function semgl(){
  console.log('sem a cena');
  const {b,p,logs}=await L.abrir('desk',{semgl:true,espera:2500});
  ok((await p.evaluate(()=>window.__grafo.cena()))===null,'a cena não abre');
  ok(!(await vis(p,'#motion-abre')),'o botão Visão em motion some');
  ok(await vis(p,'#passeio'),'o botão Percorrer o ciclo continua');
  await p.evaluate(()=>document.getElementById('passeio').click());
  await p.waitForTimeout(500);
  const e=await L.est(p);const d=e.dur;
  ok(e.prog==='ciclo'&&await vis(p,'#ficha'),'o ciclo abre com a ficha',e);
  await p.waitForFunction(()=>window.__grafo.toc.estado().i===1,null,{timeout:15000});
  ok(true,'sem a cena, o ciclo avança pelo temporizador ('+d.toFixed(1)+' s no passo 1)');
  await p.click('#toc-play');const t=(await L.est(p)).t;await p.waitForTimeout(1200);
  ok((await L.est(p)).t===t,'e a pausa funciona');
  console.log(logs.filter(l=>!/WebGL|webgl|THREE/.test(l)).join('\n')||'  sem erro fora o aviso de WebGL');
  await b.close();
}
(async()=>{
  const qual=process.argv[2]||'tudo';
  if(qual==='tudo'||qual==='energia')await energia();
  if(qual==='tudo'||qual==='reduz')await reduz();
  if(qual==='tudo'||qual==='mov'){await movimento('desk');await movimento('fone')}
  if(qual==='tudo'||qual==='ciclo'){await ciclo('desk');await ciclo('fone')}
  if(qual==='tudo'||qual==='semgl')await semgl();
  console.log(n,'conferências,',falhas.length,'falhas');
  process.exit(falhas.length?1:0);
})();
