# Roteiro da visão em motion

Este arquivo é gerado por `build.js` a partir de `grafo-data.js`. Não edite à mão: mude o roteiro em `grafo-data.js` (lista `MOTION`) e rode `node build.js`.

A visão em motion conta o sistema novo em 33 quadros. Na velocidade normal ela dura 4 min 24 s. Cada quadro tem um destaque, um caminho, um enquadramento, uma legenda e um tempo. Versão 5, de 02/12/2026, com os nomes dos motores fixados e o teste do motion em aparelho.

## Como ler um quadro

- **Destaque**: o item em foco, ou o conjunto de itens que acende.
- **Caminho**: a ligação do modelo que um ponto de luz percorre, da origem ao destino, e refaz enquanto o quadro está na tela.
- **Enquadramento**: os itens que têm de caber na área livre da tela (o assunto), o giro da câmera em torno da cena, a altura da câmera acima do horizonte, a folga (a fração da área livre que o assunto ocupa) e a distância mínima. A página calcula a posição da câmera para a tela de quem vê. Por isso o mesmo quadro serve ao computador e ao celular.
- **Legenda**: o texto que aparece no tocador. Ela só repete o que o modelo diz.
- **Tempo**: quanto o quadro fica na tela na velocidade normal.

## Regras que valem para todos os quadros

- Tempo do quadro: 2,2 s mais 0,3 s por palavra da legenda (cerca de 200 palavras por minuto), com mínimo de 4,5 s e máximo de 11 s.
- Voo da câmera: de 1,3 a 2,8 s, conforme a distância, o giro e a mudança de aproximação. A câmera acelera e freia de modo suave e recua um pouco no meio do caminho. Ao retomar de uma pausa, o voo leva 1 s.
- Viagem: a câmera não para durante o quadro. Ela gira em torno do assunto a 0,04 radiano por segundo, até 0,4 radiano no quadro, e se aproxima a 2% da distância por segundo, até 20%. O giro do roteiro fica no meio da viagem, e a folga do roteiro é a do fim. O voo chega numa câmera que já está andando.
- Ponto de luz: enquanto o quadro está na tela, o ponto de luz refaz o caminho a cada 2,2 s, com 0,5 s de pausa entre as voltas.
- Camada de cima: quando o assunto está numa só camada, a câmera baixa até ficar sob a camada de cima, para não olhar através dela.
- Botão Movimento: liga e desliga o movimento no tocador. Com o movimento desligado, o quadro entra por corte, sem voo, sem viagem e sem ponto de luz. Se o aparelho pede menos movimento, o motion abre com o movimento desligado e avisa na tela.
- Velocidades: 1×, 1,5×, 0,75×.
- Pausa: mexer na cena, abrir uma ficha ou esconder a aba pausa o motion. Só a pausa por aba oculta se desfaz sozinha.
- Energia: sem ação por 20 s, a cena desenha a cerca de 30 quadros por segundo. Sem ação por 3 minutos, ela para de desenhar até alguém mexer. Com a aba oculta, nada é desenhado e o relógio do tocador para.

## Quadros

### Abertura (4 quadros, 0 min 42 s)

| Quadro | Título | Destaque | Caminho | Enquadramento | Tempo | Legenda |
| --- | --- | --- | --- | --- | --- | --- |
| Q01 | Quatro camadas | Cena inteira, sem destaque | Sem caminho | Assunto: a cena inteira. Giro −21°, altura 21°, folga 92%. | 10,9 s | Este é o desenho do sistema novo de compras da CMSMRI. São quatro camadas: normas, fundação, motores e processo oficial. É a proposta de 30/11/2026. Nada foi construído ainda. |
| Q02 | Normas | Conjunto de 8 itens | Sem caminho | Assunto: o conjunto em destaque. Giro −17°, altura 34°, folga 80%, sem a regra da camada de cima. | 10,0 s | Na base ficam as normas: a Lei 14.133, a LGPD, os decretos, a Resolução SMS nº 07/2026 e os checklists da Gerência. As regras vêm daqui. |
| Q03 | Fundação | Conjunto de 3 itens | Sem caminho | Assunto: o conjunto em destaque. Giro −13°, altura 22°, folga 55%. | 11,0 s | A fundação tem três motores. O M1 guarda as normas e extrai as regras. O M2 cria o dado único de cada processo. O M3 modela as etapas com prazo e calcula atraso, congelamento e próximo passo. |
| Q04 | Motores e processo oficial | Conjunto de 20 itens | Sem caminho | Assunto: o conjunto em destaque. Giro −7°, altura 26°, folga 88%. | 9,7 s | Acima ficam os motores, do M4 ao M12, e o processo oficial, com as etapas do art. 4º e os setores da Secretaria de Saúde. |

### Planejamento (1 quadro, 0 min 07 s)

| Quadro | Título | Destaque | Caminho | Enquadramento | Tempo | Legenda |
| --- | --- | --- | --- | --- | --- | --- |
| Q05 | PCA | Item PCA | Sem caminho | Assunto: PCA, M4. Giro −24°, altura 18°, folga 45%, distância mínima 15. | 7,3 s | O ciclo começa no Plano de Contratações Anual. O sistema referencia o plano e não o duplica. |

