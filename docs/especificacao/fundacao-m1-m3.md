# Especificação da fundação: motores M1, M2 e M3

Situação: proposta para revisão, de 30/11/2026. Nada aqui foi construído.

Este documento especifica os três motores da fundação do sistema novo de compras da CMSMRI (ADR-0001). Os outros nove motores dependem deles. O desenho do ciclo inteiro está em [macrofluxo.md](macrofluxo.md). Os termos estão em [CONTEXT.md](../../CONTEXT.md).

Legenda: **[norma]** é o que a norma diz, com o dispositivo. **[proposta]** é escolha de projeto, aberta a revisão. **[em aberto]** depende de resposta humana.

## 1. O que a fundação entrega

| Motor | Função | Pergunta que responde |
| --- | --- | --- |
| M1 Base normativa | Guarda as normas e as regras extraídas delas | "Qual é a regra, e de onde ela saiu?" |
| M2 Registro do processo | Guarda o dado único de cada processo | "O que sabemos deste processo, e quem decidiu o quê?" |
| M3 Fluxo e prazos | Calcula etapa, prazo, atraso e próximo passo | "Onde o processo está, e o que vem agora?" |

Nenhum dos três gera peça nem pesquisa preço. Isso é dos motores M4 a M9.

## 2. Princípios que valem para os três

1. **Regra como dado.** Prazo, limite, lista de documentos e parâmetro de preço ficam em arquivo de regra, com norma e dispositivo. Quando a norma muda, muda o arquivo, não o código.
2. **Dado único por processo.** Todas as peças leem do mesmo registro.
3. **Máquina verifica, pessoa decide.** A IA não cria número, norma, código de catálogo nem preço. Cada decisão tem um responsável humano registrado.
4. **Fiel ao processo oficial.** O registro oficial continua no papel, na pasta de rede da Saúde, no Ibtech e no AMM Licita.
5. **LGPD por desenho.** Dado pessoal fica na pasta restrita, fora do git.
6. **Rastreabilidade.** Cada saída guarda de qual versão da regra e de quais fontes saiu.

## 3. Árvore da fundação [proposta]

```
ACOR/
├── CONTEXT.md
├── docs/
│   ├── adr/
│   └── especificacao/
├── normas/                      M1
│   ├── catalogo.yaml            uma entrada por norma
│   ├── fontes/<norma>/          manifesto.yaml (origem, versão, hash) e texto.md
│   ├── regras/<norma>.yaml      regras extraídas, com dispositivo
│   └── aplicacao.yaml           decisões humanas sobre qual regra vale em caso de divergência
├── processos/                   M2
│   └── <id>/
│       ├── processo.yaml        dado único
│       └── historico.yaml       eventos, só acréscimo
└── fluxo/                       M3
    ├── etapas.yaml              etapas por trilha, lidas das regras do M1
    └── calendario.yaml          feriados e pontos facultativos
```

Fora do git: `<pasta restrita>/<id>/`, com os documentos assinados e os dados pessoais de cada processo. O caminho vem de uma variável de ambiente, como o nucleo-gestor já faz nos registros de educação permanente. **[em aberto]** Falta definir o caminho.

Os PDFs das normas não entram no git. **[proposta]** O repositório guarda o hash, a origem e o texto extraído. Motivo: o PDF da Resolução 07 tem cerca de 19,9 MB e é imagem escaneada.

## 4. M1: Base normativa

### 4.1 Função

Guardar as normas que regem as compras da CMSMRI, com versão e hash do arquivo de origem. Extrair delas as regras, em arquivos de dado. Avisar quando uma norma muda. Base: Resolução 07, art. 17, que prevê novas edições "à medida que houver alguma mudança de fluxo ou legislação" **[norma]**.

### 4.2 Normas do primeiro carregamento

| Norma | Situação da fonte em 30/11/2026 |
| --- | --- |
| Lei 14.133/2021 | Texto local no nucleo-gestor (`output/manual-contratacoes/_FONTES/`). Conferir contra o Planalto no carregamento |
| Decreto federal 12.807/2025 (limites de valor) | Citado na tabela de limites do motor antigo. Texto oficial a carregar |
| Decreto Municipal 4.441/2023 | PDF oficial disponível, com hash conferido |
| Decreto Municipal 4.483/2023 | Arquivo ausente. Só há registro de leitura em outro repositório |
| Decreto Municipal 5.062/2026 | PDF disponível |
| Resolução SMS nº 07/2026 | PDF escaneado disponível. Transcrição por OCR parcial, com revisão humana pendente nos anexos |
| Checklists da Gerência de Compras e Licitações (dispensa e inexigibilidade) | Reproduzidos dentro da Resolução 07. Versão avulsa não localizada |

