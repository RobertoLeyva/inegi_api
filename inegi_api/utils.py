from pathlib import Path

def crear_directorios():

    for carpeta in (
        "cache",
        "cache/js",
        "cache/html",
        "output",
        "logs"
    ):
        Path(carpeta).mkdir(parents=True, exist_ok=True)