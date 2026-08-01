"""Normalización de respuestas de ValorIndicador."""
from __future__ import annotations

import pandas as pd


def _label(data: dict, dimension: str) -> dict:
    return data["dimension"][dimension]["category"]["label"][0]


def parse_values(data: dict) -> pd.DataFrame:
    periods = [item["Value"] for item in data["dimension"]["periods"]["category"]["label"]]
    indicator = _label(data, "indicator")
    geography = _label(data, "state")
    frequency = _label(data, "freq")
    result = pd.DataFrame({"period": periods, "value": data["value"]})
    result["value"] = pd.to_numeric(
        result["value"].replace("ND", pd.NA).astype("string").str.replace(",", "", regex=False), errors="coerce"
    )
    result["indicator_id"] = str(indicator["Key"]).removeprefix("I_")
    result["indicator"] = indicator["Value"]
    result["geography"] = geography["Value"]
    result["frequency"] = frequency["Value"]
    result["source"] = data.get("source")
    return result[["period", "value", "indicator_id", "indicator", "geography", "frequency", "source"]]


def metadata_from_values(data: dict) -> dict:
    frame = parse_values(data)
    return {
        "indicator_id": frame["indicator_id"].iat[0],
        "indicator": frame["indicator"].iat[0],
        "geography": frame["geography"].iat[0],
        "frequency": frame["frequency"].iat[0],
        "source": frame["source"].iat[0],
        "observations": len(frame),
        "period_start": frame["period"].iat[0],
        "period_end": frame["period"].iat[-1],
    }
