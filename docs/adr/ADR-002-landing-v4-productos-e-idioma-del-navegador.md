# ADR-002: Landing v4, productos en formas e idioma del navegador

- **Status:** Proposed
- **Fecha:** 2026-12-28
- **Change:** `changes/rediseno-landing-v4/`
- **Reemplaza en parte a:** ADR-001 (puntos 1, 2 y 5; los demás siguen vigentes)

## Context

La v3 alternaba pantallas claras y oscuras, se servía en español y vendía solo el asistente. AIworks
quiere presentarse como una empresa que crea productos con IA, también ante quien no habla español. El
sitio es estático: no hay servidor que lea el idioma del visitante.

## Decision

1. El HTML se sirve en inglés, y un script del `<head>` decide el idioma antes del primer pintado.
2. Una sola dirección por página; no se crea `/es`.
3. La portada es una escena fija que cambia por pasos con CSS, sin librerías de animación, con una
   versión apilada completa sobre el mismo HTML.
4. Zalando Sans reemplaza a Bricolage Grotesque, Geist y Geist Mono. Toda la página es clara.
5. La demo sale de la portada y queda en `/demo`; `#demo`, `#demos` y `#porque` llevan allí.
   Anclas vigentes: `#productos #servicios #facturas #idea #como #tecnologia #precios #contacto #main`.

## Consequences

- **Positivas:** la empresa se entiende en la primera pantalla; una letra en lugar de tres; cero
  dependencias nuevas; menos código que la v3.
- **Negativas:**
  - Los buscadores leen la página en inglés. Quien busca en español en Ecuador puede encontrarla menos.
    Si eso importa, el camino es crear `/es` con `hreflang`.
  - La vista previa al compartir un enlace por WhatsApp sale en inglés.
  - Con español, el primer pintado espera a que React cambie los textos.
  - Dos versiones de la portada significan probar cada cambio dos veces.
