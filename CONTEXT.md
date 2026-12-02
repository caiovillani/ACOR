# ACOR: contexto de domínio

Glossário dos termos usados no sistema de compras, licitações e contratos da CMSMRI (Secretaria Municipal de Saúde de Extrema/MG). Ele fixa um sentido para cada termo, para que especificações, regras e peças usem a mesma linguagem. Não é especificação nem lista de tarefas.

As decisões ficam em `docs/adr/`. As especificações ficam em `docs/especificacao/`.

## Linguagem do sistema

**centro**:
Este repositório. É o único lugar onde nascem as regras, as especificações, os modelos e os registros de processo sem dado pessoal (ADR-0001).
_Evitar_: chamar de centro a pasta de rede da Saúde ou qualquer outro repositório.

**pasta restrita**:
Pasta fora do git que guarda os documentos com dado pessoal de cada processo: CPF, dados de representantes, documentos assinados. O repositório guarda só o ponteiro para ela.
_Evitar_: gravar no repositório qualquer arquivo que pertença à pasta restrita.

**legado congelado**:
O que existia antes do sistema novo: o motor `tools/preparatoria` do nucleo-gestor, as skills atuais e os processos já feitos. Serve de acervo, lição e caso de teste. Não recebe regra nova e não é movido nem apagado.
_Evitar_: corrigir ou evoluir o legado em vez de construir o motor novo.

**motor**:
Uma parte do sistema com uma função única e uma entrada e uma saída definidas. São 12, de M1 a M12. Um motor lê regras do M1 e dados do M2. Ele não traz regra escrita no próprio código.
_Evitar_: "ferramenta", "skill" ou "agente" como sinônimos. Uma skill ou um agente pode conduzir motores, mas não é um motor.

**condutor**:
O agente que conversa com a pessoa, chama os motores na ordem certa e pede decisão humana quando a regra exige. Há um por fase. Um motor que atravessa duas fases, como o M10, é chamado pelo condutor da fase em que o processo está (macrofluxo, seção 7).
_Evitar_: confundir com motor. O condutor não guarda regra nem dado.

**regra**:
Um enunciado normativo guardado como dado, com fonte: prazo, limite de valor, documento exigido, parâmetro de preço ou responsável. Toda regra cita a norma, o dispositivo e a versão de onde saiu.
_Evitar_: regra sem fonte; regra escrita dentro do código de um motor.

**norma**:
Um ato oficial que origina regras: lei, decreto, resolução ou checklist da Gerência de Compras e Licitações. Cada norma tem versão e hash do arquivo de origem.
_Evitar_: tratar transcrição por OCR como norma. A transcrição é uma leitura; o PDF oficial prevalece.

## Linguagem do processo

**processo**:
Uma contratação, do pedido inicial ao encerramento do contrato. Cada processo tem um registro único (o dado único), de onde saem todas as peças.
_Evitar_: usar "processo" para o número do processo licitatório da Prefeitura. Esse é o "processo oficial".

**dado único**:
O registro central de um processo: identificação, trilha, rito, lastro de planejamento, valores, estado, responsáveis, prazos e histórico. Todas as peças leem dele, então números e nomes não divergem entre DFD, ETP e TR.
_Evitar_: digitar o mesmo dado em duas peças.

**peça**:
Um documento do processo gerado a partir do dado único: Memorando, DFD, ETP, Mapa de Risco, TR, parecer.
_Evitar_: "documento" quando o sentido é peça. "Documento" fica para arquivos de origem externa, como orçamentos e notas fiscais.

**trilha**:
Qual dos três fluxos do art. 4º da Resolução 07 o processo segue: I, serviços e bens permanentes; II, itens de consumo padronizados; III, credenciamento.
_Evitar_: confundir com rito.

**rito**:
O procedimento de seleção do fornecedor: licitação, dispensa (Lei 14.133, art. 75), inexigibilidade (art. 74) ou credenciamento (art. 79).
_Evitar_: "modalidade" como sinônimo. Modalidade é o tipo de licitação (pregão, concorrência).

**etapa**:
Um passo do fluxo do art. 4º da Resolução 07, com responsável e, quando a norma dá, prazo. O estado do processo é a etapa em que ele está.

**congelamento**:
Suspensão da contagem de prazo quando o processo é devolvido ao requisitante para correção. A contagem volta quando a correção é entregue (Resolução 07, art. 4º).

**área requisitante**:
A Diretoria ou Coordenação que pede a contratação. Para este sistema, é a CMSMRI.

**Núcleo temático**:
A equipe do setor de compras da Saúde que recebe o processo, confere as peças, faz a pesquisa de preços e protocola na Gerência. São três: consumo e serviços; manutenção e credenciamentos; projetos especiais e terceiro setor.
_Evitar_: confundir com a Gerência de Compras e Licitações, que é da Prefeitura e conduz a fase externa.

**lastro de planejamento**:
A previsão da demanda nos instrumentos de planejamento: PMS, PAS, LOA e PCA. Sem lastro, o processo exige justificativa e aprovação do Prefeito. O M5 confere o lastro.

**estimativa de custos**:
O valor estimado que a área requisitante põe no ETP (Resolução 07, art. 9º).
_Evitar_: usar como sinônimo de pesquisa de preços.

**pesquisa de preços**:
A busca de preços, a cesta e o cálculo do preço de referência da cotação. É do Núcleo temático (Resolução 07, art. 4º). A CMSMRI faz essa pesquisa quando o Núcleo está sobrecarregado. O M6 cobre a estimativa de custos e a pesquisa de preços.

**PCA**:
Plano de Contratações Anual (Lei 14.133, art. 12, VII). Mora no brain-planejamento.
_Evitar_: usar sem qualificador perto de textos clínicos. Em outros repositórios, PCA também é Protocolo Clínico Assistencial.
