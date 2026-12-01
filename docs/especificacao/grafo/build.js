const fs=require('fs');const d=__dirname;
let h=fs.readFileSync(d+'/shell.html','utf8');
const dados=fs.readFileSync(d+'/grafo-data.js','utf8').replace(/\nif \(typeof module[^\n]*\n?$/,'\n');
const app=fs.readFileSync(d+'/app.js','utf8');
if(/<\/script/i.test(dados+app)) throw new Error('fecha script dentro do codigo');
h=h.replace('/*DADOS*/',()=>dados).replace('/*APP*/',()=>app);
fs.writeFileSync(d+'/grafo-sistema-novo.html',h);
console.log('ok',h.length,'bytes');
fs.writeFileSync(d+'/teste.html','<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"></head><body>'+h+'</body></html>');
/* roteiro da visão em motion, quadro a quadro */
const roteiro=require('./roteiro.js').gerar(require('./grafo-data.js'));
fs.writeFileSync(d+'/roteiro-motion.md',roteiro);
console.log('roteiro-motion.md',roteiro.length,'caracteres');