### 4.3 Modelo de dados [proposta]

Uma **norma** no catálogo:

```yaml
- id: res-sms-07-2026
  titulo: Resolução SMS Extrema nº 07, de 02/03/2026
  esfera: municipal            # federal | estadual | municipal
  edicao: 1
  vigente_desde: 2026-03-02
  fonte:
    arquivo: resolucao-07-atualizada-SMS-Extrema.pdf
    sha256: <hash do PDF>
    conferido_em: <data em que o hash foi calculado por nós>
  leitura: ocr-parcial         # texto-oficial | ocr-conferido | ocr-parcial
```

Uma **regra**:

```yaml
- id: res07-art04-I-c-prazo
  tipo: prazo                  # prazo | documento-exigido | limite-valor | parametro-preco | responsavel | dever
  enunciado: Despacho ao Núcleo em até 3 dias úteis do despacho do gabinete
  valor: {max: 3, unidade: dias-uteis}
  aplica_a: {trilha: I}
  fonte: {norma: res-sms-07-2026, dispositivo: "art. 4º, I, c", pagina_pdf: <n>}
  leitura: ocr-parcial
  conferida_por: <papel de quem conferiu no PDF, ou vazio>
```

### 4.4 Comportamento

1. **Carregar norma.** Registra a norma no catálogo com o hash do arquivo. Sem hash calculado, a norma entra como "não conferida".
2. **Extrair regras.** A IA propõe as regras a partir do texto. Uma pessoa confere cada regra contra o PDF. Regra não conferida fica marcada e pode ser usada só com aviso.
3. **Responder consulta.** Dado um tipo de regra, uma trilha e um rito, devolve as regras aplicáveis, com fonte e situação de conferência.
4. **Registrar divergência.** Quando duas normas tratam o mesmo ponto de forma diferente, o M1 guarda as duas e não escolhe. A escolha é uma decisão humana gravada em `aplicacao.yaml`, com responsável, data e motivo. Exemplo real: a Resolução 07, art. 12, manda usar a média; o Decreto 4.441, art. 14, § 1º, fala em mediana ou menor valor, e aceita outro critério justificado.

   Método de preço por rito, estado em 02/12/2026 (vai para `aplicacao.yaml` quando o M1 existir):

   | Rito | Método do preço de referência | Base | Situação |
   | --- | --- | --- | --- |
   | Licitação | Média de 3 ou mais preços válidos, com a mediana e o menor valor ao lado e a justificativa do método | Resolução 07, art. 12; Decreto 4.441, art. 14, § 1º | Decidido pelo coordenador em 01/12/2026 |
   | Credenciamento com tabela municipal | Valor da tabela | Decreto 4.441, art. 36, § 2º | Regra do decreto |
   | Credenciamento sem tabela | Mediana da pesquisa de mercado, com a média e o menor valor ao lado | Decreto 4.441, art. 36, § 2º | Decidido pelo coordenador em 02/12/2026 |
   | Dispensa | Menor preço de 3 orçamentos | Checklist de dispensa da Gerência ("Rev. 230725"), reproduzido na Resolução 07 | Regra do checklist, lida na transcrição por OCR |
   | Inexigibilidade | Média praticada como teto, com 3 notas fiscais ou contratos anteriores | Checklist de inexigibilidade da Gerência ("Rev 17112025"), reproduzido na Resolução 07 | Regra do checklist, lida na transcrição por OCR |

   A Gerência de Compras e Licitações ainda não confirmou essas regras (pergunta 7).
5. **Vigiar mudança.** Periodicamente, compara o hash do arquivo vigente com o registrado. Hash diferente abre uma revisão das regras daquela norma. O M1 nunca altera regra sozinho.

### 4.5 Limites

- O M1 não interpreta caso concreto. Ele devolve a regra; quem aplica é o motor que consulta.
- O M1 não substitui parecer jurídico.
- A transcrição por OCR é leitura, não norma. Em divergência, o PDF prevalece.

### 4.6 Critérios de aceite

