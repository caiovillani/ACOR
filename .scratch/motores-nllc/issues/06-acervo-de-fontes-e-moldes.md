# 06. Trazer ao acervo os moldes dos Anexos e as normas que faltam

Type: task
Status: open
Blocked by: 05
Modo: HITL (com o coordenador)
Onde: laptop
Motores: M1, M7

## Question

O M7 precisa dos moldes dos Anexos 1 a 7 da Resolução 07, e o M1 precisa das normas completas. Hoje:
- Moldes dos Anexos 2 a 5 estão no Drive (pasta "resolucao-07-anexos"), com leitura por IA de 20/08/2026 e revisão humana pendente. O brain-planejamento (CLAUDE.md e CROSS-VAULT.md) aponta os moldes canônicos em `ACOR/4_KnowledgeBases/modelos-extrema/md/`, na cópia do laptop. Essa pasta não está no ACOR do GitHub e não foi conferida no laptop. Há cópias em `brain-planejamento/Conhecimento-Referencias/modelos-extrema/md/`.
- O PDF do Decreto 4.483/2023 estava ausente em 30/11 (fundação, 8.6). Em 02/12/2026, às 05h24 (Brasília), ele chegou à pasta de arquivos do projeto, fora do git (SHA-256 `7b3fbd1a2b4b0fd55f1b21785f2b3a3e7251c4b9f49412897870b90c74f8af90`), e foi lido inteiro. A fundação (4.2 e pergunta 6) e o grafo ainda dizem que o arquivo falta.
- O PDF do Decreto federal 12.807/2025 (valores de dispensa) não está no acervo. O anexo do decreto, lido em 06/12/2026 no site da Câmara dos Deputados, traz R$ 65.492,11 para o art. 75, II, da Lei 14.133. O motor antigo (`nucleo-gestor/tools/preparatoria/rito.py`) tem o mesmo valor. Falta guardar o PDF do decreto no acervo, com origem e hash (pesquisa de [Levantar o fluxo de dispensa e inexigibilidade](08-fluxo-dispensa-inexigibilidade.md)).
- Falta confirmar se há edição da Resolução ou dos checklists posterior a 16/11/2026 (P17).
- A Resolução 07 diz que os arquivos editáveis dos modelos dos Anexos 3 a 6, em Word e Excel, estão "no Aplicativo", sem dizer qual. Os moldes do Drive saíram só do PDF, por reconhecimento de texto (OCR), e o manifesto de fontes deles registra uma linha perdida nessa leitura (linha 9.2 da página 70). Em 02/12/2026 a pergunta foi feita ao coordenador: onde a equipe da Saúde baixa esses arquivos? Há também arquivos editáveis da Prefeitura no brain-planejamento (`Conhecimento-Referencias/modelos-extrema/`): DFD, ETP, TR de serviços e TR de bens, em RTF, com data de criação de 13/02/2026 nos dados do arquivo. As seções do DFD e do ETP batem com as dos Anexos 3 e 4, e as seções 3 a 10 dos TRs batem com as do Anexo 6. Não foram achados os memorandos (Anexo 2) em arquivo editável. O Excel do Mapa de Risco (Anexo 5) chegou em 06/12/2026 (item abaixo). Falta o coordenador dizer se os arquivos RTF são os do "Aplicativo", na versão atual.
- Mapa de Risco (Anexo 5). Em 06/12/2026 o coordenador enviou o Excel "Modelo_Mapeamento deRiscos 031025-v3.xlsx" (SHA-256 `b1a9b37ebb8ad31ca20209d595b093e838d7bf4b42567fd3686891430fc8e1a7`). O original fica na pasta de arquivos do projeto, fora do git, porque os dados do arquivo trazem nome de pessoa. Lido por inteiro em 06/12:
  - [fato] Aba "Riscos Macroprocesso": campos OBJETO e REFERÊNCIA e 10 linhas com Cód., Descrição, Impacto, Probabilidade e Nível de Risco. O Nível de Risco é fórmula: Impacto × Probabilidade. A classe também é fórmula: 0 dá "NIHIL"; até 19,99, Baixo; de 20 a 39,99, Médio; de 40 a 79,99, Alto; 80 ou mais, Extremo. A nota diz que o mapeamento serve para redigir a cláusula "matriz de riscos" do art. 6º, XXVII, da Lei 14.133. A assinatura pede nome completo e matrícula do responsável pela elaboração.
  - [fato] Aba "Escalas Impacto e Probabilidade": cinco graus em cada eixo, com pesos 1, 2, 5, 8 e 10, e a descrição de cada grau.
  - [fato] A validação das células de Impacto e Probabilidade aceita qualquer inteiro de 0 a 10, e não só os cinco pesos. [inferência] O M7 deve aceitar só 1, 2, 5, 8 e 10, como nas escalas.
  - [fato] Dados do arquivo: criado em 2019 e salvo pela última vez em 05/03/2026, por conta da Secretaria Municipal da Saúde, três dias depois da Resolução. [inferência] É a versão que circula com a Resolução. O coordenador não disse se é a do "Aplicativo".
  - [fato] Outra versão do mesmo modelo já estava transcrita no brain-gestao (`transcr/matriz-riscos-modelo-extrema.md`, de 20/05/2026), e há cópia igual no brain-planejamento, em quarentena. A ordem entre as duas versões é desconhecida: a transcrição cita o arquivo sem versão nem data. Na comparação por código, 22 das 73 células do Excel têm de 1 a 3 caracteres (os pesos, por exemplo) e casam em qualquer ponto do texto. Das 51 células com 4 ou mais caracteres, 47 estão iguais na transcrição; 3 diferem só em espaços (a legenda das classes); 1 difere numa palavra ("interassadas" no Excel, "interessadas" na transcrição). O programa não confere a posição de cada célula. A verificação de 02/12/2026 procurou o arquivo editável e não viu essa transcrição.
  - [fato] O Mapa de Risco já feito no legado (nucleo-gestor, processo PSI-2026-001) seguiu o modelo AGU/SEGES, com graus em palavras e ações preventivas e de contingência. O Excel da Prefeitura não tem colunas de ação. [decisão do coordenador, 06/12/2026, às 23h26] O Mapa de Risco do M7 "também ganha ações de tratamento dos riscos". [leitura] "Também" quer dizer que o M7 segue o formato do Excel e acrescenta as ações. [inferência] O desenho das colunas de ação fica por decidir; o modelo do legado traz ações preventivas e de contingência e serve de referência.
  - [inferência] A transcrição da Resolução põe sob o título do Anexo 5 campos de TR (natureza do serviço, prazos) do exemplo das placas. Devem vir da página 52, e não do Anexo 5. Conferir no PDF.
