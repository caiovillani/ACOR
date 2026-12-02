"""Gera o esboço do mapa do wayfinder como SVG (mapa.svg)."""
import json
import subprocess
import sys
from html import escape

import os
S = os.path.dirname(os.path.abspath(__file__))
T = {t["n"]: t for t in json.loads(subprocess.check_output([sys.executable, f"{S}/tickets.py", "json"]))}

COR = {  # preenchimento, borda, texto do rótulo
    "grilling": ("#E8F0FE", "#2F5FD0", "Conversa"),
    "task": ("#FFF4DC", "#B7791F", "Tarefa"),
    "research": ("#E6F6EC", "#2F855A", "Pesquisa"),
    "prototype": ("#F1E9FB", "#6B46C1", "Protótipo"),
}
CURTO = {
    1: "Confirmar destino e marco",
    2: "Perguntas da fundação",
    3: "Nomes M5/M6, condutor M10",
    4: "Como os motores rodam",
    5: "Unir histórico do ACOR",
    6: "Moldes dos Anexos e normas",
    7: "Consulta à Gerência (preço)",
    8: "Dispensa e inexigib.",
    9: "Como o M5 lê o PCA",
    10: "Legado de preços (M6)",
    11: "Escopo do piloto A",
    12: "Escopo e rito do piloto B",
    13: "Protótipo da peça (DFD)",
    14: "Primeiro corte e ordem",
}
W, H = 1760, 1170
BW, BH = 290, 54
POS = {
    1: (70, 166), 2: (70, 230), 3: (70, 294), 4: (70, 358), 11: (70, 422),
    5: (70, 516), 7: (70, 580),
    8: (70, 674), 9: (70, 738), 10: (70, 802),
    6: (470, 516), 12: (470, 674),
    13: (850, 595),
    14: (1230, 470),
}
BUS = 1190
RESOLVIDOS = {8, 9, 10}
LIVRES = [n for n in sorted(T) if n not in RESOLVIDOS and all(b in RESOLVIDOS for b in T[n]["bloq"])]
JUNTA = 810
out = []
a = out.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" '
  'font-family="DejaVu Sans, Arial, sans-serif">')
a('<defs><marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
  '<path d="M0,0 L10,5 L0,10 z" fill="#5A6170"/></marker>'
  '<marker id="setaF" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
  '<path d="M0,0 L10,5 L0,10 z" fill="#1A202C"/></marker></defs>')
a(f'<rect width="{W}" height="{H}" fill="#FBFAF7"/>')
a('<text x="40" y="52" font-size="26" font-weight="700" fill="#1A202C">Mapa dos 12 motores: da fronteira ao primeiro corte</text>')
a(f'<text x="40" y="82" font-size="15" fill="#4A5568">14 decisões. A seta vai do ticket que bloqueia para o bloqueado. Borda grossa: livre agora ({len(LIVRES)}, contando o 12). Esmaecidos: resolvidos em 02/12/2026.</text>')

# Faixas da fronteira
a('<rect x="40" y="108" width="350" height="766" rx="14" fill="none" stroke="#1A202C" stroke-width="2" stroke-dasharray="2 0"/>')
a('<text x="56" y="132" font-size="14" font-weight="700" fill="#1A202C">SEM BLOQUEIO: 7 abertos, 3 resolvidos</text>')
for y, txt in [(144, "Com o Caio, em conversa"), (506, "Tarefas do Caio"), (676, "Agente sozinho, na nuvem")]:
    pass
faixas = [(156, "com o Caio, em conversa"), (508, "tarefas do Caio"), (666, "agente sozinho, na nuvem")]
for y, txt in faixas:
    a(f'<text x="72" y="{y}" font-size="12" fill="#718096" font-style="italic">{escape(txt)}</text>')

for x, lab in [(470, "Depois de um passo"), (850, "Depois de dois"), (1230, "Fecha o mapa")]:
    a(f'<text x="{x}" y="132" font-size="14" font-weight="700" fill="#4A5568">{lab}</text>')


