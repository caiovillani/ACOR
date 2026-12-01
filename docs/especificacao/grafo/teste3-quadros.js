// Composição de cada quadro do motion: o assunto fica na área livre da tela, entre o título e a legenda?
// Uso: node teste3-quadros.js [desk|fone|tablet]. Grava uma imagem de cada quadro na pasta q/.
const L=require('./lib3.js');const path=require('path');
require('fs').mkdirSync(path.join(__dirname,'q'),{recursive:true});
(async()=>{
  const alvo=process.argv[2]||'desk';
  const {b,p,logs,vp}=await L.abrir(alvo);
  await p.click('#motion-abre');
  await p.waitForTimeout(500);
  await p.evaluate(()=>window.__grafo.toc.pausar());
  const n=(await L.est(p)).n;
  let ruins=0;
  for(let i=0;i<n;i++){
    await p.evaluate(i=>{window.__grafo.toc.ir(i,true)},i);
    await p.waitForTimeout(900);
    const r=await p.evaluate(()=>{
      const g=window.__grafo,c=g.cena(),e=g.toc.estado();
      const topo=document.getElementById('topo').getBoundingClientRect().bottom;
      const toc=document.getElementById('toc').getBoundingClientRect();
      const W=document.getElementById('app').clientWidth;
      const pr=id=>{const q=c.projetar(id);return {id,x:Math.round(q.x),y:Math.round(q.y),z:q.z}};
      const est=W<=760;const dentro=q=>q.z<1&&q.x>24&&q.x<W-24&&q.y>(est?topo+16:92)&&q.y<toc.top-14&&!(q.x<350&&q.y<topo+10);
      const o={i:e.i+1,tit:document.getElementById('toc-tit').textContent,dur:+e.dur.toFixed(1),topo:Math.round(topo),tocTop:Math.round(toc.top),tocH:Math.round(toc.height)};
      const pts=[];
      if(e.foco)pts.push(pr(e.foco));
      if(e.lig)e.lig.forEach(id=>{if(id!==e.foco)pts.push(pr(id))});(e.enq||[]).forEach(id=>{if(!pts.some(q=>q.id===id))pts.push(pr(id))});
      o.pts=pts.map(q=>q.id+'@'+q.x+','+q.y+(dentro(q)?'':' FORA'));
      o.fora=pts.filter(q=>!dentro(q)).length;
      if(e.conj){const cj=e.conj.map(pr);o.conj=cj.filter(dentro).length+'/'+cj.length;o.conjFora=cj.filter(q=>!dentro(q)).map(q=>q.id+'@'+q.x+','+q.y);if(cj.filter(dentro).length<cj.length)o.fora+=cj.length-cj.filter(dentro).length}
      o.rot=document.querySelectorAll('.rot.v').length;
      const f=e.foco&&[...document.querySelectorAll('.rot.forte.v')].length;
      o.rotFoco=e.foco?f:null;
      return o;
    });
    if(r.fora)ruins++;
    console.log(String(r.i).padStart(2,'0'),r.tit.padEnd(34).slice(0,34),r.dur+'s',r.pts.join(' | '),r.conj?('conj '+r.conj+' '+r.conjFora.join(' ')):'','rot',r.rot,r.rotFoco===0?'SEM ROTULO DO FOCO':'');
    await p.screenshot({path:path.join(__dirname,'q',alvo+'-'+String(i+1).padStart(2,'0')+'.png')});
  }
  console.log('quadros com algo fora:',ruins,'de',n);
  console.log(logs.join('\n')||'sem log');
  await b.close();
})();
