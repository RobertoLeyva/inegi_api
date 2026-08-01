"""
=============================================================
EXTRACTOR UNIVERSAL DE INDICADORES ENOE
=============================================================

Autor:
José Roberto Leyva Romero

Descripción
-----------
Extrae automáticamente indicadores de los tabulados
estatales de la ENOE (INEGI).

Compatible con

✓ XLS
✓ XLSX

Características

• Detecta automáticamente los archivos.
• Busca cualquier indicador definido.
• Calcula promedios anuales.
• Exporta resultados a Excel.
• Permite agregar nuevos indicadores sin modificar
  el código.

Versión
-------
3.0
=============================================================
"""

from pathlib import Path
import re

import pandas as pd


# ==========================================================
# CONFIGURACIÓN GENERAL
# ==========================================================

CARPETA_DATOS = Path(
    r"C:\Users\gwolf\Downloads\subocupación e informalidad"
)

ARCHIVO_SALIDA = (
    CARPETA_DATOS /
    "Indicadores_ENOE_Sinaloa.xlsx"
)


# ==========================================================
# INDICADORES
# ==========================================================

INDICADORES = {

    "Subocupación":
        "tasa de subocupación",

    "Informalidad TIL1":
        "tasa de informalidad laboral 1",

    "Desocupación":
        "tasa de desocupación",

    "Ocupación":
        "tasa de ocupación",

    "Participación":
        "tasa de participación",

    "Condiciones críticas":
        "tasa de condiciones críticas de ocupación",

    "Presión general":
        "tasa de presión general",

}

def leer_excel(archivo: Path):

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

    raise ValueError(
        f"No se reconoce el formato: {archivo}"
    )

def obtener_periodo(nombre):

    patron = r"(\d{4})_trim_(\d)"

    m = re.search(
        patron,
        nombre.lower()
    )

    if m:

        return (
            int(m.group(1)),
            int(m.group(2))
        )

    return None, None

def buscar_indicadores(df):

    resultados = {

        indicador: None

        for indicador

        in INDICADORES

    }

    for _, fila in df.iterrows():

        texto = " ".join(

            fila.fillna("")

            .astype(str)

            .str.lower()

            .tolist()

        )

        for nombre, patron in INDICADORES.items():

            if patron in texto:

                try:

                    resultados[nombre] = float(
                        fila.iloc[4]
                    )

                except Exception:

                    pass

    return resultados

# ==========================================================
# OBTENER LISTADO DE ARCHIVOS
# ==========================================================

def obtener_archivos():

    archivos = sorted(

        CARPETA_DATOS.rglob("*Entidad_Sinaloa.*")

    )

    archivos = [

        archivo

        for archivo in archivos

        if archivo.suffix.lower() in (
            ".xls",
            ".xlsx"
        )

    ]

    archivos.sort(
        key=lambda x: obtener_periodo(x.name)
    )

    return archivos


# ==========================================================
# PROCESAMIENTO GENERAL
# ==========================================================

def procesar_archivos():

    archivos = obtener_archivos()

    print()
    print("=" * 70)
    print("EXTRACTOR UNIVERSAL ENOE")
    print("=" * 70)
    print()

    print(f"Archivos encontrados : {len(archivos)}")
    print()

    resultados = []

    errores = []

    total = len(archivos)

    for indice, archivo in enumerate(
            archivos,
            start=1
    ):

        anio, trimestre = obtener_periodo(
            archivo.name
        )

        print(

            f"[{indice:02}/{total}] "

            f"{anio} T{trimestre}",

            end=" ... "

        )

        try:

            df = leer_excel(archivo)

            indicadores = buscar_indicadores(df)

            registro = {

                "Año": anio,

                "Trimestre": trimestre

            }

            registro.update(indicadores)

            resultados.append(registro)

            print("OK")

        except Exception as e:

            errores.append(

                {

                    "Archivo": archivo.name,

                    "Error": str(e)

                }

            )

            print("ERROR")

    print()

    df = pd.DataFrame(resultados)

    df.sort_values(

        ["Año", "Trimestre"],

        inplace=True

    )

    df.reset_index(

        drop=True,

        inplace=True

    )

    return df, errores

# ==========================================================
# PROMEDIOS ANUALES
# ==========================================================

def calcular_promedios(df):

    columnas = [

        c

        for c in df.columns

        if c not in [

            "Año",

            "Trimestre"

        ]

    ]

    agregaciones = {

        columna: "mean"

        for columna

        in columnas

    }

    promedio = (

        df

        .groupby("Año")

        .agg(

            {

                "Trimestre": "count",

                **agregaciones

            }

        )

        .rename(

            columns={

                "Trimestre": "Trimestres"

            }

        )

        .reset_index()

    )

    return promedio

