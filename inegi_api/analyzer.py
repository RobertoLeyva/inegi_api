import re
from pathlib import Path


class Analyzer:

    VARIABLES = [
        "servicio",
        "service",
        "api",
        "endpoint",
        "baseurl",
        "base_url",
        "token",
        "tk"
    ]

    def analizar_archivo(self, archivo):

        texto = Path(archivo).read_text(
            encoding="utf8",
            errors="ignore"
        )

        resultados = []

        for variable in self.VARIABLES:

            patrones = [

                rf"{variable}\s*[:=]\s*['\"].*?['\"]",

                rf"this\.{variable}\s*=\s*.*?;",

                rf"var\s+{variable}\s*=.*?;",

                rf"let\s+{variable}\s*=.*?;",

                rf"const\s+{variable}\s*=.*?;",

                rf"\.{variable}\s*=.*?;"
            ]

            for patron in patrones:

                for m in re.finditer(
                        patron,
                        texto,
                        flags=re.I | re.S):

                    inicio = max(0, m.start()-120)

                    fin = min(len(texto), m.end()+120)

                    resultados.append(
                        texto[inicio:fin]
                    )

        return resultados

    def analizar_carpeta(self, carpeta="cache/js"):

        carpeta = Path(carpeta)

        salida = []

        for archivo in carpeta.glob("*.js"):

            r = self.analizar_archivo(archivo)

            if r:

                salida.append(
                    (
                        archivo.name,
                        r
                    )
                )

        return salida