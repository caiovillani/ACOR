---
status: accepted
date: 2026-11-30
decisor: Coordenador da CMSMRI
---
# Sistema novo de compras com legado congelado, e centro no ACOR com pasta restrita

**Contexto.** As peças de compras, licitações e contratos da CMSMRI estão em cinco lugares: nucleo-gestor (motor da fase preparatória, skills e processos já feitos), Extrema (clientes de fontes de preço), brain-planejamento (PCA), brain-compras (substância de contratações) e ACOR. Nenhum deles segue a Resolução SMS nº 07/2026 de ponta a ponta. O motor atual tem as regras escritas no código, e as regras de preço dele divergem da Resolução. A diretriz do coordenador, de 26/11/2026, é projetar cada motor ideal do zero e reaproveitar o que existe só por critério técnico.

**Decisão.** Em 30/11/2026 o coordenador aprovou duas coisas.

1. **Sistema novo, legado congelado.** Os motores e os processos novos nascem do zero, desenhados a partir da Resolução 07 e da Lei 14.133/2021. Nada antigo é movido nem apagado. O que já existe vira acervo de consulta, lições e casos de teste. Os processos em andamento terminam onde estão.
2. **Centro no ACOR, com pasta restrita.** Este repositório guarda a estrutura, as regras, os modelos, as especificações e os registros sem dado pessoal. Os documentos com dado pessoal ficam numa pasta restrita, fora do git.

**Por quê.** O sistema novo dá motores fiéis à Resolução 07, sem herdar regras divergentes, e sem migração arriscada. O repositório dá histórico e cópia remota. A pasta restrita cumpre a LGPD: CPF, dados de representantes e documentos assinados não vão para o GitHub. É o mesmo padrão que o nucleo-gestor usa nos registros de educação permanente.

## Opções consideradas

- **Substituir** (migrar tudo para o centro). Rejeitada: mover conteúdo é difícil de desfazer e quebra o que hoje funciona.
- **Referenciar** (o centro só aponta para os cinco lugares). Rejeitada: continua espalhado e os links quebram.
- **Híbrido por tipo** (processos novos no centro, ferramentas atuais mantidas). Superada pela diretriz de 26/11: mantinha o motor atual, que diverge da Resolução.
- **Centro só em pasta local, sem git.** Rejeitada: sem histórico e sem cópia automática.

## Consequências

- Os 12 motores (M1 a M12) são especificados e construídos neste repositório, a começar pela fundação (M1 a M3). Ver `docs/especificacao/`.
- O repositório nunca recebe dado pessoal. Uma checagem automática deve barrar isso antes de cada commit. A regra vale também para nomes de pessoas atendidas e para documentos assinados.
- O motor `tools/preparatoria` do nucleo-gestor e as skills atuais ficam congelados como acervo. Eles não recebem regra nova.
- O ADR-0001 do brain-planejamento continua válido: o PCA mora lá, e este centro o referencia.
- O registro oficial de cada processo continua no papel, na pasta de rede da Saúde, no Ibtech e no AMM Licita. O centro prepara e acompanha, não substitui o registro oficial.

## Em aberto

- Um levantamento de 19/08/2026 mostra a pasta ACOR em dois lugares do laptop do coordenador: dentro de Nucleo-Gestor e ao lado dele, em claude-agents. Em 30/11/2026 o coordenador definiu que a oficial é a que fica dentro de Nucleo-Gestor. O laptop não foi lido para este ADR.
- A pasta oficial e este repositório têm históricos diferentes. O nucleo-gestor registra a pasta ACOR no commit `22b25b67`, em 13/08/2026, com a nota de que ela não tinha remoto e de que os commits estavam só no laptop. Esse commit não existe neste repositório (conferido em 30/11/2026). Falta unir os dois históricos antes de usar o centro no laptop. O histórico do laptop inclui peças de um processo de compras, então é preciso conferir se há dado pessoal antes de subir qualquer parte dele.
- Falta decidir o destino da outra pasta ACOR, a que fica ao lado de Nucleo-Gestor. Nada nela deve ser movido nem apagado sem essa decisão.
- No laptop, a pasta ACOR guarda conteúdo que não está neste repositório (norma de referência e moldes dos anexos), segundo o mesmo levantamento. Falta decidir o que desse conteúdo sobe para o git.
- Falta definir o caminho da pasta restrita.
