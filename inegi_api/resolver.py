import re
from pathlib import Path


class VariableResolver:

    def __init__(self, archivo):

        self.archivo = Path(archivo)

        self.texto = self.archivo.read_text(
            encoding="utf8",
            errors="ignore"
        )

    def buscar(self, variable):

        patrones = [

            rf"var\s+{re.escape(variable)}\s*=",

            rf"let\s+{re.escape(variable)}\s*=",

            rf"const\s+{re.escape(variable)}\s*=",

            rf"{re.escape(variable)}\s*=",
        ]

        resultados = []

        for patron in patrones:

            for m in re.finditer(patron, self.texto):

                inicio = max(0, m.start() - 250)

                fin = min(len(self.texto), m.end() + 800)

                resultados.append(
                    self.texto[inicio:fin]
                )

        return resultados