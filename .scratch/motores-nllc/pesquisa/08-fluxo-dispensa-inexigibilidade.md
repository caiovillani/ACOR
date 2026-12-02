# 08. Fluxo de dispensa e inexigibilidade: o que o M4 decide e exige

Ticket: `issues/08-fluxo-dispensa-inexigibilidade.md`. Motor: M4 (triagem de trilha e rito). Data: 02/12/2026. Feito por agente, sem web, só com fontes locais.

Como ler:
- [fato] = está na fonte citada, com arquivo e linha. [inferência] = leitura minha, a confirmar.
- "OCR" marca o que vem da transcrição da Resolução 07. A transcrição é uma leitura. O PDF oficial prevalece (CONTEXT.md, termo "norma").
- Onde o OCR traz travessão, ele foi escrito aqui como hífen.

Siglas dos arquivos (caminho completo na seção 5):
- **R07** = transcrição OCR da Resolução SMS nº 07/2026.
- **HEAL** = log de correções do OCR da R07.
- **LEI** = texto da Lei 14.133/2021 coletado do Planalto.
- **D4441** = síntese do Decreto Municipal 4.441/2023 (não é texto integral).
- **IDX** = índice das fontes do manual (`_FONTES/INDEX.md`).

---

## 1. Resposta

[fato] O art. 5º da Resolução 07 não traz etapas, prazos nem responsáveis para a contratação direta. Ele cita um trecho do Decreto 4.441/2023 sobre ETP opcional e reproduz dois checklists da Gerência de Compras e Licitações, um de dispensa ("Rev. 230725") e um de inexigibilidade ("Rev 17112025") (R07:232-341).
[fato] A Lei 14.133 dá o mínimo legal do processo nos oito incisos do art. 72, a notória especialização no art. 74, III e § 3º, e a soma por exercício, unidade gestora e ramo de atividade no art. 75, § 1º (LEI:3484-3521, 3547-3612, 3898-3908).
[inferência] O M4 precisa decidir, nesta ordem: se a competição é inviável (inexigibilidade, e qual inciso), se cabe hipótese de dispensa (e qual inciso, com a soma do § 1º quando for por valor), ou se o caminho é licitação. Depois deve exigir a lista do art. 72 somada ao checklist do rito escolhido.
[inferência] Há lacunas que o M4 não pode resolver sozinho: quem é a autoridade que autoriza, se o fluxo do art. 4º vale para a contratação direta, se o ETP é obrigatório, quantos orçamentos pedir e qual critério de preço usar. Elas vão para a consulta à Gerência (ticket 07) ou para decisão humana.

---

## 2. Etapas e documentos exigidos

Rito: D = dispensa; I = inexigibilidade; D+I = ambos.