### Fase preparatória (8 quadros, 1 min 13 s)

| Quadro | Título | Destaque | Caminho | Enquadramento | Tempo | Legenda |
| --- | --- | --- | --- | --- | --- | --- |
| Q06 | M4 · Triagem de trilha e rito | Item M4 | PCA → M4 | Assunto: PCA, M4, M5. Giro −22°, altura 18°, folga 50%, distância mínima 15. | 7,0 s | O M4 decide a trilha e o rito do processo. Gera a lista de documentos exigidos. |
| Q07 | M5 · Lastro de planejamento | Item M5 | M4 → M5 | Assunto: M4, M5, M6, PMS · PAS · LOA. Giro −18°, altura 18°, folga 50%, distância mínima 15. | 10,0 s | O M5 confere a demanda contra PMS, PAS, LOA e PCA. Se ela não está no plano, exige a justificativa e marca a aprovação do Prefeito. |
| Q08 | M6 · Preços | Item M6 | M5 → M6 | Assunto: M5, M6, M7, PNCP, Tabela Municipal. Giro −15°, altura 18°, folga 55%, distância mínima 15. | 7,9 s | O M6 busca preços, monta a cesta e calcula o preço de referência. No credenciamento, usa a Tabela Municipal. |
| Q09 | M7 · Peças | Item M7 | M6 → M7 | Assunto: M6, M7, M8, Memorando, Parecer. Giro −10°, altura 19°, folga 62%, distância mínima 15. | 10,0 s | O M7 gera as peças nos modelos dos Anexos da Resolução 07: Memorando, DFD, ETP, Mapa de Risco, TR e a minuta do Parecer do Ordenador. |
| Q10 | M8 · Conformidade | Item M8 | M7 → M8 | Assunto: M7, M8, Assinatura, Memorando, Parecer. Giro −6°, altura 19°, folga 62%, distância mínima 15. | 9,4 s | O M8 confere cada peça contra as regras do M1, a coerência entre peças, a linguagem e a LGPD. Classifica os achados por gravidade. |
| Q11 | Volta para correção | Item M7 | M8 → M7 (volta) | Assunto: M7, M8, Memorando, Parecer. Giro −9°, altura 21°, folga 62%, distância mínima 14. | 9,7 s | Com erro grave, o M8 bloqueia a entrega e a peça volta ao M7. Gerar, conferir e corrigir se repetem até não haver erro grave. |
| Q12 | Aprovação e assinatura da Coordenação | Item Assinatura | M8 → Assinatura | Assunto: M8, Assinatura, M9. Giro 2°, altura 18°, folga 45%, distância mínima 13. | 7,6 s | A peça só vai para assinatura quando a conferência não acha erro grave. A assinatura é sempre humana. |
| Q13 | M9 · Entrega e protocolo | Item M9 | Assinatura → M9 | Assunto: Assinatura, M9, Pasta de rede, E01. Giro 5°, altura 14°, folga 55%, distância mínima 15. | 10,9 s | O M9 monta o pacote: a pasta em Word para a pasta de rede, a lista para impressão, o mapa de assinaturas e o registro do que foi entregue. |

### Trâmite na Secretaria de Saúde (12 quadros, 1 min 18 s)

