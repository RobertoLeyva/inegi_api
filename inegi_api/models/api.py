from dataclasses import dataclass, field

from .endpoint import Endpoint


@dataclass(slots=True)
class API:

    endpoints: dict[str, Endpoint] = field(default_factory=dict)

    def add(self, endpoint: Endpoint):
        self.endpoints[endpoint.name] = endpoint

    def get(self, name):
        return self.endpoints.get(name)

    def __iter__(self):
        return iter(self.endpoints.values())

    def __len__(self):
        return len(self.endpoints)

    def __repr__(self):
        return f"API(endpoints={len(self)})"