| Etapa ou documento exigido | Rito | Quem age | Fonte (arquivo:linha e dispositivo) | Leitura (texto legal ou OCR) |
|---|---|---|---|---|
| [fato] Documento de formalização de demanda (DFD) | D+I | [inferência] área requisitante, como no art. 4º, I, "b" da R07 (R07:83-85) | LEI:3489-3492, art. 72, I | Lei: "documento de formalização de demanda e, se for o caso, estudo técnico preliminar, análise de riscos, termo de referência...". [fato] Nenhum dos dois checklists da Gerência lista o DFD (R07:244-281; R07:315-337). |
| [fato] Estudo Técnico Preliminar (ETP) | D (checklist); D+I "se for o caso" (Lei) | [inferência] área requisitante | R07:246, checklist dispensa (OCR); LEI:3489-3492, art. 72, I; R07:238-242, trecho citado do Decreto 4.441, "Art. 10" (OCR) | OCR: "Estudo Técnico Preliminar". OCR do trecho citado: ETP "opcional" para valores "até 10% do inciso [I] e até 5% do inciso [II] ambos do art. 75" e para dispensas dos "incisos [VII] e [VIII] do art. 75". [fato] O checklist de inexigibilidade não lista ETP (R07:317-324). |
| [fato] "Matriz de Risco" | D | [inferência] área requisitante | R07:247, checklist dispensa (OCR); LEI:3489-3492, art. 72, I ("análise de riscos") | OCR: "Matriz de Risco". Ver seção 4, item 7, sobre o termo. [fato] O checklist de inexigibilidade não lista risco. |
| [fato] Termo de Referência (TR) | D+I | [inferência] área requisitante | R07:251 (D) e R07:317 (I), checklists (OCR); LEI:3489-3492, art. 72, I | OCR: "Termo de Referência" nas duas listas. |
| [fato] "Anexo I" com regra de preço | D+I, com regra diferente | [inferência] Núcleo temático ou requisitante, que fazem a pesquisa (R07:370, art. 11) | R07:252 (D) e R07:318 (I), checklists (OCR) | OCR, dispensa: "Anexo [I] (adote os menores preços)". OCR, inexigibilidade: "Anexo [I] - não CONTRATE por valor acima da média praticada". [inferência] "Anexo I" pode ser a planilha de itens do sistema (R07:1021 diz "Quantitativo: conforme ANEXO 1 (sistema)"). A fonte não define. |
| [fato] Código CATMAT ou CATSER | D+I | [inferência] requisitante, no cadastro do item (R07:97) | R07:253 (D) e R07:324 (I), checklists (OCR); D4441:67, art. 11 | OCR: "CATMATOUCATSER" (D) e "CATMAT ou CATSER" (I). D4441: enquanto não houver catálogo municipal, adotar CATMAT/CATSER. |
| [fato] Estimativa de despesa e justificativa de preço | D+I | [inferência] Núcleo temático ou requisitante (R07:370, art. 11) | LEI:3494-3496, art. 72, II; LEI:3513-3514, art. 72, VII; LEI:1571-1578, art. 23, § 4º | Lei: estimativa "calculada na forma estabelecida no art. 23". Art. 23, § 4º: na contratação direta, sem estimativa pelos §§ 1º a 3º, o contratado comprova o preço com "notas fiscais emitidas para outros contratantes no período de até 1 (um) ano anterior [...] ou por outro meio idôneo". |
| [fato] Orçamentos: 3 na dispensa | D | [inferência] Núcleo temático ou requisitante | R07:254, checklist dispensa (OCR) | OCR: "3 Orçamentos". Ver seção 4, divergência N1 (a R07, art. 11, § 1º, pede 5 ou mais cotações). |
| [fato] Orçamentos: 3 notas fiscais ou contratos anteriores na inexigibilidade | I | [inferência] o fornecedor entrega; o Núcleo junta | R07:319, checklist inexigibilidade (OCR); LEI:1571-1578, art. 23, § 4º | OCR: "Orçamentos - junte 3 notas fiscais ou contrato anteriores". |
| [fato] Habilitação técnica dos profissionais, quando o objeto for serviço | D | [inferência] o fornecedor entrega | R07:255, checklist dispensa (OCR); LEI:3506-3508, art. 72, V | OCR: "Documentos de habilitação técnica dos profissionais - quando o objeto for 'prestação de serviços'". |
| [fato] Ata do certame fracassado | D (hipótese do art. 75, III) | [inferência] Gerência ou Núcleo, que têm o processo anterior | R07:256, checklist dispensa (OCR); LEI:3662-3674, art. 75, III | OCR: "Ata do certame fracassado". Lei: licitação "realizada há menos de 1 (um) ano", mantidas "todas as condições definidas em edital", sem interessados, sem propostas válidas ou com preços manifestamente superiores. |
| [fato] Ordem judicial, se for o caso | D | [inferência] área requisitante ou Gabinete | R07:268, checklist dispensa (OCR) | OCR: "Ordem Judicial -se for o caso". [fato] A Lei 14.133, art. 75, não traz ordem judicial como hipótese própria (LEI:3640-3896). [inferência] Serve de prova do motivo, não de fundamento autônomo. |
| [fato] Carta de exclusividade, quando for o caso | I (art. 74, I) | [inferência] o fornecedor entrega; Gerência aprecia | R07:320, checklist (OCR); LEI:3537-3540 e 3588-3594, art. 74, I e § 1º; R07:400-402, art. 12, § 1º | Lei: "atestado de exclusividade, contrato de exclusividade, declaração do fabricante ou outro documento idôneo", "vedada a preferência por marca específica". R07: o documento vai "para apreciação prévia da Gerência de Compras e Licitações". |
| [fato] Comprovação da notória especialização | I (art. 74, III) | [inferência] o fornecedor entrega; a área técnica avalia | R07:321, checklist (OCR); LEI:3547-3579, art. 74, III, "a" a "h"; LEI:3605-3612, § 3º; LEI:3614-3617, § 4º | OCR: "Comprovação da notória especialização (Currículo, artigos técnicos, rol de clientes etc)". Lei, § 3º: conceito "decorrente de desempenho anterior, estudos, experiência, publicações, organização, aparelhamento, equipe técnica" que permita inferir que o trabalho é "essencial e reconhecidamente adequado à plena satisfação do objeto". § 4º: vedada subcontratação ou atuação de profissionais distintos dos que justificaram a inexigibilidade. Inciso III veda inexigibilidade para "publicidade e divulgação". |
| [fato] Consagração de artista | I (art. 74, II) | [inferência] o fornecedor entrega | R07:322-323, checklist (OCR); LEI:3542-3545 e 3596-3603, art. 74, II e § 2º | OCR: "Artistas: Consagração pública ou reconhecimento pela critica especializada"; comprovar "através de publicações, reportagens etc." Lei, § 2º: empresário exclusivo com exclusividade "permanente e contínua", não restrita a evento ou local. |
| [fato] Requisitos do imóvel | I (art. 74, V) | [inferência] área requisitante | LEI:3619-3634, art. 74, § 5º | Lei: avaliação prévia do bem, certificação de inexistência de imóvel público vago que atenda, justificativa da singularidade. [fato] O checklist da Gerência não trata de imóvel. |
| [fato] Certidão Negativa de Débito com a Fazenda Municipal | D+I | [inferência] o fornecedor entrega ou o Núcleo emite | R07:274 (D) e R07:330 (I), checklists (OCR); LEI:3506-3508, art. 72, V | OCR: "Certidão Negativa de Débito para com a Fazenda Municipal." |
| [fato] Prova de cadastro no SICAF "nível 6" | D+I | [inferência] o fornecedor | R07:275 (D) e R07:331 (I), checklists (OCR) | OCR: "Prova de Cadastro no SICAF nível 6". As duas listas leem "6". |
| [fato] Declaração nos termos da Portaria Municipal nº 2948/2023 | D+I | [inferência] o fornecedor | R07:276 (D) e R07:335 (I), checklists (OCR) | OCR (I): "Portaria Municipal nº 2948 de 09 de novembro de 2023". [fato] O conteúdo da portaria não está em nenhuma fonte lida. |
| [fato] Declaração do art. 7º, XXXIII, da Constituição | D+I | [inferência] o fornecedor | R07:277 (D) e R07:332 (I), checklists (OCR) | OCR (D): "inciso XXXII"; OCR (I): "inciso XXXIII". Ver seção 4, item 2. |
| [fato] Declaração de que não possui vínculo com órgão público | D+I | [inferência] o fornecedor | R07:278 (D) e R07:333 (I), checklists (OCR) | OCR: "Declaração que não possul vínculo com órgão público". |
| [fato] Declaração de inexistência de fato impeditivo | D+I | [inferência] o fornecedor | R07:279 (D) e R07:334 (I), checklists (OCR) | OCR: "Declaração de inexistência de fato impeditivo de contratar com a Administração Pública". |
| [fato] Certidão negativa de licitantes inidôneos (AGATHA) | D+I | [inferência] Núcleo ou Gerência consulta | R07:280 (D) e R07:336 (I), checklists (OCR) | OCR: "Certidão negativa de licitantes inidôneos (AGATHA)". |
| [fato] Consulta de impedidos de licitar no TCE-MG | D+I | [inferência] Núcleo ou Gerência consulta | R07:281 (D) e R07:337 (I), checklists (OCR) | OCR: "Consulta de licitantes impedidos de licitar (TCE-MG)". |
| [fato] Parecer jurídico e pareceres técnicos, se for o caso | D+I | [fato] a fonte não diz quem emite | LEI:3498-3500, art. 72, III | Lei: pareceres "que demonstrem o atendimento dos requisitos exigidos". [fato] Nenhum checklist lista parecer. |
| [fato] Compatibilidade orçamentária | D+I | [inferência] setor Orçamentário e Financeiro da SMS, como no rito comum (R07:112-113, art. 4º, I, "h") | LEI:3502-3504, art. 72, IV | Lei: "demonstração da compatibilidade da previsão de recursos orçamentários com o compromisso a ser assumido". [fato] Nenhum checklist lista a ficha orçamentária. |
| [fato] Razão da escolha do contratado | D+I | [fato] a fonte não diz quem redige | LEI:3510-3511, art. 72, VI | Lei: "razão da escolha do contratado". [fato] Nenhum checklist lista este item. |
| [fato] Autorização da autoridade competente | D+I | [fato] as fontes lidas não definem a autoridade da SMS para contratação direta | LEI:3516-3517, art. 72, VIII; R07:1950-1972, Anexo 7 | Lei: "autorização da autoridade competente". [fato] O Anexo 7 da R07 é o parecer do ordenador de despesas para "abertura de procedimento licitatório" (R07:1952). Não há modelo para contratação direta. [fato] D4441:175 diz que o ordenador da SMS é regulado por outro decreto municipal (4.812/2025), que não li. |
| [fato] Divulgação do ato que autoriza ou do extrato do contrato | D+I | [inferência] Gerência de Compras e Licitações | LEI:3519-3521, art. 72, parágrafo único | Lei: divulgado e "mantido à disposição do público em sítio eletrônico oficial". |
| [fato] Aviso prévio de 3 dias úteis, preferencial | D por valor (art. 75, I e II) | [inferência] Gerência de Compras e Licitações | LEI:3916-3922, art. 75, § 3º | Lei: "serão preferencialmente precedidas de divulgação de aviso em sítio eletrônico oficial, pelo prazo mínimo de 3 (três) dias úteis". [fato] O checklist da Gerência não traz o aviso de forma legível (ver seção 4, item 1). |
| [fato] Validação do pedido emergencial | D (art. 75, VIII) | [fato] Secretária de Saúde, ou existência de decreto emergencial no município | R07:406-408, art. 14 e § 1º; LEI:3775-3785, art. 75, VIII; LEI:3935-3942, § 6º | R07: "Só serão validados pedidos emergenciais nos casos que ocorram a existência de Decreto Emergencial no município ou validados pela Secretária de Saúde". Lei: parcelas concluídas em até 1 ano da ocorrência; vedadas prorrogação e recontratação; § 6º manda adotar providências para a licitação e apurar responsabilidade. |
| [fato] Etapas internas da SMS (memorando, Gabinete, Núcleo, financeiro, ordenadora, protocolo na Gerência) | [fato] a R07 só as descreve no art. 4º | [fato] área requisitante, Gabinete, Diretoria Geral, Núcleo temático, setor financeiro, ordenadora de despesas (R07:70-121) | R07:66-121, art. 4º, I; R07:232-341, art. 5º | [fato] O art. 5º não diz se essas etapas valem para a contratação direta. [inferência] Não presumir. Levar à consulta à Gerência (ticket 07). |