def centro_dir(n):
    x, y = POS[n]
    return x + BW, y + BH / 2


def centro_esq(n):
    x, y = POS[n]
    return x, y + BH / 2


# Arestas
y14 = POS[14][1] + BH / 2
ys_bus = []
for n, t in T.items():
    for b in t["bloq"]:
        x1, y1 = centro_dir(b)
        x2, y2 = centro_esq(n)
        if n == 14 and b != 13:
            a(f'<path d="M{x1},{y1} L{BUS},{y1}" fill="none" stroke="#A0AEC0" stroke-width="1.6"/>')
            a(f'<circle cx="{BUS}" cy="{y1}" r="3.5" fill="#A0AEC0"/>')
            ys_bus.append(y1)
        elif n == 13:
            a(f'<path d="M{x1},{y1} L{JUNTA},{y1} L{JUNTA},{y2} L{x2 - 2},{y2}" fill="none" stroke="#1A202C" '
              f'stroke-width="2" stroke-linejoin="round" marker-end="url(#setaF)"/>')
        elif n == 14 and b == 13:
            a(f'<path d="M{x1},{y1} L{BUS + 14},{y1} L{BUS + 14},{y2 + 12} L{x2 - 2},{y2 + 12}" fill="none" stroke="#1A202C" '
              f'stroke-width="2.2" stroke-linejoin="round" marker-end="url(#setaF)"/>')
        else:
            a(f'<path d="M{x1},{y1} L{x2 - 2},{y2}" fill="none" stroke="#5A6170" stroke-width="2" marker-end="url(#seta)"/>')
a(f'<path d="M{BUS},{min(ys_bus)} L{BUS},{max(ys_bus)}" stroke="#A0AEC0" stroke-width="2.4"/>')
a(f'<path d="M{BUS},{y14 - 8} L{POS[14][0] - 2},{y14 - 8}" fill="none" stroke="#5A6170" stroke-width="2.2" marker-end="url(#seta)"/>')
a(f'<text x="{BUS - 8}" y="{min(ys_bus) - 10}" font-size="11" fill="#718096" text-anchor="end">7 entradas no 14, mais a do 13</text>')

# Caixas
for n, (x, y) in POS.items():
    t = T[n]
    fill, borda, rot = COR[t["tipo"]]
    fronteira = n in LIVRES
    feito = n in RESOLVIDOS
    a(f'<g opacity="{0.55 if feito else 1}">')
    a(f'<rect x="{x}" y="{y}" width="{BW}" height="{BH}" rx="9" fill="{fill}" stroke="{borda}" '
      f'stroke-width="{2.4 if fronteira else 1.4}"/>')
    a(f'<text x="{x + 12}" y="{y + 22}" font-size="15" font-weight="700" fill="#1A202C">{n:02d}  {escape(CURTO[n])}</text>')
    onde = {"laptop": "no laptop", "fora": "fora do sistema", "nuvem": "na nuvem", "qualquer": ""}[t["lugar"]]
    sub = f'{rot} · {t["quem"]}' + (f" · {onde}" if onde else "") + (" · RESOLVIDO" if feito else "")
    a(f'<text x="{x + 12}" y="{y + 42}" font-size="12" fill="{borda}">{escape(sub)}</text>')
    a('</g>')
    if feito:
        a(f'<circle cx="{x + BW - 16}" cy="{y + 16}" r="10" fill="#2F855A"/>'
          f'<path d="M{x + BW - 21},{y + 16} l4,4 l7,-8" stroke="#FFF" stroke-width="2.4" fill="none"/>')

