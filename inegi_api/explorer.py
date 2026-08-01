from pathlib import Path

from .crawler import Crawler

from .parser.parser import Parser


class Explorer:

    def run(self):

        crawler = Crawler()

        html = crawler.descargar_html()

        scripts = crawler.obtener_scripts(html)

        print(f"\nScripts encontrados: {len(scripts)}")

        archivos = crawler.descargar_scripts(
            scripts
        )

        parser = Parser()

        resultados = parser.analizar()

        salida = Path(
            "output/exploracion.txt"
        )

        with salida.open(
            "w",
            encoding="utf8"
        ) as f:

            for archivo, patron, texto in resultados:

                f.write("="*80+"\n")

                f.write(archivo+"\n")

                f.write(patron+"\n\n")

                f.write(texto+"\n\n")

        print()

        print(
            "Resultados guardados en:",
            salida
        )