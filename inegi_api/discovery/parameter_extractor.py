from pathlib import Path
import re


class ParameterExtractor:
    """
    Extrae automáticamente los parámetros enviados
    a cada endpoint de la API.
    """

    ENDPOINT_PATTERN = re.compile(
        r'API\.svc\/([A-Za-z0-9_]+)',
        re.IGNORECASE
    )

    PARAM_PATTERN = re.compile(
        r'([A-Za-z_][A-Za-z0-9_]*)\s*:',
    )

    def __init__(self, folder):

        self.folder = Path(folder)

    def extract(self):

        resultados = []

        for archivo in self.folder.rglob("*.js"):

            texto = archivo.read_text(
                encoding="utf8",
                errors="ignore"
            )

            lineas = texto.splitlines()

            for i, linea in enumerate(lineas):

                endpoint = self.ENDPOINT_PATTERN.search(linea)

                if endpoint is None:
                    continue

                nombre = endpoint.group(1)

                inicio = max(0, i - 80)
                fin = min(len(lineas), i + 20)

                bloque = "\n".join(lineas[inicio:fin])

                parametros = sorted(
                    set(
                        self.PARAM_PATTERN.findall(bloque)
                    )
                )

                resultados.append(
                    {
                        "endpoint": nombre,
                        "file": archivo.name,
                        "parameters": parametros,
                    }
                )

        return resultados