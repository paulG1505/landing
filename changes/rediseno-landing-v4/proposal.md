# Proposal: rediseno-landing-v4

## Why

La v3 se siente plana, repite la misma plantilla en cinco pantallas y presenta a AIworks como si solo
vendiera un bot. Paul pidió el 2026-12-27 una versión minimalista y futurista, con animaciones en el
momento exacto e identidad propia.

Hubo un primer intento, «un día en Quito» (sombras según la hora). Paul lo vio el 2026-12-28 y lo
descartó: la hora fija confundía, la letra y las sombras pesaban, y seguía hablando solo del bot. Pidió:

- Que se sienta como una startup que crea productos con IA; el bot es uno de ellos.
- Una página de verdad minimalista.
- El idioma según el navegador, con el botón EN / ES a la vista en computadora y en el pie en el teléfono.
- Que los cuatro bloques de la portada lleven a su apartado.

## What Changes

**Idea:** cuatro formas, una familia. Cada forma es un producto. Al bajar, una crece y se vuelve lo que
hace; la última es el campo donde el visitante escribe su idea.

| Pantalla | Ancla | Qué dice |
|---|---|---|
| Portada | `#inicio` | «We build products with AI.» y las cuatro formas |
| Asistente de WhatsApp | `#productos` | El producto listo; lleva a `/demo` y a precios |
| Conciliación bancaria | `#servicios` | Ejemplo de lo que se puede construir |
| Lector de facturas | `#facturas` | Ejemplo de lo que se puede construir |
| El suyo | `#idea` | Un campo que abre WhatsApp con la idea escrita |
| Cómo trabajamos y tecnología | `#como`, `#tecnologia` | Llamada, prototipo, sistema; herramientas por función |
| Precios | `#precios` | Precio fijo del asistente; lo demás se cotiza |
| Contacto | `#contacto` | WhatsApp y correo |

- El HTML se sirve en inglés. Un script del `<head>` decide el idioma antes de pintar.
- Páginas internas, `/demo` y chat pasan a la misma identidad sin cambiar su contenido.
- Se retira la demo embebida de la portada: la demo vive en `/demo`.

## Capabilities

- `landing-home`: modificada — productos, enlaces, idea por WhatsApp y versión apilada.
- `landing-idioma`: nueva — idioma por navegador y elección recordada.
- `landing-motion`: retirada — amanecer, destello y entradas por palabra de la v3.
- `landing-demo-embebida`: retirada — la demo queda en `/demo`.

## Impact

- Se conservan rutas, alias de anclas, `/demo#…`, `/wa/*`, `/consola`, el cliente de la API, datos
  estructurados, precios vigentes y las promesas de `/privacidad`.
- Título, descripción, vista previa al compartir y datos para buscadores pasan a inglés.
- `negocio/identidad/MARCA.md` (raíz de AIworks) suma la versión 4 como propuesta hasta el merge.
- Fuera de alcance: textos de `/preguntas` y `/como-trabajamos`, el asistente, el portal, analítica.
