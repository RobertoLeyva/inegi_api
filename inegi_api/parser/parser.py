from ..models.models import Theme


def parse_theme(node: dict) -> Theme:
    """
    Convierte un nodo JSON del endpoint NodosTemas
    en un objeto Theme.
    """

    tema = node["tema"]

    return Theme(
        id=int(tema["tema"]),
        name=tema["nombre"],
        children=tema["hijos"],
        indicators=tema["numeroIndica"],
    )