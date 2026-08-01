from playwright.sync_api import sync_playwright

def respuesta(response):
    print(response.status, response.url)

with sync_playwright() as p:

    browser = p.chromium.launch(headless=False)

    page = browser.new_page()

    page.on("response", respuesta)

    page.goto("https://www.inegi.org.mx/app/indicadores/")

    input("Presiona ENTER para cerrar...")

    browser.close()