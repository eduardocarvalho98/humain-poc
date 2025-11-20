import os
import random
import pandas as pd

# Garante que a pasta data existe
os.makedirs("data", exist_ok=True)

# Lista de candidatos (pode editar depois)
candidatos = [
    {"nome": "Ana Silva"},
    {"nome": "Bruno Souza"},
    {"nome": "Carlos Lima"},
    {"nome": "Daniela Costa"},
    {"nome": "Eduardo Santos"},
    {"nome": "Fernanda Alves"},
]

def gerar_nota():
    # Nota de 0 a 10
    return random.randint(5, 10)

linhas = []
for c in candidatos:
    tecnica = gerar_nota()
    soft_skill = gerar_nota()
    experiencia = gerar_nota()
    score_final = round((tecnica + soft_skill + experiencia) / 3, 2)

    linhas.append({
        "nome": c["nome"],
        "nota_tecnica": tecnica,
        "nota_soft_skill": soft_skill,
        "nota_experiencia": experiencia,
        "score_final": score_final
    })

df = pd.DataFrame(linhas)

# Salva CSV para usar no backend / dashboard
caminho_csv = "data/candidatos_com_scores.csv"
df.to_csv(caminho_csv, index=False, encoding="utf-8-sig")

print("Arquivo gerado:", caminho_csv)
print(df)
