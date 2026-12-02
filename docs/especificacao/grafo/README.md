# Grafo do sistema novo

Situação: proposta para revisão, versão 5, de 02/12/2026.

Esta pasta guarda as fontes da página que desenha o sistema novo de compras da CMSMRI em três dimensões. A página mostra quatro camadas: as normas, a fundação (M1 a M3), os motores (M4 a M12) e o processo oficial da Secretaria de Saúde. Nenhum motor foi construído. O desenho é da arquitetura proposta.

A página tem duas formas de percorrer o desenho sem clicar item por item:

- **Percorrer o ciclo**: passa pelos 24 passos do processo, do PCA ao M12, e abre a ficha de cada um.
- **Visão em motion**: conta o sistema em 33 quadros, com câmera que não para durante o quadro, ponto de luz no caminho e legenda. O roteiro, quadro a quadro, está em [roteiro-motion.md](roteiro-motion.md).

As duas usam o mesmo tocador: pausa, anterior, próximo, botão Movimento, velocidade e barra de progresso. O botão Movimento liga e desliga o movimento da câmera. Se o aparelho pede menos movimento, o motion abre com o movimento desligado, avisa na tela e mostra o botão "Ligar o movimento".

No fim da legenda há o botão **Testar o motion neste aparelho**. Ele abre o motion por 20 segundos, mede a fluidez, o movimento, o avanço dos quadros e os controles, e diz se passou. O resultado fica só no aparelho e pode ser copiado. Ver "Teste em aparelho real", abaixo.

Página publicada: <https://claude.ai/artifact/AuxoPVxpJZQoGNKosEhi4B>. O endereço é privado. Só abre para o dono e para quem ele convidar.

## Arquivos

| Arquivo | O que é |
| --- | --- |
| `grafo-data.js` | O modelo: itens, ligações, prazos por trilha, perguntas em aberto e fontes. Também o roteiro do ciclo (`ROTEIRO`), o roteiro do motion (`MOTION`) e as regras de tempo, de movimento e de energia (`TEMPO` e `MOVIMENTO`) e os limites do teste em aparelho (`TESTE`). É o único arquivo que muda quando a arquitetura ou o roteiro muda |
| `app.js` | A cena (three.js r160 e shaders em GLSL), a legenda, o índice, as fichas, o tocador e o cálculo da câmera de cada quadro |
| `shell.html` | A estrutura e o estilo da página |
| `build.js` | Junta os três arquivos acima em `grafo-sistema-novo.html` e gera `roteiro-motion.md` |
| `roteiro.js` | Gera o texto do roteiro do motion a partir do modelo |
| `roteiro-motion.md` | O roteiro do motion, quadro a quadro. É gerado. Não edite à mão |
| `legendas-lidas.json` | A marca da última leitura de cada legenda do motion contra o modelo |
| `confere.js` | Compara o modelo com a especificação da fundação e com o macrofluxo, e confere o roteiro do motion |
| `teste.js` e `teste2.js` | Testes da página em navegador sem tela (Playwright): cena, teclado, página sem a cena, perda do contexto gráfico e erro de shader |
| `teste3-quadros.js`, `teste3-controles.js` e `teste3-modos.js` | Testes do tocador: enquadramento dos 33 quadros, controles, economia de energia, botão Movimento, movimento reduzido e ciclo. `lib3.js` é a parte comum |
| `teste4-viagem.js` | Teste da viagem da câmera: o assunto fica na área livre no começo, no meio e no fim de cada quadro, e a câmera anda entre as três medidas |
| `teste4-estreito.js` | Teste do tocador em celular estreito: os botões cabem no tocador e na tela, de 320 a 400 px de largura |
| `mede-movimento.js` | Mede, em tempo real, em que parte do tempo a cena anda na tela durante o motion |
| `teste5-aparelho.js` | Teste do botão "Testar o motion neste aparelho": toca no botão com as medidas de cinco aparelhos conhecidos e do computador, e confere o resultado. Também testa o aparelho que pede menos movimento, a pausa e a troca de aba no meio do teste, a perda da cena no meio do teste e a página sem a cena |
| `teste6-legenda.js` | Teste da legenda com o tocador aberto: a legenda termina acima do tocador, e o botão do teste, no fim dela, pode ser tocado. Roda no motion e em "Percorrer o ciclo", em dois celulares, num tablet e em dois computadores |

## Como usar

