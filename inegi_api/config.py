"""
Configuración global de la librería.
"""

BASE_URL = "https://www.inegi.org.mx/app/api/indicadores/interna_v1_3"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/138.0 Safari/537.36"
    ),
    "Accept": "application/json",
}

TIMEOUT = 30