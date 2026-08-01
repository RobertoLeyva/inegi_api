import json
import requests
from pathlib import Path

BASE = "https://www.inegi.org.mx/app/api/indicadores/interna_v1_3/API.svc"

TOKEN = "96fbd1bf-21e6-28e3-6e64-2b15999d2c89"

ENDPOINTS = [

    f"Indicador/6200093954/6/json/{TOKEN}",

    f"indicador/6200093954/6/json/{TOKEN}",

    f"MetadatoIndicador/6200093954/6/json/{TOKEN}",

    f"Periodo/6200093954/6/json/{TOKEN}",

    f"PeriodoA/null/null/null/es/0/0/6200093954/null/null/null/6/json/{TOKEN}",

    f"ValoresDesgloseIndicadorPeriodo/6200093954/6/json/{TOKEN}",

    f"IndicadorPrecision/6200093954/6/json/{TOKEN}",
]

Path("output").mkdir(exist_ok=True)

for endpoint in ENDPOINTS:

    url = f"{BASE}/{endpoint}"

    print("=" * 80)
    print(url)

    try:

        r = requests.get(url, timeout=30)

        print("Status:", r.status_code)

        archivo = (
            endpoint
            .replace("/", "_")
            .replace("?", "_")
            + ".txt"
        )

        with open(
            Path("output") / archivo,
            "w",
            encoding="utf8"
        ) as f:

            f.write(r.text)

        print("Guardado.")

    except Exception as e:

        print(e)