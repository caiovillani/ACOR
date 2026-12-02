"""Gera o storyboard das sessões do mapa (storyboard.svg)."""
import sys
from html import escape

Q = [
    dict(n=1, icone="nuvem", cor="#2F855A", quando="Feito em 02/12/2026", quem="Agente sozinho",
         titulo="Pesquisas 08, 09 e 10",
         entra="Fontes locais: Resolução 07, Lei 14.133, brain-planejamento, Extrema e nucleo-gestor",
         sai="Três notas com fato e fonte, ligadas aos tickets",
         destrava="Piloto B (12) e o corte (14)"),
    dict(n=2, icone="conversa", cor="#2F5FD0", quando="Próxima conversa", quem="Caio e Claude",
         titulo="01 Destino e marco",
         entra="Destino proposto; P10 (prazo) e P5 (usuários)",
         sai="Destino confirmado ou redesenhado",
         destrava="Tamanho do primeiro corte"),
    dict(n=3, icone="conversa", cor="#2F5FD0", quando="Mesma semana", quem="Caio e Claude",
         titulo="02 Perguntas da fundação",
         entra="Seis perguntas curtas de M1 a M3",
         sai="Respostas gravadas na especificação da fundação",
         destrava="M1, M2 e M3 prontos para especificar"),
    dict(n=4, icone="conversa", cor="#2F5FD0", quando="Duas sessões curtas", quem="Claude propõe, Caio veta",
         titulo="03 Nomes e 04 Forma de execução",
         entra="Divergência de nomes; ambiente Windows e Python",
         sai="CONTEXT.md e um ADR técnico",
         destrava="Protótipo (13) e condutores"),
    dict(n=5, icone="conversa", cor="#2F5FD0", quando="Duas sessões", quem="Caio e Claude",
         titulo="11 Piloto A e 12 Piloto B",
         entra="Evidências do Drive; nota de pesquisa 08",
         sai="Escopo, rito e valor de cada piloto",
         destrava="Dado único dos dois pilotos"),
    dict(n=6, icone="laptop", cor="#B7791F", quando="Quando o Caio puder", quem="Caio no laptop e fora",
         titulo="Tarefas 05, 06 e 07",
         entra="Pasta ACOR oficial; moldes; rascunho da consulta",
         sai="Histórico unido sem dado pessoal; moldes e normas no acervo; consulta enviada",
         destrava="Protótipo (13)"),
    dict(n=7, icone="documento", cor="#6B46C1", quando="Depois de 04, 06 e 12", quem="Claude faz, Caio reage",
         titulo="13 Protótipo do DFD",
         entra="Dado único de teste do piloto B e o molde do Anexo",
         sai="DFD em Word num ramo prototype/",
         destrava="O que o dado único precisa ter"),
    dict(n=8, icone="bandeira", cor="#1A202C", quando="Fecho do mapa", quem="Caio e Claude",
         titulo="14 Primeiro corte",
         entra="Todas as decisões do mapa",
         sai="Pedido de especificação do primeiro corte",
         destrava="/to-spec, /to-tickets e /implement"),
]

W, H = 1760, 1010
FW, FH = 400, 400
out = []
a = out.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" '
  'font-family="DejaVu Sans, Arial, sans-serif">')
a(f'<rect width="{W}" height="{H}" fill="#FBFAF7"/>')
a('<text x="40" y="52" font-size="26" font-weight="700" fill="#1A202C">Storyboard: as sessões do mapa, em ordem</text>')
a('<text x="40" y="82" font-size="15" fill="#4A5568">Uma decisão por sessão. Quadros 2 a 5 só pedem conversa; o quadro 6 pede o laptop; o 1 já foi feito.</text>')


