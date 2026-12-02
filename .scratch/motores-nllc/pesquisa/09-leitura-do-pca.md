# 09. Como o M5 lê o PCA e a LOA no brain-planejamento

Ticket: `issues/09-leitura-do-pca.md`. Pesquisa feita em 2026-12-02, só com leitura local.
Todos os caminhos abaixo são relativos a `/home/user/brain-planejamento`, salvo indicação.
Nada foi alterado no brain-planejamento.

Siglas usadas nesta nota:
- `C26` = `output/pca-xlsx/final-closure-2026-07-12/PCA-CMSMRI-2026.2-CANONICO-2026-07-12.xlsx`
- `C27` = `output/pca-xlsx/final-closure-2026-07-12/PCA-CMSMRI-2027-CANONICO-2026-07-12.xlsx`
- `CR26` = `output/pca-charts-review/PCA-CMSMRI-2026.2-chart-review.md`
- `CR27` = `output/pca-charts-review/PCA-CMSMRI-2027-chart-review.md`
- Citação de planilha: `arquivo:aba!linha` (linha da planilha, contando o cabeçalho como 1).

## 1. Resposta curta

O PCA da CMSMRI com as demandas numeradas não está nas páginas markdown indicadas no ticket. Ele está em duas planilhas xlsx seladas (`C26` e `C27`), que o ADR-0006 declara fonte canônica, com manifesto sha256 [fato: `docs/adr/0006-pacote-selado-xlsx-fonte-canonica-pos-fechamento.md:8`].
O identificador é o par exercício + ID (ex.: `2027#64`). O ID é o número da linha menos 1 e vale só dentro de um exercício. A mesma demanda tem ID diferente em 2026.2 e em 2027, e IDs removidos foram reaproveitados em 2026-06-30 [fato, seção 3].
O M5 lê com confiança objeto, categoria, quantidade, valor, unidade, prioridade e mês. Não lê dotação, fonte do recurso, ficha nem data de publicação, porque esses dados não existem de forma estruturada no vault [fato, seção 5].
A LOA 2027 não está no vault. Há só o tracker de emendas impositivas, que são propostas sem dotação confirmada [fato: `projetos/Emendas-Parlamentares/TRACKER-emendas-impositivas-loa-2027.md:19`].

## 2. Formato encontrado

### 2.1 Existem dois PCAs diferentes no vault

| PCA | Onde | Tem coluna ID? | Páginas markdown derivadas |
|---|---|---|---|
| PCA geral da SMS (todas as áreas) | `Extrema/PCA-2026.2-2027/PCA-2027.xlsx` e `PCA-2026-segundo-semestre.xlsx` | 2026.2: sim ("ID (número sequencial da demanda)"). 2027: cabeçalho em branco na coluna A [fato, leitura openpyxl da linha 1] | `projetos/pca-2027.md`, `projetos/pca-2026-2.md`, `fontes/pca-2027.md`, `fontes/pca-2026-2-segundo-semestre.md`, `indicadores/pca-*.md` |
| PCA próprio da CMSMRI | `C26`, `C27` (pacote canônico de 2026-07-12) | Sim, coluna A "ID" | Nenhuma página em `projetos/`. Há o espelho `CR26`/`CR27` em markdown, hoje defasado |

- [fato] As páginas de partida do ticket descrevem o PCA geral da SMS: "54 demandas" em 2027 (`projetos/pca-2027.md:18`) e "47 demandas" em 2026.2 (`projetos/pca-2026-2.md:18`). Os índices dessas páginas não trazem ID, só Objeto, Categoria, Valor, Prioridade e Mês (`indicadores/pca-2027-demandas.md:28`; `indicadores/pca-2026-2-demandas.md:30`).
- [fato] As demandas 24, 54, 39, 55, 64 e 65 pedidas no ticket existem só no PCA próprio da CMSMRI (`C26`, `C27`). O "54 demandas" do PCA geral é coincidência de número.
- [fato] O PCA geral 2027 tem aba com erro de digitação ("DEmandas PCA") (`fontes/pca-2027.md:25`) e 3 obras com valor implausível de R$ 2,5 bilhões (`fontes/pca-2027.md:35`).

### 2.2 PCA da CMSMRI (o que o M5 deve ler)

