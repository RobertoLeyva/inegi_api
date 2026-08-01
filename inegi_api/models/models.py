from dataclasses import dataclass


@dataclass(slots=True, frozen=True)
class Theme:
    """
    Representa un tema del Banco de Indicadores del INEGI.
    """

    id: int
    name: str
    children: int
    indicators: int

    @property
    def is_leaf(self) -> bool:
        """Indica si el tema no tiene subtemas."""
        return self.children == 0

    @property
    def has_children(self) -> bool:
        """Indica si el tema tiene subtemas."""
        return self.children > 0

    @property
    def has_indicators(self) -> bool:
        """Indica si el tema contiene indicadores."""
        return self.indicators > 0