import jsbeautifier
from pathlib import Path

entrada = Path("cache/js/exploradorv2.min.js")
salida = Path("cache/js/exploradorv2.pretty.js")

texto = entrada.read_text(
    encoding="utf8",
    errors="ignore"
)

bonito = jsbeautifier.beautify(texto)

salida.write_text(
    bonito,
    encoding="utf8"
)

print("Archivo generado:", salida)