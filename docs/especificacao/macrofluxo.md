# Macrofluxo das compras da CMSMRI

Situação: proposta para revisão, de 30/11/2026. Em 02/12/2026 entraram os nomes dos motores (seção 6) e a regra dos condutores (seção 7).

Este desenho mostra o ciclo inteiro de uma contratação da CMSMRI e onde cada motor entra. A fundação (M1 a M3) está em [fundacao-m1-m3.md](fundacao-m1-m3.md). Os termos estão em [CONTEXT.md](../../CONTEXT.md). O mesmo ciclo está desenhado em três dimensões, com as normas e a fundação, em [grafo/](grafo/README.md).

O trâmite dentro da Secretaria de Saúde segue o art. 4º da Resolução SMS nº 07/2026, lido na transcrição por OCR. O que vem depois do protocolo segue a Lei 14.133/2021.

## 1. O ciclo

```mermaid
flowchart TD
    subgraph PLAN["Planejamento"]
        A0["Demanda prevista no PCA, no PMS, na PAS e na LOA"]
    end

    subgraph REQ["Fase preparatória na área requisitante: CMSMRI"]
        B1["M4 Triagem: trilha e rito"]
        B2["M5 Lastro de planejamento"]
        B3["M6 Preços: estimativa de custos do ETP e pesquisa de preços"]
        B4["M7 Peças: Memorando, DFD, ETP, Mapa de Risco e TR"]
        B5{"M8 Conformidade: há erro grave?"}
        B6["Aprovação e assinatura da Coordenação"]
        B7["M9 Entrega: papel e pasta de rede"]
        B1 --> B2 --> B3 --> B4 --> B5
        B5 -- "sim" --> B4
        B5 -- "não" --> B6 --> B7
    end

    subgraph SMS["Trâmite na Secretaria de Saúde: Resolução 07, art. 4º"]
        C1["Gabinete: aprovação da Secretária"]
        C2["Diretoria Geral: planilha de controle e despacho"]
        C3["Núcleo temático: entrada e análise das peças"]
        C4["Núcleo temático: pesquisa de preços e grade"]
        C5["Financeiro: ficha orçamentária"]
        C6["Núcleo: última revisão. Diretora Geral: ciência"]
        C7["Ordenadora de despesas: apreciação final"]
        C8["Secretária: parecer de ciência e aceite"]
        C9["Protocolo na Gerência de Compras e Licitações"]
        C1 --> C2 --> C3 --> C4 --> C5 --> C6 --> C7 --> C8 --> C9
    end

    subgraph EXT["Fase externa: Gerência de Compras e Licitações"]
        D1["Seleção do fornecedor pelo rito do processo"]
        D2["M11 Apoio técnico: esclarecimentos, impugnações, propostas e atestados"]
        D3["Homologação e contrato"]
        D1 --> D3
        D2 -.-> D1
    end

    subgraph EXE["Execução do contrato"]
        E1["M12 Vigência, gestor e fiscais, medições, ateste, aditivos e encerramento"]
    end

    A0 --> B1
    B7 --> C1
    C3 -- "devolução: prazo congelado" --> B4
    C9 --> D1
    D3 --> E1

    M10["M10 Acompanhamento semanal no Ibtech e no AMM Licita"]
    M10 -.-> C9
    M10 -.-> D1

    subgraph FUND["Fundação: usada em todas as fases"]
        F1["M1 Base normativa"]
        F2["M2 Registro do processo"]
        F3["M3 Fluxo e prazos"]
    end
```

## 2. Como ler o desenho

1. **Planejamento.** A demanda precisa estar nos instrumentos de planejamento. Se não está, o memorando traz a justificativa e o pedido vai à aprovação do Prefeito (Resolução 07, art. 4º).
2. **Fase preparatória na CMSMRI.** É onde o sistema mais trabalha. A peça só vai para assinatura quando a conferência não acha erro grave. A assinatura é sempre humana.
3. **Trâmite na Secretaria de Saúde.** São etapas de outros setores. O sistema não age nelas. Ele acompanha o prazo de cada uma e avisa quando há devolução. A devolução congela o prazo até a correção voltar.
4. **Fase externa.** A Gerência de Compras e Licitações conduz. A CMSMRI dá apoio técnico quando é chamada.
5. **Execução.** Começa com o contrato assinado e vai até o encerramento. As lições da execução voltam ao planejamento do ano seguinte.
6. **Fundação.** M1, M2 e M3 não aparecem ligados a uma etapa porque todas as etapas os usam.

