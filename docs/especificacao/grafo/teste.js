const {chromium}=require('playwright');const path=require('path');
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const alvo=process.argv[2]||'desk';
  const vp=alvo==='fone'?{width:400,height:820}:{width:1440,height:900};
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:alvo==='fone',isMobile:alvo==='fone'});
  const p=await ctx.newPage();
  const logs=[];
  p.on('console',m=>{const t=m.text();if(!/GPU stall|deprecated with r150/.test(t))logs.push(m.type()+': '+t)});
  p.on('pageerror',e=>logs.push('PAGEERROR: '+e.message));
  p.on('requestfailed',r=>logs.push('REQFAIL: '+r.url()));
  await p.goto('file://'+path.join(__dirname,'teste.html'));
  await p.waitForTimeout(6000);
  const info=await p.evaluate(()=>{const c=window.__grafo&&window.__grafo.cena();return c?JSON.stringify(c.info()):'SEM CENA'});
  console.log('info',info);
  await p.screenshot({path:path.join(__dirname,alvo+'-1.png')});
  const acoes=(process.argv[3]||'').split(',').filter(Boolean);
  let i=2;
  for(const a of acoes){
    if(a.startsWith('sel:')) await p.evaluate(id=>window.__grafo.selecionar(id),a.slice(4));
    else if(a.startsWith('vista:')) await p.click('#vistas [data-v="'+a.slice(6)+'"]');
    else if(a==='abre') await p.click('#abre');
    else if(a==='indice') await p.click('#t-ind');
    else if(a==='legenda') await p.click('#t-leg');
    else if(a==='limpa') await p.keyboard.press('Escape');
    else if(a==='aberto') await p.evaluate(()=>document.querySelector('#marcas button').click());
    else if(a.startsWith('trilha:')) await p.evaluate(n=>{const b=document.querySelectorAll('#trilhas button')[n];b.scrollIntoView({block:'center'});b.click()},Number(a.slice(7)));
    else if(a==='fim') await p.evaluate(()=>{const c=document.getElementById('aba-leg');c.scrollTop=c.scrollHeight});
    else if(a.startsWith('clique:')){const [x,y]=a.slice(7).split('x').map(Number);await p.mouse.click(x,y)}
    else if(a.startsWith('passa:')){const [x,y]=a.slice(6).split('x').map(Number);await p.mouse.move(x,y)}
    await p.waitForTimeout(3500);
    await p.screenshot({path:path.join(__dirname,alvo+'-'+(i++)+'.png')});
  }
  const med=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,sh:document.documentElement.scrollHeight,ch:document.documentElement.clientHeight,rot:document.querySelectorAll('.rot.v').length,ficha:!document.getElementById('ficha').hidden,trilha:document.getElementById('trilha-txt').textContent}));
  console.log('medidas',JSON.stringify(med));
  console.log(logs.join('\n'));
  await b.close();
})();