# ==========================================================
# RESUMEN ANUAL
# ==========================================================

def construir_resumen(promedios):

    resumen = promedios.copy()

    resumen.sort_values(

        "Año",

        inplace=True

    )

    resumen.reset_index(

        drop=True,

        inplace=True

    )

    return resumen

# ==========================================================
# EXPORTACIÓN A EXCEL
# ==========================================================

from openpyxl import load_workbook
from openpyxl.styles import (
    Font,
    PatternFill,
    Alignment,
    Border,
    Side
)

from openpyxl.utils import get_column_letter


# ----------------------------------------------------------
# Estilos
# ----------------------------------------------------------

COLOR_ENCABEZADO = "1F4E78"
COLOR_SUBENCABEZADO = "D9EAF7"

BORDE = Border(

    left=Side(style="thin"),

    right=Side(style="thin"),

    top=Side(style="thin"),

    bottom=Side(style="thin")

)


# ==========================================================
# FORMATO DE HOJAS
# ==========================================================

def formatear_hoja(ws):

    # Encabezados

    for celda in ws[1]:

        celda.font = Font(
            bold=True,
            color="FFFFFF"
        )

        celda.fill = PatternFill(
            fill_type="solid",
            fgColor=COLOR_ENCABEZADO
        )

        celda.alignment = Alignment(
            horizontal="center",
            vertical="center"
        )

        celda.border = BORDE

    # Formato general

    for fila in ws.iter_rows(min_row=2):

        for celda in fila:

            celda.border = BORDE

            if isinstance(
                celda.value,
                (float, int)
            ):

                celda.number_format = "0.0000"

    # Ajustar columnas

    for columna in ws.columns:

        ancho = 0

        letra = get_column_letter(
            columna[0].column
        )

        for celda in columna:

            try:

                ancho = max(
                    ancho,
                    len(str(celda.value))
                )

            except Exception:

                pass

        ws.column_dimensions[
            letra
        ].width = ancho + 4

    ws.freeze_panes = "A2"

    ws.auto_filter.ref = ws.dimensions

    # ==========================================================
# DICCIONARIO
# ==========================================================

def construir_diccionario():

    return pd.DataFrame(

        {

            "Indicador":

                list(
                    INDICADORES.keys()
                ),

            "Texto buscado":

                list(
                    INDICADORES.values()
                )

        }

    )

# ==========================================================
# EXPORTAR
# ==========================================================

def exportar_excel(

        trimestral,

        resumen,

        errores

):

    diccionario = construir_diccionario()

    with pd.ExcelWriter(

            ARCHIVO_SALIDA,

            engine="openpyxl"

    ) as writer:

        trimestral.to_excel(

            writer,

            sheet_name="01_Trimestral",

            index=False

        )

        resumen.to_excel(

            writer,

            sheet_name="02_Resumen_Anual",

            index=False

        )

        diccionario.to_excel(

            writer,

            sheet_name="03_Diccionario",

            index=False

        )

        if len(errores):

            pd.DataFrame(

                errores

            ).to_excel(

                writer,

                sheet_name="04_Errores",

                index=False

            )

    libro = load_workbook(

        ARCHIVO_SALIDA

    )

    for hoja in libro.sheetnames:

        formatear_hoja(

            libro[hoja]

        )

    libro.save(

        ARCHIVO_SALIDA

    )

    # ==========================================================
# RESUMEN
# ==========================================================

def imprimir_resumen(

        df,

        errores

):

    print()

    print("=" * 70)

    print("EXTRACCIÓN FINALIZADA")

    print("=" * 70)

    print()

    print(

        f"Observaciones trimestrales : {len(df)}"

    )

    print(

        f"Indicadores configurados   : {len(INDICADORES)}"

    )

    print(

        f"Errores                    : {len(errores)}"

    )

    print()

    print(

        "Archivo generado:\n"

    )

    print(ARCHIVO_SALIDA)

    print()

    print("=" * 70)

    # ==========================================================
# MAIN
# ==========================================================

def main():

    trimestral, errores = procesar_archivos()

    promedios = calcular_promedios(

        trimestral

    )

    resumen = construir_resumen(

        promedios

    )

    exportar_excel(

        trimestral,

        resumen,

        errores

    )

    imprimir_resumen(

        trimestral,

        errores

    )


if __name__ == "__main__":

    main()

    