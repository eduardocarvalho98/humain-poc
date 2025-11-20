🧠 HUM.AIN – Trabalho Mais Humano com IA

📽️ Demonstração em Vídeo

https://www.youtube.com/watch?v=kc3fBNFp0zs

Prova de Conceito – IA, Automação e Sustentabilidade

Integrantes

Eduardo Carvalho – RM559438

Jhonatan Salles – RM554190

📌 Visão Geral

O HUM.AIN é uma prova de conceito que integra Inteligência Artificial, automação e design tecnológico para tornar o ambiente de trabalho mais humano, inclusivo e sustentável.

A solução reúne três módulos:

Check-in emocional com NLP – análise diária de humor do colaborador.

Recrutamento ético baseado em dados – geração automática de scores para candidatos.

Sensores ambientais simulados – monitoramento de conforto do ambiente.

O objetivo é demonstrar como IA pode apoiar o bem-estar e processos mais humanos no futuro do trabalho.

🏗️ Arquitetura da Solução

A aplicação é dividida em:

Backend (Python + FastAPI)

Rotas: /checkin, /candidatos, /sensores

Scripts:

gerar_score_candidatos.py (ML simples com Pandas)

analise_sentimento.py (NLP simplificado)

simular_sensores.py (dados ambientais simulados)

CORS habilitado para comunicação com o front-end.

Frontend (React)

Tela única exibindo:

Envio de texto para análise de humor

Tabela de candidatos com score final

Card com dados dos sensores

Consome a API via fetch().

Pasta /data

candidatos_com_scores.csv

sensores.json

🚀 Tecnologias Utilizadas
Backend

Python

FastAPI

Pandas

Uvicorn

Inteligência Artificial (NLP simples)

Frontend

Node.js

React

Fetch API

npm / npx

Outros

Git e GitHub

VS Code

🧩 Como Rodar o Backend

Instale dependências:

pip install fastapi uvicorn pandas


Rode o servidor:

cd backend
python -m uvicorn main:app --reload


Endpoints disponíveis:

GET /candidatos

GET /sensores

POST /checkin

GET /docs

🖥️ Como Rodar o Frontend

Na raiz do projeto:

npx create-react-app frontend


Suba o servidor:

cd frontend
npm start


Frontend estará em:

http://localhost:3000

🎯 Objetivo do Projeto

Demonstrar como tecnologias aprendidas no curso FIAP — como IA, Machine Learning, RPA, React, FastAPI e sensores — podem ser integradas em um MVP funcional que melhora:

bem-estar emocional

cultura organizacional

eficiência

ergonomia

sustentabilidade

📚 Estrutura de Pastas
humain-poc/
│
├── backend/
│   ├── main.py
│   ├── analise_sentimento.py
│   ├── gerar_score_candidatos.py
│   ├── simular_sensores.py
│
├── data/
│   ├── candidatos_com_scores.csv
│   └── sensores.json
│
├── frontend/
│   └── src/App.js
│
└── README.md

📽️ Demonstração em Vídeo

https://www.youtube.com/watch?v=kc3fBNFp0zs