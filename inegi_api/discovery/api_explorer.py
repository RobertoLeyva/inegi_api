from pathlib import Path

from .javascript_extractor import JavaScriptExtractor
from .ajax_analyzer import AjaxAnalyzer
from .parameter_extractor import ParameterExtractor

from ..models.api import API
from ..models.endpoint import Endpoint


class APIExplorer:

    def __init__(self, folder):

        self.folder = Path(folder)

    def build(self):

        extractor = JavaScriptExtractor(self.folder)
        ajax = AjaxAnalyzer(self.folder)
        params = ParameterExtractor(self.folder)

        api = API()

        #
        # -----------------------------
        # Primera pasada
        # Crear todos los endpoints
        # -----------------------------
        #
        for name in extractor.unique_endpoints():

            api.add(Endpoint(name=name))

        #
        # -----------------------------
        # Segunda pasada
        # Métodos HTTP y archivos
        # -----------------------------
        #
        for item in ajax.analyze():

            endpoint = api.get(item.endpoint)

            if endpoint is None:
                endpoint = Endpoint(name=item.endpoint)
                api.add(endpoint)

            endpoint.add_method(item.method)
            endpoint.add_file(item.file)
            endpoint.add_example(item.url)

        #
        # -----------------------------
        # Tercera pasada
        # Parámetros
        # -----------------------------
        #
        for item in params.extract():

            endpoint = api.get(item.endpoint)

            if endpoint is None:
                continue

            endpoint.add_parameter(item)

        return api

    def summary(self):

        api = self.build()

        print("=" * 60)
        print("INEGI API")
        print("=" * 60)

        print()

        print(f"Endpoints: {len(api)}")

        total_methods = sum(len(ep.methods) for ep in api)

        total_parameters = sum(
            ep.parameter_count
            for ep in api
        )

        total_calls = sum(
            ep.calls
            for ep in api
        )

        print(f"Métodos     : {total_methods}")
        print(f"Parámetros  : {total_parameters}")
        print(f"Llamadas    : {total_calls}")

        print()

        for endpoint in sorted(api, key=lambda e: e.name):

            methods = ", ".join(sorted(endpoint.methods))

            print(
                f"{endpoint.name:35}"
                f"{methods:12}"
                f"params={endpoint.parameter_count:3}"
                f"calls={endpoint.calls:3}"
            )

        return api