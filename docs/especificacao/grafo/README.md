# Grafo do sistema novo

Situação: proposta para revisão, versão 2, de 30/11/2026.

Esta pasta guarda as fontes da página que desenha o sistema novo de compras da CMSMRI em três dimensões. A página mostra quatro camadas: as normas, a fundação (M1 a M3), os motores (M4 a M12) e o processo oficial da Secretaria de Saúde. Nenhum motor foi construído. O desenho é da arquitetura proposta.

Página publicada: <https://claude.ai/artifact/AuxoPVxpJZQoGNKosEhi4B>. O endereço é privado. Só abre para o dono e para quem ele convidar.

## Arquivos

| Arquivo | O que é |
| --- | --- |
| `grafo-data.js` | O modelo: itens, ligações, prazos por trilha, perguntas em aberto e fontes. É o único arquivo que muda quando a arquitetura muda |
| `app.js` | A cena (three.js r160 e shaders em GLSL), a legenda, o índice e as fichas |
| `shell.html` | A estrutura e o estilo da página |
| `build.js` | Junta os três arquivos acima em `grafo-sistema-novo.html` |
| `confere.js` | Compara o modelo com a especificação da fundação e com o macrofluxo |
| `teste.js` e `teste2.js` | Testes da página em navegador sem tela (Playwright) |

## Como usar

```
node confere.js      # confere o modelo. Sai com código 1 se houver falha
node build.js        # gera grafo-sistema-novo.html e teste.html
node teste2.js       # precisa do Playwright com Chromium
```

Os arquivos gerados não entram no git.

## Quando atualizar

Atualize `grafo-data.js` quando mudar um motor, uma etapa, um prazo, uma norma ou uma pergunta em aberto em [fundacao-m1-m3.md](../fundacao-m1-m3.md) ou em [macrofluxo.md](../macrofluxo.md). Depois rode `confere.js`, rode `build.js` e publique a página de novo no mesmo endereço.

## O que a conferência cobre

`confere.js` lê os dois documentos desta pasta de especificação e confere por código:

- os prazos e quem age nas etapas E01 a E11, contra a tabela 6.3;
- a cadeia das etapas, da E01 à E11, sem salto;
- a soma das janelas da E03 à E10, contra a frase da seção 6.3;
- as sete normas do primeiro carregamento, contra a tabela 4.2;
- a regra de que o M3 só lê o histórico do M2, contra a seção 7;
- as nove perguntas em aberto da seção 8;
- as 24 setas e as quatro rotinas do macrofluxo;
- a integridade do modelo e a ausência de formatos de dado pessoal nos textos.

A conferência não cobre as ligações que vêm do documento central do projeto e da Resolução SMS nº 07/2026. Essas foram lidas por pessoa e por IA. A ficha de cada item diz a fonte das suas ligações. A Resolução foi lida na transcrição por OCR. Em divergência, o PDF prevalece.

## O que o grafo não mostra

- O fluxo de dispensa e de inexigibilidade (Resolução 07, art. 5º), que ainda não foi desenhado.
- Os passos internos da fase externa, que são da Gerência de Compras e Licitações.
- O motor atual do nucleo-gestor, as skills do repositório Extrema e os processos já feitos, que ficam como acervo e casos de teste.

## Histórico

| Data | Versão | O que mudou | Por quê |
| --- | --- | --- | --- |
| 30/11/2026 | 1 | Primeira publicação: 72 itens e 149 ligações | Pedido do coordenador |
| 30/11/2026 | 2 | O M3 passou a só ler o histórico do M2. Antes a ligação dizia "lê e grava" | A especificação, seção 7, diz que o M3 não grava nada no processo |
| 30/11/2026 | 2 | Entrou o item "Aprovação e assinatura da Coordenação", entre o M8 e o M9 | O macrofluxo tem esse passo humano, e a versão 1 ligava o M8 direto ao M9 |
| 30/11/2026 | 2 | A fonte da ligação do Decreto 5.062 com o M5 passou a ser a seção 9 do documento central | A seção 12.5, citada antes, não trata desse decreto |
| 30/11/2026 | 2 | Saiu a palavra "municipal" da descrição do Ibtech. A descrição do piloto A passou a dizer o limite do lastro no PCA | A fonte não sustentava o texto anterior |
| 30/11/2026 | 2 | Entraram as ligações do M10 com o protocolo e com a fase externa, e da LGPD com o M2 e com a pasta restrita | Estão no macrofluxo, na especificação e no ADR-0001, e faltavam |
| 30/11/2026 | 2 | 13 itens ganharam a marca de pergunta em aberto, com o texto da pergunta na ficha | As nove perguntas da especificação e as pendências dos pilotos não apareciam |
| 30/11/2026 | 2 | A legenda ganhou "O que o grafo não mostra", as fontes e a versão | A versão 1 não dizia os seus limites |
| 30/11/2026 | 2 | Os prazos viraram dado por trilha, com seletor na legenda e soma calculada | Eram texto livre, sem conferência por código |
| 30/11/2026 | 2 | `confere.js` passou a comparar o modelo com a especificação e com o macrofluxo | A versão 1 conferia só a integridade, e dois erros de ligação passaram |
| 30/11/2026 | 2 | Cada ligação ganhou uma seta e um brilho que cresce para o destino | O sentido dependia só da animação, que para com movimento reduzido |
| 30/11/2026 | 2 | "Quem age" ganhou cor própria. "Fase fora do sistema" ganhou tom próprio | Três tipos de item dividiam a mesma cor |
| 30/11/2026 | 2 | A página trata erro de shader e perda do contexto gráfico, e abre o índice quando a cena cai | Nesses casos a versão 1 ficava com a tela preta, sem aviso |
| 30/11/2026 | 2 | Teclado: Esc fecha a ficha mesmo sem a cena, o foco vai para a ficha e volta ao ponto de origem, e as abas aceitam as setas | A versão 1 perdia o foco e só tratava Esc com a cena aberta |
| 30/11/2026 | 2 | A visão geral subiu para mostrar o nome da camada "Normas" | O nome ficava escondido atrás da barra de vistas |
| 30/11/2026 | 2 | A ligação do M5 com o Prefeito passou a dizer "marca a aprovação de". Antes dizia "pede a aprovação de" | A seção 13.2 do documento central diz que o M5 marca a aprovação. Ele não pede |
| 30/11/2026 | 2 | `confere.js` passou a conferir a cadeia das etapas, da E01 à E11, sem salto | A ordem das etapas não tinha conferência por código |
