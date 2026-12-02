# Esboços do mapa

- `mapa.png` e `mapa.svg`: os 14 tickets, os bloqueios, a névoa e o destino.
- `storyboard.png` e `storyboard.svg`: as sessões em ordem, com o que entra, o que sai e o que cada uma destrava.

Os esboços são gerados por código. Do `tickets.py` eles tiram só tipo, modo, lugar e bloqueios de cada ticket. O texto dos tickets em `tickets.py` é o de 02/12/2026, antes das respostas e da auditoria; a fonte viva é `../issues/`. Para refazer, nesta pasta:

```
python esboco_mapa.py mapa.svg
python esboco_storyboard.py storyboard.svg
node render.js mapa.svg mapa.png 2
node render.js storyboard.svg storyboard.png 2
```

`render.js` usa o Playwright. Atenção: `python tickets.py <pasta>` reescreve os arquivos de ticket e apaga as respostas gravadas neles. Use só para gerar tickets novos numa pasta vazia.

## Histórico

- 02/12/2026, auditoria W1 ([registro da auditoria](../auditoria-2026-12-02.md)): borda grossa e contagem da fronteira passam a ser calculadas, e o 12 aparece livre (W1-13); névoa igual à do `map.md` (W1-06); rótulo do 03 cabe na caixa (W1-15); `esboco_mapa.py` chama o mesmo Python que o roda, para funcionar com `py -3.13` no Windows (W1-16); storyboard cita o nucleo-gestor entre as fontes do quadro 1 (W1-14); este README avisa que o texto de `tickets.py` não é a fonte viva (W1-17).