- [fato] Formato: xlsx, 6 abas: "Demandas PCA", "Acompanhamento do setor", "Contratos Administrativos", "Credenciamentos", "Caronas", "Aparelhamento (apoio)" (leitura openpyxl de `C26` e `C27`).
- [fato] Cabeçalho da aba "Demandas PCA" (14 colunas, A a N): ID, Área, Responsável pelo preenchimento, Objeto, Categoria, Quantidade, Valor Unitário (R$), Valor Total (R$), Unidade, Prioridade, Mês Desejado, Justificativa, Risco Assistencial, "Há recurso existente planejado?" (`C26:Demandas PCA!1`).
- [fato] Não há fórmula em nenhuma célula das duas planilhas. Os valores são literais (contagem openpyxl: 0 fórmulas).
- [fato] A linha 2 de cada planilha (ID 1) é linha-modelo do formulário de Extrema, não demanda (`output/pca-xlsx/final-closure-2026-07-12/closure-data.json:9`).
- [fato] Contagem: 2026.2 tem 63 linhas (62 demandas efetivas); 2027 tem 74 linhas (73 efetivas) (`closure-data.json:10-29`).
- [fato] O pacote tem `PACKAGE-MANIFEST.json` com sha256 por arquivo e recibo de aprovação `APPROVAL-G5.json` (gate G5, 2026-07-12) (`output/pca-xlsx/final-closure-2026-07-12/PACKAGE-MANIFEST.json:9-20`; `APPROVAL-G5.json:2-7`).
- [fato] O exercício não é coluna. Ele vem do nome do arquivo.
- [fato] Os scripts do vault já leem assim: "sheet 'Demandas PCA', row = ID + 1" (`scripts/read_pca_cells_2026-07-06.py:4`).

### 2.3 Histórico de fonte de verdade

- [fato] ADR-0002 fez do markdown `chart-review` a fonte de verdade (`docs/adr/0002-markdown-fonte-verdade-intake-validado.md:8`).
- [fato] ADR-0006 inverteu isso após o fechamento técnico: a fonte é o pacote xlsx selado; o markdown vale só como histórico (`docs/adr/0006-...md:8`).
- [fato] Há ainda cópias de trabalho mais antigas: `output/pca-xlsx/PCA-CMSMRI-2027.xlsx` e `PCA-CMSMRI-2026.2.xlsx`. O sha256 delas difere do canônico (2027: `d8cf68a0...` contra `39b9237a...`). Para as demandas pedidas, a cópia de trabalho tem a justificativa antiga de 2027#55 e não tem a de 2027#64 (comparação openpyxl).

### 2.4 Tracker de emendas da LOA 2027

- [fato] Markdown com frontmatter e tabelas: `projetos/Emendas-Parlamentares/TRACKER-emendas-impositivas-loa-2027.md`.
- [fato] Fonte do tracker: CSV `Conhecimento-Referencias/Emendas/emendas-impositivas-loa-2027/transcricao-linhas.csv`, colunas `emenda,bloco,ordem,secretaria,acao_transcrita,valor_reais,tema_digestor,nota_transcricao` (linha 1). O CSV vem de imagens da página 1 de 4 emendas (`fontes/emendas-impositivas-loa-2027.md:20`, `:31`).
- [fato] O identificador `CME<emenda>-<bloco><ordem>` é criado pelo vault, não pela Câmara (`TRACKER...md:21`). Ex.: `CME01-S3` = CSV linha 14 (`EM-I/CME 01,SAUDE,3`).
- [fato] O checador `.gate/check_tracker_emendas_loa2027.py` confere o tracker contra o CSV. Rodado em 2026-12-02: 80/80 checagens passam.
- [fato] Colunas do tracker (linhas rastreadas): ID, Objeto, Valor, Natureza provável (inferência), Plano de Trabalho, Ficha/elemento/fonte, Situação, Próxima ação (`TRACKER...md:54`). Ficha/elemento/fonte está "a obter" nas 6 linhas (`TRACKER...md:56-61`).

### 2.5 Scripts que geram as páginas

- [fato] Páginas do PCA geral: `.gate/digest_pca.py` (`.gate/digest_pca.py:1-4`), data fixa 2026-06-19 no código (linha 16).
- [fato] Markdown chart-review a partir do xlsx: `output/pca-xlsx/regen_chartmd_demandas_2026-06-30.py:1-4`. Caminho inverso (md para xlsx): `render_from_md.py`, hoje vedado para o pacote selado (ADR-0006).
- [fato] Mutação do pacote selado: só por mapa declarativo (`provenance/m3c_map.json`, `m3c_map_lote2.json`) e `apply_lote2.py` (`PACKAGE-MANIFEST.json:15-19`).
- [fato] Não existe pasta `raw/` no vault. As planilhas brutas estão em `Extrema/PCA-2026.2-2027/`. O `_gateway.md:23` diz que `raw/` é "planejada", ainda não instanciada.

