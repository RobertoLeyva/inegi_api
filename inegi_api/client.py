"""Cliente de alto nivel para el Banco de Indicadores del INEGI."""
from __future__ import annotations

import re
import unicodedata
from pathlib import Path
from typing import Any

import truststore

# Requests/OpenSSL no lee el almacén de certificados de Windows por defecto.
# Esto conserva la validación TLS y habilita los certificados corporativos que
# el sistema ya considera confiables, sin desactivar ``verify``.
truststore.inject_into_ssl()

import pandas as pd
import requests

from .auth import TOKEN
from .config import HEADERS, TIMEOUT
from .endpoints import BASE_URL, SEARCH_URL, areas, children, recursive_indicators, themes, values
from .parser.parser import parse_theme
from .services.values import parse_values

_CONFIG_URL = "https://www.inegi.org.mx/componentes/biinegi/config.min.js"


class InegiAPIError(RuntimeError):
    """La API del Banco de Indicadores devolvió un error."""


class Client:
    """Cliente que resuelve automáticamente las claves geográficas del sitio."""

    def __init__(self, token: str | None = None, *, timeout: int = TIMEOUT, verify: bool | str = True):
        self.token = token or TOKEN
        self.base_url = BASE_URL
        self.timeout = timeout
        self.session = requests.Session()
        self.session.headers.update(HEADERS)
        self.session.verify = verify
        self._areas: dict[str, dict[str, Any]] = {}

    def _request(self, method: str, url: str, **kwargs: Any) -> Any:
        response = self.session.request(method, url, timeout=self.timeout, **kwargs)
        if response.status_code == 202:
            raise InegiAPIError(response.text)
        response.raise_for_status()
        data = response.json()
        if isinstance(data, dict) and data.get("ErrorCode"):
            raise InegiAPIError(data.get("ErrorInfo") or str(data))
        return data

    def _get(self, endpoint: str) -> Any:
        return self._request("GET", f"{self.base_url}/{endpoint}")

    def refresh_token(self) -> str:
        """Obtiene el token publicado por la configuración actual del sitio."""
        response = self.session.get(_CONFIG_URL, timeout=self.timeout)
        response.raise_for_status()
        found = re.search(r"[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}", response.text, re.I)
        if not found:
            raise InegiAPIError("No fue posible obtener el token publicado por INEGI")
        self.token = found.group(0)
        return self.token

    @staticmethod
    def _normal(value: str) -> str:
        return "".join(c for c in unicodedata.normalize("NFKD", value).lower() if not unicodedata.combining(c)).strip()

    def _catalog(self, parent: str = "0") -> list[dict[str, Any]]:
        data = self._get(areas(parent, self.token))
        if not isinstance(data, list) or not data:
            return []
        return data[0].get("AREAS_GEOGRAFICAS_DEPENDIENTES", [])

    def _resolve_geography(self, geography: str | int) -> str:
        wanted = str(geography).strip()
        # El catálogo usa 0 como nodo raíz, pero ValorIndicador usa 00 para la
        # serie nacional; 0 solicita el cubo geográfico completo.
        if wanted in {"00", "0", "Nacional", "nacional", "México", "Mexico"}:
            return "00"
        root = self._catalog("0")
        by_key = {str(item["AREA_GEOGRAFICA"]): item for item in root}
        if wanted in by_key:
            return wanted
        needle = self._normal(wanted)
        matches = [item for item in root if self._normal(str(item.get("NOMBRE", ""))) == needle]
        if len(matches) == 1:
            return str(matches[0]["AREA_GEOGRAFICA"])
        # Municipios se resuelven en cada entidad: no se hardcodean claves ni prefijos.
        municipal = []
        for entity in root:
            if int(entity.get("HIJOS") or 0) > 0:
                municipal.extend(self._catalog(str(entity["AREA_GEOGRAFICA"])))
        matches = [item for item in municipal if self._normal(str(item.get("NOMBRE", ""))) == needle]
        if len(matches) == 1:
            return str(matches[0]["AREA_GEOGRAFICA"])
        raise ValueError(f"Geografía no encontrada o ambigua: {geography!r}")

    def search(self, query: str, *, limit: int = 20) -> list[dict[str, Any]]:
        payload = {"busqueda": query, "busquedaCiencia": "", "paginaInicio": 0,
                   "paginaFin": limit, "areageo": "0", "filtrotema": "null", "tematica": "6",
                   "filtrobusqueda": "CBUSQUEDA", "orderby": "RANKING", "orderbyAscDesc": "Desc",
                   "metodoBusqueda": 1, "IndPrincipales": "null", "idioma": "es", "herramienta": 0}
        return self._request("POST", SEARCH_URL, json=payload)

    def values(self, indicator_id: int | str, geography: str | int = "Nacional") -> pd.DataFrame:
        code = self._resolve_geography(geography)
        try:
            data = self._get(values(indicator_id, code, self.token))
        except InegiAPIError:
            self.refresh_token()
            data = self._get(values(indicator_id, code, self.token))
        return parse_values(data)

    def metadata(self, indicator_id: int | str) -> dict[str, Any]:
        frame = self.values(indicator_id)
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

    def export_csv(self, indicator_id: int | str, geography: str | int = "Nacional", path: str | Path | None = None, **kwargs: Any) -> str | None:
        return self.values(indicator_id, geography).to_csv(path, index=False, **kwargs)

    def export_excel(self, indicator_id: int | str, geography: str | int = "Nacional", path: str | Path | None = None, **kwargs: Any) -> None:
        self.values(indicator_id, geography).to_excel(path, index=False, **kwargs)

    def themes(self):
        return [parse_theme(node) for node in self._get(themes(self.token))]

    def children(self, theme_id: int):
        return [parse_theme(node) for node in self._get(children(theme_id, self.token))]

    def recursive_indicators(self, theme_id: int) -> list[int]:
        data = self._get(recursive_indicators(theme_id, self.token))
        return [int(value) for value in data["indicadores"].split(",") if value]