- Toda regra tem norma, dispositivo e situação de conferência. Uma checagem automática reprova regra sem fonte.
- Nenhum motor traz prazo, limite ou lista de documentos escritos no código. Uma busca automática confirma isso.
- A consulta "prazos da trilha I" devolve as etapas da seção 6.3 deste documento, com os mesmos valores.
- Trocar o arquivo de uma norma por outro com hash diferente gera o aviso de revisão.

## 5. M2: Registro do processo

### 5.1 Função

Criar e manter o dado único de cada processo. Base: Resolução 07, art. 3º, que exige o processo "devidamente documentado", para acompanhamento, controle e fiscalização **[norma]**.

### 5.2 Modelo de dados [proposta]

```yaml
id: <sigla>-<ano>-<sequencial>      # segue o padrão dos processos já feitos, como PSI-2026-001
objeto: <descrição curta>
area_requisitante: CMSMRI
dispositivo: <CAPS I | Centro de Saúde Mental | Centro Integrar | mais de um>
trilha: <I | II | III | a definir>
rito: <licitação | dispensa | inexigibilidade | credenciamento | a definir>
lastro:
  pca: {exercicio: 2027, demanda: <número>}
  fora_do_plano: false              # se true, exige justificativa e aprovação do Prefeito
  emenda_ou_programa: {numero: , data: , objeto: }
valor_estimado: {valor: , origem: <de onde veio o número>}
estado: {etapa: E01, desde: <data>, congelado: false}
responsaveis:                       # por papel, sem nome
  requisitante: Coordenação da CMSMRI
  nucleo_tematico: <qual dos três>
pecas:
  - {tipo: ETP, versao: 1, hash: , regras_usadas: <versão das regras>}
decisoes:
  - {data: , o_que: , quem: <papel>, base: <regra ou norma>}
restrito: <ponteiro para a pasta restrita>
```

O histórico fica em arquivo separado, só com acréscimo: data, etapa, evento, papel de quem agiu e evidência.

### 5.3 Comportamento

1. **Abrir processo.** Cria a pasta e o dado único a partir de uma demanda. Trilha e rito podem nascer "a definir"; quem decide é o M4.
2. **Registrar evento.** Toda mudança de estado entra pelo histórico. O estado atual é derivado do histórico, nunca editado à mão.
3. **Responder aos motores.** Os motores M4 a M12 leem e gravam só por este registro.
4. **Guardar decisão humana.** Cada decisão tem o que, quem (papel), quando e a base.
5. **Barrar dado pessoal.** Antes de gravar, confere se o conteúdo tem CPF, nome de pessoa atendida ou documento assinado. Se tiver, recusa e aponta a pasta restrita.

### 5.4 Limites

- Número sem origem não entra. O campo `origem` é obrigatório para todo valor.
- Totais não são digitados. São calculados a partir dos itens.
- O M2 não é o registro oficial. O número do processo oficial da Prefeitura é só um campo dele.

### 5.5 Critérios de aceite

- Abrir os dois processos piloto (credenciamento multiprofissional e supervisão clínico-institucional) com os dados já conhecidos, sem nenhum campo inventado.
- Reconstruir o estado atual de um processo só a partir do histórico.
- Uma tentativa de gravar um CPF no repositório é recusada.
- Duas peças geradas do mesmo registro mostram o mesmo objeto, o mesmo valor e a mesma demanda do PCA.

## 6. M3: Fluxo e prazos

### 6.1 Função

Modelar as etapas do art. 4º da Resolução 07 como estados, com responsável e prazo. Calcular em que etapa o processo está, há quanto tempo, se o prazo está congelado e qual é o próximo passo.

### 6.2 Trilhas [norma]

A Resolução 07, art. 4º, define três fluxos:

- **I**: contratação de serviços e aquisição de bens permanentes.
- **II**: aquisição de itens de consumo padronizados. Itens de consumo não padronizados seguem o mesmo fluxo; a diferença é a obrigação de o requisitante elaborar DFD, ETP, Mapa de Risco e TR.
- **III**: abertura de credenciamentos (Lei 14.133, art. 79).

Dispensa e inexigibilidade têm fluxo próprio no art. 5º, com os checklists da Gerência. Esse fluxo será especificado com o M4.

### 6.3 Etapas e prazos [norma, lida na transcrição por OCR]

Os códigos E01 a E11 são deste documento. As letras das alíneas estão trocadas em vários pontos da transcrição, por falha de OCR. Por isso a fonte de cada etapa precisa de conferência no PDF antes de virar regra. As unidades estão como a transcrição traz: "dias" e "dias úteis" são coisas diferentes.