---

## 3. O que o M4 precisa perguntar para escolher o rito

A ordem abaixo é [inferência]. Cada critério tem a sua fonte.

**Regra de partida.** [fato] A R07 diz: "dispensa e compra direta deverão ser exceção, não será permitido o uso das modalidades por falha de planejamento dos setores" (R07:360, art. 8º). [inferência] Logo, licitação é o padrão. O M4 só sai dela quando uma pergunta abaixo tiver resposta positiva e comprovada.

**P1. O objeto deve ou pode ser contratado por credenciamento?**
- [fato] É hipótese de inexigibilidade (LEI:3581-3582, art. 74, IV).
- [fato] O glossário trata credenciamento como rito próprio (art. 79) e trilha III da R07 (ACOR CONTEXT.md:51-56; R07:181).
- [inferência] Se sim, o M4 manda para a trilha III, não para este ramo.

**P2. A competição é inviável?** [fato] Base: art. 74, caput (LEI:3533-3535). Se sim, perguntar qual caso:
- P2a. Só um produtor, empresa ou representante exclusivo fornece? Exige documento de exclusividade, sem preferência por marca (LEI:3537-3540, 3588-3594). A R07 manda a prova à Gerência antes (R07:400-402).
- P2b. É profissional do setor artístico consagrado? Se houver empresário, a exclusividade é permanente e contínua (LEI:3542-3545, 3596-3603).
- P2c. É serviço técnico especializado, predominantemente intelectual, de uma das alíneas "a" a "h", e o contratado tem notória especialização? Não vale para publicidade e divulgação (LEI:3547-3579, 3605-3612). [inferência] O M4 deve pedir as duas provas: o enquadramento do serviço na alínea e a notória especialização. Uma sem a outra não basta pela letra da lei.
- P2d. É compra ou locação de imóvel cuja instalação ou localização torna necessária a escolha? (LEI:3584-3586, 3619-3634)
- [fato] O art. 74 diz "em especial nos casos de", então a lista não é fechada (LEI:3533-3535). [inferência] Caso fora dos incisos vai a decisão humana.