```
node confere.js                  # confere o modelo e o roteiro. Sai com código 1 se houver falha
node build.js                    # gera grafo-sistema-novo.html, teste.html e roteiro-motion.md
node teste2.js                   # precisa do Playwright com Chromium
node teste3-quadros.js desk      # ou fone, ou tablet
node teste3-controles.js desk    # ou fone
node teste3-modos.js
node teste4-viagem.js desk       # ou fone, ou tablet
node teste4-estreito.js
node mede-movimento.js desk x 60 # ou fone; troque x por reduz para simular aparelho que pede menos movimento
node teste5-aparelho.js          # todos os cenários; ou um só, pelo nome: node teste5-aparelho.js "Pixel 7"
node teste6-legenda.js
```

Os arquivos gerados não entram no git.

## Teste em aparelho real

Os testes desta pasta rodam num navegador sem tela, que desenha por software. Eles não dizem como a página roda no aparelho de quem usa. Para isso existe o teste da própria página:

1. Abra a página no aparelho.
2. Abra a legenda. No celular, toque em "Legenda".
3. Role até o fim e toque em **Testar o motion neste aparelho**.
4. Espere 20 segundos, sem tocar na tela. O resultado aparece no fim da legenda.

O teste passa quando as cinco medidas passam:

| Medida | Passa quando |
| --- | --- |
| Fluidez | A cena desenha 20 quadros por segundo ou mais |
| Movimento | Cinco pontos da cena andam mais de 2 pixels por segundo em 80% do tempo ou mais. Não vale quando o movimento está desligado |
| Avanço | O motion sai do primeiro quadro |
| Controles | Os botões do tocador e a legenda do quadro cabem na tela |
| Cena | A cena em três dimensões não cai durante o teste |

Os limites estão em `TESTE`, no `grafo-data.js`. Eles foram escolhidos por quem escreveu o teste. Não vêm de medição em aparelho real. Se o motion parar no meio, por toque ou por troca de aba, o teste diz que foi interrompido e não dá resultado, mesmo que o motion volte a tocar logo depois.

O teste não envia nada. `teste5-aparelho.js` confere que a página não faz pedido de rede depois do toque no botão.

## Quando atualizar

Atualize `grafo-data.js` quando mudar um motor, uma etapa, um prazo, uma norma ou uma pergunta em aberto em [fundacao-m1-m3.md](../fundacao-m1-m3.md) ou em [macrofluxo.md](../macrofluxo.md). Depois rode `build.js`, rode `confere.js` e publique a página de novo no mesmo endereço.

Para mudar a visão em motion, mude a lista `MOTION` em `grafo-data.js`. Cada quadro diz o destaque, o caminho, o assunto do enquadramento, o ângulo da câmera, a folga e a legenda. A posição da câmera não é escrita à mão: a página calcula, para a tela de quem vê, a câmera mais próxima em que o assunto cabe entre o título e a legenda. Por isso o mesmo quadro serve ao computador e ao celular.

Uma relação nova entre itens pede duas coisas: a relação em `REL`, no `grafo-data.js`, e o texto de chegada na lista `ENTRA`, no `app.js`. `confere.js` falha se o texto de chegada faltar.

A legenda só pode repetir o que o modelo diz. Se uma legenda ou a descrição do item em foco mudar, `confere.js` falha até alguém reler a legenda contra o modelo e rodar `node confere.js --legendas-lidas`.

## O que a conferência cobre

`confere.js` lê os dois documentos desta pasta de especificação e confere por código:

- os prazos e quem age nas etapas E01 a E11, contra a tabela 6.3;
- a cadeia das etapas, da E01 à E11, sem salto;
- a soma das janelas da E03 à E10, contra a frase da seção 6.3;
- as sete normas do primeiro carregamento, contra a tabela 4.2;
- a regra de que o M3 só lê o histórico do M2, contra a seção 7;
- as nove perguntas em aberto da seção 8;
- as 24 setas e as quatro rotinas do macrofluxo;
- os nomes dos 12 motores, contra a tabela da seção 6 do macrofluxo;
- qual condutor chama cada motor, contra a tabela da seção 7 do macrofluxo, com a regra do M10;
- a integridade do modelo e a ausência de formatos de dado pessoal nos textos;
- o roteiro do motion: cada caminho é uma ligação do modelo e toca o item em foco, os quadros seguem os 24 passos do ciclo na mesma ordem, cada volta vem logo depois do item de origem, o assunto do enquadramento inclui o foco e as pontas do caminho, o giro da câmera não passa de 0,35 radiano de um quadro para o outro, a legenda tem até 200 caracteres e só cita motor ou etapa que está no quadro ou ligado ao foco, e `roteiro-motion.md` está em dia com o modelo.

A conferência não cobre o sentido das legendas do motion: elas foram lidas contra o modelo, uma a uma, e a marca dessa leitura fica em `legendas-lidas.json`. A conferência também não cobre as ligações que vêm do documento central do projeto e da Resolução SMS nº 07/2026. Essas foram lidas por pessoa e por IA. A ficha de cada item diz a fonte das suas ligações. A Resolução foi lida na transcrição por OCR. Em divergência, o PDF prevalece.

