from pathlib import Path
import re

ROOT = Path(".")

AJAX_RE = re.compile(r"\$\.ajax\s*\(", re.IGNORECASE)
JSON_RE = re.compile(r"JSON\.stringify\s*\(\s*([A-Za-z0-9_]+)\s*\)")
VAR_RE = re.compile(
    r"(?:var|let|const)\s+([A-Za-z0-9_]+)\s*=\s*\{",
    re.IGNORECASE,
)

FIELD_RE = re.compile(
    r"^\s*([A-Za-z_][A-Za-z0-9_]*)\s*:",
    re.MULTILINE,
)

ENDPOINT_RE = re.compile(
    r"API\.svc/([A-Za-z0-9_]+)",
    re.IGNORECASE,
)


def extract_object(text, start):

    depth = 0
    i = start

    while i < len(text):

        if text[i] == "{":
            depth += 1

        elif text[i] == "}":

            depth -= 1

            if depth == 0:
                return text[start : i + 1]

        i += 1

    return None


for js in ROOT.rglob("*.js"):

    text = js.read_text(
        encoding="utf8",
        errors="ignore",
    )

    print("=" * 80)
    print(js)

    for m in AJAX_RE.finditer(text):

        block = text[m.start() : m.start() + 4000]

        endpoint = ENDPOINT_RE.search(block)

        if endpoint:
            print("\nENDPOINT:", endpoint.group(1))
        else:
            print("\nENDPOINT: ???")

        body = JSON_RE.search(block)

        if not body:
            continue

        variable = body.group(1)

        print("BODY VARIABLE:", variable)

        search = re.search(
            rf"(?:var|let|const)\s+{re.escape(variable)}\s*=\s*\{{",
            text,
            re.IGNORECASE,
        )

        if not search:
            print("No encontrada.")
            continue

        brace = text.find("{", search.start())

        obj = extract_object(text, brace)

        if obj is None:
            continue

        print("\nPARAMETROS:")

        campos = FIELD_RE.findall(obj)

        for c in campos:
            print("   ", c)

        print("\nOBJETO COMPLETO:\n")
        print(obj[:1500])
        print()