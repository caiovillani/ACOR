# 09. Levantar como o M5 lê o PCA e a LOA

Type: research
Status: resolved
Blocked by: nenhum
Modo: AFK (agente sozinho)
Onde: nuvem
Motores: M5

## Question

O M5 confere se a demanda tem lastro. O PCA mora no brain-planejamento (ADR-0001 do brain-planejamento). Em que formato estão o PCA 2027, o PCA 2026.2 e o tracker de emendas da LOA 2027? Qual é o identificador estável de uma demanda? Que campos o M5 pode ler sem copiar dado?
Saída: o formato encontrado, com exemplos das demandas 54, 55, 64 e 65, e o que falta para uma leitura confiável.

Fontes de partida: brain-planejamento: projetos/pca-2027.md, projetos/pca-2026-2.md, fontes/pca-2027.md, CROSS-VAULT.md.

## Answer

Resolvido em 02/12/2026 por pesquisa (agente sozinho). Nota completa: [pesquisa/09-leitura-do-pca.md](../pesquisa/09-leitura-do-pca.md). Correção da pergunta: as páginas markdown citadas acima descrevem o PCA geral da SMS, sem a numeração da CMSMRI.

- **Fonte canônica:** duas planilhas seladas no brain-planejamento, em `output/pca-xlsx/final-closure-2026-07-12/` (PCA 2026.2 e PCA 2027), com sha256 no manifesto (ADR-0006 do brain-planejamento).
- **Identificador:** exercício mais ID, como `2027#64`. O ID é a linha da planilha menos 1 e só vale dentro do exercício. A mesma demanda muda de ID entre exercícios (2026.2#54 é 2027#64; 2026.2#55 é 2027#65; 2026.2#24 parece ser 2027#55, por inferência). Não há tabela de correspondência, e IDs removidos em 30/06/2026 foram reaproveitados.
- **O M5 lê com confiança:** objeto, quantidade, valor unitário e total, unidade e prioridade. Categoria e mês desejado são texto livre. Dotação, ficha, fonte do recurso e data de publicação não têm campo.
- **LOA:** a LOA 2027 não está no vault; só o tracker de emendas, sem dotação confirmada.
- **Cuidado:** as planilhas têm coluna de responsável com nome de pessoa. O M5 guarda ponteiro e hash, nunca copia linha da planilha para este repositório público.
