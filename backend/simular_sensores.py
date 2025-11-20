import os
import json
import random
from datetime import datetime

# Garante que a pasta data existe na raiz do projeto
os.makedirs(os.path.join("..", "..", "data"), exist_ok=True)

def gerar_leitura_sensores():
    """
    Gera uma leitura simples de ambiente:
    - temperatura (20–30 ºC)
    - ruido em dB (40–80)
    - ocupacao (0–20 pessoas)
    """
    leitura = {
        "timestamp": datetime.now().isoformat(timespec="seconds"),
        "temperatura_c": round(random.uniform(20.0, 30.0), 1),
        "ruido_db": random.randint(40, 80),
        "ocupacao_pessoas": random.randint(0, 20)
    }
    return leitura

def salvar_leitura(leitura, caminho_relativo="../../data/sensores.json"):
    caminho = os.path.join(os.path.dirname(__file__), caminho_relativo)
    with open(caminho, "w", encoding="utf-8") as f:
        json.dump(leitura, f, ensure_ascii=False, indent=2)
    print("Leitura salva em:", caminho)
    print(leitura)

if __name__ == "__main__":
    leitura = gerar_leitura_sensores()
    salvar_leitura(leitura)
