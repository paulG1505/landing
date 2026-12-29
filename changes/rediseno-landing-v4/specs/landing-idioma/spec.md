# Spec Delta

## ADDED Requirements

### Requirement: Idioma del navegador
<!-- REQ-7 -->
When no hay una elección guardada, el sistema shall mostrar español si es el primer idioma del navegador entre español e inglés, e inglés en los demás casos.
#### Scenario: Navegador en español
- **WHEN** alguien con el navegador en `es-EC` abre la página
- **THEN** ve textos, título y `lang` en español sin ver antes la versión en inglés, y no se guarda nada

### Requirement: Elección recordada
<!-- REQ-8 -->
When el visitante cambia el idioma, en el encabezado en computadora o en el pie en el teléfono, el sistema shall cambiar toda la página y recordar esa elección en sus próximas visitas.
#### Scenario: Volver otro día
- **WHEN** alguien con navegador en español eligió EN y recarga
- **THEN** la página abre en inglés, también en las páginas internas
#### Scenario: Teléfono
- **WHEN** se abre la página en una pantalla de 900 px o menos
- **THEN** el encabezado muestra solo el logo e «Ingresar», y el pie ofrece el otro idioma por su nombre
