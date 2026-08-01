from pathlib import Path
import re


class JavascriptExtractor:
    """
    Extrae automáticamente endpoints de la API INEGI
    desde cualquier archivo JavaScript.
    """

    # API.svc/NodosTemas
    # API.svc/PeriodoA
    # API.svc/IndicadorPrecision
    # API.svc/ValorIndicador
    ENDPOINT_REGEX = re.compile(
        r'API\.svc\/([A-Za-z0-9_]+)',
        re.IGNORECASE
    )

    def __init__(self, folder):

        self.folder = Path(folder)

    def js_files(self):

        return sorted(self.folder.rglob("*.js"))

    def extract(self):

        encontrados = {}

        for archivo in self.js_files():

            try:
                texto = archivo.read_text(
                    encoding="utf-8",
                    errors="ignore"
                )

            except Exception:

                continue

            coincidencias = self.ENDPOINT_REGEX.findall(texto)

            if coincidencias:

                encontrados[str(archivo)] = sorted(
                    set(coincidencias)
                )

        return encontrados

    def unique_endpoints(self):

        endpoints = set()

        for lista in self.extract().values():

            endpoints.update(lista)

        return sorted(endpoints)

    def save(self, output):

        output = Path(output)

        endpoints = self.unique_endpoints()

        output.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        output.write_text(
            "\n".join(endpoints),
            encoding="utf8"
        )

        print(f"{len(endpoints)} endpoints encontrados")

        print(output)