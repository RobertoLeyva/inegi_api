from dataclasses import dataclass
from typing import Any


@dataclass
class ApiCall:

    endpoint: str

    method: str

    data_variable: str | None

    payload: Any = None

    context: str | None = None

    source_file: str | None = None