## 3. Identificador estável de uma demanda

- [fato] O ID é sequencial por exercício. Em `C26` e `C27`, para toda linha, ID = número da linha - 1 (verificação openpyxl, 0 exceções). A aba Caronas chama a coluna de "ID (nº sequencial da demanda)" (`C26:Caronas!1`).
- [fato] Dentro do mesmo exercício, o ID ficou estável desde 2026-06-30. Comparei ID e Objeto entre o fechamento de 2026-06-29, o REMEDIADO de 2026-07-11 e o canônico de 2026-07-12: mesmo conjunto de IDs e mesmo objeto em todos.
- [fato] Mas em 2026-06-30 IDs removidos foram reaproveitados por itens novos: em 2027, IDs 7, 19, 20, 24 e 42; em 2026.2, IDs 8, 9, 14, 29, 32 e 46 (`output/adversarial-verify/heal-idmap-2026-06-30.json`, chaves `gaps_filled_by_new` e `removed_native_ids`). Ex.: 2027#7 era "equipe CAPS IJ" e virou painel sensorial (`CR27:3`; `C27:Demandas PCA!8`). Uma referência anterior a 2026-06-30 pode apontar para outro objeto.
- [fato] Entre exercícios, a mesma demanda muda de ID. Os itens repetidos em 2027 receberam "ID fresco sequencial" (`output/adversarial-verify/INGEST-merge-map-pca-2026-2-2027-2026-06-30.md:10`):
  - 2026.2#54 (credenciamento TO e fono) virou 2027#64 (merge-map linha 39; `C27:Demandas PCA!65` coluna N "carry-forward de 2026.2").
  - 2026.2#55 (consultoria em neurologia infantil) virou 2027#65 (merge-map linha 38).
  - [inferência] 2026.2#24 virou 2027#55: objeto e justificativa são idênticos (`C26:Demandas PCA!25`, `C27:Demandas PCA!56`). Não achei registro explícito do par.
- [fato] Não há tabela de correspondência entre exercícios. Há códigos de origem (`SM-n` para 2026.2, `B27-n` para 2027) só no texto da coluna Observações do Acompanhamento, e só para parte das linhas (`C26:Acompanhamento do setor!21` "Fonte: SM-23"; `C27:Acompanhamento do setor!35` "Fonte: B27-22"). As demandas 54, 55, 64 e 65 não têm esse código.
- [fato] O vault usa a notação `<exercício>#<ID>` (ex.: `2027#18`, `2027#12`) (`projetos/anexo-faseamento-plurianual-cmsmri.md:45`; `closure-data.json:61-66`).

## 4. Demandas pedidas

Valores lidos de `C26` e `C27` (canônicos). Período = exercício + coluna "Mês Desejado". Nenhuma das seis tem ficha, elemento ou fonte de recurso preenchidos.

