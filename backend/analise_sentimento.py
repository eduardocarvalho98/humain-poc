import unicodedata

PALAVRAS_POSITIVAS = [
    "feliz", "bem", "animado", "animada", "motivado", "motivada",
    "tranquilo", "tranquila", "ótimo", "otimo", "bom", "maravilhoso"
]

PALAVRAS_NEGATIVAS = [
    "cansado", "cansada", "triste", "sobrecarregado", "sobrecarregada",
    "estressado", "estressada", "péssimo", "pessimo", "ruim", "exausto", "exausta"
]

def normalizar_texto(texto: str) -> str:
    """Tira acento e deixa minúsculo pra facilitar a comparação."""
    texto = texto.lower()
    texto = ''.join(
        c for c in unicodedata.normalize('NFD', texto)
        if unicodedata.category(c) != 'Mn'
    )
    return texto

def classificar_sentimento(texto: str) -> str:
    """
    Retorna 'positivo', 'negativo' ou 'neutro'
    baseado em palavras-chave simples.
    """
    if not texto or not texto.strip():
        return "neutro"

    t = normalizar_texto(texto)

    for palavra in PALAVRAS_NEGATIVAS:
        if palavra in t:
            return "negativo"

    for palavra in PALAVRAS_POSITIVAS:
        if palavra in t:
            return "positivo"

    return "neutro"


if __name__ == "__main__":
    exemplos = [
        "Hoje estou muito cansado, cheio de problema",
        "Estou bem tranquilo, dia foi ótimo",
        "Foi um dia normal de trabalho"
    ]

    for e in exemplos:
        print(f"Texto: {e}")
        print("Sentimento:", classificar_sentimento(e))
        print("-" * 40)
