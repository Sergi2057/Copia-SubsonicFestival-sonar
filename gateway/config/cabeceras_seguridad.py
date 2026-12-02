# gateway/config/cabeceras_seguridad.py
# Añade cabeceras de seguridad HTTP a todas las respuestas del gateway (detectadas como ausentes con OWASP ZAP)
from fastapi import FastAPI, Request

CABECERAS = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    "Referrer-Policy": "no-referrer",
    "Cross-Origin-Resource-Policy": "same-site",
    "Permissions-Policy": "geolocation=(), camera=(), microphone=()",
    "Cache-Control": "no-store",
}


def configurar_cabeceras_seguridad(app: FastAPI):
    @app.middleware("http")
    async def anadir_cabeceras(request: Request, call_next):
        respuesta = await call_next(request)
        for nombre, valor in CABECERAS.items():
            respuesta.headers.setdefault(nombre, valor)
        return respuesta
