from pathlib import Path
import pandas as pd

# ==========================================================
# CONFIGURACIÓN
# ==========================================================

CARPETA = Path(r"C:\Users\gwolf\Downloads\subocupación e informalidad")

# ==========================================================
# LECTURA DE EXCEL
# ==========================================================

def leer_excel(archivo):

    if archivo.suffix.lower() == ".xls":
        return pd.read_excel(
            archivo,
            header=None,
            engine="xlrd"
        )

    elif archivo.suffix.lower() == ".xlsx":
        return pd.read_excel(
            archivo,
            header=None,
            engine="openpyxl"
        )

    else:
        raise ValueError("Formato no soportado")


# ==========================================================
# EXTRAER INDICADORES
# ==========================================================

def buscar_indicadores(df):

    subocupacion = None
    til1 = None

    for _, fila in df.iterrows():

        texto = " ".join(
            fila.fillna("")
                .astype(str)
                .str.lower()
                .tolist()
        )

        if "tasa de subocupación" in texto:

            try:
                subocupacion = float(fila.iloc[4])
            except:
                pass

        if "tasa de informalidad laboral 1" in texto:

            try:
                til1 = float(fila.iloc[4])
            except:
                pass

    return subocupacion, til1


# ==========================================================
# ARCHIVOS
# ==========================================================

archivos = sorted(
    CARPETA.rglob("*Entidad_Sinaloa.*")
)

print(f"\nArchivos encontrados: {len(archivos)}\n")

# ==========================================================
# PROCESAMIENTO
# ==========================================================

for archivo in archivos:

    print("=" * 70)
    print(archivo.name)

    try:

        df = leer_excel(archivo)

        sub, til = buscar_indicadores(df)

        print(f"Subocupación : {sub}")
        print(f"TIL1         : {til}")

    except Exception as e:

        print("ERROR")
        print(e)