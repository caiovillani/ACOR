/* Modelo do grafo do sistema novo de compras da CMSMRI.
   Fontes: documento central (seções 9, 12.5 e 13), ADR-0001, especificação da fundação e macrofluxo
   (PR nº 3 do ACOR), Resolução SMS nº 07/2026 (transcrição por OCR). Proposta de 30/11/2026.
   Nenhum motor foi construído. Versão 2 do modelo, depois da auditoria de 30/11/2026.
   O arquivo confere.js compara este modelo com a especificação e com o macrofluxo. */
var GRAFO = (function () {
  var Y = { N: -6, F: -2, M: 2, O: 6 };

  var FONTES = {
    D13: 'Documento central, seção 13.2',
    D133: 'Documento central, seção 13.3',
    D134: 'Documento central, seção 13.4',
    D135: 'Documento central, seção 13.5',
    D125: 'Documento central, seção 12.5',
    D9: 'Documento central, seção 9',
    ESP: 'Especificação da fundação (PR nº 3 do ACOR)',
    MAC: 'Macrofluxo (PR nº 3 do ACOR)',
    R07: 'Resolução 07, art. 4º, lida na transcrição por OCR',
    ADR: 'ADR-0001 (PR nº 3 do ACOR)'
  };

  var GRUPOS = {
    norma: { nome: 'Norma', cor: '--c-norma', forma: 'laje' },
    fund: { nome: 'Motor da fundação', cor: '--c-fund', forma: 'icosaedro com anel' },
    prep: { nome: 'Motor da fase preparatória', cor: '--c-prep', forma: 'icosaedro' },
    pos: { nome: 'Motor de depois do protocolo', cor: '--c-pos', forma: 'icosaedro' },
    cond: { nome: 'Condutor', cor: '--c-cond', forma: 'tetraedro' },
    peca: { nome: 'Peça', cor: '--c-peca', forma: 'folha' },
    etapa: { nome: 'Etapa do art. 4º', cor: '--c-ofic', forma: 'prisma hexagonal' },
    ator: { nome: 'Quem age', cor: '--c-ator', forma: 'octaedro' },
    dec: { nome: 'Decisão humana', cor: '--c-dec', forma: 'losango branco' },
    fase: { nome: 'Fase fora do sistema', cor: '--c-fase', forma: 'dodecaedro' },
    sis: { nome: 'Sistema ou lugar', cor: '--c-ext', forma: 'cubo' },
    pil: { nome: 'Processo piloto', cor: '--c-pil', forma: 'esfera' },
    rot: { nome: 'Rotina cíclica', cor: '--c-rot', forma: 'anel' },
    leg: { nome: 'Legado congelado', cor: '--c-leg', forma: 'bloco sem animação', nota: 'Entram só os elementos com destino em um motor ou condutor. O motor atual do nucleo-gestor, as skills do repositório Extrema e os processos já feitos ficam como acervo e casos de teste, e não aparecem na cena.' }
  };

  /* Famílias de ligações, para o filtro da legenda */
  var FAMILIAS = {
    normas: { nome: 'Normas', cor: '--c-norma' },
    fundacao: { nome: 'Fundação', cor: '--c-fund' },
    fluxo: { nome: 'Fluxo do processo', cor: '--c-fluxo' },
    producao: { nome: 'Peças e condução', cor: '--c-prep' },
    atores: { nome: 'Quem age e sistemas', cor: '--c-ator' },
    apoio: { nome: 'Pilotos, rotinas e legado', cor: '--c-pil' }
  };

  var REL = {
    base: { txt: 'fundamenta', fam: 'normas', cor: '--c-norma' },
    carga: { txt: 'é carregada em', fam: 'normas', cor: '--c-norma' },
    altera: { txt: 'altera', fam: 'normas', cor: '--c-norma' },
    regra: { txt: 'lê regras de', fam: 'fundacao', cor: '--c-fund' },
    dado: { txt: 'lê e grava em', fam: 'fundacao', cor: '--c-dado' },
    le: { txt: 'lê o histórico de', fam: 'fundacao', cor: '--c-dado' },
    prazo: { txt: 'acompanha o prazo de', fam: 'fundacao', cor: '--c-fund' },
    fluxo: { txt: 'segue para', fam: 'fluxo', cor: '--c-fluxo' },
    volta: { txt: 'devolve para', fam: 'fluxo', cor: '--c-volta' },
    gera: { txt: 'gera', fam: 'producao', cor: '--c-peca' },
    confere: { txt: 'confere', fam: 'producao', cor: '--c-prep' },
    conduz: { txt: 'conduz', fam: 'producao', cor: '--c-cond' },
    apoia: { txt: 'apoia', fam: 'producao', cor: '--c-pos' },
    acomp: { txt: 'acompanha', fam: 'producao', cor: '--c-pos' },
    controla: { txt: 'controla', fam: 'producao', cor: '--c-pos' },
    age: { txt: 'age em', fam: 'atores', cor: '--c-ator' },
    pede: { txt: 'marca a aprovação de', fam: 'atores', cor: '--c-ator' },
    usa: { txt: 'usa', fam: 'atores', cor: '--c-ext' },
    testa: { txt: 'testa', fam: 'apoio', cor: '--c-pil' },
    ciclo: { txt: 'repete', fam: 'apoio', cor: '--c-rot' },
    insumo: { txt: 'serve de insumo a', fam: 'apoio', cor: '--c-leg' },
    troca: { txt: 'é substituída por', fam: 'apoio', cor: '--c-leg' }
  };

  var CAMADAS = [
    { id: 'N', y: Y.N, nome: 'Normas', cor: '--c-norma', nota: 'De onde as regras vêm' },
    { id: 'F', y: Y.F, nome: 'Fundação', cor: '--c-fund', nota: 'Regra, dado único e prazo' },
    { id: 'M', y: Y.M, nome: 'Motores', cor: '--c-prep', nota: 'O que o sistema faz' },
    { id: 'O', y: Y.O, nome: 'Processo oficial', cor: '--c-ofic', nota: 'Etapas e setores da Secretaria' }
  ];

  var nos = [];
  function N(id, g, rot, x, y, z, desc, base, curto) {
    nos.push({ id: id, g: g, rot: rot, x: x, y: y, z: z, desc: desc, base: base || '', curto: curto || rot });
  }

  /* Normas */
  N('lei', 'norma', 'Lei 14.133/2021', -8, Y.N, -2.5, 'Lei de Licitações e Contratos Administrativos. Dá os ritos (arts. 74, 75 e 79), a fase externa e a execução do contrato.', 'Federal', 'Lei 14.133');
  N('d12807', 'norma', 'Decreto federal 12.807/2025', -3, Y.N, -2.5, 'Atualiza os limites de valor. A dispensa de compras e serviços vale para valor abaixo de R$ 65.492,11.', 'Federal. O texto oficial ainda será carregado no M1', 'Dec. fed. 12.807');
  N('lgpd', 'norma', 'LGPD (Lei 13.709/2018)', 3, Y.N, -2.5, 'Lei de proteção de dados pessoais. No sistema, dado pessoal fica na pasta restrita, fora do git.', 'Federal', 'LGPD');
  N('res07', 'norma', 'Resolução SMS nº 07/2026', -8, Y.N, 2.5, 'Regulamenta a fase de planejamento das compras da Saúde de Extrema. Traz três fluxos no art. 4º, as regras de preço nos arts. 9º a 13 e os modelos nos Anexos 1 a 7.', 'Municipal, de 02/03/2026. Lida na transcrição por OCR. Em divergência, o PDF prevalece', 'Resolução 07');
  N('chk', 'norma', 'Checklists da Gerência', -3.5, Y.N, 2.5, 'Listas de dispensa e de inexigibilidade da Gerência de Compras e Licitações, reproduzidas dentro da Resolução 07.', 'Dispensa: Rev. 230725. Inexigibilidade: Rev 17112025', 'Checklists');
  N('d4441', 'norma', 'Decreto Municipal 4.441/2023', 1, Y.N, 2.5, 'Regulamenta a Lei 14.133 no município. No preço, fala em mediana ou menor valor (art. 14, § 1º). No credenciamento, a tabela vem primeiro (art. 36, § 2º).', 'Municipal. PDF oficial com hash conferido', 'Dec. 4.441');
  N('d4483', 'norma', 'Decreto Municipal 4.483/2023', 5.5, Y.N, 2.5, 'Altera o Decreto 4.441/2023.', 'Municipal. O arquivo ainda falta no acervo', 'Dec. 4.483');
  N('d5062', 'norma', 'Decreto Municipal 5.062/2026', 10, Y.N, 2.5, 'Obriga a observar o plano de contratações de 2026. Processo fora do plano pede autorização prévia e expressa do Prefeito (arts. 2º e 3º).', 'Municipal, de 02/02/2026', 'Dec. 5.062');

  /* Fundação */
  N('M1', 'fund', 'M1 · Base normativa', -6, Y.F, 0, 'Guarda as normas com versão e hash do arquivo de origem. Extrai as regras para arquivos de dado. Avisa quando uma norma muda.', 'Resolução 07, art. 17', 'M1');
  N('M2', 'fund', 'M2 · Registro do processo', 0, Y.F, 0, 'Cria o dado único de cada processo: número, trilha, estado, responsáveis, prazos e histórico. Todas as peças leem dele.', 'Resolução 07, arts. 3º e 4º', 'M2');
  N('M3', 'fund', 'M3 · Fluxo e prazos', 6, Y.F, 0, 'Modela as etapas do art. 4º como estados, com prazo. Calcula atraso, congelamento e próximo passo.', 'Resolução 07, art. 4º', 'M3');

  /* Fase preparatória */
  N('M4', 'prep', 'M4 · Triagem de trilha e rito', -14, Y.M, 0, 'Decide a trilha (serviço e bem permanente, consumo ou credenciamento) e o rito (licitação, dispensa ou inexigibilidade). Gera a lista de documentos exigidos.', 'Resolução 07, arts. 4º, 5º e 8º; Lei 14.133, arts. 74, 75 e 79', 'M4');
  N('M5', 'prep', 'M5 · Planejamento', -11.5, Y.M, 0, 'Confere a demanda contra PMS, PAS, LOA e PCA. Se ela não está no plano, exige a justificativa e marca a aprovação do Prefeito. Registra emenda parlamentar.', 'Resolução 07, art. 4º, a', 'M5');
  N('M6', 'prep', 'M6 · Preços', -9, Y.M, 0, 'Busca preços, gera o pedido de orçamento padrão, monta a cesta e calcula o preço de referência pela metodologia registrada. No credenciamento, usa a Tabela Municipal.', 'Resolução 07, arts. 4º, III, f, e 9º a 13', 'M6');
  N('M7', 'prep', 'M7 · Peças', -6.5, Y.M, 0, 'Gera Memorando, DFD, ETP, Mapa de Risco, TR e a minuta do Parecer do Ordenador, nos modelos dos Anexos, em Word.', 'Resolução 07, Anexos 1 a 7', 'M7');
  N('M8', 'prep', 'M8 · Conformidade', -4, Y.M, 0, 'Confere cada peça contra as regras do M1, a coerência entre peças, a linguagem e a LGPD. Classifica os achados por gravidade e bloqueia a entrega com erro grave. Também é usado depois do protocolo.', 'Resolução 07; Lei 14.133; LGPD', 'M8');
  N('M9', 'prep', 'M9 · Entrega e protocolo', -1.5, Y.M, 0, 'Monta o pacote: pasta em Word para a pasta de rede, lista para impressão, mapa de assinaturas e registro do que foi entregue.', 'Resolução 07, art. 4º, b', 'M9');

  /* Depois do protocolo */
  N('M10', 'pos', 'M10 · Acompanhamento', 9.8, Y.M, 0, 'Registra o status semanal no Ibtech e no AMM Licita, compara com os prazos do M3 e gera alertas.', 'Resolução 07, art. 4º, k', 'M10');
  N('M11', 'pos', 'M11 · Apoio à fase externa', 11.9, Y.M, 0, 'Prepara as respostas técnicas a esclarecimentos e impugnações, o parecer de conformidade das propostas e a análise de atestados.', 'Lei 14.133, arts. 17, 59, 67, 164 e 165', 'M11');
  N('M12', 'pos', 'M12 · Execução contratual', 14.3, Y.M, 0, 'Controla vigência, gestor e fiscais, medições, ateste, IMR, aditivos, reajuste, sanções e encerramento. No credenciamento, controla o cadastro e a distribuição da demanda.', 'Lei 14.133, arts. 79 e 89 a 163', 'M12');

  /* Condutores */
  N('c_prep', 'cond', 'Condutor da fase preparatória', -7.8, Y.M + 1.7, -3.2, 'Agente que conversa com a pessoa, chama os motores na ordem certa e pede decisão humana quando a regra exige.', '', 'Condutor');
  N('c_ext', 'cond', 'Condutor da fase externa', 11.9, Y.M + 1.7, -3.2, 'Agente que conduz o apoio técnico durante a fase externa.', '', 'Condutor');
  N('c_exec', 'cond', 'Condutor da execução', 14.3, Y.M + 1.7, -3.2, 'Agente que conduz o controle do contrato.', '', 'Condutor');

  /* Peças */
  N('memo', 'peca', 'Memorando', -9.5, Y.M, 4, 'Memorando padronizado, nos Modelos 1 a 3 do Anexo 2.', 'Resolução 07, Anexo 2');
  N('dfd', 'peca', 'DFD', -8.3, Y.M, 4, 'Documento de Formalização de Demanda.', 'Resolução 07, Anexo 3');
  N('etp', 'peca', 'ETP', -7.1, Y.M, 4, 'Estudo Técnico Preliminar.', 'Resolução 07, Anexo 4');
  N('mapa', 'peca', 'Mapa de Risco', -5.9, Y.M, 4, 'Mapa de Risco da contratação.', 'Resolução 07, Anexo 5');
  N('tr', 'peca', 'TR', -4.7, Y.M, 4, 'Termo de Referência.', 'Resolução 07, Anexo 6');
  N('parecer', 'peca', 'Parecer do Ordenador', -3.5, Y.M, 4, 'Minuta do parecer de ciência e aceite.', 'Resolução 07, Anexo 7', 'Parecer');

  /* Sistemas e lugares */
  N('pca', 'sis', 'PCA', -15, Y.M, -4.5, 'Plano de Contratações Anual. Mora no repositório brain-planejamento. O sistema o referencia e não o duplica.', 'Lei 14.133, art. 12, VII');
  N('inst', 'sis', 'PMS, PAS e LOA', -12.2, Y.M, -5.2, 'Os outros instrumentos de planejamento que dão lastro à demanda.', '', 'PMS · PAS · LOA');
  N('pncp', 'sis', 'PNCP e fontes de preço', -9.8, Y.M, -5.2, 'Portal Nacional de Contratações Públicas, banco de preços públicos, registros de preços e portais de Minas Gerais.', 'Resolução 07, art. 10', 'PNCP');
  N('tabmun', 'sis', 'Tabela Municipal', -7.2, Y.M, -6, 'Tabela de valores usada no credenciamento. Quando o credenciamento usa a tabela, a pesquisa de preços não tem cotação.', 'Resolução 07, art. 4º, III, f');
  N('restrita', 'sis', 'Pasta restrita', 0, Y.F, 5, 'Pasta fora do git com os documentos que têm dado pessoal. O repositório guarda só o ponteiro. O caminho ainda não foi definido.', 'ADR-0001');
  N('rede', 'sis', 'Pasta de rede da Saúde', -3.2, Y.O, 4.6, 'Onde a área requisitante põe os arquivos editáveis, em Word.', 'Resolução 07, art. 4º, b', 'Pasta de rede');
  N('planilha', 'sis', 'Planilha de controle', 2.4, Y.O, 4.6, 'Planilha interna de controle de compras, mantida pelos Núcleos temáticos. As Diretorias acompanham como leitoras.', 'Resolução 07, arts. 4º e 6º');
  N('ibtech', 'sis', 'Ibtech', 8.6, Y.O, 5, 'Sistema em que o status do processo é acompanhado toda semana.', 'Resolução 07, art. 4º, k');
  N('amm', 'sis', 'AMM Licita', 11, Y.O, 5, 'Portal em que o status da licitação é acompanhado toda semana.', 'Resolução 07, art. 4º, k');

  /* Etapas do art. 4º */
  N('E01', 'etapa', 'E01 · Memorando e peças', -2.4, Y.O, 0, 'Memorando com DFD, ETP, Mapa de Risco e TR, em papel e na pasta de rede.', '', 'E01');
  N('E02', 'etapa', 'E02 · Aprovação do Gabinete', -1.2, Y.O, 0, 'A Secretária de Saúde valida o objeto e aprova a continuidade.', '', 'E02');
  N('E03', 'etapa', 'E03 · Entrada e despacho', 0, Y.O, 0, 'A Diretoria Geral dá entrada na planilha de controle e despacha ao Núcleo.', '', 'E03');
  N('E04', 'etapa', 'E04 · Registro de entrada', 1.2, Y.O, 0, 'O Núcleo registra a entrada no setor de compras.', '', 'E04');
  N('E05', 'etapa', 'E05 · Análise das peças', 2.4, Y.O, 0, 'O Núcleo confere as peças contra o modelo e os arquivos editáveis. Se divergem, devolve, e o prazo congela.', '', 'E05');
  N('E06', 'etapa', 'E06 · Pesquisa de preços', 3.6, Y.O, 0, 'O Núcleo faz a pesquisa de preços e monta a grade. Com Tabela Municipal, no credenciamento, não há cotação.', '', 'E06');
  N('E07', 'etapa', 'E07 · Ficha orçamentária', 4.8, Y.O, 0, 'O setor financeiro indica a ficha orçamentária e confere o planejamento.', '', 'E07');
  N('E08', 'etapa', 'E08 · Última revisão', 6, Y.O, 0, 'O Núcleo revisa e encaminha à Diretora Geral para ciência.', '', 'E08');
  N('E09', 'etapa', 'E09 · Apreciação final', 7.2, Y.O, 0, 'A ordenadora de despesas aprecia e assina o prosseguimento.', '', 'E09');
  N('E10', 'etapa', 'E10 · Parecer e protocolo', 8.4, Y.O, 0, 'A Secretária aprova por parecer de ciência e aceite. O setor de compras protocola na Gerência.', '', 'E10');
  N('E11', 'etapa', 'E11 · Acompanhamento', 9.8, Y.O, 2.6, 'O Núcleo e a área técnica acompanham o status no Ibtech e no AMM Licita.', '', 'E11');

  /* Prazos das etapas por trilha, com as palavras da tabela 6.3 da especificação da fundação */
  var TRILHAS = { I: 'Serviços e bens permanentes', II: 'Itens de consumo padronizados', III: 'Credenciamento' };
  var PRAZOS = {
    E01: { I: 'sem prazo', II: 'sem prazo', III: 'sem prazo' },
    E02: { I: 'sem prazo', II: 'sem prazo', III: 'sem prazo' },
    E03: { I: 'até 3 dias úteis', II: 'até 5 dias úteis', III: 'até 3 dias úteis' },
    E04: { I: '1 a 2 dias', II: '1 a 2 dias úteis', III: '1 a 2 dias úteis' },
    E05: { I: '2 a 5 dias', II: '10 a 15 dias úteis', III: '2 a 5 dias' },
    E06: { I: '10 a 15 dias úteis', II: '5 a 15 dias', III: '10 a 15 dias úteis' },
    E07: { I: '2 a 4 dias', II: '2 a 4 dias úteis', III: '2 a 4 dias úteis' },
    E08: { I: 'até 2 dias', II: 'até 2 dias', III: 'até 2 dias' },
    E09: { I: '2 a 5 dias', II: '2 a 5 dias', III: '2 a 5 dias' },
    E10: { I: '1 a 3 dias úteis', II: '1 a 3 dias úteis', III: '1 a 3 dias úteis' },
    E11: { I: 'semanal', II: 'semanal', III: 'semanal' }
  };
  nos.forEach(function (n) {
    var p = PRAZOS[n.id]; if (!p) return;
    n.prazos = p;
    n.base = (p.I === p.II && p.II === p.III)
      ? (p.I === 'sem prazo' ? 'Sem prazo na norma' : p.I.charAt(0).toUpperCase() + p.I.slice(1) + ', nas três trilhas')
      : 'Trilha I: ' + p.I + '. Trilha II: ' + p.II + '. Trilha III: ' + p.III;
  });

  /* Decisão humana dentro da fase preparatória */
  N('aprov', 'dec', 'Aprovação e assinatura da Coordenação', -2.75, Y.M, 1.5, 'A peça só vai para assinatura quando a conferência não acha erro grave. A assinatura é sempre humana.', 'Macrofluxo, fase preparatória', 'Assinatura');

  /* Fases fora do sistema */
  N('fext', 'fase', 'Fase externa', 11.9, Y.O, 0, 'Seleção do fornecedor pelo rito do processo. Quem conduz é a Gerência de Compras e Licitações.', 'Lei 14.133');
  N('contrato', 'fase', 'Contrato e execução', 14.3, Y.O, 0, 'Do contrato assinado ao encerramento.', 'Lei 14.133, arts. 89 a 163', 'Contrato');

  /* Quem age */
  N('req', 'ator', 'Área requisitante (CMSMRI)', -3.6, Y.O, -4.2, 'A Coordenação que pede a contratação. A assinatura é sempre humana.', '', 'CMSMRI');
  N('gab', 'ator', 'Gabinete da Secretária', -1.4, Y.O, -4.2, 'A Secretária de Saúde aprova o pedido e, no fim, o parecer de ciência e aceite.', '', 'Gabinete');
  N('dg', 'ator', 'Diretoria Geral', 0.8, Y.O, -4.2, 'Dá entrada no pedido e despacha ao Núcleo. No fim, toma ciência.', '');
  N('nuc', 'ator', 'Núcleo temático', 3.2, Y.O, -4.2, 'Equipe do setor de compras da Saúde. São três: consumo e serviços; manutenção e credenciamentos; projetos especiais e terceiro setor.', '');
  N('fin', 'ator', 'Setor Orçamentário e Financeiro', 5.4, Y.O, -4.2, 'Indica a ficha orçamentária e confere o planejamento.', '', 'Financeiro');
  N('ord', 'ator', 'Ordenadora de despesas', 7.6, Y.O, -4.2, 'Faz a apreciação final e assina o prosseguimento.', '', 'Ordenadora');
  N('ger', 'ator', 'Gerência de Compras e Licitações', 11.9, Y.O, -4.2, 'Setor da Prefeitura que conduz a fase externa.', '', 'Gerência');
  N('pref', 'ator', 'Prefeito', -11.5, Y.O, -4.2, 'Aprova o pedido que não está nos instrumentos de planejamento.', 'Resolução 07, art. 4º; Decreto 5.062/2026');

  /* Pilotos */
  N('pilA', 'pil', 'Piloto A · Credenciamento', -14.5, Y.M, 7, 'Edital único de credenciamento de especialidades multiprofissionais. Lastro no PCA 2027: demanda 64, para terapia ocupacional e fonoaudiologia.', '', 'Piloto A');
  N('pilB', 'pil', 'Piloto B · Supervisão', -11.5, Y.M, 7, 'Supervisão clínico-institucional para as equipes do CAPS I e do Centro de Saúde Mental. Lastro: demanda 55 do PCA 2027, ainda sem valor.', '', 'Piloto B');

  /* Rotinas cíclicas */
  N('r1', 'rot', 'Maturação de peça', -5.25, Y.M + 1.8, 1.7, 'Gerar, conferir e corrigir, até não haver erro grave. Só então pedir aprovação humana.', '', 'Maturação');
  N('r2', 'rot', 'Acompanhamento semanal', 8.2, Y.M + 1.8, 1.9, 'Toda semana, o status de cada processo contra os prazos, com resumo e alertas.', '', 'Semanal');
  N('r3', 'rot', 'Vigilância normativa', -9.2, Y.F, 3, 'Periodicamente, conferir se há nova edição da Resolução ou dos checklists.', '', 'Vigilância');
  N('r4', 'rot', 'Prazos de contrato', 16, Y.M + 1.8, 1.9, 'Avisos de fim de vigência, reajuste e medição.', '', 'Prazos');

  /* Legado congelado */
  N('l_transc', 'leg', 'Transcrição da Resolução 07', -8, Y.F, -6, 'Transcrição por OCR guardada no nucleo-gestor. Vira insumo do M1 depois de conferida no PDF.', 'Reaproveitar', 'Transcrição');
  N('l_manual', 'leg', 'Manual Operacional de Contratações', -4.5, Y.F, -6, 'Manual do nucleo-gestor, versão 0.1. Insumo do M1, depois de alinhado com a Resolução 07, que ele não cita.', 'Reaproveitar', 'Manual');
  N('l_skill', 'leg', 'Skill fase-preparatoria', -11, Y.M, -8, 'Skill atual do nucleo-gestor. Remodelar como condutor da fase preparatória.', 'Remodelar', 'Skill atual');
  N('l_cli', 'leg', 'Clientes de fontes de preço', -9, Y.M, -8, 'Clientes PNCP, SINAPI e outros do repositório Extrema. Avaliar como base dos conectores do M6, depois de auditoria.', 'Avaliar', 'Clientes de preço');
  N('l_g070', 'leg', 'Gerador do memorando 070', -6.5, Y.M, -8, 'Gerador do nucleo-gestor que já renderiza três peças no molde dos Anexos, para um só processo. Referência para o M7.', 'Avaliar', 'Gerador 070');
  N('l_adv', 'leg', 'Skill adversarial-verify', -4, Y.M, -8, 'Gate de entrega já em uso. Reaproveitar dentro do M8.', 'Reaproveitar', 'adversarial-verify');
  N('l_memo', 'leg', 'Skill memorando-deflagratorio', -1.5, Y.M, -8, 'Skill atual do nucleo-gestor para memorandos. Não cita os Modelos do Anexo 2, e a aderência não foi testada.', 'Substituir pelo M7', 'Skill de memorando');

  var arestas = [];
  function E(a, b, rel, fonte) { arestas.push({ a: a, b: b, rel: rel, fonte: fonte }); }
  function varios(origens, destinos, rel, fonte) {
    origens.forEach(function (a) { destinos.forEach(function (b) { E(a, b, rel, fonte); }); });
  }

  /* Normas que fundamentam motores */
  varios(['res07'], ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10'], 'base', 'D13');
  varios(['lei'], ['M4', 'M8', 'M11', 'M12'], 'base', 'D13');
  E('lgpd', 'M8', 'base', 'D13');
  E('chk', 'M4', 'base', 'ESP');
  E('d12807', 'M4', 'base', 'ESP');
  E('d4441', 'M6', 'base', 'D125');
  E('d5062', 'M5', 'base', 'D9');
  E('lgpd', 'M2', 'base', 'ESP');
  E('lgpd', 'restrita', 'base', 'ADR');
  varios(['lei', 'd12807', 'd4441', 'd4483', 'd5062', 'res07', 'chk'], ['M1'], 'carga', 'ESP');
  E('d4483', 'd4441', 'altera', 'D125');

  /* Fundação */
  varios(['M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'], ['M1'], 'regra', 'ESP');
  varios(['M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'], ['M2'], 'dado', 'ESP');
  E('M3', 'M2', 'le', 'ESP'); /* o M3 não grava nada no processo (especificação, seção 7) */
  varios(['M3'], ['E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10'], 'prazo', 'ESP');

  /* Fluxo do processo */
  E('pca', 'M4', 'fluxo', 'MAC');
  E('M4', 'M5', 'fluxo', 'MAC'); E('M5', 'M6', 'fluxo', 'MAC'); E('M6', 'M7', 'fluxo', 'MAC');
  E('M7', 'M8', 'fluxo', 'MAC'); E('M8', 'aprov', 'fluxo', 'MAC'); E('aprov', 'M9', 'fluxo', 'MAC'); E('M9', 'E01', 'fluxo', 'MAC');
  E('E01', 'E02', 'fluxo', 'R07'); E('E02', 'E03', 'fluxo', 'R07'); E('E03', 'E04', 'fluxo', 'R07');
  E('E04', 'E05', 'fluxo', 'R07'); E('E05', 'E06', 'fluxo', 'R07'); E('E06', 'E07', 'fluxo', 'R07');
  E('E07', 'E08', 'fluxo', 'R07'); E('E08', 'E09', 'fluxo', 'R07'); E('E09', 'E10', 'fluxo', 'R07');
  E('E10', 'E11', 'fluxo', 'R07'); E('E10', 'fext', 'fluxo', 'MAC'); E('fext', 'contrato', 'fluxo', 'MAC');
  E('M8', 'M7', 'volta', 'MAC');
  E('E05', 'M7', 'volta', 'MAC');

  /* Peças e condução */
  varios(['M7'], ['memo', 'dfd', 'etp', 'mapa', 'tr', 'parecer'], 'gera', 'D13');
  varios(['M8'], ['memo', 'dfd', 'etp', 'mapa', 'tr', 'parecer'], 'confere', 'D13');
  varios(['c_prep'], ['M4', 'M5', 'M6', 'M7', 'M8', 'M9'], 'conduz', 'D13');
  E('c_ext', 'M11', 'conduz', 'D13');
  E('c_exec', 'M12', 'conduz', 'D13');
  E('M10', 'E11', 'apoia', 'D13');
  E('M10', 'E10', 'acomp', 'MAC'); E('M10', 'fext', 'acomp', 'MAC');
  E('M6', 'E06', 'apoia', 'MAC');
  E('req', 'E06', 'apoia', 'ESP');
  E('M11', 'fext', 'apoia', 'D13');
  E('M12', 'contrato', 'controla', 'D13');

  /* Quem age e sistemas */
  E('req', 'aprov', 'age', 'MAC');
  E('req', 'E01', 'age', 'R07'); E('gab', 'E02', 'age', 'R07'); E('dg', 'E03', 'age', 'R07');
  E('nuc', 'E04', 'age', 'R07'); E('nuc', 'E05', 'age', 'R07'); E('nuc', 'E06', 'age', 'R07');
  E('fin', 'E07', 'age', 'R07'); E('nuc', 'E08', 'age', 'R07'); E('dg', 'E08', 'age', 'R07');
  E('ord', 'E09', 'age', 'R07'); E('gab', 'E10', 'age', 'R07'); E('nuc', 'E10', 'age', 'R07');
  E('nuc', 'E11', 'age', 'R07'); E('req', 'E11', 'age', 'R07'); E('ger', 'fext', 'age', 'MAC');
  E('M5', 'pref', 'pede', 'D13');
  E('M5', 'pca', 'usa', 'D13'); E('M5', 'inst', 'usa', 'D13');
  E('M6', 'pncp', 'usa', 'D13'); E('M6', 'tabmun', 'usa', 'D13');
  E('M9', 'rede', 'usa', 'D13');
  E('M10', 'ibtech', 'usa', 'D13'); E('M10', 'amm', 'usa', 'D13'); E('M10', 'M3', 'usa', 'D13');
  E('M2', 'restrita', 'usa', 'ESP');
  E('M3', 'planilha', 'usa', 'ESP'); E('M3', 'ibtech', 'usa', 'ESP'); E('M3', 'amm', 'usa', 'ESP');
  E('pilA', 'pca', 'usa', 'D9'); E('pilB', 'pca', 'usa', 'D9');

  /* Pilotos, rotinas e legado */
  E('pilA', 'M4', 'testa', 'D135'); E('pilB', 'M4', 'testa', 'D135');
  E('pilA', 'M2', 'testa', 'ESP'); E('pilB', 'M2', 'testa', 'ESP');
  E('r1', 'M7', 'ciclo', 'D133'); E('r1', 'M8', 'ciclo', 'D133');
  E('r2', 'M10', 'ciclo', 'D133'); E('r2', 'M3', 'ciclo', 'D133');
  E('r3', 'M1', 'ciclo', 'D133'); E('r4', 'M12', 'ciclo', 'D133');
  E('l_transc', 'M1', 'insumo', 'D134'); E('l_manual', 'M1', 'insumo', 'D134');
  E('l_skill', 'c_prep', 'insumo', 'D134'); E('l_cli', 'M6', 'insumo', 'D134');
  E('l_g070', 'M7', 'insumo', 'D134'); E('l_adv', 'M8', 'insumo', 'D134');
  E('l_memo', 'M7', 'troca', 'D134');

  var ROTEIRO = ['pca', 'M4', 'M5', 'M6', 'M7', 'M8', 'aprov', 'M9', 'E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10', 'E11', 'M10', 'fext', 'M11', 'contrato', 'M12'];

  /* Perguntas em aberto, presas ao item a que se referem */
  var ABERTO = {
    restrita: 'Falta definir o caminho da pasta restrita (especificação, pergunta 2).',
    M3: 'Onde a Resolução 07 diz "dias", sem "úteis", falta confirmar se são dias corridos (especificação, pergunta 3).',
    ord: 'Falta confirmar se a ordenadora de despesas da E09 e a Secretária da E10 são a mesma autoridade (especificação, pergunta 4).',
    M1: 'Falta definir quem confere as regras extraídas contra o PDF da Resolução 07 (especificação, pergunta 5).',
    d4483: 'O PDF deste decreto precisa entrar no acervo de fontes (especificação, pergunta 6).',
    M6: 'Falta decidir a regra de preço na licitação e no credenciamento: a média da Resolução 07, ou a mediana ou o menor valor do Decreto 4.441. Há um rascunho de consulta à Gerência (especificação, pergunta 7).',
    M2: 'Falta confirmar o padrão de identificador de processo: sigla, ano e sequencial (especificação, pergunta 8).',
    E01: 'Na trilha II, com itens de consumo padronizados, falta saber quem elabora DFD, ETP, Mapa de Risco e TR (especificação, pergunta 9).',
    M4: 'O fluxo de dispensa e de inexigibilidade, do art. 5º da Resolução 07, ainda não está desenhado (macrofluxo, seção 5).',
    tabmun: 'Falta saber se existe tabela para terapia ocupacional e fonoaudiologia. A pergunta está no rascunho de consulta à Gerência (documento central, seção 12.5).',
    pilA: 'Faltam respostas do coordenador: lista final de especialidades, ano de abertura, pessoa física ou jurídica e quem distribui a demanda (documento central, seção 9).',
    pilB: 'Faltam respostas do coordenador: se há profissional em vista e qual é o valor estimado. O rito depende disso (documento central, seção 9).',
    M10: 'As fontes não dizem qual dos três condutores chama o M10 (observação da auditoria do grafo).'
  };
  nos.forEach(function (n) { n.aberto = ABERTO[n.id] || ''; });
  Object.keys(ABERTO).forEach(function (k) { if (!nos.some(function (n) { return n.id === k; })) throw new Error('ABERTO sem item: ' + k); });

  var NAO_MOSTRA = [
    'O fluxo de dispensa e de inexigibilidade (Resolução 07, art. 5º), que ainda não foi desenhado.',
    'Os passos internos da fase externa, que são da Gerência de Compras e Licitações.',
    'O motor atual do nucleo-gestor, as skills do repositório Extrema e os processos já feitos, que ficam como acervo e casos de teste.',
    'Qual das duas pastas do ACOR no laptop é o clone oficial (especificação, pergunta 1).'
  ];
  var FONTES_GERAIS = 'Documento central (seções 9, 12.5 e 13), ADR-0001, especificação da fundação e macrofluxo (PR nº 3 do ACOR) e Resolução SMS nº 07/2026, lida na transcrição por OCR. Em divergência, o PDF da norma prevalece.';
  var VERSAO = 'Versão 2, de 30/11/2026, depois da auditoria';

  return { PRAZOS: PRAZOS, TRILHAS: TRILHAS, NAO_MOSTRA: NAO_MOSTRA, FONTES_GERAIS: FONTES_GERAIS, VERSAO: VERSAO, nos: nos, arestas: arestas, GRUPOS: GRUPOS, FAMILIAS: FAMILIAS, REL: REL, CAMADAS: CAMADAS, FONTES: FONTES, ROTEIRO: ROTEIRO, Y: Y };
})();
if (typeof module !== 'undefined') { module.exports = GRAFO; }
