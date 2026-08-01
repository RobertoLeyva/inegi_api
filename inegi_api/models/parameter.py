from dataclasses import dataclass, field


@dataclass(slots=True)
class Parameter:
    name: str
    type: str = "unknown"
    required: bool = False
    location: str = "path"      # path, query, body, header
    examples: list = field(default_factory=list)

    def add_example(self, value):
        if value not in self.examples:
            self.examples.append(value)

    def __repr__(self):
        return (
            f"Parameter("
            f"name='{self.name}', "
            f"type='{self.type}', "
            f"required={self.required}, "
            f"location='{self.location}')"
        )