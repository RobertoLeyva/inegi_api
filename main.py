from inegi_api.client import INEGIClient

cliente = INEGIClient()

cliente.get(
    "API.svc/NodosTemas/null/es/379/null/null/null/6/false/null/6/json/96fbd1bf-21e6-28e3-6e64-2b15999d2c89"
)
cliente.get(
    "API.svc/NodosTemas/null/es/256/null/null/null/6/false/null/6/json/96fbd1bf-21e6-28e3-6e64-2b15999d2c89"
)