**P3. Houve licitação deserta ou fracassada há menos de 1 ano, e as condições do edital serão mantidas?** [fato] Se sim, cabe dispensa do art. 75, III, com a ata do certame (LEI:3662-3674; R07:256).

**P4. Há emergência ou calamidade?** [fato] Art. 75, VIII (LEI:3775-3785). A R07 exige decreto emergencial no município ou validação da Secretária de Saúde (R07:406). Urgência é a situação que pode causar prejuízo ou comprometer a segurança de pessoas, serviços, equipamentos ou bens, "bem fundamentado tecnicamente e ordenado pela Secretária" (R07:408). [fato] Fora disso, "o pedido será devolvido" (R07:408). Prazo de até 1 ano, sem prorrogação nem recontratação (LEI:3780-3785).

**P5. A contratação cabe no limite de valor?** [fato] Art. 75, I: obras, serviços de engenharia ou manutenção de veículos. Art. 75, II: outros serviços e compras (LEI:3643-3655). O M4 precisa de quatro dados:
- natureza do objeto (I ou II);
- valor estimado;
- o que a unidade gestora já gastou no exercício financeiro (LEI:3902-3904, art. 75, § 1º, I);
- o que já gastou com objetos de mesma natureza, "aqueles relativos a contratações no mesmo ramo de atividade" (LEI:3906-3908, § 1º, II).
- Exceção: manutenção de veículos do próprio órgão até o valor do § 7º não entra na soma (LEI:3944-3948).
- [fato] Os valores do texto da Lei (R$ 100.000,00 e R$ 50.000,00) são os originais. O art. 182 manda atualizar todo 1º de janeiro pelo IPCA-E (LEI:7336-7339). O texto local remete ao Decreto 12.807/2025 (LEI:3651, 3660). Esse decreto não foi coletado (IDX:107, "a coletar"). [fato] As fontes lidas não dão o valor vigente em 2026. O M1 deve guardar o valor com a norma de origem.
- [fato] As fontes não dizem qual é a "unidade gestora" da SMS. [inferência] Pode ser o Fundo Municipal de Saúde, que aparece no cabeçalho de pedido de orçamento (R07:372). Confirmar com a Gerência.
- [fato] A R07 não dá regra própria de fracionamento. A fonte não cobre.