| Quadro | Título | Destaque | Caminho | Enquadramento | Tempo | Legenda |
| --- | --- | --- | --- | --- | --- | --- |
| Q14 | E01 · Memorando e peças | Item E01 | M9 → E01 | Assunto: M9, E01, CMSMRI. Giro −7°, altura 19°, folga 60%, distância mínima 15. | 9,4 s | O processo entra no trâmite oficial. O memorando segue com DFD, ETP, Mapa de Risco e TR, em papel e na pasta de rede. |
| Q15 | E02 · Aprovação do Gabinete | Item E02 | E01 → E02 | Assunto: E01, E02, Gabinete. Giro −5°, altura 30°, folga 50%, distância mínima 14. | 5,5 s | A Secretária de Saúde valida o objeto e aprova a continuidade. |
| Q16 | E03 · Entrada e despacho | Item E03 | E02 → E03 | Assunto: E02, E03, Diretoria Geral. Giro −2°, altura 30°, folga 50%, distância mínima 14. | 6,1 s | A Diretoria Geral dá entrada na planilha de controle e despacha ao Núcleo. |
| Q17 | E04 · Registro de entrada | Item E04 | E03 → E04 | Assunto: E03, E04, Núcleo temático. Giro 0°, altura 30°, folga 50%, distância mínima 14. | 4,9 s | O Núcleo registra a entrada no setor de compras. |
| Q18 | E05 · Análise das peças | Item E05 | E04 → E05 | Assunto: E04, E05, Núcleo temático. Giro 2°, altura 30°, folga 50%, distância mínima 14. | 5,8 s | O Núcleo confere as peças contra o modelo e os arquivos editáveis. |
| Q19 | Devolução | Item E05 | E05 → M7 (volta) | Assunto: E05, M7. Giro −8°, altura 20°, folga 62%, distância mínima 15. | 8,8 s | Se as peças divergem, o Núcleo devolve, e o prazo congela. No desenho, a devolução volta ao M7, que gera as peças. |
| Q20 | E06 · Pesquisa de preços | Item E06 | E05 → E06 | Assunto: E05, E06, Núcleo temático. Giro 5°, altura 30°, folga 50%, distância mínima 14. | 7,9 s | O Núcleo faz a pesquisa de preços e monta a grade. No credenciamento com Tabela Municipal, não há cotação. |
| Q21 | E07 · Ficha orçamentária | Item E07 | E06 → E07 | Assunto: E06, E07, Financeiro. Giro 7°, altura 30°, folga 50%, distância mínima 14. | 6,1 s | O Setor Orçamentário e Financeiro indica a ficha orçamentária e confere o planejamento. |
| Q22 | E08 · Última revisão | Item E08 | E07 → E08 | Assunto: E07, E08, Núcleo temático, Diretoria Geral. Giro 9°, altura 30°, folga 50%, distância mínima 14. | 5,2 s | O Núcleo revisa e encaminha à Diretora Geral para ciência. |
| Q23 | E09 · Apreciação final | Item E09 | E08 → E09 | Assunto: E08, E09, Ordenadora. Giro 11°, altura 30°, folga 50%, distância mínima 14. | 4,9 s | A ordenadora de despesas aprecia e assina o prosseguimento. |
| Q24 | E10 · Parecer e protocolo | Item E10 | E09 → E10 | Assunto: E09, E10, Gabinete, Núcleo temático. Giro 14°, altura 30°, folga 50%, distância mínima 14. | 7,0 s | A Secretária aprova por parecer de ciência e aceite. O setor de compras protocola na Gerência. |
| Q25 | E11 · Acompanhamento | Item E11 | E10 → E11 | Assunto: E10, E11, Ibtech, AMM Licita. Giro 16°, altura 30°, folga 55%, distância mínima 14. | 6,7 s | O Núcleo e a área técnica acompanham o status no Ibtech e no AMM Licita. |

### Depois do protocolo (5 quadros, 0 min 38 s)

| Quadro | Título | Destaque | Caminho | Enquadramento | Tempo | Legenda |
| --- | --- | --- | --- | --- | --- | --- |
| Q26 | M10 · Acompanhamento | Item M10 | M10 → E11 | Assunto: M10, E11, Ibtech, AMM Licita. Giro 17°, altura 17°, folga 60%, distância mínima 15. | 8,5 s | O M10 registra o status semanal no Ibtech e no AMM Licita, compara com os prazos do M3 e gera alertas. |
| Q27 | Fase externa | Item Fase externa | E10 → Fase externa | Assunto: E10, Fase externa, Gerência. Giro 19°, altura 30°, folga 50%, distância mínima 14. | 8,5 s | Depois do protocolo vem a fase externa, com a seleção do fornecedor. Quem conduz é a Gerência de Compras e Licitações. |
| Q28 | M11 · Apoio à fase externa | Item M11 | M11 → Fase externa | Assunto: M11, Fase externa, Condutor. Giro 22°, altura 17°, folga 55%, distância mínima 15. | 8,5 s | O M11 prepara as respostas técnicas a esclarecimentos e impugnações, o parecer de conformidade das propostas e a análise de atestados. |
| Q29 | Contrato e execução | Item Contrato | Fase externa → Contrato | Assunto: Fase externa, Contrato. Giro 24°, altura 30°, folga 45%, distância mínima 14. | 6,7 s | Depois da fase externa vêm o contrato e a execução, do contrato assinado ao encerramento. |
| Q30 | M12 · Execução contratual | Item M12 | M12 → Contrato | Assunto: M12, Contrato, Condutor. Giro 26°, altura 17°, folga 55%, distância mínima 15. | 6,1 s | O M12 controla vigência, gestor e fiscais, medições, aditivos, reajuste, sanções e encerramento. |

### Fecho (3 quadros, 0 min 26 s)

| Quadro | Título | Destaque | Caminho | Enquadramento | Tempo | Legenda |
| --- | --- | --- | --- | --- | --- | --- |
| Q31 | Rotinas cíclicas | Conjunto de 4 itens | Sem caminho | Assunto: o conjunto em destaque. Giro 10°, altura 26°, folga 80%. | 8,5 s | Quatro rotinas se repetem: a maturação de cada peça, o acompanhamento semanal, a vigilância das normas e os prazos de contrato. |
| Q32 | Perguntas em aberto | Conjunto de 12 itens | Sem caminho | Assunto: o conjunto em destaque. Giro −6°, altura 22°, folga 92%. | 9,1 s | 12 itens têm pergunta em aberto. Na cena, cada um leva um anel tracejado branco. O desenho não trata essas perguntas como decididas. |
| Q33 | Fim | Cena inteira, sem destaque | Sem caminho | Assunto: a cena inteira. Giro −21°, altura 21°, folga 86%. | 8,2 s | Este é o desenho da proposta. Nenhum motor foi construído. Para ver um item e as suas ligações, clique nele. |
