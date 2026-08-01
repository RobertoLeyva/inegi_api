from pathlib import Path
import re


class AjaxAnalyzer:

    AJAX_PATTERN = re.compile(
        r"\$\.ajax\s*\(",
        re.IGNORECASE
    )

    GETJSON_PATTERN = re.compile(
        r"\$\.getJSON\s*\(",
        re.IGNORECASE
    )

    ENDPOINT_PATTERN = re.compile(
        r"API\.svc\/([A-Za-z0-9_]+)",
        re.IGNORECASE
    )

    METHOD_PATTERN = re.compile(
        r'method\s*:\s*"([A-Z]+)"',
        re.IGNORECASE
    )

    def __init__(self, folder):

        self.folder = Path(folder)

    def analyze(self):

        resultados = []

        for archivo in self.folder.rglob("*.js"):

            texto = archivo.read_text(
                encoding="utf8",
                errors="ignore"
            )

            lineas = texto.splitlines()

            for numero, linea in enumerate(lineas, start=1):

                endpoint = self.ENDPOINT_PATTERN.search(linea)

                if endpoint is None:
                    continue

                metodo = "GET"

                ventana = "\n".join(
                    lineas[
                        max(0, numero - 15):
                        min(len(lineas), numero + 15)
                    ]
                )

                m = self.METHOD_PATTERN.search(ventana)

                if m:
                    metodo = m.group(1)

                if self.AJAX_PATTERN.search(ventana):
                    tipo = "ajax"

                elif self.GETJSON_PATTERN.search(ventana):
                    tipo = "getJSON"

                else:
                    tipo = "desconocido"

                resultados.append(
                    {
                        "endpoint": endpoint.group(1),
                        "method": metodo,
                        "type": tipo,
                        "file": archivo.name,
                        "line": numero,
                    }
                )

        return resultados