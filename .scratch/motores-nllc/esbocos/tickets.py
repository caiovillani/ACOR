"""Dados dos tickets do mapa e gerador dos arquivos do rastreador local."""
import json
import pathlib
import sys

T = [
    dict(n=1, slug="destino-e-marco", tipo="grilling", quem="HITL", lugar="qualquer",
         titulo="Confirmar o destino e o marco do mapa",
         bloq=[], motor="mapa",
         q="""O destino proposto serve? Ele diz: rota decidida para os 12 motores, entregue como pedido de especificação do primeiro corte, que leva os pilotos A e B do registro (M2) até a entrega na pasta de rede (M9).

Junto, fechar duas perguntas antigas do documento central que fixam o tamanho do corte:
- P10: há prazo ou marco para o sistema estar operacional? O PCA 2027 traz a demanda 64 (piloto A) de outubro a dezembro, herança do PCA 2026.2.
- P5: quem usa o sistema além do coordenador? Coordenações dos dispositivos e setor de compras leem ou escrevem nele?""",
         fontes="map.md (Destination); documento central, P5 e P10; pilotos-automacao-nllc (memória do projeto)."),
    dict(n=2, slug="perguntas-curtas-da-fundacao", tipo="grilling", quem="HITL", lugar="qualquer",
         titulo="Fechar as perguntas curtas da fundação",
         bloq=[], motor="M1-M3",
         q="""Seis perguntas curtas travam o desenho de M1 a M3 e da trilha dos pilotos:
1. Qual é o caminho da pasta restrita no laptop? (fundação, 8.2)
2. Onde a Resolução 07 diz só "dias", contam-se dias corridos? (fundação, 8.3)
3. A ordenadora de despesas da E09 e a Secretária da E10 são a mesma autoridade? A Resolução tem duas indicações, nos Anexos 3 e 7. (fundação, 8.4; P18)
4. Quem confere contra o PDF as regras extraídas da Resolução 07? (fundação, 8.5)
5. O padrão de identificador `<sigla>-<ano>-<sequencial>` continua? (fundação, 8.8)
6. Quem é o ponto focal de compras da CMSMRI, e ele já assinou o Termo do Anexo 1? (P16; responder só com o papel, sem nome)""",
         fontes="docs/especificacao/fundacao-m1-m3.md, seção 8; documento central, P16 e P18."),
    dict(n=3, slug="nomes-m5-m6-condutor-m10", tipo="grilling", quem="HITL", lugar="qualquer",
         titulo="Fixar os nomes de M5 e M6 e quem conduz o M10",
         bloq=[], motor="M5, M6, M10",
         q="""Os nomes divergem entre as fontes do próprio repositório. O macrofluxo diz "M5 Lastro de planejamento" e "M6 Estimativa de custos do ETP". O grafo diz "M5 Planejamento" e "M6 Preços". O M6 também conduz a pesquisa de preços completa, não só a estimativa do ETP. Qual nome fica, e o que entra no CONTEXT.md?

Também: o M10 roda depois do protocolo, fora da fase preparatória. Qual condutor o chama?

Antes de abrir a sessão, conferir se outro trabalho em curso já tratou disso (memória do projeto: "vão para PR novo").""",
         fontes="docs/especificacao/macrofluxo.md; docs/especificacao/grafo/grafo-data.js, linhas 103 e 104; CONTEXT.md."),
    dict(n=4, slug="forma-de-execucao", tipo="grilling", quem="HITL", lugar="qualquer",
         titulo="Decidir como os motores e o condutor rodam no laptop",
         bloq=[], motor="todos",
         q="""Decisão técnica. O agente propõe; o coordenador pode vetar.
- Em que linguagem os motores são escritos? O laptop é Windows e o nucleo-gestor usa Python 3.13.
- O condutor é uma skill do Claude Code, um comando de linha ou os dois?
- Como funciona a checagem automática que barra dado pessoal antes de cada commit (ADR-0001, consequências)?
- Em que formato saem as peças: Word gerado a partir dos moldes, como o gerador do memorando 070?""",
         fontes="ADR-0001; fundação, seção 2; CLAUDE.md do nucleo-gestor (ambiente); grafo, nós do legado."),
    dict(n=5, slug="unir-historico-acor", tipo="task", quem="HITL", lugar="laptop",
         titulo="Unir o histórico da pasta ACOR do laptop ao repositório",
         bloq=[], motor="centro",
         q="""A pasta ACOR oficial é a de dentro de Nucleo-Gestor (decisão de 30/11/2026). O histórico dela não está no GitHub: o nucleo-gestor registra o gitlink 22b25b67, de 13/08/2026, sem remoto. Antes de qualquer decisão sobre o que sobe para o git, é preciso ver o que esse histórico guarda.

Lista para o coordenador, no laptop:
1. Listar os commits e os arquivos da pasta oficial.
2. Marcar o que tem dado pessoal (peças assinadas, CPF, nomes).
3. Unir ao repositório só o que não tem dado pessoal; o resto vai para a pasta restrita.
4. Registrar aqui o resultado: o que subiu, o que ficou fora, e o destino da outra cópia ACOR, ao lado de Nucleo-Gestor.""",
         fontes="ADR-0001, seção Em aberto; memória do projeto (30/11)."),
    dict(n=6, slug="acervo-de-fontes-e-moldes", tipo="task", quem="HITL", lugar="laptop",
         titulo="Trazer ao acervo os moldes dos Anexos e as normas que faltam",
         bloq=[5], motor="M1, M7",
         q="""O M7 precisa dos moldes dos Anexos 1 a 7 da Resolução 07, e o M1 precisa das normas completas. Hoje:
- Moldes dos Anexos 2 a 5 estão no Drive (pasta "resolucao-07-anexos"), com leitura por IA de 20/08/2026 e revisão humana pendente. No laptop, há moldes em `4_KnowledgeBases/modelos-extrema`.
- O PDF do Decreto 4.483/2023 está ausente (fundação, 8.6).
- Falta confirmar se há edição da Resolução ou dos checklists posterior a 16/11/2026 (P17).

Feito quando: moldes e normas estão na pasta certa (git ou pasta restrita), com origem e hash registrados.""",
         fontes="documento central, seção 12.5 e P17; fundação, 4.2 e 8.6; ADR-0001."),
    dict(n=7, slug="consulta-a-gerencia", tipo="task", quem="HITL", lugar="fora",
         titulo="Enviar à Gerência a consulta sobre preço por rito",
         bloq=[], motor="M1, M6",
         q="""A regra de preço por rito está decidida pela CMSMRI, mas a Gerência de Compras e Licitações não confirmou (fundação, 8.7). O rascunho da consulta está no documento central, seção 12.5.

Feito quando: a consulta foi enviada e a resposta, ou a falta dela, está registrada aqui com a data.""",
         fontes="fundação, 4.4 e 8.7; documento central, seção 12.5."),
    dict(n=8, slug="fluxo-dispensa-inexigibilidade", tipo="research", quem="AFK", lugar="nuvem",
         titulo="Levantar o fluxo de dispensa e inexigibilidade",
         bloq=[], motor="M4",
         q="""O ramo de dispensa e inexigibilidade não está desenhado (macrofluxo, seções 3 e 5). O que o M4 precisa decidir e exigir nesse ramo?
- Resolução 07, art. 5º, e os dois checklists da Gerência ("Rev. 230725" e "Rev 17112025"): etapas, documentos, responsáveis.
- Lei 14.133, arts. 72, 74 e 75: requisitos do processo de contratação direta, a notória especialização (art. 74, III, e § 3º) e a soma por objeto da mesma natureza (art. 75, § 1º).
Saída: lista de etapas e documentos com a fonte de cada item, marcando o que veio de OCR.""",
         fontes="nucleo-gestor: knowledge/normativas/resolucao-07-2026-sms-extrema-planejamento-compras.md e output/manual-contratacoes/_FONTES/lei-14133-2021.md."),
    dict(n=9, slug="leitura-do-pca", tipo="research", quem="AFK", lugar="nuvem",
         titulo="Levantar como o M5 lê o PCA e a LOA",
         bloq=[], motor="M5",
         q="""O M5 confere se a demanda tem lastro. O PCA mora no brain-planejamento (ADR-0001 do brain-planejamento). Em que formato estão o PCA 2027, o PCA 2026.2 e o tracker de emendas da LOA 2027? Qual é o identificador estável de uma demanda? Que campos o M5 pode ler sem copiar dado?
Saída: o formato encontrado, com exemplos das demandas 54, 55, 64 e 65, e o que falta para uma leitura confiável.""",
         fontes="brain-planejamento: projetos/pca-2027.md, projetos/pca-2026-2.md, fontes/pca-2027.md, CROSS-VAULT.md."),
    dict(n=10, slug="legado-de-precos", tipo="research", quem="AFK", lugar="nuvem",
         titulo="Avaliar o legado de preços para o M6",
         bloq=[], motor="M6",
         q="""A diretriz é reaproveitar o legado só por critério técnico. O que, nos clientes de preço do repositório Extrema (PNCP, BPS, CMED e outros) e em `tools/preparatoria/precos.py` do nucleo-gestor, serve de base para o M6?
Critérios: funciona hoje contra a fonte; tem teste; não traz regra de preço escrita no código; segue a regra por rito da fundação, seção 4.4.
Saída: uma tabela por componente, com veredito (reaproveitar, adaptar, descartar) e a evidência.""",
         fontes="Extrema: tools/, scripts/, CLAUDE.md; nucleo-gestor: tools/preparatoria/precos.py e testes."),
    dict(n=11, slug="escopo-piloto-a", tipo="grilling", quem="HITL", lugar="qualquer",
         titulo="Fechar o escopo do piloto A (credenciamento)",
         bloq=[], motor="M2, M4, M5, M6, M12",
         q="""O que entra no edital único de credenciamento multiprofissional?
1. Lista final de especialidades. As fontes nomeiam só terapia ocupacional e fonoaudiologia (ou audiologia). Entram também os itens das emendas CME01-S3 e CME05-S4 e a demanda 39 do PCA 2027?
2. Ano de abertura do edital (lastro na demanda 54 do PCA 2026.2 ou na 64 do PCA 2027).
3. Pessoa física, pessoa jurídica ou ambas?
4. Quem distribui a demanda: os dispositivos, com contratação paralela e não excludente (art. 79, I), como no precedente de fisioterapia? (P12)
5. Há tabela municipal para terapia ocupacional e fonoaudiologia? Sem tabela, o preço é a mediana da pesquisa de mercado. (P15)""",
         fontes="pilotos-automacao-nllc (memória do projeto); documento central, seção 9."),
    dict(n=12, slug="escopo-e-rito-piloto-b", tipo="grilling", quem="HITL", lugar="qualquer",
         titulo="Fechar o escopo e o rito do piloto B (supervisão)",
         bloq=[8], motor="M2, M4, M5, M6",
         q="""Qual rito a supervisão clínico-institucional segue?
1. Há profissional de notória especialização em vista? Se sim, inexigibilidade (art. 74, III).
2. Qual é o valor estimado? A demanda 55 do PCA 2027 não tem valor.
3. As demandas 55 e 65 do PCA 2027 são objetos da mesma natureza? Se forem, os valores somam para o limite da dispensa (art. 75, § 1º).
4. Um supervisor para CAPS I e Centro de Saúde Mental juntos, como no Memorando nº 005/2026, ou também o futuro CAPS IJ, como na demanda 55?
Espera o ticket 8, que traz o fluxo e os documentos de cada rito.""",
         fontes="pilotos-automacao-nllc (memória do projeto); documento central, seção 9."),
    dict(n=13, slug="prototipo-da-peca", tipo="prototype", quem="HITL", lugar="nuvem",
         titulo="Prototipar a peça gerada do dado único",
         bloq=[4, 6, 12], motor="M2, M7",
         q="""Como deve ficar uma peça gerada pelo sistema novo? Protótipo descartável: um dado único de teste do piloto B (sem dado pessoal) e o DFD gerado dele, no molde do Anexo, no formato decidido no ticket 4. O coordenador reage ao resultado.
Decide: o que o dado único precisa ter para a peça sair completa, e o que o molde exige que o dado não tem. O protótipo fica num ramo `prototype/` e é ligado a este ticket.""",
         fontes="fundação, seção 5.2; grafo, nó do gerador 070; moldes do ticket 6."),
    dict(n=14, slug="corte-do-primeiro-esqueleto", tipo="grilling", quem="HITL", lugar="qualquer",
         titulo="Definir o primeiro corte e a ordem de construção",
         bloq=[1, 2, 3, 4, 9, 10, 11, 13], motor="todos",
         q="""Com as decisões anteriores, qual é o menor esqueleto que leva os dois pilotos do registro (M2) até a entrega na pasta de rede (M9)? Em que ordem os motores são construídos, e o que fica para o segundo corte (M10 a M12)?
Feito quando: há um pedido de especificação pronto para `/to-spec`. Esse é o destino do mapa.""",
         fontes="todos os tickets anteriores; fundação, seção 7 (ordem proposta)."),
]


def escrever(dest):
    d = pathlib.Path(dest)
    d.mkdir(parents=True, exist_ok=True)
    for t in T:
        bl = ", ".join(f"{b:02d}" for b in t["bloq"]) or "nenhum"
        corpo = (
            f"# {t['n']:02d}. {t['titulo']}\n\n"
            f"Type: {t['tipo']}\n"
            f"Status: open\n"
            f"Blocked by: {bl}\n"
            f"Modo: {t['quem']} ({'com o coordenador' if t['quem']=='HITL' else 'agente sozinho'})\n"
            f"Onde: {t['lugar']}\n"
            f"Motores: {t['motor']}\n\n"
            f"## Question\n\n{t['q']}\n\n"
            f"Fontes de partida: {t['fontes']}\n"
        )
        (d / f"{t['n']:02d}-{t['slug']}.md").write_text(corpo, encoding="utf-8")


if __name__ == "__main__":
    if sys.argv[1] == "json":
        print(json.dumps(T, ensure_ascii=False))
    else:
        escrever(sys.argv[1])
