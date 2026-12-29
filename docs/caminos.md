# Caminos — landing

> Trampas y decisiones fechadas. Lo viejo no se reescribe; se añade al final con su fecha.

## 2026-10-09 — El código pasó a inglés: cómo traducir referencias antiguas

La política es: todo el código en inglés (identificadores, archivos, carpetas, tipos, claves de
i18n, clases CSS, comentarios) y en español solo el texto visible y la documentación. Un documento,
commit o `caminos.md` anterior a esta fecha usa los nombres viejos; esta tabla los traduce.

Siguen en español a propósito, por contrato externo: rutas y anclas públicas (`/privacidad`,
`#servicios`, `#procesos`, `#proceso`, `#porque`, `#preguntas`, `#contacto`, `#ejemplos`), campos
JSON de la API del chat (`sesion_id`, `mensaje`, `idioma`, `respuesta`, `accion`,
`nombre_negocio`…), claves de `localStorage`/`sessionStorage` (`aiworks-tema`, `aiworks-language`…)
y los tokens de color de `globals.css` (`--papel`, `--tinta`, `--marca`…). El tipo `Theme` es ahora
`light`/`dark`, pero lo que se guarda en `localStorage` sigue siendo `claro`/`oscuro` (`STORED_VALUE` en
`shared/lib/theme.ts`), para no perder la preferencia de los visitantes.

### Carpetas de `frontend/features/`

| Antes | Ahora |
|---|---|
| `servicios/` | `services/` |
| `procesos/` | `processes/` |
| `proceso/` | `how-we-work/` |
| `porque/` | `why/` |
| `preguntas/` | `faq/` |
| `cta-final/` | `final-cta/` |

### Componentes

| Antes | Ahora |
|---|---|
| `Servicios`, `Procesos`, `ProcesoFila` | `Services`, `Processes`, `ProcessRow` |
| `Proceso`, `Fase`, `CintaTecnologias` | `HowWeWork`, `Phase`, `TechnologyTicker` |
| `Porque`, `CarruselEjemplos` | `Why`, `ExamplesCarousel` |
| `Preguntas`, `Pregunta` | `Faq`, `FaqItem` |
| `CTAFinal` | `FinalCta` |
| `Privacidad` | `PrivacyPolicy` |
| `RegistroOperativo` | `OperationsLog` |
| `DemoAsistente` | `DemoAssistant` |
| `EncabezadoSeccion` | `SectionHeading` |
| `BarraProgreso` | `ScrollProgressBar` |
| `SelectorTema` | `ThemeToggle` |
| `ProveedorMovimiento` | `MotionProvider` |
| `ScrollAlAncla` | `ScrollToAnchor` |
| `Conversacion`, `PanelChat` | `Conversation`, `ChatPanel` |
| `LogoWhatsApp` | `WhatsAppLogo` |

### Hooks, librerías y archivos

| Antes | Ahora |
|---|---|
| `useRevelado` | `useReveal` |
| `useProgresoFases` | `usePhaseProgress` |
| `shared/lib/tema.ts` | `shared/lib/theme.ts` |
| `data/tecnologias.ts` | `data/technologies.ts` |
| `chat/textos.ts` | `chat/copy.ts` |
| `enlaceWhatsApp`, `avisoPestanaNueva` | `whatsappLink`, `newTabNotice` |
| `scripts/verificar-landing.sh` | `scripts/verify-landing.sh` |

### CSS y atributos

| Antes | Ahora |
|---|---|
| `.revelar`, `.linea-mascara`, `.seccion` | `.reveal`, `.line-mask`, `.section` |
| `.accion`, `.accion-primaria` | `.action`, `.action-primary` |
| `.titular`, `.titular-3`, `.oscuro` | `.heading`, `.heading-3`, `.dark-band` |
| `data-tema` | `data-theme` |

Esta tabla recoge los nombres confirmados; ante una duda, `git log --follow <archivo>` da el
historial del renombrado.