## O que o grafo não mostra

- O fluxo de dispensa e de inexigibilidade (Resolução 07, art. 5º), que ainda não foi desenhado.
- Os passos internos da fase externa, que são da Gerência de Compras e Licitações.
- O motor atual do nucleo-gestor, as skills do repositório Extrema e os processos já feitos, que ficam como acervo e casos de teste.
- Como a pasta oficial do ACOR no laptop, a que fica dentro de Nucleo-Gestor, se une a este repositório (especificação, pergunta 1).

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
| 30/11/2026 | 3 | Entrou a visão em motion: 33 quadros, com câmera dirigida, ponto de luz que percorre a ligação e legenda. O roteiro fica em `roteiro-motion.md` | Pedido do coordenador |
| 30/11/2026 | 3 | "Percorrer o ciclo" ganhou tocador: pausa, anterior, próximo, velocidade e barra de progresso. O tempo de cada passo segue o tamanho do texto, de 4,5 a 11 s | Cada passo durava 3,2 s, pouco para ler a ficha, e não havia como pausar nem voltar |
| 30/11/2026 | 3 | O relógio do tocador anda com os quadros desenhados e para com a aba oculta | O ciclo seguia andando com a aba oculta |
| 30/11/2026 | 3 | O fim do ciclo é avisado, e o botão passa a dizer "Recomeçar" | O ciclo acabava sem aviso |
| 30/11/2026 | 3 | No celular, o painel fecha ao abrir o tocador, e a ficha fica acima dele | A ficha ficava coberta pelo painel |
| 30/11/2026 | 3 | Economia de energia: sem ação por 20 s, a cena desenha a cerca de 30 quadros por segundo. Sem ação por 3 minutos, ela para de desenhar até alguém mexer | A cena desenhava sem parar, mesmo sem ninguém mexer |
| 30/11/2026 | 3 | A qualidade da imagem volta a subir quando sobra folga. A página deixou de pedir a placa de vídeo de alto desempenho | A qualidade só baixava, e o pedido de alto desempenho gasta mais bateria |
| 30/11/2026 | 3 | Em "o que o grafo não mostra", a pergunta sobre qual pasta ACOR do laptop é a oficial deu lugar à pergunta sobre como unir essa pasta a este repositório | O coordenador definiu que a oficial é a que fica dentro de Nucleo-Gestor |
| 30/11/2026 | 3 | `confere.js` passou a conferir o roteiro do motion, e as regras de tempo, de movimento e de energia foram para `grafo-data.js` | O roteiro tem de seguir o modelo, e as regras ficam num só lugar |
| 01/12/2026 | 4 | No motion, a câmera passou a andar durante todo o quadro: gira em torno do assunto e se aproxima, e o voo chega numa câmera que já está andando. A regra é `MOVIMENTO.viagem` | O coordenador relatou que o motion não tinha movimento. A medida confirmou: na versão 3 a cena andava em 19% do tempo, só nos voos entre os quadros |
| 01/12/2026 | 4 | O ponto de luz refaz o caminho enquanto o quadro está na tela. A regra é `MOVIMENTO.luz` | Na versão 3 ele passava uma vez, durante o voo |
| 01/12/2026 | 4 | O tocador ganhou o botão Movimento. Se o aparelho pede menos movimento, o motion abre com o movimento desligado, avisa e mostra o botão "Ligar o movimento" | Na versão 3, o aparelho que pede menos movimento tirava todo o movimento sem aviso: a cena andava em 3% do tempo |
| 01/12/2026 | 4 | Em celular de 320 a 380 px de largura, os botões do tocador ficaram mais estreitos. Se a letra do aparelho for maior, eles passam para a linha de baixo. Entrou `teste4-estreito.js` | Com o botão Movimento, os botões não cabiam em tela de 360 px ou menos, e o botão Sair saía do tocador. A revisão automática do PR nº 5 apontou, e a medida confirmou |
| 01/12/2026 | 4 | Entraram `teste4-viagem.js` e `mede-movimento.js`, e `confere.js` passou a conferir os limites da viagem e do ponto de luz | A versão 3 não media o movimento na tela |
| 01/12/2026 | 4 | A pergunta em aberto do M6 passou a dizer a decisão do coordenador para a licitação (média da Resolução 07, com a justificativa do método) e o que falta: a confirmação da Gerência | O coordenador decidiu o método de preço em 01/12/2026. A especificação mudou na pergunta 7 |
| 02/12/2026 | 4 | A pergunta em aberto do M6 passou a dizer a decisão do coordenador para o credenciamento sem tabela (mediana) | O coordenador decidiu em 02/12/2026. A especificação ganhou a tabela do método de preço por rito (seção 4.4, item 4) |
| 02/12/2026 | 4 | `confere.js` passou a ler o novo texto da seção 6.5 da especificação. A página não mudou | A seção 6.5 passou a dizer que a CMSMRI faz a pesquisa de preços da E06 quando o Núcleo está sobrecarregado, como o macrofluxo já dizia (auditoria de 02/12/2026, achado A6-01) |
| 02/12/2026 | 4 | A ligação da área requisitante com a E06 passou a dizer "age, quando o Núcleo está sobrecarregado, em". Antes dizia "apoia". Entrou a relação `cobre` | A seção 6.5 da especificação deixou de falar em apoio em 02/12/2026, e o grafo não tinha acompanhado (auditoria de 02/12/2026, achado A7-03) |
| 02/12/2026 | 4 | O comentário do cabeçalho de `grafo-data.js` passou a dizer "Versão 4 do modelo" | Dizia "Versão 3", e a constante `VERSAO` diz versão 4 (achado A6-08) |
| 02/12/2026 | 4 | A lista "O que o grafo não mostra", deste README, ganhou o quarto ponto, sobre a pasta oficial do ACOR no laptop | A página mostra os quatro pontos desde a versão 3, e o README mostrava três (achado A7-04) |
| 02/12/2026 | 4 | `confere.js` passou a conferir que cada relação tem o texto de chegada em `app.js` | Uma relação sem esse texto deixaria a ficha do item de destino com um rótulo vazio |
| 02/12/2026 | 4 | Em `grafo-data.js`, a ligação da área requisitante com a E06 (relação `cobre`) foi para depois das ligações "age em". A ficha da E06 e a ficha da área requisitante passaram a mostrar a regra antes da exceção | A ficha lista os grupos de ligações na ordem do arquivo, e a exceção aparecia antes de "Age neste item: Núcleo temático" (auditoria de 02/12/2026, achado A10-01) |
| 02/12/2026 | 4 | Em `app.js`, a opacidade da casca dos itens de nível 0 passou a ser o valor 0,3, escrito uma vez. A página não mudou | A linha escolhia entre dois valores iguais (achado A10-02) |
| 02/12/2026 | 5 | O M5 passou a se chamar "M5 · Lastro de planejamento". Antes era "M5 · Planejamento" | O macrofluxo ganhou a tabela dos nomes dos 12 motores (seção 6). "Planejamento", sozinho, é o nome da fase anterior. Decisão de 02/12/2026: opção recomendada, aplicada a mando do coordenador |
| 02/12/2026 | 5 | Entraram duas ligações de condução do M10: do condutor da fase preparatória e do condutor da fase externa. A descrição do M10 e a dos dois condutores dizem quando cada um chama. O M10 perdeu a marca de pergunta em aberto. São 157 ligações e 12 itens com pergunta em aberto | O macrofluxo ganhou a regra dos condutores (seção 7). Decisão de 02/12/2026: opção recomendada, aplicada a mando do coordenador |
| 02/12/2026 | 5 | `confere.js` passou a comparar os nomes dos motores e os condutores do modelo com as seções 6 e 7 do macrofluxo. A contagem de perguntas em aberto usada no tempo do quadro deixou de estar escrita à mão | Sem isso, os nomes poderiam voltar a divergir. O número 13 estava fixo no código |
| 02/12/2026 | 5 | Entrou o botão "Testar o motion neste aparelho", no fim da legenda, com os limites em `TESTE` e o teste `teste5-aparelho.js` | O teste em aparelho real estava em aberto desde a auditoria do grafo (achado A5-19). Os testes da nuvem não medem o aparelho de quem usa |
| 02/12/2026 | 5 | Em `teste5-aparelho.js`, o cenário da pausa passou a dar os dois toques no botão de tocar dentro da página, um logo depois do outro. Abaixo de 10 quadros por segundo, o teste passou a aceitar metade do tempo em movimento. No cenário sem a cena, o roteiro passou a tocar em "Legenda" antes do botão. A página não mudou | O segundo toque do roteiro chegava depois de a página já ter encerrado o teste, e o roteiro parava por falta do botão. No navegador da nuvem, que desenha por software, duas medidas seguidas podem cair no mesmo quadro. Sem a cena, a página abre no índice, e o botão fica na legenda |
| 02/12/2026 | 5 | Com o tocador aberto, a legenda passou a terminar 8 pixels acima dele, no celular, no tablet e no computador. Entrou o teste `teste6-legenda.js` | O tocador cobria o fim da legenda, onde fica o botão do teste em aparelho. No celular, o botão não podia ser tocado com o motion aberto. Visto em simulação depois do teste do coordenador no aparelho dele |
