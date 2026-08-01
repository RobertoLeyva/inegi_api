import requests

urls = [

    "https://www.inegi.org.mx/app/api/indicadores",

    "https://www.inegi.org.mx/app/api/indicadores/metadata",

    "https://www.inegi.org.mx/app/api/indicadores/catalogo",

]

for url in urls:

    try:

        r = requests.get(url, timeout=10)

        print(url)

        print(r.status_code)

        print(r.headers.get("content-type"))

        print()

    except Exception as e:

        print(e)