# 10. Avaliar o legado de preços para o M6

Type: research
Status: resolved
Blocked by: nenhum
Modo: AFK (agente sozinho)
Onde: nuvem
Motores: M6

## Question

A diretriz é reaproveitar o legado só por critério técnico. O que, nos clientes de preço do repositório Extrema (PNCP, BPS, CMED e outros) e em `tools/preparatoria/precos.py` do nucleo-gestor, serve de base para o M6?
Critérios: funciona hoje contra a fonte; tem teste; não traz regra de preço escrita no código; segue a regra por rito da fundação, seção 4.4.
Saída: uma tabela por componente, com veredito (reaproveitar, adaptar, descartar) e a evidência.

Fontes de partida: Extrema: tools/, scripts/, CLAUDE.md; nucleo-gestor: tools/preparatoria/precos.py e testes.

## Answer

Resolvido em 02/12/2026 por pesquisa (agente sozinho). Nota completa: [pesquisa/10-legado-de-precos.md](../pesquisa/10-legado-de-precos.md).

- **Adaptar** a estatística da cesta de `tools/preparatoria/precos.py` (nucleo-gestor): Decimal, média, mediana e menor lado a lado, discrepante sinalizado sem exclusão. Ela tem 63 testes aprovados sem rede. Problema: padrão "mediana" escrito no código (precos.py:188; cli.py:199), sem noção de rito, e limiares fixos. O M6 deve ler o método do M1, por rito (fundação, 4.4).
- **Adaptar** o `ClientePNCP` do mesmo arquivo como base da busca. Ele nunca foi validado em rede (precos.py:245-250) e só extrai o valor total, não o preço unitário.
- **Descartar como código** os clientes do repositório Extrema (PNCP engole erro; ANP chama página HTML; BPS não é carregado; SINAPI e SICRO adivinham arquivo). Levar ao M1 duas ideias: o catálogo de fontes de preço e a regra do teto CMED.
- Não há cliente de Compras.gov em nenhum dos dois repositórios.
