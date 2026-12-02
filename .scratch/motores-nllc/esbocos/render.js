// node render.js entrada.svg saida.png escala
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [, , svgPath, pngPath, escala] = process.argv;
  const svg = fs.readFileSync(svgPath, 'utf8');
  const m = svg.match(/width="(\d+)" height="(\d+)"/);
  const w = +m[1], h = +m[2];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: +(escala || 1) });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: pngPath, clip: { x: 0, y: 0, width: w, height: h } });
  await b.close();
})();
