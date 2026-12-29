# Guía de revisión de PR

Sitio estático (Next.js 16, React 19, Tailwind 4) publicado en GitHub Pages desde `frontend/out`.
El repositorio es **público**: lo que entra en un PR, y el reporte, los puede leer cualquiera.

## Método

1. Lee `CLAUDE.md`, `frontend/CLAUDE.md` y `docs/caminos.md`.
2. Lee el diff completo contra la rama base y abre cada archivo tocado, no solo el fragmento.
3. Antes de reportar, confirma cada cita abriendo el archivo. Un resultado de búsqueda no basta.
4. Revisa los cuatro ejes: correctitud y tests, seguridad, arquitectura y docs, robustez.
5. No ejecutes ni des por pasados build, tests o lint: aquí no se corren. Dilo en «No juzgado».

## Correctitud y tests

- La lógica cumple lo que dice el PR, con sus casos límite, y no rompe algo que otro archivo asume.
- La lógica pura nueva trae test (`node --test`) que fallaría sin el cambio. Sus imports son
  relativos y con extensión `.ts`; el alias `@/` solo vale en `import type`.
- Un cambio en el build o en los textos sigue cumpliendo `scripts/verify-landing.sh`: contacto,
  precios, textos prohibidos, HTML servido en inglés, RUC solo en `/privacidad`.

## Export estático

- `output: "export"`: no hay rutas de API, Server Actions, middleware, ISR, cookies ni cabeceras en
  servidor, ni optimización de imágenes en servidor. Las rutas dinámicas necesitan
  `generateStaticParams`.
- `window`, `document` y `localStorage` no se leen al renderizar: rompen el build o la hidratación.
  Acceder a `sessionStorage` puede lanzar; va en `try/catch`.
- `frontend/public/CNAME` y `.github/workflows/deploy.yml` no cambian sin una razón explícita. El
  deploy usa la versión de Node de ese workflow, que puede diferir de `engines` en `package.json`.
- Una ruta o ancla que cambia actualiza `app/sitemap.ts` y `shared/lib/anchorAliases.ts`.

## Seguridad

- Toda variable `NEXT_PUBLIC_*` queda escrita en el JavaScript publicado: nunca un secreto. Tampoco
  hay tokens ni claves en el código, `public/`, scripts, docs o workflows.
- `dangerouslySetInnerHTML` y scripts en línea: ningún valor de la URL, la API o el usuario sin
  escapar. En JSON-LD con texto variable, `<` se escapa.
- Enlaces que vienen de la red: solo destinos permitidos (la acción de WhatsApp exige
  `https://wa.me/`; las fuentes pasan por `parsePublicUrl`). `target="_blank"` lleva
  `rel="noopener noreferrer"`.
- Sin scripts, fuentes o servicios de terceros nuevos sin justificarlo. Si se guardan o envían datos
  del visitante, `/privacidad` se actualiza: hoy promete que no hay analítica ni cookies de rastreo.
- Ningún nombre, identificador o dato de clientes o prospectos en el repo; en demos, solo `sector-*`.
- En workflows: sin `pull_request_target`, permisos mínimos y ningún paso que imprima un secreto.
  Si el PR cambia esta guía o `.github/`, dilo en el reporte.

## Interfaz

- Accesibilidad: teclado y foco visible, controles con nombre accesible, `alt` correcto, un `h1` por
  página, contraste de texto ≥ 4,5:1, `Escape` y retorno de foco en paneles.
- Movimiento: respeta `prefers-reduced-motion`, el contenido se ve sin JavaScript y lo que dura más
  de 5 s se puede pausar. Es CSS, sin librerías; la portada funciona fija
  (`html.pinned`) y apilada, y con el teclado se llega a los cuatro productos.
- Responsive: razona el cambio a 320-390 px; sin desbordes horizontales ni anchos fijos, y
  controles táctiles de al menos 44 px.
- Peticiones: estados de carga, error y límite, timeout, y sin doble envío.

## Textos y enlaces

- Todo texto visible existe en `es` y `en`, salvo páginas que ya son solo en español.
- Sin cifras inventadas, sellos ni superlativos; los ejemplos van rotulados como tales.
- Enlaces internos, anclas, `mailto:` y `wa.me` apuntan a algo que existe y es el correcto. La marca
  se escribe «AIworks».

## Arquitectura, docs y robustez

- `shared/` no importa de `features/`, y una feature no importa de otra.
- Código y comentarios en inglés; español solo en lo que lee una persona y en contratos externos.
- Sin código muerto, `console.log` olvidados ni dependencias nuevas que no hagan falta.
- `CLAUDE.md` y `docs/` no quedan desactualizados por el cambio.
- Limpieza de timers, observers y listeners; nada pesado en el bundle inicial si puede cargarse al usarlo.

## Severidades y veredicto

- `blocker`: rompe el build, el deploy o una función; pérdida de datos; secreto o XSS.
- `major`: fallo real en un caso plausible, barrera de accesibilidad, o regla del repo incumplida.
- `minor`: mejora acotada. `suggestion`: opcional.

Veredicto: `BLOCKED` si hay algún blocker; `NEEDS FIXES` si hay algún major o no pudiste revisar la
seguridad; si no, `READY`. Un minor repetido en 4 archivos o más cuenta como major.

## Formato del reporte

Empieza, tras el marcador, con el veredicto. Cada `blocker`, `major` y hallazgo de seguridad lleva:
`archivo:línea`, cita literal, problema concreto, arreglo propuesto y consecuencia de no arreglarlo.
Los demás `minor` y `suggestion` van en una tabla agregada por archivo (cantidad y temas). Cierra con
**No juzgado:** lo que no pudiste comprobar. No copies al reporte el valor de un secreto.
