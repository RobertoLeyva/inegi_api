import re

from inegi_api.discovery.javascript_extractor import JavaScriptExtractor


class DependencyResolver:

    def __init__(self, archivo):

        self.extractor = JavaScriptExtractor(archivo)

    def resolve(self, variable, nivel=0):

        if nivel > 10:
            return None

        valor = self.extractor.extraer_variable(variable)

        if valor is None:
            return None

        valor = valor.strip()

        resultado = {
            "variable": variable,
            "valor": valor
        }

        #
        # JSON.stringify(...)
        #

        m = re.match(r"JSON\.stringify\((.*?)\)", valor)

        if m:

            hijo = m.group(1).strip()

            resultado["json"] = self.resolve(
                hijo,
                nivel + 1
            )

        return resultado