**P6. Cabe outra hipótese do art. 75?** [fato] O art. 75 tem outras hipóteses ligadas à saúde, como medicamentos para doenças raras (IV, "m", LEI:3753-3755), transferência de tecnologia para o SUS (XII, LEI:3804-3810), insumos estratégicos de fundação de apoio (XVI, LEI:3860-3870), órgão público criado para o fim (IX, LEI:3788-3792) e associação de pessoas com deficiência (XIV, LEI:3817-3822). [inferência] O M4 pode listar o inciso, mas o enquadramento é decisão humana. Os checklists não têm documento próprio para esses casos.

**P7. Há ordem judicial?** [fato] O checklist de dispensa pede "Ordem Judicial -se for o caso" (R07:268). [inferência] O M4 deve perguntar e anexar, mas o rito ainda precisa de um inciso do art. 74 ou 75.

**P8. A demanda estava no planejamento?** [fato] A R07 veda dispensa e compra direta por falha de planejamento (R07:360). [fato] Fora dos instrumentos (PMS, PAS, LOA, PCA), o pedido exige justificativa e vai ao Prefeito (R07:74-76). [inferência] O M4 deve ler o lastro de planejamento antes de aceitar dispensa por valor ou emergência.

**P9. O ETP é obrigatório neste caso?** [fato] A Lei exige ETP "se for o caso" (LEI:3489-3492). [fato] O trecho do Decreto 4.441 citado na R07 torna o ETP opcional até 10% do inciso I e 5% do inciso II do art. 75, e nas dispensas dos incisos VII e VIII (R07:238-242, OCR). [fato] O checklist de dispensa lista ETP sem condição (R07:246). [inferência] O M4 não deve decidir sozinho. Regra a confirmar na consulta à Gerência.

