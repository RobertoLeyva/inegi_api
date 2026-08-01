<<<<<<< HEAD
# INEGI API

Cliente Python para la API interna del Banco de Indicadores del INEGI.

> **Estado del proyecto:** En desarrollo (pre-alpha)

## Objetivo

Este proyecto tiene como objetivo proporcionar una interfaz sencilla, moderna y tipada para acceder al Banco de Indicadores del INEGI desde Python.

La biblioteca busca abstraer la complejidad de la API interna utilizada por el sitio web oficial y ofrecer una experiencia similar a otras bibliotecas modernas del ecosistema científico de Python.

## Características

Actualmente el proyecto permite:

- Conexión mediante `requests.Session()`.
- Consulta de temas principales.
- Modelos tipados mediante `dataclasses`.
- Manejo de errores mediante excepciones.
- Construcción desacoplada de endpoints.

En desarrollo:

- Navegación completa del árbol de temas.
- Consulta de indicadores.
- Descarga de series.
- Descarga de observaciones.
- Soporte automático para GET y POST.
- Caché de consultas.
- Exportación a pandas.

---

## Instalación

Actualmente el proyecto se encuentra en desarrollo.

```bash
git clone https://github.com/usuario/inegi-api.git
```

Crear un entorno virtual:

```bash
python -m venv .venv
```

Activarlo:

### Windows

```powershell
.venv\Scripts\activate
```

### Linux / macOS

```bash
source .venv/bin/activate
```

Instalar dependencias:

```bash
python -m pip install -r requirements.txt
```

---

## Uso

```python
from inegi_api import Client

client = Client()

for theme in client.themes():
    print(theme)
```

## Certificados TLS

La librería utiliza `truststore` para que `requests` valide HTTPS con el
almacén de certificados nativo de Windows, macOS o Linux. No desactiva la
verificación TLS. Si su red corporativa inspecciona HTTPS, instale el
certificado raíz corporativo en el almacén de confianza del sistema y ejecute:

```powershell
python -m pip install -r requirements.txt
```

## Pruebas

```powershell
python -m pytest
```

Salida:

```text
Theme(id=379, name='Demografía y Sociedad', ...)
Theme(id=380, name='Economía y Sectores Productivos', ...)
Theme(id=381, name='Geografía y Medio Ambiente', ...)
Theme(id=382, name='Gobierno, Seguridad y Justicia', ...)
```

---

## Estructura del proyecto

```
inegi_api/
│
├── auth.py
├── client.py
├── endpoints.py
├── exceptions.py
├── models.py
├── parser.py
└── __init__.py
```

---

## Estado del desarrollo

| Versión | Estado |
|----------|--------|
| 0.1 | Cliente HTTP |
| 0.2 | Modelos y parseadores |
| 0.3 | Descubrimiento de temas |
| 0.4 | Indicadores |
| 0.5 | Series |
| 0.6 | Observaciones |
| 1.0 | Primera versión estable |

---

## Licencia

Pendiente.
=======
# inegi_api
>>>>>>> 1dc667ac4bd1db270367f40de29277f08f9d39a9
