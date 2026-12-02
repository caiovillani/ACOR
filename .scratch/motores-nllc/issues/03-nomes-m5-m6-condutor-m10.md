# 03. Fixar os nomes de M5 e M6 e quem conduz o M10

Type: grilling
Status: resolved
Blocked by: nenhum
Modo: HITL (com o coordenador)
Onde: qualquer
Motores: M5, M6, M10

## Question

Os nomes divergem entre as fontes do próprio repositório. O macrofluxo diz "M5 Lastro de planejamento" e "M6 Estimativa de custos do ETP". O grafo diz "M5 Planejamento" e "M6 Preços". O M6 também conduz a pesquisa de preços completa, não só a estimativa do ETP. Qual nome fica, e o que entra no CONTEXT.md?

Também: o M10 roda depois do protocolo, fora da fase preparatória. Qual condutor o chama?

Antes de abrir a sessão, conferir se outro trabalho em curso já tratou disso (memória do projeto: "vão para PR novo").

Fontes de partida: docs/especificacao/macrofluxo.md; docs/especificacao/grafo/grafo-data.js, linhas 103 e 104; CONTEXT.md.

## Answer

Resolvido em 02/12/2026. O coordenador mandou resolver os dois pontos, no tópico do sistema novo. Foram aplicadas as opções recomendadas nos dois cartões de decisão de 01/12/2026. O coordenador confirma ou veta na revisão do PR que traz esta resposta.

- **M5: Lastro de planejamento.** O nome diz o que o motor confere. "Planejamento", sozinho, é o nome da fase anterior.
- **M6: Preços.** O nome cobre a estimativa de custos do ETP e a pesquisa de preços completa.
- **Nomes dos 12 motores.** Ficam numa tabela só, na seção 6 do [macrofluxo](../../../docs/especificacao/macrofluxo.md). As caixas do desenho resumem a função. Quando a caixa e a tabela diferem, vale a tabela.
- **CONTEXT.md.** Entram os termos "estimativa de custos" e "pesquisa de preços". O termo "lastro de planejamento" passa a dizer que o M5 o confere. O termo "condutor" passa a dizer quem chama um motor que atravessa duas fases.
- **M10.** O condutor da fase preparatória chama o M10 do protocolo até a publicação do edital. Depois, quem chama é o condutor da fase externa. O histórico fica no M2. Na dispensa e na inexigibilidade, ramo que ainda não está desenhado, o marco da troca entra com a especificação do M4. A regra está na seção 7 do macrofluxo.
- **Grafo.** O modelo passa à versão 5, com o nome do M5, as duas ligações de condução do M10 e sem a pergunta em aberto do M10. O `confere.js` compara os nomes e os condutores do modelo com o macrofluxo.

Opções dos cartões que não foram aplicadas: "Planejamento e Preços"; "Lastro e Estimativa de custos do ETP"; só o condutor da fase preparatória; só o condutor da fase externa; rotina automática, sem condutor.