## 2026-10-15 — Página de demo, chat rediseñado y botón flotante (demos-personalizadas)

Decisión de diseño: ADR-011 (`docs/adr/ADR-011-demos-personalizadas-con-enlace-legible-limites-y-script.md` en la raíz de AIworks), estado **Proposed**.

- El hash de `/demo` es `#<slug>` (`^[a-z0-9]+(-[a-z0-9]+)*$`, 6 a 48 caracteres; `shared/lib/demoSlug.ts`, con ejemplos
  compartidos con el repo `asistente`); el tenant es `demo-<slug>`. Sin hash se ve la galería de las 4 demos de sector.
  Un hash mal formado o un id desconocido dan «Esta demo ya no está disponible»; el enlace viejo de 12 caracteres ya no
  abre nada a propósito. Solo los slugs `sector-*` viven en este repo público (`features/demo/data/sectorDemos.ts`):
  **nunca** slugs de clientes.
- La API marca los textos fijos de demo con `estado` (`demo_limite_sesion`, `demo_limite_ip`, `demo_presupuesto` →
  límite; `demo_descansando`; `demo_vencida`). `chat/endedReply.ts` decide por `estado` y solo si falta cae a la
  heurística anterior (acción WhatsApp sin código o 429 + regex del texto).
- ⚠ 2026-10-15 — **`#assistant-cta` es el botón del hero**, no el CTA final: el botón flotante y su nube se ocultan
  mientras el hero está en pantalla, y los temporizadores de la nube (4 s; 6 s de auto-ocultado en celular) cuentan desde
  que el botón es visible. El botón nace oculto hasta que el observador reporta (si no, parpadea ~150 ms al cargar).
- ⚠ 2026-10-15 — **`sessionStorage` puede lanzar al leer la propiedad**: todo acceso va en try/catch (`launcherState.ts`).
- ⚠ 2026-10-15 — **macOS no distingue mayúsculas en nombres de archivo**: `LauncherCloud.tsx` y `launcherCloud.ts` chocan
  (TS1149); la lógica pura está en `launcherState.ts`.
- Pruebas sin runner: `cd frontend && npm test` (`node --test` nativo, Node 26; los `.ts` se importan con extensión por
  `allowImportingTsExtensions`; los módulos puros no pueden usar el alias `@/`). Para probar sin backend:
  `node scripts/mock-chat-api.mjs` (slugs de prueba en su cabecera; `*-sinestado-*` prueba el respaldo).
- ⚠ 2026-10-15 — **`verify-landing.sh` puede fallar por azar** («no MX occurrence»): el `buildId` aleatorio de Next puede
  contener «MX». Se arregla reconstruyendo; mejor sería acotar la regla a `addressCountry`/`es_MX`.
- En la demo, el estado de límite/descansando/vencida muestra una sola acción «Agendar»: la barra fija inferior se oculta
  (`shouldShowBookingBar`). El modo oscuro del chat usa los tokens del sitio (`#121110`), no el Noche `#171513` de MARCA.md.
- Medición de peso y capturas sin instalar nada global: suma el gzip de los `<script src>` de `out/index.html` contra un
  build de `git archive master`; Chrome headless por CDP o Playwright en un directorio temporal. El botón costó +1.831
  bytes gzip (límite 2 KB). El e2e completo (Docker + navegador) está en `changes/demos-personalizadas/e2e/` de la raíz.
- 2026-10-15 — El spec pedía ocultar el botón flotante con el CTA final; se implementó con el CTA del hero (`#assistant-cta`). Pendiente de que Paul lo confirme.
- 2026-10-15 — Un 429 sin `estado` conocido (límite genérico por IP) ya no termina la demo: se muestra como error reintentable. Solo los `demo_*` conocidos cierran la conversación (`chat/chatOutcome.ts`).

## 2026-11-27 — Rediseño v3 (redisenio-landing-v3)

