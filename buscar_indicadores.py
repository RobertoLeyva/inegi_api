from inegi_api import Client

client = Client()

# Tema Empleo y Ocupación
TEMA = 379

print("=" * 100)
print("Descargando indicadores del tema...")
print("=" * 100)

ids = client.recursive_indicators(TEMA)

print(f"Total indicadores: {len(ids)}")
print()

PALABRAS = [
    "informal",
    "subocup",
    "TIL",
    "TSO",
    "TOSI",
]

for i, indicador in enumerate(ids, 1):

    try:

        datos = client.raw(
            f"API.svc/MetaIndicador/{indicador}/es/json/{client.token}"
        )

    except Exception:
        continue

    titulo = datos.get("label", "")

    texto = titulo.lower()

    if any(p.lower() in texto for p in PALABRAS):

        print("=" * 100)
        print(f"{i}/{len(ids)}")
        print("ID:", indicador)
        print("Título:", titulo)

        if "source" in datos:
            print("Fuente:", datos["source"])

        print()