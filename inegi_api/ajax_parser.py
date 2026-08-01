from pathlib import Path


class AjaxParser:

    def analizar_archivo(self, archivo):

        texto = Path(archivo).read_text(
            encoding="utf8",
            errors="ignore"
        )

        bloques = []

        pos = 0

        while True:

            inicio = texto.find("$.ajax(", pos)

            if inicio == -1:
                break

            llave = texto.find("{", inicio)

            if llave == -1:
                break

            contador = 1
            i = llave + 1

            while i < len(texto) and contador > 0:

                c = texto[i]

                if c == "{":
                    contador += 1

                elif c == "}":
                    contador -= 1

                i += 1

            bloque = texto[llave:i]

            bloques.append(self.extraer_campos(bloque))

            pos = i

        return bloques

    def extraer(self, nombre, bloque):

        inicio = bloque.find(nombre + ":")

        if inicio == -1:
            return None

        inicio += len(nombre) + 1

        fin = bloque.find(",", inicio)

        if fin == -1:
            fin = len(bloque)

        return bloque[inicio:fin].strip()

    def extraer_data(self, bloque):

        inicio = bloque.find("data:")

        if inicio == -1:
            return None

        inicio += 5

        contador = 0
        i = inicio

        while i < len(bloque):

            c = bloque[i]

            if c in "{([":
                contador += 1

            elif c in "})]":
                contador -= 1

            elif c == "," and contador == 0:
                break

            i += 1

        return bloque[inicio:i].strip()

    def extraer_campos(self, bloque):

        return {
            "method": self.extraer("method", bloque),
            "url": self.extraer("url", bloque),
            "contentType": self.extraer("contentType", bloque),
            "data": self.extraer_data(bloque)
        }