| Etapa | Quem age | Trilha I | Trilha II | Trilha III |
| --- | --- | --- | --- | --- |
| E01 Memorando com DFD, ETP, Mapa de Risco e TR, em papel e na pasta de rede | Área requisitante | sem prazo | sem prazo | sem prazo |
| E02 Aprovação do Gabinete | Secretária de Saúde | sem prazo | sem prazo | sem prazo |
| E03 Entrada na planilha de controle e despacho ao Núcleo | Diretoria Geral | até 3 dias úteis | até 5 dias úteis | até 3 dias úteis |
| E04 Registro de entrada no setor de compras | Núcleo temático | 1 a 2 dias | 1 a 2 dias úteis | 1 a 2 dias úteis |
| E05 Análise das peças e conferência dos arquivos editáveis | Núcleo temático | 2 a 5 dias | 10 a 15 dias úteis | 2 a 5 dias |
| E06 Pesquisa de preços e grade de preços | Núcleo temático | 10 a 15 dias úteis | 5 a 15 dias | 10 a 15 dias úteis |
| E07 Ficha orçamentária e conferência do planejamento | Setor Orçamentário e Financeiro | 2 a 4 dias | 2 a 4 dias úteis | 2 a 4 dias úteis |
| E08 Última revisão e ciência da Diretora Geral | Núcleo temático e Diretoria Geral | até 2 dias | até 2 dias | até 2 dias |
| E09 Apreciação final e assinatura de prosseguimento | Ordenadora de despesas | 2 a 5 dias | 2 a 5 dias | 2 a 5 dias |
| E10 Parecer de ciência e aceite (Anexo 7) e protocolo na Gerência | Secretária de Saúde e setor de compras | 1 a 3 dias úteis | 1 a 3 dias úteis | 1 a 3 dias úteis |
| E11 Acompanhamento no Ibtech e no AMM Licita | Núcleo temático e área técnica | semanal | semanal | semanal |

Notas da norma:

- Em paralelo à E05, o Núcleo consulta as outras secretarias sobre interesse de carona. O prazo de interesse é de 3 dias úteis nas trilhas I e III, e de 3 dias na trilha II.
- Os prazos da E05 e da E06 podem ser estendidos, com justificativa.
- Na trilha III, quando o credenciamento usa a Tabela Municipal, a E06 não tem cotação.
- Se as peças divergem do modelo, o processo é devolvido e o prazo fica congelado até a correção voltar.
- Na trilha II, a norma lista DFD, ETP, Mapa de Risco e TR entre os anexos, mas diz que a obrigação de o requisitante elaborá-los é a diferença dos itens não padronizados. Quem elabora essas peças no consumo padronizado está em aberto (pergunta 9).

Deveres da área requisitante que a tabela não mostra. Estão nas três trilhas do art. 4º, e foram lidos na transcrição por OCR em 02/12/2026:

- Na E01, a norma orienta uma busca interna entre as Diretorias, para ver se há interesse compartilhado pelo objeto. É orientação, não obrigação.
- Na E01, o ETP e o TR indicam a ficha orçamentária do objeto, e o ETP vai por e-mail ao setor financeiro, para a verificação prévia da dotação.
- Na E01, o documento inicial precisa estar completo e assinado pelo Diretor ou Coordenador da área. Sem isso, o pedido não tramita e é devolvido.
- Depois da E10, com o processo no setor de licitações, as Diretorias e a Coordenação informam o gestor e o fiscal do contrato sobre o andamento, e dão a eles cópia prévia do objeto.

A norma também manda usar, na elaboração do ETP e do TR, o "Guia de Bolso desvendando o ETP e TR na Saúde", entregue na capacitação. O guia ainda não está no acervo; a busca por ele está no ticket [Trazer ao acervo os moldes dos Anexos e as normas que faltam](../../.scratch/motores-nllc/issues/06-acervo-de-fontes-e-moldes.md).

Soma das janelas da E03 à E10, calculada por código a partir da tabela: de 18 a 39 dias nas trilhas I e III, e de 21 a 51 dias na trilha II. A soma mistura dias e dias úteis, não conta E01 e E02 e não conta congelamento. Ela serve só de ordem de grandeza.

### 6.4 Comportamento

