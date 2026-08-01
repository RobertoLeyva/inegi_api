from dataclasses import dataclass, field

from .parameter import Parameter


@dataclass(slots=True)
class Endpoint:

    name: str

    methods: set[str] = field(default_factory=set)

    files: set[str] = field(default_factory=set)

    parameters: dict[str, Parameter] = field(default_factory=dict)

    examples: list[str] = field(default_factory=list)

    calls: int = 0

    def add_method(self, method):
        self.methods.add(method.upper())

    def add_file(self, filename):
        self.files.add(filename)

    def add_parameter(self, parameter: Parameter):
        self.parameters[parameter.name] = parameter

    def add_example(self, url):
        self.examples.append(url)
        self.calls += 1

    @property
    def parameter_count(self):
        return len(self.parameters)

    def __repr__(self):

        return (
            f"Endpoint("
            f"name='{self.name}', "
            f"methods={sorted(self.methods)}, "
            f"parameters={len(self.parameters)}, "
            f"calls={self.calls})"
        )