- ⚠ 2026-11-27 — **`python3 -m http.server` desde `frontend/out` no sirve `/como-trabajamos` ni `/preguntas`**: Next deja una carpeta con el mismo nombre junto a `como-trabajamos.html` y Python muestra el listado de la carpeta. GitHub Pages sí entrega el `.html` (verificado con `/privacidad`). Para probar en local con URL limpias hace falta un servidor que mapee `/x` a `x.html`.
- ⚠ 2026-11-27 — **Chrome para iOS agrega `__gcruniqueid` a cada `<form>`** antes de que hidrate React: en `npm run dev` aparece la pastilla roja «1 Issue» (error de hidratación) en `HomeDemo`. No afecta producción; se decidió no ponerle `suppressHydrationWarning`.
- Probar en el celular: `cd frontend && npm run dev -- -H 0.0.0.0` y abrir `http://<IP de la Mac>:3000` (`ipconfig getifaddr en0`). El aviso «Cross origin request… allowedDevOrigins» en la terminal es solo advertencia.
- Probar la demo de la home con el build estático: `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 npm run build` + `node scripts/mock-chat-api.mjs`. Ese `out/` no debe publicarse a mano (el CI construye el suyo).
- Grabaciones de pantalla del iPhone (HEVC) no se ven en el navegador de pruebas: `avconvert --source <in> --preset PresetMediumQuality --output <out.mp4>` las pasa a H.264. En esta Mac `swift` falla (`redefinition of module 'SwiftBridging'`) y no hay `ffmpeg`.

## 2026-12-28 — Rediseño v4 (rediseno-landing-v4)

- ⚠ **Turbopack puede recortar texto armado con plantillas concatenadas** (`` `a ${X}` + `b ${Y}` ``): el
  script del `<head>` salió sin un pedazo en el build, y las pruebas unitarias pasaban. Esos scripts van en
  una sola plantilla, y `verify-landing.sh` ejecuta el que quedó en `out/index.html`.
- ⚠ **Next vuelve a escribir `<title>` después de hidratar**, en el idioma en que se sirvió la página.
  `LocaleSync` lo observa y lo corrige.
- ⚠ **Una capa con `opacity: 0` sigue recibiendo clics.** Lleva también
  `pointer-events: none`; si no, tapa los enlaces de abajo. `visibility: hidden` no sirve para los
  productos fuera de turno: los saca del teclado y del lector de pantalla.
- ⚠ **`visibility: hidden` en `body` no oculta a un hijo con `visibility: visible`.** La espera del idioma
  usa `opacity: 0`; con lo otro se veía la portada en inglés antes del español.
- ⚠ **El script del `<head>` corre una sola vez, en la primera página.** Al llegar al inicio desde otra,
  `useProductSteps` vuelve a decidir entre versión fija y apilada.
- ⚠ **`overflow-x: hidden` en `html, body` rompe `position: sticky`.** Va `clip`. Lo mismo pasa al bloquear el
  scroll con `overflow: hidden` en `body`: con el chat abierto la portada quedaba en blanco. Se bloquea en `html`.
- ⚠ **La altura de un teléfono real es menor que la del equipo:** un iPhone de 390 × 844 deja unos 664 px
  con las barras de Safari, y un Android de 360 × 800, unos 640. La portada se mide en `svh` y el e2e
  comprueba en esas medidas que nada se encime, en los dos idiomas (el español es más largo).
- ⚠ **El teclado de un teléfono baja el alto de la ventana en algunos navegadores.** Con
  pantalla táctil o un campo enfocado, la portada solo cambia de versión si también cambió el ancho.
- ⚠ **`next dev` sirve CSS viejo a ratos.** Para juzgar cómo se ve, construir y usar
  `node scripts/serve-out.mjs`.
- Zalando Sans no tiene métricas de reemplazo en Next: el aviso «Failed to find font override values»
  del build es esperado.
- El botón del chat está siempre en computadora; a 900 px o menos se esconde sobre lo que lleve
  `data-hides-launcher` (los productos). No existe en `/demo`. La portada y el pie le dejan 88 px a la derecha.
