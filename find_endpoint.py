from pathlib import Path

TARGET = "Indicador"

for js in Path(".").rglob("*.js"):

    try:
        text = js.read_text(
            encoding="utf8",
            errors="ignore"
        )
    except:
        continue

    pos = text.find(TARGET)

    while pos != -1:

        print("=" * 100)
        print(js)
        print("=" * 100)

        ini = max(0, pos - 2000)
        fin = min(len(text), pos + 6000)

        print(text[ini:fin])

        pos = text.find(TARGET, pos + 1)