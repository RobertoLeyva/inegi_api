import json
from pathlib import Path


for archivo in Path("capturas_json").glob("*.json"):

    try:

        with open(
            archivo,
            encoding="utf8",
        ) as f:

            data = json.load(f)

        texto = json.dumps(data)

        if (
            "6200093709" in texto
            or "CIFRAS_ESTATUS" in texto
            or "VALOR" in texto
            or "valor" in texto
            or "OBSERV" in texto
        ):

            print("=" * 80)
            print(archivo.name)

    except Exception:
        pass