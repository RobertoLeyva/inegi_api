import requests

from pathlib import Path

from bs4 import BeautifulSoup

from urllib.parse import urljoin, urlparse

from .constants import BASE_URL, HEADERS

from urllib.parse import urlparse

class Crawler:

    def descargar_html(self):

        r = requests.get(
            BASE_URL,
            headers=HEADERS,
            timeout=30
        )

        r.raise_for_status()

        html = r.text

        Path("cache/html/index.html").write_text(
            html,
            encoding="utf8"
        )

        return html

    def obtener_scripts(self, html):

        soup = BeautifulSoup(html, "lxml")

        scripts = []

        for s in soup.find_all("script", src=True):

            scripts.append(
                urljoin(BASE_URL, s["src"])
            )

        return sorted(set(scripts))

    def descargar_scripts(self, scripts):

        Path("cache/js").mkdir(
            parents=True,
            exist_ok=True
        )

        descargados = []

        for url in scripts:

            try:

                r = requests.get(
                    url,
                    headers=HEADERS,
                    timeout=30
                )

               

                ruta = urlparse(url)

                nombre = Path(ruta.path).name

                archivo = Path("cache/js") / nombre

                archivo.write_text(
                    r.text,
                    encoding="utf8"
                )

                descargados.append(archivo)

                print("OK", nombre)

            except Exception as e:

                print("ERROR", url)

                print(e)

        return descargados