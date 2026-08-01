# inegi_api

Cliente de pandas para el Banco de Indicadores del INEGI.

```python
from inegi_api import Client

client = Client()
results = client.search("sector informal")
metadata = client.metadata(6200093709)
series = client.values(6200093709, geography="Sinaloa")
client.export_csv(6200093709, "Sinaloa", "informalidad_sinaloa.csv")
client.export_excel(6200093709, "25", "informalidad_sinaloa.xlsx")
```

`values` devuelve `period`, `value`, `indicator_id`, `indicator`, `geography`,
`frequency` y `source`. Las entidades y municipios se resuelven desde
`CatalogoAreaGeograficaV3`; se pueden pasar por nombre o clave oficial.

En redes con inspección TLS, pase la ruta del CA corporativo en `verify`, o use
`verify=False` solamente para diagnóstico local.

## Pruebas

```powershell
python -m pytest -q
```
