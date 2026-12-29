# Spec Delta

## ADDED Requirements

### Requirement: Portada de la empresa
<!-- REQ-1 -->
When carga la página, el sistema shall mostrar en la primera pantalla qué hace AIworks y las cuatro formas con su nombre.
#### Scenario: Primera visita
- **WHEN** se abre `/`
- **THEN** se leen el titular, el botón para contar una idea y los nombres de los cuatro productos

### Requirement: Un producto a la vez
<!-- REQ-2 -->
While la versión fija está activa, el sistema shall mostrar un solo producto por tramo de scroll, sin texto cortado ni encimado.
#### Scenario: Bajar y volver
- **WHEN** el visitante baja hasta la factura y regresa
- **THEN** ve los mismos productos en orden inverso, cada uno completo

### Requirement: Las formas son enlaces
<!-- REQ-3 -->
When el visitante hace clic en una de las cuatro formas, el sistema shall llevarlo a ese producto y mover el foco a su título.
#### Scenario: Clic en cualquiera de las cuatro
- **WHEN** se hace clic dentro de una forma de la portada
- **THEN** se abre su producto, y «atrás» regresa al anterior
#### Scenario: Con teclado
- **WHEN** se avanza con Tab desde la portada
- **THEN** cada control enfocado queda a la vista con su producto; los nombres de las formas quedan para ratón y tacto, porque Tab ya pasa por los mismos productos

### Requirement: La idea llega por WhatsApp
<!-- REQ-4 -->
When el visitante envía su idea, el sistema shall abrir WhatsApp con ese texto en el mensaje.
#### Scenario: Campo vacío
- **WHEN** se envía sin texto
- **THEN** no se abre nada y el foco queda en el campo

### Requirement: Solo lo que existe
<!-- REQ-5 -->
The sistema shall distinguir el producto listo de los ejemplos y publicar los precios vigentes.
#### Scenario: Ejemplos rotulados
- **WHEN** se ve la conciliación o el lector de facturas
- **THEN** se lee que es un ejemplo de lo que se puede construir

### Requirement: Versión apilada
<!-- REQ-6 -->
If no hay JavaScript, los scripts no llegan, se pidió reducir movimiento o la ventana es baja, then el sistema shall mostrar todos los productos uno debajo del otro.
#### Scenario: Sin JavaScript
- **WHEN** se abre la página con JavaScript apagado
- **THEN** los cuatro productos se leen completos
#### Scenario: Llegar desde otra página
- **WHEN** se entra por `/preguntas` y luego se abre el inicio
- **THEN** la versión fija o apilada corresponde a la ventana de ese momento

### Requirement: Chat a mano
<!-- REQ-9 -->
The sistema shall mostrar el botón del chat en toda la página sin tapar los recuadros ni el pie, salvo a 900 px o menos, donde aparece al terminar los productos.
#### Scenario: Computadora
- **WHEN** se abre `/` a 1440 px
- **THEN** el botón del chat está visible desde la portada hasta el pie
#### Scenario: Chat abierto sobre un producto
- **WHEN** se abre el chat en la portada o en un producto, a 1440 px
- **THEN** el panel queda encima y lo de atrás no cambia de lugar ni desaparece
#### Scenario: Teléfono
- **WHEN** se recorre `/` a 390 px
- **THEN** el botón aparece después de los productos y sigue hasta el pie

### Requirement: Contratos publicados
<!-- REQ-10 -->
The sistema shall conservar alias de anclas, rutas, enlaces al portal y a WhatsApp, paridad es/en, datos estructurados y precios vigentes.
#### Scenario: Enlace viejo
- **WHEN** alguien abre `/#porque`
- **THEN** llega a `/demo`

## MODIFIED Requirements

### Requirement: Encabezado mínimo
The site header shall contain only the wordmark linking to `/`, the links to `#productos`, `#como` and `#precios`, the client portal link and the language switch.
#### Scenario: Escritorio
- **WHEN** se ve cualquier página a 1440 px
- **THEN** se leen `AIworks`, Productos, Cómo trabajamos, Precios, Ingresar y EN / ES
#### Scenario: Móvil
- **WHEN** se ve cualquier página a 390 px
- **THEN** se leen solo `AIworks` e Ingresar

### Requirement: Pie de una fila sin RUC
The footer shall show the copyright, links to `/como-trabajamos`, `/preguntas`, `/privacidad` and the client portal, and at 900 px or less a link to the other language, without the RUC.
#### Scenario: Pie en la home
- **WHEN** se busca `1727406223001` en el pie de cualquier página
- **THEN** no aparece, y sí aparece en el texto de `/privacidad`

### Requirement: Anclas viejas redirigidas
When the page loads or the hash changes to a retired anchor, the site shall go to its replacement: `#procesos` and `#ejemplos` to `#servicios`, `#porque`, `#demos` and `#demo` to `/demo`, `#proceso` to `/como-trabajamos`, and `#preguntas` to `/preguntas`.
#### Scenario: Ancla que cambia de página
- **WHEN** se abre `/#porque`
- **THEN** el navegador termina en `/demo`
#### Scenario: Ancla que cambia de sección
- **WHEN** se abre `/#procesos`
- **THEN** la página muestra `#servicios`

### Requirement: Precios exactos en la pantalla 4
The pricing section shall render the amounts of `t.pricing.items[].amount` and the text of `t.pricing.custom.amount` in the served HTML, in English.
#### Scenario: Montos en el HTML
- **WHEN** se corre `bash scripts/verify-landing.sh`
- **THEN** pasan las comprobaciones de precios

### Requirement: Textos bilingües
Every visible string shall exist in `es.ts` and `en.ts` with the same shape.
#### Scenario: Misma forma
- **WHEN** se corre `npm test`
- **THEN** pasa el test que compara la forma de `es` y `en` completos

### Requirement: Privacidad sin preferencia de tema
The privacy policy shall describe the language preference as browser-stored data, without mentioning a theme or an intro animation.
#### Scenario: Texto de privacidad
- **WHEN** se abre `/privacidad` en español o inglés
- **THEN** se menciona el idioma, y no un modo claro u oscuro ni una animación de inicio

## REMOVED Requirements

### Requirement: Botón que gobierna el robot
**Motivo:** el botón del chat ahora sigue a las secciones (REQ-9), no a `#assistant-cta`.

### Requirement: Cinco pantallas en la home
**Motivo:** la portada pasa a presentar productos (REQ-1 a REQ-4).

### Requirement: Tono fijo por sección
**Motivo:** toda la página es blanca, con un solo bloque de color para los precios.
