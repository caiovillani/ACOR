const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
const URL='file://'+path.join(__dirname,'teste.html');
const ativo=()=>{const a=document.activeElement;return a?(a.id||a.tagName+':'+(a.textContent||'').slice(0,30)):'nada'};
(async()=>{
  // 1. sem WebGL: índice, busca, ficha, Esc e retorno do foco
  let b=await chromium.launch({args:['--disable-3d-apis']});
  let p=await b.newPage({viewport:{width:1280,height:800}});
  let logs=[];p.on('pageerror',e=>logs.push('PAGEERROR: '+e.message));
  await p.goto(URL);await p.waitForTimeout(2500);
  let r=await p.evaluate(()=>({aviso:!document.getElementById('aviso').hidden,avisoTxt:document.getElementById('aviso-txt').textContent,indice:!document.getElementById('aba-ind').hidden,itens:document.querySelectorAll('#lista .lin').length,cena:!!window.__grafo.cena(),vistas:document.getElementById('vistas').hidden}));
  await p.focus('#lista .lin >> nth=4');await p.keyboard.press('Enter');await p.waitForTimeout(300);
  r.ficha=await p.evaluate(()=>document.querySelector('#ficha h2').textContent);
  r.focoNaFicha=await p.evaluate(ativo);
  await p.keyboard.press('Escape');await p.waitForTimeout(200);
  r.fichaFechou=await p.evaluate(()=>document.getElementById('ficha').hidden);
  r.focoVoltou=await p.evaluate(ativo);
  await p.fill('#busca','preco');await p.waitForTimeout(200);
  r.busca=await p.evaluate(()=>Array.from(document.querySelectorAll('#lista .lin .nome')).map(e=>e.textContent));
  console.log('1 SEM WEBGL',JSON.stringify(r),logs.join('|')||'sem erro');
  await p.screenshot({path:path.join(__dirname,'semgl.png')});
  await b.close();

  // 2. teclado com a cena: abas por seta, índice, ficha, chip, Esc
  b=await chromium.launch({args:GL});
  let ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});
  p=await ctx.newPage();logs=[];p.on('pageerror',e=>logs.push('PAGEERROR: '+e.message));
  await p.goto(URL);await p.waitForTimeout(3000);
  await p.focus('#t-leg');await p.keyboard.press('ArrowRight');
  const k={};
  k.abaIndice=await p.evaluate(()=>document.getElementById('t-ind').getAttribute('aria-selected')+'/'+document.activeElement.id+'/'+document.getElementById('t-leg').tabIndex);
  await p.focus('#lista .lin >> nth=0');await p.keyboard.press('Enter');await p.waitForTimeout(400);
  k.ficha1=await p.evaluate(()=>document.querySelector('#ficha h2').textContent);k.foco1=await p.evaluate(ativo);
  await p.keyboard.press('Tab');k.tab1=await p.evaluate(ativo);
  await p.keyboard.press('Enter');await p.waitForTimeout(400);
  k.ficha2=await p.evaluate(()=>document.querySelector('#ficha h2').textContent);k.foco2=await p.evaluate(ativo);
  await p.keyboard.press('Escape');await p.waitForTimeout(300);
  k.fechou=await p.evaluate(()=>document.getElementById('ficha').hidden);k.focoFim=await p.evaluate(ativo);
  await p.keyboard.press('ArrowLeft');
  k.abaLegenda=await p.evaluate(()=>document.getElementById('t-leg').getAttribute('aria-selected')+'/'+document.activeElement.id);
  k.voz=await p.evaluate(()=>{window.__grafo.selecionar('M2');return document.getElementById('voz').textContent});
  k.canvas=await p.evaluate(()=>document.getElementById('gl').getAttribute('role'));
  k.vivo=await p.evaluate(()=>document.getElementById('ficha-corpo').getAttribute('aria-live'));
  console.log('2 TECLADO',JSON.stringify(k),logs.join('|')||'sem erro');

  // 3. passeio com movimento reduzido
  await p.keyboard.press('Escape');
  await p.click('#passeio');await p.waitForTimeout(400);
  await p.evaluate(()=>{for(let k=0;k<7;k++)window.__grafo.toc.tique(11.5)});await p.waitForTimeout(600);
  const passo=await p.evaluate(()=>({passo:document.querySelector('#ficha .passo')&&document.querySelector('#ficha .passo').textContent,h2:document.querySelector('#ficha h2').textContent,toc:JSON.stringify(window.__grafo.toc.estado()),voo:window.__grafo.cena().info().voo}));
  console.log('3 PASSEIO',JSON.stringify(passo));
  await p.screenshot({path:path.join(__dirname,'passeio.png')});
  await p.click('#toc-sai');
  await p.click('#vistas [data-v="geral"]');await p.waitForTimeout(800);
  const antes=await p.evaluate(()=>JSON.stringify(window.__grafo.cena().info().cam));
  await p.mouse.move(700,400);await p.mouse.down();await p.mouse.move(820,430,{steps:6});await p.mouse.up();
  await p.mouse.wheel(0,-400);await p.waitForTimeout(600);
  const depois=await p.evaluate(()=>JSON.stringify(window.__grafo.cena().info().cam));
  console.log('3 CAMERA mudou',antes!==depois,logs.join('|')||'sem erro');

  // 4. perda e volta do contexto gráfico
  const perda=await p.evaluate(async()=>{
    const c=document.getElementById('gl'),gl=c.getContext('webgl2'),ext=gl.getExtension('WEBGL_lose_context');
    const o={};ext.loseContext();await new Promise(r=>setTimeout(r,700));
    o.aviso=!document.getElementById('aviso').hidden;o.txt=document.getElementById('aviso-txt').textContent;o.info=JSON.stringify(window.__grafo.cena().info().perdida);
    ext.restoreContext();await new Promise(r=>setTimeout(r,2500));
    o.avisoDepois=!document.getElementById('aviso').hidden;o.cena=!!window.__grafo.cena();o.perdidaDepois=window.__grafo.cena()&&window.__grafo.cena().info().perdida;o.frame=window.__grafo.cena().info().render.frame;
    return o;});
  console.log('4 PERDA E VOLTA',JSON.stringify(perda),logs.join('|')||'sem erro');
  await p.waitForTimeout(1500);
  await p.screenshot({path:path.join(__dirname,'volta.png')});
  // 4b. perda sem volta
  const semVolta=await p.evaluate(async()=>{
    const c=document.getElementById('gl'),gl=c.getContext('webgl2'),ext=gl.getExtension('WEBGL_lose_context');
    window.__grafo.toc.abrir('motion');const antes=!!window.__grafo.toc.estado();
    ext.loseContext();await new Promise(r=>setTimeout(r,7000));
    return {motionAntes:antes,motionDepois:window.__grafo.toc.estado(),tocEscondido:document.getElementById('toc').hidden,botaoMotionEscondido:document.getElementById('motion-abre').hidden,aviso:!document.getElementById('aviso').hidden,txt:document.getElementById('aviso-txt').textContent,cena:!!window.__grafo.cena(),indice:!document.getElementById('aba-ind').hidden,canvas:document.getElementById('gl').style.visibility};});
  console.log('4b PERDA SEM VOLTA',JSON.stringify(semVolta),logs.join('|')||'sem erro');
  await b.close();

  // 5. erro de shader: cópia da página com um shader quebrado
  const h=fs.readFileSync(path.join(__dirname,'teste.html'),'utf8');
  const alvo="'  float ndv = clamp(dot(N, V), 0.0, 1.0);',";
  if(h.split(alvo).length!==2) throw new Error('alvo do teste de shader não achado');
  fs.writeFileSync(path.join(__dirname,'teste-shader.html'),h.replace(alvo,"'  float ndv = clampo(dot(N, V), 0.0, 1.0);',"));
  b=await chromium.launch({args:GL});
  p=await b.newPage({viewport:{width:1280,height:800}});logs=[];p.on('pageerror',e=>logs.push('PAGEERROR: '+e.message));
  await p.goto('file://'+path.join(__dirname,'teste-shader.html'));await p.waitForTimeout(4000);
  const sh=await p.evaluate(()=>({aviso:!document.getElementById('aviso').hidden,txt:document.getElementById('aviso-txt').textContent,cena:!!window.__grafo.cena(),indice:!document.getElementById('aba-ind').hidden,itens:document.querySelectorAll('#lista .lin').length,canvas:document.getElementById('gl').style.visibility}));
  console.log('5 ERRO DE SHADER',JSON.stringify(sh),logs.join('|')||'sem erro');
  await p.screenshot({path:path.join(__dirname,'shader.png')});
  await b.close();
})();
