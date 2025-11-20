from fastapi import FastAPI
from pydantic import BaseModel
from pathlib import Path
import pandas as pd
import json
from fastapi.middleware.cors import CORSMiddleware


# import relativo (olhando para o mesmo pacote "backend")
from analise_sentimento import classificar_sentimento

app = FastAPI(
    title="HUM.AIN API",
    description="API simples para candidatos, check-in de humor e sensores.",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # libera tudo (POC)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# BASE_DIR = pasta raiz do projeto (HUMAIN-POC)
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"


class CheckinRequest(BaseModel):
    texto: str


@app.get("/")
def raiz():
    return {"mensagem": "API HUM.AIN rodando"}


@app.get("/candidatos")
def listar_candidatos():
    """
    Lê o CSV gerado em data/candidatos_com_scores.csv
    e devolve como lista de dicionários (JSON).
    """
    arquivo = DATA_DIR / "candidatos_com_scores.csv"
    df = pd.read_csv(arquivo)
    return df.to_dict(orient="records")


@app.post("/checkin")
def fazer_checkin(payload: CheckinRequest):
    """
    Recebe um texto livre e devolve o sentimento classificado
    usando a regra simples do analise_sentimento.py.
    """
    sentimento = classificar_sentimento(payload.texto)
    return {
        "texto": payload.texto,
        "sentimento": sentimento
    }


@app.get("/sensores")
def ler_sensores():
    """
    Lê o JSON gerado em data/sensores.json
    e devolve para o front.
    """
    arquivo = DATA_DIR / "sensores.json"
    with open(arquivo, "r", encoding="utf-8") as f:
        dados = json.load(f)
    return dados
