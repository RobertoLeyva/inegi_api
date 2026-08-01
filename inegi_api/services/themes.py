from ..models.models import Theme


def parse_theme(data: dict) -> Theme:

    return Theme(
        id=int(data["tema"]),
        name=data["nombre"],
        children=int(data["hijos"]),
        indicators=int(data["numeroIndica"]),
    )