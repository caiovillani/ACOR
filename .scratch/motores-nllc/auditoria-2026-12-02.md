# Registro da auditoria W1: roteador de skills e mapa dos motores

Situação: auditoria em loops de 02/12/2026, pedida pelo coordenador no tópico do projeto. Prefixo dos achados: **W1**. Os prefixos anteriores do projeto (ANL, A2 a A7) não se repetem aqui.

Escala de gravidade do projeto: S0 bloqueia, S1 grave, S2 moderado, S3 leve.

## Plano

- **Delimitação.** Primeira tarefa: o pedido `/mattpocock-skills:ask-matt` de 28/11/2026. Última tarefa concluída: o mapa do `/wayfinder` de 02/12/2026 (PR nº 10 do ACOR).
- **Alvos.** Doze pares (tarefa, camada):
  1. Pedido de 28/11 (comando).
  2. Resposta de 28/11 e título do tópico (entrega).
  3. O que foi feito em 28/11 (execução).
  4. Pedido de 02/12 (comando).
  5. `map.md` (entrega).
  6. Tickets 01 a 14 (entrega).
  7. Notas de pesquisa 08, 09 e 10 (entrega).
  8. Esboços, storyboard e scripts (entrega).
  9. PR nº 10 e commit (entrega).
  10. Mensagens e cartão no tópico (entrega).
  11. Memória do projeto (entrega).
  12. O que foi feito em 02/12 (execução).
- **Critérios.** Fatos; segurança; adequação ao público; cobertura do pedido; coerência entre partes; forma; processo.
- **Método.** Leitura completa de cada fonte nesta sessão. Contagens recalculadas por código: bloqueios e fronteira dos tickets, linhas e valores das planilhas do PCA (openpyxl), escopo do PR (`git diff`), varredura de CPF e e-mail, tamanho dos arquivos de memória, largura do rótulo no esboço (Playwright). Cada gravação foi relida antes e comparada por código depois.

## Matriz critério × alvo

| Critério | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fatos | n/a | W1-01 | sem achado | sem achado | sem achado | W1-07, W1-08, W1-10, W1-11 | sem achado | W1-13 | W1-13 | W1-13, W1-18, W1-19 | W1-13 | sem achado |
| Segurança | n/a | sem achado | sem achado | n/a | sem achado | sem achado | sem achado | sem achado | sem achado | sem achado | sem achado | sem achado |
| Público | n/a | sem achado | n/a | n/a | sem achado | sem achado | sem achado | sem achado | sem achado | sem achado | n/a | n/a |
| Cobertura | n/a | sem achado | sem achado | W1-01 | W1-13 | W1-12 | sem achado | W1-14 | sem achado | sem achado | sem achado | sem achado |
| Coerência | sem achado | sem achado | sem achado | sem achado | W1-06 | W1-13 | sem achado | W1-06, W1-17 | sem achado | W1-19 | sem achado | sem achado |
| Forma | n/a | W1-02, W1-03 | n/a | n/a | W1-05 | W1-09 | sem achado | W1-15 | sem achado | sem achado | W1-21 | n/a |
| Processo | n/a | sem achado | W1-01 | n/a | W1-04 | sem achado | sem achado | W1-16 | sem achado | sem achado | sem achado | W1-04, W1-20, W1-22 |

## Achados