- O art. 4º da Resolução 07 manda usar o "Guia de Bolso desvendando o ETP e TR na Saúde", entregue na capacitação. Em 02/12/2026 ele não foi achado nos repositórios do projeto, na busca por nome de arquivo; há só menções a ele.

Feito quando: moldes e normas estão na pasta certa (git ou pasta restrita), com origem e hash registrados.

Fontes de partida: documento central, seção 12.5 e P17; fundação, 4.2 e 8.6; ADR-0001.

## Histórico

- 02/12/2026, auditoria W1 ([registro da auditoria](../auditoria-2026-12-02.md)): a pasta de moldes do laptop passou a ser dada como apontada, não conferida (W1-08).
- 02/12/2026, auditoria W1 ([registro da auditoria](../auditoria-2026-12-02.md)): número solto de ticket trocado pelo nome com link (W1-09).
- 02/12/2026, verificação pedida pelo coordenador (documento central, seção 12.2): dois itens acrescentados, sobre os arquivos editáveis "no Aplicativo" e o Guia de Bolso.
- 02/12/2026, correção pedida pelo coordenador: o item do "Aplicativo" passou a citar os arquivos editáveis da Prefeitura que já estão no brain-planejamento, e o que falta.
- 06/12/2026, arquivo enviado pelo coordenador: o Excel do Mapa de Risco (Anexo 5) foi lido e registrado, com hash. Corrigido o item que o dava como não achado: a transcrição dele já existia no brain-gestao.
- 06/12/2026, auditoria A11 (documento central, registro da auditoria): o item do Decreto 12.807/2025 passou a citar o valor do anexo (R$ 65.492,11), que a pesquisa do ticket 08 e o motor antigo já usavam; a transcrição do Excel passou a ser "outra versão, de ordem desconhecida", e a contagem da comparação ganhou o limite do método (47 de 51 células com 4 ou mais caracteres). O item do Decreto 4.483 passou a dizer que o PDF chegou em 02/12.
- 06/12/2026, resposta do coordenador: o Mapa de Risco do M7 "também ganha ações de tratamento dos riscos". O item do Excel deixou de dar essa pergunta como em aberto.