**P10. Qual regra de preço?** [fato] Dispensa: "adote os menores preços" (R07:252, OCR). Inexigibilidade: não contratar "acima da média praticada" (R07:318, OCR). Regra geral da R07: média sobre 3 ou mais preços válidos (R07:398, art. 12). Decreto 4.441: mediana ou menor valor, ou outro critério justificado (D4441:80, art. 14, § 1º). [inferência] O M4 escolhe o rito; o M1 deve guardar o critério de preço de cada rito com a fonte.

**Saída padrão.** [inferência] Se P1 a P7 forem negativas, o rito é licitação, na trilha I ou II do art. 4º da R07.

---

## 4. Divergências e trechos ilegíveis para conferir no PDF

PDF-fonte: `ACOR/brain-ACOR/Normativa-Canonica-Extrema-MG/resolucao-07-atualizada-SMS-Extrema.pdf` (R07:12). [fato] Segundo o HEAL, a página da DISPENSA (p24 na numeração do log) tem grade degradada (HEAL:20-21).

**Leitura do OCR**

1. [fato] **Bloco da dispensa fragmentado.** Há fragmentos soltos entre os itens: "go eee" (R07:249); "se / a / dispensa / e / como / PRE" (R07:260-272); "motivo oe / tiver um / certame / ET / anterior / PR / fracassado; / dao / PP / | / ---> / DS / eletronico-de-pa" (R07:285-309). [inferência] Parecem notas laterais com seta, ligadas à ata do certame fracassado e talvez a um aviso eletrônico. Não dá para ler. HEAL:39 e R07:2010 marcam o bloco como baixa fidelidade.
2. [fato] **Art. 7º, inciso da Constituição.** Dispensa lê "XXXII" (R07:277). Inexigibilidade lê "XXXIII" (R07:332). O HEAL aponta XXXIII como correto (HEAL:34; R07:1991-1993).
3. [fato] **"Art. 10" é do Decreto, não da Resolução.** O trecho em R07:236-242 é citação do Decreto 4.441/2023 (HEAL:35; R07:1994-1996). [fato] A síntese local do decreto não cobre os arts. 9 e 10 (D4441:58-69). Não consegui conferir o art. 10. [fato] Os mesmos limites (10% do inciso I, 5% do inciso II, incisos VII e VIII) aparecem na síntese no art. 8º, § 2º, mas para dispensar do PCA, não do ETP (D4441:63). Conferir no PDF do decreto se o art. 10 repete a regra para o ETP.
4. [fato] **Numerais de inciso no trecho citado.** OCR lê "inciso |", "inciso Il", "incisos Vil e Vill" e "14133/2]" (R07:240-242). A leitura I, II, VII, VIII e /2021 é provável (R07:1988-1990), mas falta conferir.
5. [fato] **Data do Decreto 4.441.** R07 diz "21/03/2023" (R07:234). D4441 dá publicação em 22/03/2023 (D4441:6). [inferência] Pode ser assinatura e publicação. Conferir.
6. [fato] **Mês da Portaria 2948.** Dispensa lê "09 de ie de 2023" (R07:276). Inexigibilidade lê "09 de novembro de 2023" (R07:335).
7. [fato] **"Matriz de Risco" ou "Mapa de Risco".** O checklist de dispensa lê "Matriz de Risco" (R07:247). O art. 4º da R07 pede "Mapa de Risco" (R07:87). A Lei pede "análise de riscos" no art. 72, I (LEI:3490-3491). Na Lei, "matriz de riscos" é cláusula contratual (LEI:506-509, art. 6º, XXVII). [inferência] O checklist deve querer o Mapa de Risco do Anexo 5. Conferir no PDF e com a Gerência.
8. [fato] **Códigos de revisão.** OCR lê "Rev. 230725" (R07:283) e "Rev 17112025" (R07:339). [inferência] Parecem datas: 23/07/2025 e 17/11/2025. Conferir.
9. [fato] **Erros menores de OCR.** "CATMATOUCATSER" (R07:253); "possul" por "possui" (R07:278, 333); "81º" por "§ 1º" (R07:384); "Anexo |" (R07:252, 318).

