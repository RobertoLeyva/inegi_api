from pathlib import Path

from .javascript_extractor import JavascriptExtractor
from .ajax_analyzer import AjaxAnalyzer
from .parameter_extractor import ParameterExtractor

from ..models.endpoint import Endpoint


class APIExplorer:

    def __init__(self, folder):

        self.folder = Path(folder)

    def build(self):

        extractor = JavascriptExtractor(self.folder)

        ajax = AjaxAnalyzer(self.folder)

        params = ParameterExtractor(self.folder)

        endpoints = {}

        #
        # Primera pasada
        #
        for nombre in extractor.unique_endpoints():

            endpoints[nombre] = Endpoint(nombre)

        #
        # Segunda pasada
        #
        for item in ajax.analyze():

            ep = endpoints.setdefault(
                item["endpoint"],
                Endpoint(item["endpoint"])
            )

            ep.add(
                method=item["method"],
                file=item["file"],
                call_type=item["type"],
            )

        #
        # Tercera pasada
        #
        for item in params.extract():

            ep = endpoints.setdefault(
                item["endpoint"],
                Endpoint(item["endpoint"])
            )

            ep.add(
                file=item["file"],
                parameters=item["parameters"],
            )

        return dict(sorted(endpoints.items()))