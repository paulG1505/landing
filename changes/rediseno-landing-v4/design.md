# Design: rediseno-landing-v4

## Dirección

- **Fondo blanco, tinta y petróleo.** Sin sombras, sin degradados, sin mayúsculas espaciadas, sin
  letra monoespaciada, sin una palabra del titular en color, sin flechas en los botones.
- **Una letra**, Zalando Sans: 400 en títulos y texto, 300 en los precios grandes, 500 para nombrar.
- **La única audacia son las formas.** Todo lo demás se queda quieto.

## Movimiento

- Al cargar, las cuatro formas salen de un trazo, como un cursor que espera. Ocurre una vez.
- El scroll decide qué producto se ve; la transición la hace CSS y siempre termina. No hay estados a
  medias: `stepPlan.ts` convierte altura en paso y es reversible.
- El contenido llega después de la forma: primero el objeto, luego lo que hace.
- La línea de tiempo se dibuja al verse. Nada más se anima al bajar.

## Dos versiones del mismo HTML

- **Fija** (`html.pinned`): una pantalla que cambia con el scroll. La pone el script del `<head>` si hay
  alto suficiente (620 px, o 540 px en pantallas anchas) y no se pidió reducir movimiento.
- **Apilada**: un producto debajo del otro. Es la que se ve sin JavaScript, con poco movimiento, en
  ventanas bajas o si los scripts no llegan en 6 segundos.

## Idioma

Manda la elección guardada; si no hay, el primer idioma del navegador que sea español o inglés; si no,
inglés. Con español, la página espera oculta hasta cambiar los textos, con tope de 2,5 segundos. Solo se
guarda algo cuando el visitante lo cambia.

En computadora, EN / ES va en el encabezado. En el teléfono estorbaba: el navegador acierta casi siempre,
así que el cambio baja al pie como un solo enlace con el nombre del otro idioma.

Se descartó una dirección `/es` aparte: duplicaba todas las rutas y Paul pidió una sola página. El costo
es que los buscadores leen la versión en inglés.
