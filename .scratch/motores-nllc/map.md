# Mapa: os 12 motores do sistema novo, com os pilotos A e B

Situação: mapa aberto em 02/12/2026. Rastreador local: um arquivo por ticket em `issues/`. Fronteira em 02/12/2026: tickets 01, 02, 04, 05, 07, 11 e 12.

Como ler: cada ticket é uma pergunta cuja resposta é uma decisão, não uma peça pronta. Um ticket está **livre** quando todos os tickets da linha `Blocked by` estão `resolved`. A **fronteira** é o conjunto de tickets abertos, livres e sem dono. Esboço do mapa: [esbocos/mapa.png](esbocos/mapa.png). Ordem das sessões: [storyboard.md](storyboard.md).

## Destination

Uma rota decidida para construir os 12 motores, entregue como pedido de especificação (`/to-spec`) do **primeiro corte**: o esqueleto mínimo que leva os pilotos A e B do registro do processo (M2) até a entrega na pasta de rede (M9). As decisões de M10 a M12 ficam mapeadas, sem travar o primeiro corte.

Confirmado pelo coordenador em 02/12/2026, no cartão de decisão do tópico. Continuam abertos no ticket [Confirmar o destino e o marco do mapa](issues/01-destino-e-marco.md) o prazo (P10) e os usuários (P5).

## Notes

- Domínio: compras, licitações e contratos da CMSMRI, sob a Lei 14.133/2021 e a Resolução SMS nº 07/2026. Vocabulário: [CONTEXT.md](../../CONTEXT.md). Decisão de base: [ADR-0001](../../docs/adr/0001-sistema-novo-centro-no-acor.md). Desenho: [macrofluxo](../../docs/especificacao/macrofluxo.md) e [fundação M1 a M3](../../docs/especificacao/fundacao-m1-m3.md).
- Skills de cada sessão: `grilling` e `domain-modeling` nos tickets de conversa; `research` nos de pesquisa; `prototype` no de protótipo. A fonte das skills é o repositório skills-Matt.
- Quem decide: decisões institucionais, normativas e de escopo dos pilotos são do coordenador da CMSMRI. Decisões só técnicas (linguagem, forma de rodar, formato de arquivo) o agente propõe e registra; o coordenador pode vetar.
- Este repositório é **público**. Nada de dado pessoal, nome de pessoa atendida ou documento assinado nos tickets (ADR-0001). Valores de demandas do PCA podem entrar, porque o PCA é publicado (Lei 14.133, art. 12, § 1º).
- Separar sempre fato, inferência e decisão. Não dar como fato o que o documento central marca como inferência.
- Português, frases curtas, sem travessão.
- Desvios do método, em 02/12/2026: o destino foi proposto pelo agente, não fechado em conversa ao vivo, e por isso vai a confirmar no ticket 01. As pesquisas ficaram no ramo do PR, não em ramos `research/`, porque esta sessão só pode gravar num ramo.

## Decisions so far

<!-- uma linha por ticket resolvido: [título](link): resumo da resposta -->

- [Fixar os nomes de M5 e M6 e quem conduz o M10](issues/03-nomes-m5-m6-condutor-m10.md): M5 é Lastro de planejamento e M6 é Preços; a tabela de nomes fica na seção 6 do macrofluxo; o condutor da fase preparatória chama o M10 do protocolo até a publicação do edital, e depois chama o condutor da fase externa (opções recomendadas, aplicadas em 02/12/2026 a mando do coordenador).
- [Levantar o fluxo de dispensa e inexigibilidade](issues/08-fluxo-dispensa-inexigibilidade.md): a Resolução 07 não dá etapas para a contratação direta; o M4 segue Lei 14.133, arts. 72, 74 e 75, e os checklists; seis lacunas foram para a consulta à Gerência e o acervo.
- [Levantar como o M5 lê o PCA e a LOA](issues/09-leitura-do-pca.md): fonte canônica são as duas planilhas seladas do brain-planejamento; identificador é exercício mais ID, que muda entre exercícios; o M5 guarda ponteiro e hash, sem copiar linha.
- [Avaliar o legado de preços para o M6](issues/10-legado-de-precos.md): adaptar a estatística da cesta e o cliente PNCP do nucleo-gestor; descartar como código os clientes do Extrema; não há cliente de Compras.gov.