| ID | Grav. | Alvos | Achado | Correção | Estado |
| --- | --- | --- | --- | --- | --- |
| W1-01 | S2 | 2, 3, 4 | A resposta de 28/11 disse que as skills ausentes "rodam no seu laptop, pelo plugin". O texto delas estava no repositório skills-Matt e podia ser seguido na nuvem. Isso pôs "no laptop" no passo 3 do pedido de 02/12. | Mensagem de 28/11 editada com o trecho riscado e nota [Edit:]. | corrigido |
| W1-02 | S3 | 2 | A resposta de 28/11 usa uma cadeia de setas, contra a preferência do coordenador por frases. | Nenhuma: a mensagem não engana, e edição só cabe para erro. | pendente |
| W1-03 | S3 | 2 | O título do tópico era o nome do comando e não dizia o objetivo. | Tópico renomeado para "Mapear os 12 motores com o wayfinder". | corrigido |
| W1-04 | S3 | 5, 12 | `map.md` não declarava dois desvios do método: destino proposto pelo agente, não fechado em conversa ao vivo; pesquisas no ramo do PR, não em ramos `research/`. | Nota de desvios em `map.md`, seção Notes. | corrigido |
| W1-05 | S3 | 5 | Linha em branco extra antes de "M5 entre exercícios", na névoa. | Linha removida. | corrigido |
| W1-06 | S3 | 5, 8 | "Outros usuários (P5)" estava na névoa, mas já é pergunta do ticket 01. O esboço mostrava esse item e não mostrava "M5 entre exercícios". | Item retirado da névoa do `map.md`; esboço com a mesma névoa do `map.md`. | corrigido |
| W1-07 | S3 | 6 | O ticket 01 dava como fato que o mês da demanda 64 é "herança do PCA 2026.2". A origem da demanda é fato; o mês copiado é inferência da nota 09. | Ticket 01 separa fato e inferência. | corrigido |
| W1-08 | S3 | 6 | O ticket 06 afirmava moldes no laptop em `4_KnowledgeBases/modelos-extrema`, sem conferência. | Ticket 06 diz que a pasta é apontada pelo brain-planejamento, não foi conferida no laptop, e indica as cópias que existem. | corrigido |
| W1-09 | S3 | 6 | Números soltos de ticket ("ticket 4", "ticket 8") nos tickets 06, 07, 08, 12 e 13. | Trocados por nome com link. | corrigido |
| W1-10 | S3 | 6 | O ticket 12, item 1, ligava inexigibilidade só à notória especialização. O art. 74, III, também pede serviço numa das alíneas "a" a "h". | Item 1 pede as duas provas. | corrigido |
| W1-11 | S3 | 6 | A resposta do ticket 08 citava "art. 11, § 1º" sem dizer a norma. | Cita "da Resolução 07". | corrigido |
| W1-12 | S3 | 6 | O ticket 11 não trazia a diferença da nota 09: a demanda 2026.2#54 diz TO e fono no objeto, mas só TO no Acompanhamento e nos Credenciamentos. | Nota de atenção no ticket 11. | corrigido |
| W1-13 | S2 | 5, 6, 8, 9, 10, 11 | O ticket 12 está livre desde que o 08 foi resolvido. Mesmo assim, o esboço, o PR, a mensagem final e a memória diziam 7 livres, e o ticket 12 dizia "Espera o ticket 8". Recontagem por código: 01, 02, 03, 04, 05, 07, 11 e 12. | Fronteira escrita em `map.md`; ticket 12, esboço (borda e contagem calculadas), corpo do PR, mensagem (com [Edit:]) e memória corrigidos. | corrigido |
| W1-14 | S3 | 8 | O quadro 1 do storyboard em imagem omitia o nucleo-gestor entre as fontes; `storyboard.md` o cita. | Imagem refeita com o nucleo-gestor. | corrigido |
| W1-15 | S3 | 8 | O rótulo do ticket 03 encostava na borda da caixa no esboço. | Rótulo encurtado; largura medida por código, cabe na caixa. | corrigido |
| W1-16 | S3 | 8 | `esboco_mapa.py` chamava `python3`, que pode não existir no laptop Windows, onde a convenção é `py -3.13`. | O script chama o mesmo Python que o roda (`sys.executable`). | corrigido |
| W1-17 | S3 | 8 | O README dos esboços dizia que eles vêm de `tickets.py`, sem avisar que o texto dos tickets lá é anterior às respostas. | README diz o que é lido de `tickets.py` e que a fonte viva é `issues/`. | corrigido |
| W1-18 | S3 | 10 | A mensagem final de 02/12 dizia que seis lacunas foram para a consulta à Gerência. Foram cinco; a sexta (valor dos limites) foi para o ticket 06. | Mensagem editada com [Edit:]; o ticket 08 diz o destino de cada lacuna. | corrigido |
| W1-19 | S3 | 10 | O cartão de decisão justifica a recomendação dizendo que o piloto B é "contratação direta". O rito do piloto B ainda está aberto no ticket 12. | O cartão foi retirado sem escolha e trocado por outro, com as mesmas opções e o motivo corrigido (02/12/2026, a pedido do coordenador). | corrigido |
| W1-20 | S3 | 12 | A lista de progresso de 02/12 disse que as citações das notas foram conferidas. Foram conferidas por amostra. | Nenhuma: a lista é de tarefa encerrada. Fica registrado aqui. | pendente |
| W1-21 | S3 | 11 | A memória `mapa-wayfinder-motores` não tinha a linha "Why", e `projeto-automacao-nllc` passava de 4 KB. | Linha "Why" acrescentada; arquivo encurtado para menos de 4 KB. | corrigido |
| W1-22 | S3 | 12 | Os PNG finais de 02/12 não foram abertos antes da entrega. A abertura nesta auditoria achou W1-13 e W1-15. | PNG refeitos e abertos nesta auditoria. | corrigido |

Contagem: 22 achados; 2 S2 e 20 S3; nenhum S0 ou S1. Corrigidos: 20. Pendentes: 2 (W1-02, W1-20).

## Perguntas em aberto

- Nenhuma pergunta nova para o coordenador. A decisão do destino está no cartão novo de 02/12, com o motivo corrigido (W1-19).

## O que ficou aquém do plano

- As citações das notas de pesquisa foram conferidas de novo por amostra, não uma a uma.
- `storyboard.md` foi conferido por leitura contra os bloqueios, não por código.
- Os achados dos alvos 1 a 7 ficaram na memória de trabalho da sessão, não num rascunho local, até a escrita deste registro.

## Histórico

- 02/12/2026: registro criado, com os achados W1-01 a W1-22 e as correções aplicadas nos originais.
- 02/12/2026: W1-19 corrigido. O cartão do destino foi retirado e reemitido com o motivo certo, a pedido do coordenador no tópico de pendências.
