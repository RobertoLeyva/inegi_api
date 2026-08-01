"""Rutas usadas por el Banco de Indicadores."""

BASE_URL = "https://www.inegi.org.mx/app/api/indicadores/interna_v1_3"
SEARCH_URL = "https://www.inegi.org.mx/app/api/buscadorcore/v1/busquedaBancoIndicadores/"


def _path(*parts: object) -> str:
    return "API.svc/" + "/".join(str(part) for part in parts)


def values(indicator_id: int | str, geography: str, token: str) -> str:
    return _path("ValorIndicador", indicator_id, geography, "null", "es", "null",
                 "null", 3, "null", 0, "null", "null", "null", 1, 6, "json", token)


def areas(parent: str, token: str) -> str:
    return _path("CatalogoAreaGeograficaV3", parent, "null", "null", "null", 6, "null", "json", token)


def themes(token: str) -> str:
    return _path("NodosTemas", "null", "es", "0000", "null", "null", "null", 6, "false", "null", 6, "json", token)


def children(theme_id: int, token: str) -> str:
    return _path("NodosTemas", "null", "es", theme_id, "null", "null", "null", 6, "false", "null", 6, "json", token)


def recursive_indicators(theme_id: int, token: str) -> str:
    return _path("IndicadoresPorTemaRecursivo", "null", theme_id, "es", "null", 0, 100, "null", 6, "false", "null", 6, "json", token)