- Destino do mapa confirmado pelo coordenador em 02/12/2026: o primeiro corte leva os pilotos A e B do M2 ao M9; M10 a M12 ficam mapeados, sem travar. O ticket 01 segue aberto para P10 e P5.

Decisões anteriores ao mapa, que ele não reabre:

- [ADR-0001](../../docs/adr/0001-sistema-novo-centro-no-acor.md): sistema novo com legado congelado; centro no ACOR, com pasta restrita fora do git (P3 e P14, 30/11/2026).
- [Fundação M1 a M3, seção 4.4](../../docs/especificacao/fundacao-m1-m3.md): método de preço por rito; média na licitação (01/12/2026) e mediana no credenciamento sem tabela (02/12/2026).
- Piloto A é um edital único de credenciamento multiprofissional, com lastro na demanda 64 do PCA 2027 para terapia ocupacional e fonoaudiologia (P19, 28/11/2026).
- A CMSMRI faz a pesquisa de preços quando o Núcleo temático está sobrecarregado; logo o M6 conduz a pesquisa completa (28/11/2026).

## Not yet specified

- **M8 Conformidade.** Escala de gravidade dos achados e o que bloqueia a entrega. Como reaproveitar, por critério técnico, a skill `adversarial-verify` e o `lint` do motor antigo. Fica nítido depois do protótipo de peça ([Prototipar a peça gerada do dado único](issues/13-prototipo-da-peca.md)).
- **M9 Entrega.** Formato do pacote para a pasta de rede, a lista de impressão e o mapa de assinaturas. Depende de como a peça sai ([Prototipar a peça gerada do dado único](issues/13-prototipo-da-peca.md)).
- **M10 Acompanhamento.** Se o Ibtech e o AMM Licita podem ser lidos por máquina ou só por registro manual semanal. Quem conduz o M10 está em [Fixar os nomes de M5 e M6 e quem conduz o M10](issues/03-nomes-m5-m6-condutor-m10.md): o condutor da fase em que o processo está.
- **M11 Apoio à fase externa.** Em quais atos a CMSMRI é chamada de fato (esclarecimento, impugnação, análise de proposta, atestado). Pergunta P2 do documento central.
- **M12 Execução.** Quais atos cobrir primeiro (P7). No credenciamento, como controlar o cadastro e a distribuição da demanda, que depende de [Fechar o escopo do piloto A](issues/11-escopo-piloto-a.md).
- **M1 Vigilância normativa.** Com que frequência conferir nova edição da Resolução 07 e dos checklists (P17), e por qual canal.
- **Condutores.** Um condutor por fase. A forma sai de [Decidir como os motores e o condutor rodam no laptop](issues/04-forma-de-execucao.md); a divisão das fases, de [Definir o primeiro corte](issues/14-corte-do-primeiro-esqueleto.md).
- **M5 entre exercícios.** Como ligar a mesma demanda em PCAs de anos diferentes, já que o ID muda e não há tabela de correspondência. Fica nítido com o escopo dos pilotos.

## Out of scope

- Evoluir ou corrigir o legado congelado (`tools/preparatoria`, skills atuais). Fora pelo ADR-0001: o legado é acervo.
- Substituir o registro oficial (papel, pasta de rede da Saúde, Ibtech, AMM Licita). Fora pelo ADR-0001: o centro prepara e acompanha.
- Conduzir os passos internos da Gerência de Compras e Licitações na fase externa. São de outro órgão; o M11 só dá apoio técnico.
- Parecer jurídico. O M1 devolve regra; não interpreta caso concreto (fundação, seção 4.5).
- Construir motores. Este mapa entrega decisões; a construção segue `/to-spec`, `/to-tickets` e `/implement`.

## Histórico

- 02/12/2026, auditoria W1 ([registro da auditoria](auditoria-2026-12-02.md)): nota com os dois desvios do método (W1-04).
- 02/12/2026, auditoria W1 ([registro da auditoria](auditoria-2026-12-02.md)): "Outros usuários (P5)" saiu da névoa, porque já é pergunta do ticket 01, e a linha em branco extra foi removida (W1-05, W1-06).
- 02/12/2026, auditoria W1 ([registro da auditoria](auditoria-2026-12-02.md)): linha da fronteira acrescentada: o 12 ficou livre quando o 08 foi resolvido (W1-13).
- 02/12/2026: destino confirmado pelo coordenador; seção Destination e Decisions so far atualizadas.