## 3. Variações por trilha e por rito

- **Trilha III, credenciamento.** Segue o mesmo trâmite. Quando o credenciamento usa a Tabela Municipal, a pesquisa de preços não tem cotação. Na execução, o M12 controla o cadastro dos credenciados e a distribuição da demanda (Lei 14.133, art. 79).
- **Dispensa e inexigibilidade.** Seguem o art. 5º da Resolução 07, com os checklists da Gerência. Esse ramo ainda não está desenhado aqui. Ele entra com a especificação do M4.
- **Pesquisa de preços.** A área requisitante faz a estimativa de custos do ETP (art. 9º). A pesquisa de preços da cotação é do Núcleo temático (art. 4º). Por informação do coordenador, de 28/11/2026, a CMSMRI faz essa pesquisa quando o Núcleo está sobrecarregado. Por isso o M6 precisa conduzir a pesquisa completa.

## 4. Rotinas cíclicas

| Rotina | Motores | Quando |
| --- | --- | --- |
| Maturação de peça | M7 e M8 | A cada peça: gerar, conferir e corrigir até não haver erro grave |
| Acompanhamento semanal | M10 e M3 | Toda semana, depois do protocolo |
| Vigilância normativa | M1 | Periodicamente: há nova edição da Resolução ou dos checklists? |
| Prazos de contrato | M12 | Avisos de fim de vigência, reajuste e medição |

## 5. O que este desenho não mostra

- O detalhe de cada etapa do art. 4º, com os prazos. Está na seção 6.3 da especificação da fundação.
- O ramo de dispensa e inexigibilidade.
- Os passos internos da fase externa, que são da Gerência.

## 6. Nomes dos motores

Cada motor tem um nome só, usado em todos os documentos. As caixas do desenho resumem a função de cada motor. Quando a caixa e a tabela diferem, vale a tabela.

| Motor | Nome |
| --- | --- |
| M1 | Base normativa |
| M2 | Registro do processo |
| M3 | Fluxo e prazos |
| M4 | Triagem de trilha e rito |
| M5 | Lastro de planejamento |
| M6 | Preços |
| M7 | Peças |
| M8 | Conformidade |
| M9 | Entrega e protocolo |
| M10 | Acompanhamento |
| M11 | Apoio à fase externa |
| M12 | Execução contratual |

- **M5.** O nome diz o que o motor confere: o lastro de planejamento da demanda (ver o termo no [CONTEXT.md](../../CONTEXT.md)). "Planejamento", sozinho, é o nome da fase anterior.
- **M6.** O nome cobre as duas tarefas do motor: a estimativa de custos do ETP e a pesquisa de preços (seção 3).

Decisão de 02/12/2026. O coordenador mandou resolver o ponto, e foi aplicada a opção recomendada na proposta (ticket 03 do mapa dos motores).

## 7. Qual condutor chama cada motor

Há um condutor por fase (ver o termo no [CONTEXT.md](../../CONTEXT.md)).

| Condutor | Motores que chama |
| --- | --- |
| Condutor da fase preparatória | M4, M5, M6, M7, M8 e M9. Também o M10, do protocolo até a publicação do edital |
| Condutor da fase externa | M11. Também o M10, depois da publicação do edital |
| Condutor da execução | M12 |

- **M10.** O acompanhamento atravessa duas fases. Por isso o M10 tem dois condutores, um de cada vez: o condutor da fase em que o processo está. O histórico do acompanhamento fica no M2. A troca de condutor não perde nada.
- **Dispensa e inexigibilidade.** Esse ramo ainda não está desenhado (seção 3). Nele, o marco da troca entra com a especificação do M4.
- **Fundação.** M1, M2 e M3 não entram na tabela. Os outros motores os usam (seção 2, item 6).

Decisão de 02/12/2026. O coordenador mandou resolver o ponto, e foi aplicada a opção recomendada na proposta (ticket 03 do mapa dos motores).