# Destino
dx, dy, dw, dh = 1590, 430, 150, 134
a(f'<rect x="{dx}" y="{dy}" width="{dw}" height="{dh}" rx="14" fill="#1A202C"/>')
for i, l in enumerate(["DESTINO", "Pedido de", "especificação do", "primeiro corte", "(M2 a M9, pilotos A e B)"]):
    a(f'<text x="{dx + dw / 2}" y="{dy + 30 + i * 22}" font-size="{13 if i == 0 else (12 if i == 4 else 15)}" '
      f'font-weight="{700 if i < 4 else 400}" fill="{"#F6E05E" if i == 0 else "#FFFFFF"}" text-anchor="middle">{escape(l)}</text>')
x1, y1 = centro_dir(14)
a(f'<path d="M{x1},{y1} L{dx - 4},{dy + dh / 2}" stroke="#1A202C" stroke-width="2.6" fill="none" marker-end="url(#setaF)"/>')
a(f'<text x="{(x1 + dx) / 2}" y="{y1 + 24}" font-size="12" fill="#1A202C" text-anchor="middle">/to-spec</text>')

# Legenda
lx, ly = 1230, 170
a(f'<text x="{lx}" y="{ly}" font-size="14" font-weight="700" fill="#1A202C">Legenda</text>')
for i, (k, (fill, borda, rot)) in enumerate(COR.items()):
    yy = ly + 18 + i * 30
    a(f'<rect x="{lx}" y="{yy}" width="30" height="20" rx="5" fill="{fill}" stroke="{borda}" stroke-width="1.6"/>')
    expl = {"grilling": "decisão em conversa com o Caio",
            "task": "trabalho manual que destrava decisão",
            "research": "fato buscado em fonte primária",
            "prototype": "objeto rápido para reagir"}[k]
    a(f'<text x="{lx + 40}" y="{yy + 15}" font-size="13" fill="#2D3748"><tspan font-weight="700">{rot}</tspan>: {escape(expl)}</text>')
a(f'<text x="{lx}" y="{ly + 150}" font-size="12" fill="#4A5568">Borda grossa: ticket livre agora.</text>')
a(f'<text x="{lx}" y="{ly + 168}" font-size="12" fill="#4A5568">HITL: com o Caio. AFK: agente sozinho.</text>')

# Névoa
fy = 922
a(f'<text x="40" y="{fy - 12}" font-size="15" font-weight="700" fill="#4A5568">NÉVOA: no escopo, mas ainda sem pergunta nítida</text>')
nevoa = ["M8 gravidade e bloqueio", "M9 pacote da pasta de rede", "M10 Ibtech e AMM Licita",
         "M11 atos da fase externa", "M12 atos e credenciados", "M1 vigilância normativa",
         "Condutores por fase", "M5 entre exercícios"]
for i, txt in enumerate(nevoa):
    col, lin = i % 4, i // 4
    x, y = 40 + col * 425, fy + lin * 62
    a(f'<rect x="{x}" y="{y}" width="405" height="48" rx="24" fill="#EDF2F7" stroke="#A0AEC0" '
      f'stroke-width="1.5" stroke-dasharray="6 5"/>')
    a(f'<text x="{x + 202}" y="{y + 30}" font-size="14" fill="#4A5568" text-anchor="middle">{escape(txt)}</text>')

# Fora do escopo
oy = 1072
a(f'<line x1="40" y1="{oy}" x2="{W - 40}" y2="{oy}" stroke="#CBD5E0" stroke-width="1"/>')
a(f'<text x="40" y="{oy + 30}" font-size="13" fill="#718096"><tspan font-weight="700">Fora do escopo:</tspan> '
  'evoluir o legado congelado · substituir papel, pasta de rede, Ibtech e AMM Licita · passos internos da Gerência · '
  'parecer jurídico · construir motores</text>')
a(f'<text x="40" y="{oy + 56}" font-size="12" fill="#A0AEC0">Esboço de 02/12/2026. Fonte: .scratch/motores-nllc/ no repositório ACOR.</text>')
a('</svg>')
open(sys.argv[1], "w", encoding="utf-8").write("\n".join(out))