| Demanda | PCA | Objeto resumido | Valor | Período | Fonte arquivo:linha |
|---|---|---|---|---|---|
| 24 | 2026.2 | Supervisão clínico-institucional das equipes da CMSMRI (CAPS, CSM, futuro CAPS IJ). Serviço. Prioridade Alta | Vazio (Qtd, V. unit. e V. total em branco) | 2026.2, mês em branco. Coluna N: "parcela CAPS IJ pode ser 2027 (R-5)" | `C26:Demandas PCA!25`; `C26:Acompanhamento do setor!21`; `CR26:38` |
| 54 | 2026.2 | Credenciamento de profissionais de terapia ocupacional e fonoaudiologia. Serviço. Prioridade Alta | 3 x R$ 25.000,00 (unidade "mês") = R$ 75.000,00 | 2026.2, "Outubro-Dezembro". Coluna N vazia | `C26:Demandas PCA!55`; `C26:Acompanhamento do setor!48`; `C26:Credenciamentos!2`; `CR26:68` |
| 39 | 2027 | Contratação ou credenciamento de profissionais para oficinas terapêuticas (percussão e teatro). Serviço. Prioridade Média | Vazio | 2027, mês em branco. Coluna N: "PENDENTE-PARECER-MECANISMO", "PENDENTE-PESQUISA-PRECOS" | `C27:Demandas PCA!40`; `C27:Acompanhamento do setor!35`; `CR27:53` |
| 55 | 2027 | Supervisão clínico-institucional das equipes da CMSMRI (mesmo texto de 2026.2#24). Serviço. Prioridade Alta | Vazio | 2027, mês em branco. Coluna N igual à de 2026.2#24 | `C27:Demandas PCA!56`; `CR27:69` |
| 64 | 2027 | Credenciamento de profissionais de terapia ocupacional e fonoaudiologia. Serviço. Prioridade Alta | 3 x R$ 25.000,00 (mês) = R$ 75.000,00 | 2027, "Outubro-Dezembro". Coluna N: "Novo no PCA 2027 (carry-forward de 2026.2), PENDENTE-PESQUISA-PRECOS" | `C27:Demandas PCA!65`; `CR27:78` |
| 65 | 2027 | Consultoria especializada em neurologia infantil: educação permanente e supervisão das equipes (Centro Integrar, CSM, CAPS I, eMulti). Serviço. Prioridade Alta | 206 horas; V. unit. em branco; V. total R$ 127.000,00 | 2027, mês em branco. Coluna N: via provável inexigibilidade (art. 74, III), "PENDENTE-FONTE-RECURSO" | `C27:Demandas PCA!66`; `CR27:79` |

Notas sobre a tabela:
- [fato] 2026.2#55 tem o mesmo objeto e valor de 2027#65 (`C26:Demandas PCA!56`).
- [fato] O objeto de 2026.2#55 e 2027#65 traz o nome de um profissional. Omiti aqui.
- [fato] Nas cópias antigas (`CR26`, `CR27` e xlsx de trabalho), quantidade, valor, prioridade e mês dessas seis linhas são iguais aos do canônico. Muda só a Justificativa de 24/55 e 54/64.
- [inferência] O "Outubro-Dezembro" de 2027#64 parece copiado da linha de 2026.2 no carry-forward. Não há registro de decisão sobre o mês em 2027.

## 5. O que o M5 pode ler e o que falta

### 5.1 Pode ler com confiança (aba "Demandas PCA" de `C26`/`C27`)

- [fato] ID (inteiro, coluna A), com a regra linha = ID + 1.
- [fato] Objeto (D), Quantidade (F), Valor Unitário (G), Valor Total (H), Unidade (I), Prioridade (J). Números são literais, sem fórmula.
- [fato] Categoria (E) e Mês Desejado (K) existem, mas são texto livre sem vocabulário fechado. Categorias vistas em 2027: "Locação", "locação", "Obra", "Permanente", "permanente", "Serviço", "serviço", "TI", "TI/SERVIÇO", "consumo". Meses vistos: "Julho", "Outubro-Dezembro", "Janeiro a Dezembro", "2026/2027", "SETEMBRO/OUTUBRO" e outros (leitura openpyxl).
- [fato] Integridade do arquivo: o sha256 dos dois xlsx confere com `PACKAGE-MANIFEST.json` (verificado em 2026-12-02).
- [fato] Marcas de pendência na coluna N, em texto livre: `PENDENTE-PESQUISA-PRECOS`, `PENDENTE-FONTE-RECURSO`, `PENDENTE-PARECER-MECANISMO`. Dão para busca por padrão, mas não são campo próprio.
- [fato] Emendas: `valor_reais` e a chave (emenda, bloco, ordem) do CSV. O CSV é conferido por script (80/80).

### 5.2 O que falta

- [fato] Dotação (ficha, elemento, fonte do recurso): não há coluna. Quando aparece, está em texto livre na coluna N (ex.: "ficha 611, elem. 449052" em `C26:Demandas PCA!4`). Nas seis demandas pedidas, não aparece.
- [fato] LOA 2027: não está no vault. Há só `Extrema/conhecimento-gestao/LOA-Extrema-2025.pdf` e `Extrema-PPA 2026_2029 Saúde v.02.xls` (busca por nome). O tracker diz que nenhuma linha de emenda tem dotação confirmada e que as emendas são proposta (`TRACKER...md:19`, `:46`).
- [fato] Data de publicação ou protocolo do PCA: não há. A nota de encaminhamento é de 2026-07-13 e deixa o protocolo ao Ordenador de Despesas (`output/pca-xlsx/final-closure-2026-07-12/nota-encaminhamento-pca-2026-07-13.md:26`). Não achei registro de publicação no PNCP.
- [fato] Valor: 109 itens dos dois PCAs estão sem valor estimado; o pacote remete à pesquisa de preços do setor de Compras (`closure-data.json:78-82`). Três das seis demandas pedidas estão sem valor.
- [fato] Chave entre exercícios: não há (seção 3).
- [fato] Situação de execução por demanda: o Acompanhamento cobre só parte dos IDs. Em 2027, não há linha para 55, 64 e 65 (leitura openpyxl).
- [fato] Estado formal: `PACKAGE-MANIFEST.json` traz `"aprovacao_coordenador": null` e `"promocao": null` (linhas 26-27), enquanto o recibo separado `APPROVAL-G5.json` registra a aprovação. O M5 precisa saber qual dos dois vale.

### 5.3 Proposta de leitura sem cópia [inferência]

- O dado único guarda só um ponteiro: pacote (`PCA-CMSMRI-canonico-2026-07-12`), arquivo, sha256 do xlsx, exercício, ID, e um hash do objeto normalizado.
- Na leitura, o M5 abre o xlsx, confere o sha256 contra o manifesto, lê a linha ID + 1 e confere o hash do objeto. Se algo não bate, o lastro fica "a reconfirmar".
- O hash do objeto protege contra ID reaproveitado e evita copiar o texto (que pode conter nome de pessoa).
- Para emendas, o ponteiro é (CSV, emenda, bloco, ordem) e o M5 lê o estado da dotação no tracker. Enquanto "a obter", o lastro LOA é só "proposta".

## 6. Riscos

1. [fato] Fonte errada. As páginas de partida do ticket (`projetos/pca-2027.md`, `fontes/pca-2027.md`) descrevem o PCA geral da SMS, sem IDs da CMSMRI. Um M5 que leia essas páginas não acha as demandas.
2. [fato] ID reaproveitado em 2026-06-30 (seção 3). Referência antiga pode casar com objeto diferente.
3. [fato] Mesma demanda com ID diferente por exercício (24/55, 54/64, 55/65). Sem tabela de correspondência.
4. [fato] Cópias defasadas. O tracker de emendas aponta para a cópia de trabalho `output/pca-xlsx/PCA-CMSMRI-2027.xlsx`, não para o canônico (`TRACKER...md:89`, `:98`). `CR26`/`CR27` também estão defasados (aviso em `CR27:3`).
5. [fato] Conflito de afirmação. O tracker chama a demanda 64 de "nova no PCA 2027" (`TRACKER...md:89`), mas o objeto já existe como 2026.2#54 e a própria célula diz "carry-forward de 2026.2" (`C27:Demandas PCA!65`).
6. [fato] Incoerência interna em 2026.2#54. O objeto diz "terapia ocupacional e fonoaudiologia" (`C26:Demandas PCA!55`). O Acompanhamento e a aba Credenciamentos dizem só "terapeutas ocupacionais" (`C26:Acompanhamento do setor!48`; `C26:Credenciamentos!2`). O registro de proveniência também diz só TO (`output/pca-charts-review/IDs-53-57-proveniencia-coordenacao.md:17`).
7. [fato] Hash e fim de linha. No checkout Linux, 5 dos 10 arquivos do manifesto só conferem se convertidos para CRLF. O próprio manifesto tem sha256 `9fbcb1f7...` em LF e `7620244a...` em CRLF; o recibo G5 aprovou `7620244a...` (`APPROVAL-G5.json:4`). Os dois xlsx conferem sem ajuste. O M5 deve checar só os xlsx ou normalizar o fim de linha.
8. [fato] Dado pessoal. A coluna C traz nomes de servidores; o objeto de 2027#65 traz nome de profissional; o Acompanhamento cita quem assinou memorandos (`C27:Acompanhamento do setor!35`). O ADR-0001 do ACOR veda dado pessoal no repositório (`/home/user/ACOR/CONTEXT.md`, termo "centro"). O M5 não deve copiar objeto nem coluna C.
9. [fato] Duplicidades e sobreposições pendentes dentro de 2027 (`2027#25`/`#57`, `#34`/`#59`, `#12`/`#68`) (`closure-data.json:60-77`). Lastro pode apontar para duas linhas do mesmo objeto.
10. [fato] Emendas só pela página 1, de 4 emendas de uma série maior; CME 05 sem identificador de validação (`fontes/emendas-impositivas-loa-2027.md:36`, `:54`).
11. [inferência] O vault é Windows (scripts com caminho `C:\...`, ex.: `regen_chartmd_demandas_2026-06-30.py:8`). Caminhos e EOL do M5 precisam ser neutros.

## 7. Regra de leitura e referência no brain-planejamento

- [fato] O ADR-0001 do brain-planejamento trata do que o vault detém e de quem ele referencia: o BP detém PPA/LOA/PCA e referencia brain-compras e ACOR, sem duplicar (`docs/adr/0001-bp-referencia-brain-compras.md:8`). Ele não diz quem pode ler o BP.
- [fato] `_gateway.md` declara o BP com sensibilidade "aberto" e diz que expõe `projetos/`, `indicadores/` e `docs/adr/` (`_gateway.md:7`, `:12-16`). O hub de federação citado ali não existe ainda (`_gateway.md:5`).
- [fato] `CROSS-VAULT.md` lista só ponteiros de saída do BP (brain-compras, modelos do ACOR, brain-gestao). Não há registro de consumidores de entrada, como o M5 (`CROSS-VAULT.md:9-14`; tabela do manifest).
- [fato] O ADR-0006 restringe a escrita no pacote selado (só por script auditado com mapa declarativo). Não restringe leitura (`docs/adr/0006-...md:8`).
- [inferência] Nada no BP impede o M5 de ler `C26`/`C27`. O princípio "referencia, não duplica" do próprio BP favorece ler por ponteiro, sem copiar. Seria prudente registrar o ACOR como consumidor em `CROSS-VAULT.md`, por decisão humana no BP.

## 8. Fontes lidas

- `/home/user/ACOR/.scratch/motores-nllc/issues/09-leitura-do-pca.md`; `/home/user/ACOR/CONTEXT.md`
- `CLAUDE.md`, `CROSS-VAULT.md`, `_gateway.md`, `MEMORY.md` (trechos sobre PCA)
- `docs/adr/0001` a `0006`
- `projetos/pca-2027.md`, `projetos/pca-2026-2.md`, `projetos/pca-2027-acompanhamento.md`, `projetos/pca-2026-2-acompanhamento.md`, `projetos/anexo-faseamento-plurianual-cmsmri.md`
- `fontes/pca-2027.md`, `fontes/pca-2026-2-segundo-semestre.md`, `fontes/emendas-impositivas-loa-2027.md`
- `indicadores/pca-2027-demandas.md`, `indicadores/pca-2026-2-demandas.md`, `indicadores/emendas-impositivas-loa-2027-saude.md` (cabeçalho)
- `projetos/Emendas-Parlamentares/TRACKER-emendas-impositivas-loa-2027.md`
- `Conhecimento-Referencias/Emendas/emendas-impositivas-loa-2027/transcricao-linhas.csv`
- `output/pca-xlsx/final-closure-2026-07-12/` (2 xlsx, `PACKAGE-MANIFEST.json`, `closure-data.json`, `APPROVAL-G5.json`, `nota-encaminhamento-pca-2026-07-13.md`)
- `output/pca-xlsx/final-closure-2026-06-29/` (2 xlsx e `REMEDIADO/`, para comparação de IDs); `output/pca-xlsx/PCA-CMSMRI-2026.2.xlsx` e `PCA-CMSMRI-2027.xlsx` (cópias de trabalho)
- `Extrema/PCA-2026.2-2027/PCA-2027.xlsx` e `PCA-2026-segundo-semestre.xlsx` (só cabeçalho)
- `output/pca-charts-review/PCA-CMSMRI-2026.2-chart-review.md`, `PCA-CMSMRI-2027-chart-review.md`, `IDs-53-57-proveniencia-coordenacao.md`
- `output/adversarial-verify/pca-2026-2-2027-xlsx-edits-verify-heal-log-2026-06-30.md`, `heal-idmap-2026-06-30.json`, `INGEST-merge-map-pca-2026-2-2027-2026-06-30.md`, `pca-gc-promocao-2026-07-12.md`
- Scripts (cabeçalho): `.gate/digest_pca.py`, `.gate/check_tracker_emendas_loa2027.py` (executado, só leitura), `output/pca-xlsx/regen_chartmd_demandas_2026-06-30.py`, `scripts/read_pca_cells_2026-07-06.py`