def icone(tipo, cx, cy, cor):
    if tipo == "nuvem":
        return (f'<g fill="none" stroke="{cor}" stroke-width="3"><path d="M{cx-34},{cy+14} a16,16 0 0 1 4,-31 '
                f'a22,22 0 0 1 40,-6 a17,17 0 0 1 26,14 a14,14 0 0 1 -4,23 z"/></g>')
    if tipo == "conversa":
        return (f'<g fill="none" stroke="{cor}" stroke-width="3"><rect x="{cx-38}" y="{cy-26}" width="50" height="32" rx="8"/>'
                f'<path d="M{cx-26},{cy+6} l-6,12 l14,-12"/>'
                f'<rect x="{cx-2}" y="{cy-10}" width="44" height="28" rx="8"/><path d="M{cx+30},{cy+18} l6,10 l-12,-10"/></g>')
    if tipo == "laptop":
        return (f'<g fill="none" stroke="{cor}" stroke-width="3"><rect x="{cx-30}" y="{cy-26}" width="60" height="38" rx="4"/>'
                f'<path d="M{cx-42},{cy+22} L{cx+42},{cy+22} L{cx+34},{cy+12} L{cx-34},{cy+12} z"/></g>')
    if tipo == "documento":
        return (f'<g fill="none" stroke="{cor}" stroke-width="3"><path d="M{cx-22},{cy-30} L{cx+10},{cy-30} L{cx+24},{cy-16} '
                f'L{cx+24},{cy+30} L{cx-22},{cy+30} z"/><path d="M{cx+10},{cy-30} L{cx+10},{cy-16} L{cx+24},{cy-16}"/>'
                f'<path d="M{cx-12},{cy-4} h26 M{cx-12},{cy+8} h26 M{cx-12},{cy+20} h18"/></g>')
    return (f'<g fill="none" stroke="{cor}" stroke-width="3"><path d="M{cx-18},{cy+32} L{cx-18},{cy-30}"/>'
            f'<path d="M{cx-18},{cy-30} L{cx+28},{cy-18} L{cx-18},{cy-4}" fill="{cor}" fill-opacity="0.15"/></g>')


def quebra(txt, maxc):
    linhas, atual = [], ""
    for p in txt.split():
        if len(atual) + len(p) + 1 > maxc:
            linhas.append(atual)
            atual = p
        else:
            atual = (atual + " " + p).strip()
    linhas.append(atual)
    return linhas


for i, q in enumerate(Q):
    col, lin = i % 4, i // 4
    x, y = 40 + col * (FW + 20), 110 + lin * (FH + 40)
    a(f'<rect x="{x}" y="{y}" width="{FW}" height="{FH}" rx="12" fill="#FFFFFF" stroke="#CBD5E0" stroke-width="1.5"/>')
    a(f'<rect x="{x}" y="{y}" width="{FW}" height="6" rx="3" fill="{q["cor"]}"/>')
    a(f'<circle cx="{x+28}" cy="{y+36}" r="16" fill="{q["cor"]}"/>')
    a(f'<text x="{x+28}" y="{y+42}" font-size="16" font-weight="700" fill="#FFFFFF" text-anchor="middle">{q["n"]}</text>')
    a(f'<text x="{x+54}" y="{y+32}" font-size="12" fill="#718096">{escape(q["quando"])}</text>')
    a(f'<text x="{x+54}" y="{y+50}" font-size="12" font-weight="700" fill="{q["cor"]}">{escape(q["quem"])}</text>')
    # cena
    a(f'<rect x="{x+16}" y="{y+68}" width="{FW-32}" height="96" rx="8" fill="#F7F8FA"/>')
    a(icone(q["icone"], x + 80, y + 116, q["cor"]))
    for k, l in enumerate(quebra(q["titulo"], 22)):
        a(f'<text x="{x+140}" y="{y+108+k*22}" font-size="17" font-weight="700" fill="#1A202C">{escape(l)}</text>')
    yy = y + 192
    for rot, txt in [("Entra", q["entra"]), ("Sai", q["sai"]), ("Destrava", q["destrava"])]:
        a(f'<text x="{x+20}" y="{yy}" font-size="12" font-weight="700" fill="#4A5568">{rot.upper()}</text>')
        yy += 20
        for l in quebra(txt, 44):
            a(f'<text x="{x+20}" y="{yy}" font-size="14" fill="#2D3748">{escape(l)}</text>')
            yy += 19
        yy += 12
    if col < 3:
        a(f'<path d="M{x+FW+3},{y+FH/2} l12,0" stroke="#A0AEC0" stroke-width="2"/>')
        a(f'<path d="M{x+FW+11},{y+FH/2-5} l6,5 l-6,5" fill="none" stroke="#A0AEC0" stroke-width="2"/>')

a(f'<text x="40" y="{H-22}" font-size="12" fill="#A0AEC0">Esboço de 02/12/2026. Ordem sugerida: a ordem real segue a fronteira, e quadros 2 a 6 podem trocar de lugar.</text>')
a('</svg>')
open(sys.argv[1], "w", encoding="utf-8").write("\n".join(out))
