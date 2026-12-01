const {chromium}=require('playwright');const path=require('path');
exports.abrir=async function(alvo,opc){
  opc=opc||{};
  const args=opc.semgl?['--disable-gpu','--disable-webgl','--disable-webgl2']:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
  const b=await chromium.launch({args});
  const vp=alvo==='fone'?{width:400,height:820}:(alvo==='tablet'?{width:820,height:1100}:{width:1440,height:900});
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:alvo==='fone',isMobile:alvo==='fone',reducedMotion:opc.reduz?'reduce':'no-preference'});
  const p=await ctx.newPage();
  const logs=[];
  p.on('console',m=>{const t=m.text();if(!/GPU stall|deprecated with r150/.test(t))logs.push(m.type()+': '+t)});
  p.on('pageerror',e=>logs.push('PAGEERROR: '+e.message));
  await p.goto('file://'+path.join(__dirname,opc.arq||'teste.html'));
  await p.waitForTimeout(opc.espera||4000);
  return {b,p,logs,vp};
};
exports.est=p=>p.evaluate(()=>window.__grafo.toc.estado());
exports.info=p=>p.evaluate(()=>{const c=window.__grafo.cena();if(!c)return null;const i=c.info();return {modo:i.modo,voo:i.voo,cometa:i.cometa,viagem:i.viagem,reduz:i.reduz,razao:i.razao,frame:i.render.frame,r:+i.cam.r.toFixed(2),teta:+i.cam.teta.toFixed(3)}});