1. **Ler as etapas do M1.** A tabela acima vira regra no M1. O M3 não guarda prazo próprio.
2. **Calcular a situação.** Para cada processo: etapa atual, dias decorridos, janela da etapa e uma de quatro situações: no prazo, em atenção, atrasado ou congelado.
3. **Contar dias.** "Dias úteis" usa o calendário de feriados e pontos facultativos de Extrema. **[em aberto]** Onde a norma diz só "dias", falta confirmar se são corridos ou úteis.
4. **Congelar e retomar.** A devolução ao requisitante para a contagem. A entrega da correção retoma.
5. **Apontar o próximo passo.** Diz qual é a próxima etapa e quem age.
6. **Não acusar.** Atraso em etapa de outro setor aparece como alerta para acompanhamento, não como falha de alguém.
7. **Lembrar os deveres do requisitante.** **[proposta]** Na E01 e depois da E10, o M3 mostra os deveres da seção 6.3 como itens a cumprir. A busca interna aparece como recomendada, e os outros três, como obrigatórios. Cada dever é uma regra do M1, do tipo `dever`. O dever cumprido entra no histórico do M2 como evento, com evidência.

### 6.5 O que a CMSMRI controla

A CMSMRI age em E01, nas correções depois de uma devolução, na pesquisa de preços da E06 quando o Núcleo está sobrecarregado (informação do coordenador, de 28/11/2026; ver o macrofluxo, seção 3), e no acompanhamento da E11. Os quatro deveres da área requisitante, na seção 6.3, também são dela. As outras etapas são de outros setores. O M3 as acompanha a partir do que a planilha de controle, o Ibtech e o AMM Licita mostram.

### 6.6 Critérios de aceite

- Dado um histórico de teste, o M3 devolve a etapa, os dias decorridos e a situação corretos, inclusive com um congelamento no meio.
- Mudar um prazo no arquivo de regra do M1 muda o resultado do M3, sem alterar código.
- A soma das janelas calculada pelo M3 é igual à da seção 6.3.
- Um feriado municipal no calendário desloca o vencimento de um prazo em dias úteis.
- Um processo na E01, sem o registro do envio do ETP ao setor financeiro, aparece com esse dever pendente.

## 7. Como os três se ligam

1. O M1 publica regras com identificador e versão.
2. O M2 grava, em cada peça e em cada decisão, a versão das regras usada.
3. O M3 lê as etapas do M1 e o histórico do M2, e devolve a situação. Ele não grava nada no processo.

Ordem de construção **[proposta]**: M1 com a Resolução 07 e os dois Decretos; depois M2; depois M3. Os dois processos piloto são os primeiros casos de teste.

## 8. Perguntas em aberto

1. Como unir a pasta ACOR oficial do laptop com este repositório? Em 30/11/2026 o coordenador definiu que a oficial é a que fica dentro de Nucleo-Gestor. O histórico dela não está neste repositório. (ADR-0001)
2. Qual é o caminho da pasta restrita?
3. Onde a Resolução 07 diz "dias", sem "úteis", contam-se dias corridos?
4. A ordenadora de despesas da E09 e a Secretária da E10 são a mesma autoridade? A norma descreve as duas etapas em separado.
5. Quem confere as regras extraídas contra o PDF da Resolução 07? Os anexos têm revisão humana pendente.
6. O PDF do Decreto 4.483/2023 precisa entrar no acervo de fontes.
7. A Gerência de Compras e Licitações confirma a regra de preço por rito (seção 4.4, item 4)? O coordenador decidiu a licitação em 01/12/2026 e o credenciamento sem tabela em 02/12/2026. Há um rascunho de consulta à Gerência no documento central (seção 12.5).
8. O padrão de identificador de processo (`<sigla>-<ano>-<sequencial>`) continua?
9. Na trilha II, com itens de consumo padronizados, quem elabora DFD, ETP, Mapa de Risco e TR?
## 9. Fontes lidas para esta especificação

- Resolução SMS nº 07/2026, arts. 1º a 18º, na transcrição por OCR de 04/06/2026 guardada no nucleo-gestor. O PDF não foi lido nesta data.
- Lei 14.133/2021, art. 75, no texto local do nucleo-gestor. Os arts. 74 e 79 foram lidos em datas anteriores.
- Decretos Municipais 4.441/2023 e 5.062/2026, lidos em 28/11/2026 nos PDFs.
- Documento de leitura do rascunho do projeto, seções 11, 12 e 13.
- Em 02/12/2026: Resolução SMS nº 07/2026, art. 4º, incisos I a III, relido na mesma transcrição, para os deveres da área requisitante da seção 6.3.
