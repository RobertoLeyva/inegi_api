class INEGIError(Exception):
    """Excepción base de la biblioteca."""
    pass


class APIError(INEGIError):
    """La API devolvió un error."""

    def __init__(self, code: str, message: str):

        self.code = code
        self.message = message

        super().__init__(f"[{code}] {message}")


class NoResultsError(APIError):
    """La consulta no devolvió resultados."""

    def __init__(self):

        super().__init__(
            "100",
            "No se encontraron resultados."
        )