**Divergências entre normas (não são de OCR)**

- N1. [fato] **Número de orçamentos.** Checklist de dispensa: 3 (R07:254). R07, art. 11, § 1º: "05 ou mais cotações" (R07:384). R07, art. 13: no mínimo 3 fornecedores (R07:404). Decreto 4.441, art. 14: 3 ou mais preços (D4441:78).
- N2. [fato] **Critério de preço.** Menores preços (R07:252), média (R07:318, 398) e mediana ou menor (D4441:80). Ver P10.
- N3. [fato] **ETP.** Checklist exige; trecho do decreto torna opcional; Lei diz "se for o caso". Ver P9.
- N4. [fato] **Itens do art. 72 ausentes dos checklists.** Não aparecem: DFD (I), parecer jurídico ou técnico (III), compatibilidade orçamentária (IV), razão da escolha (VI) e autorização (VIII) (LEI:3489-3517; R07:244-337). [inferência] O M4 deve exigir a lista da Lei mesmo assim. O checklist parece cobrir só o que a Gerência confere no protocolo.
- N5. [fato] **Valores de dispensa na síntese do decreto.** D4441:174 cita valores do Decreto federal 11.871/2023. No texto da Lei, esse decreto aparece riscado e o 12.807/2025 é a referência atual (LEI:3649-3651). Não usar os valores da síntese.
- N6. [fato] **Sem modelo de autorização para contratação direta.** O Anexo 7 serve só para "abertura de procedimento licitatório" (R07:1952, 1970).

---

## 5. Fontes lidas

- R07: `/home/user/nucleo-gestor/knowledge/normativas/resolucao-07-2026-sms-extrema-planejamento-compras.md`. Linhas 1-122 (cabeçalho, arts. 1º a 4º, I), 225-434 (art. 4º, III, final; art. 5º e os dois checklists; arts. 6º a 18), 575-594 (checklist do memorando), 1012-1022, 1940-2020 (Anexo 7 e pendências). Busca por "dispensa", "inexig" e "exclusiv" no arquivo todo.
- HEAL: `/home/user/nucleo-gestor/output/adversarial-verify/resolucao-07-2026-sms-extrema-heal-log-2026-06-04.md`. Inteiro (72 linhas).
- LEI: `/home/user/nucleo-gestor/output/manual-contratacoes/_FONTES/lei-14133-2021.md`. Linhas 1-20 (metadados), 504-509 (art. 6º, XXVII), 1566-1600 (art. 23, § 4º), 3470-3953 (arts. 72 a 75), 4183-4200 (art. 79, só para não confundir com a Lei 15.266/2025, que alterou o art. 79 e não os arts. 72 a 75), 7336-7339 (art. 182).
- D4441: `/home/user/nucleo-gestor/output/manual-contratacoes/_FONTES/decreto-4441-2023.md`. Inteiro (176 linhas). É síntese, não texto integral. Não cobre os arts. 9 e 10 nem regra própria de contratação direta.
- IDX: `/home/user/nucleo-gestor/output/manual-contratacoes/_FONTES/INDEX.md`. Linhas 107 e 194 (Decreto 12.807/2025 não coletado).
- `/home/user/ACOR/CONTEXT.md` (glossário, inteiro).
- `/home/user/ACOR/.scratch/motores-nllc/issues/08-fluxo-dispensa-inexigibilidade.md` (ticket).
- `/home/user/ACOR/docs/especificacao/macrofluxo.md`, linhas 18, 84 e 99 (lugar do M4 e do ramo não desenhado).
