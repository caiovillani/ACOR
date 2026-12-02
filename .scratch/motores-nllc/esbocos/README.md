# Esboços do mapa

- `mapa.png` e `mapa.svg`: os 14 tickets, os bloqueios, a névoa e o destino.
- `storyboard.png` e `storyboard.svg`: as sessões em ordem, com o que entra, o que sai e o que cada uma destrava.

Os esboços são gerados por código, a partir de `tickets.py`. Para refazer, nesta pasta:

```
python esboco_mapa.py mapa.svg
python esboco_storyboard.py storyboard.svg
node render.js mapa.svg mapa.png 2
node render.js storyboard.svg storyboard.png 2
```

`render.js` usa o Playwright. Atenção: `python tickets.py <pasta>` reescreve os arquivos de ticket e apaga as respostas gravadas neles. Use só para gerar tickets novos numa pasta vazia.
