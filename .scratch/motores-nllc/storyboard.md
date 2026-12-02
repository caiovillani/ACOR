# Storyboard: as sessões do mapa, em ordem

Situação: proposta de 02/12/2026. Esboço: [esbocos/storyboard.png](esbocos/storyboard.png). Mapa: [map.md](map.md).

Regra do `/wayfinder`: uma decisão por sessão, exceto as pesquisas, que rodam juntas. A ordem abaixo segue os bloqueios. Os quadros 2 a 6 podem trocar de lugar; o 7 espera os quadros 4, 5 e 6; o 8 fecha o mapa.

| Quadro | Sessão | Quem e onde | Entra | Sai | Destrava |
| --- | --- | --- | --- | --- | --- |
| 1 (feito em 02/12) | Pesquisas [08](issues/08-fluxo-dispensa-inexigibilidade.md), [09](issues/09-leitura-do-pca.md) e [10](issues/10-legado-de-precos.md) | Agente sozinho, na nuvem, em paralelo | Resolução 07, Lei 14.133, brain-planejamento, Extrema e nucleo-gestor | Uma nota com fato e fonte por ticket, em `pesquisa/` | Piloto B e o primeiro corte |
| 2 | [Confirmar o destino e o marco do mapa](issues/01-destino-e-marco.md) | Caio e Claude, em conversa | Destino proposto; P10 e P5 | Destino confirmado ou redesenhado | Tamanho do primeiro corte |
| 3 | [Fechar as perguntas curtas da fundação](issues/02-perguntas-curtas-da-fundacao.md) | Caio e Claude, em conversa | Seis perguntas de M1 a M3 | Respostas na especificação da fundação | M1 a M3 prontos para especificar |
| 4 | [Nomes de M5 e M6 e condutor do M10](issues/03-nomes-m5-m6-condutor-m10.md) (feito em 02/12); depois [Como os motores rodam no laptop](issues/04-forma-de-execucao.md) | Claude propõe, Caio veta | Divergência de nomes; ambiente Windows e Python | CONTEXT.md atualizado e um ADR técnico | Protótipo e condutores |
| 5 | [Escopo do piloto A](issues/11-escopo-piloto-a.md); depois [Escopo e rito do piloto B](issues/12-escopo-e-rito-piloto-b.md) | Caio e Claude, em conversa | Evidências do Drive; nota de pesquisa 08 | Escopo, rito e valor de cada piloto | Dado único dos dois pilotos |
| 6 | [Unir o histórico do ACOR](issues/05-unir-historico-acor.md), [moldes e normas](issues/06-acervo-de-fontes-e-moldes.md) e [consulta à Gerência](issues/07-consulta-a-gerencia.md) | Caio no laptop e fora do sistema | Pasta ACOR oficial; moldes; rascunho da consulta | Histórico unido sem dado pessoal; acervo completo; consulta enviada | Protótipo |
| 7 | [Prototipar a peça gerada do dado único](issues/13-prototipo-da-peca.md) | Claude faz, Caio reage | Dado único de teste do piloto B; molde do Anexo | DFD em Word, num ramo `prototype/` | O que o dado único precisa ter |
| 8 | [Definir o primeiro corte e a ordem de construção](issues/14-corte-do-primeiro-esqueleto.md) | Caio e Claude, em conversa | Todas as decisões do mapa | Pedido de especificação do primeiro corte | `/to-spec`, `/to-tickets` e `/implement` |

## Como abrir cada sessão

- Sessão de conversa: abrir um tópico novo e pedir "trabalhar o mapa dos motores, ticket NN". O agente lê `map.md` e o ticket, marca `Status: claimed` e conduz com `grilling` e `domain-modeling`.
- Sessão sem número: o agente pega o primeiro ticket da fronteira, por número.
- Ao fechar: a resposta vai para o ticket sob `## Answer`, o ticket fica `Status: resolved`, e uma linha entra em "Decisions so far" do mapa.
