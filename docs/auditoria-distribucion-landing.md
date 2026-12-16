# Auditoría de distribución — landing (home)

> 2026-12-15 · **estado: aplicada; revisada a ojo en celular y escritorio** · rama `feat/landing-distribucion` (desde `master` @ 8c9b1a0) · `/pg-frontend`, profundidad **polish**.
> **Sin verificación con herramienta:** no hay Playwright ni navegador disponible en esta sesión. Todo lo de abajo sale de leer el código y de `pg frontend auditar`; las medidas marcadas «estimado» no se midieron en pantalla.

## Alcance

Pedido de dirección: orden, tamaño y espacio entre secciones, y cómo se lee en el celular.
Fuera de alcance (no se tocan): precios, número de WhatsApp, RUC (vive solo en `/privacidad`), páginas legales, colores y tokens de `frontend/app/globals.css`.

## Pre-flight

**Preservo**
- Paleta v3 completa: `--papel`, `--tinta`, `--marca`, `--noche`, `--marca-clara`… (`globals.css:3-25`); tono por sección con `data-tone` y `.tone-night` (`globals.css:90-98`).
- Tipografía: Bricolage Grotesque (display), Geist, Geist Mono (`globals.css:79-81`).
- Orden y tonos de la home: hero → `#servicios` → `#demo` → `#precios` → `#contacto` (`app/page.tsx:26-34`; `changes/redisenio-landing-v3/specs/landing-home/spec.md:8,15`; ADR-001).
- Anclas, `id="assistant-cta"`, 16 `href`, 7 `id`, 1 `form` (conteo «antes», archivos de la home).
- Movimiento (`.w*`, amanecer, destello) y `prefers-reduced-motion`.

**Introduzco** (solo distribución): valores de padding/gap/tamaño en `globals.css`, un `min-height` del hero, tamaños de 11 px → 12 px. Ningún token nuevo ni color nuevo.

## Hallazgos

Severidad: Piso / Reflejo / Acabado (ver `signos.md` de la skill).

### Espacio entre secciones
| # | Dónde | Hoy | Problema | Sev. |
|---|---|---|---|---|
| E1 | `.screen` `globals.css:431-433` | 160 px arriba y abajo (320 px entre contenidos de dos pantallas) | Pasa el rango 80-144 de landing; las dos claras (`#servicios`, `#precios`) quedan muy separadas aunque la oscura ya marca el corte | Reflejo |
| E2 | `.screen` móvil `globals.css:508-510` | 96 px + 96 px = 192 px entre contenidos | En el techo del rango móvil (56-96) y sumado dos veces | Reflejo |
| E3 | `.closing-wrap` `globals.css:482-485` y `:547-550` | 176 / 120 px; móvil 96 / 96 | 176 y 120 fuera de la escala; arriba y abajo desiguales sin motivo | Acabado |
| E4 | `gap-[72px]` en `PainPoints.tsx:20`, `Pricing.tsx:18`; `gap-[88px]` en `HomeDemo.tsx:119` | 72 / 88 px | Fuera de la escala 4-8-…-64-80-96 | Acabado |
| E5 | `.hero-line-b` / `.hero-b2` `globals.css:384,413,422` | márgenes 18, 14, 66 px | Fuera de escala; el sangrado móvil del hero (66) no coincide con `.indent-step` móvil (24) | Acabado |

### Tamaño
| # | Dónde | Hoy | Problema | Sev. |
|---|---|---|---|---|
| T1 | `.price-figure` `globals.css:476-481` | 216 px fijo en escritorio, 124 px en móvil | Con cifras de 3 dígitos («169», «89», «49») y tres columnas, la columna mide ≈ (ancho − 208) / 3: a 1024 px son ≈ 272 px y la cifra (≈ 320 px, **estimado**) no cabe. `html, body { overflow-x: hidden }` (`:108-111`) lo esconde en vez de mostrar scroll, así que se vería cortada | Piso (probable; no medido) |
| T2 | `texto-menor-12px` | `globals.css:573` (hora del chat), `Hero.tsx:81`, `HomeDemo.tsx:97,200,217,231` | 11 px | Piso |
| T3 | `.sample-label` móvil `globals.css:207` | 0.6875rem = 11 px | Mismo caso que T2 (el script no lo marca por estar en rem) | Piso |
| T4 | `.hero` `globals.css:367-369,404-407` | `min-height` fijo 880 px / 844 px | No usa `svh`: en un teléfono bajo el hero queda más alto que la pantalla; en uno alto sobra aire | Reflejo |

### Lectura en el celular
| # | Dónde | Problema | Sev. |
|---|---|---|---|
| M1 | `HomeDemo.tsx:119-235` + `.demo-grid` móvil | En una columna el orden es pestañas → guion → formulario «Ahora pregúntele usted» → nota → **registro de orden** → «confianza». El registro es lo que explica «IA con orden» y queda al final de la pantalla más larga de la home | Reflejo |
| M2 | `Hero.tsx:43-75` | En móvil el CTA va antes que la burbuja de ejemplo y la burbuja queda bajo el pliegue, junto con el botón «repetir» (estimado; no medido) | Acabado |
| M3 | `.price-grid` móvil `globals.css:534-546` | Tres cifras de 124 px en escalera (0 / 36 / 72 px) apiladas: ≈ 800 px solo de precios (estimado). El tercero pierde 72 px de ancho | Acabado |
| M4 | `.display-l` / `--d-l` mínimo 52 px (`globals.css:28`) | Titulares de `#demo` y `#contacto` a 52 px en 375 px de ancho; no se midió si alguna palabra larga en español desborda | Sin verificar |

### Orden de secciones
- No se propone cambio. El orden y los tonos están fijados por el spec `landing-home` y el ADR-001 (aprobado por dirección el 2026-11-27). Reordenar exige cambiar spec, `sitemap`/anclas y las pruebas de `verify-landing.sh`. Si dirección quiere otro orden, es su decisión antes de editar.

### Reflejos que se conservan (con razón)
- `✓✓` (`Hero.tsx:78`, `HomeDemo.tsx:201`) y `↻`: glifos funcionales de la marca (doble check de WhatsApp, el amanecer nace ahí). Se conservan.
- `.press:hover { scale(.97) }`, `.option-row:hover` 6 px: decisiones de movimiento ya aprobadas; no son de distribución.

## Conteo «antes» (`pg frontend contar`, archivos de la home)

`href=16 · form=1 · name=0 · id=7 · data-testid=0`

## Dirección propuesta (polish)

Mismo concepto, mismos colores y copy; solo ritmo y tamaños.

1. **Espaciado** (`globals.css`): `.screen` 160 → 128 px escritorio y 96 → 72 px móvil; `.page-screen` en proporción (96/160 → 80/128; móvil 48/96 → 40/72); `.closing-wrap` 128 arriba / 96 abajo (móvil 72 / 72); gaps 72 → 64 y 88 → 80 (móvil 48 se queda); márgenes del hero a la escala (18 → 16, 14 → 16, 66 → 64).
2. **Tamaño**: `.price-figure` fluido, `min(216px, 15vw)` en escritorio y `min(124px, 30vw)` en móvil (mismas cifras, mismo texto); todo 11 px → 12 px (T2, T3); hero `min-height` con `svh` (`max(640px, min(880px, 100svh))` y el equivalente móvil).
3. **Celular**: en `#demo`, el registro sube antes del formulario con `order` solo en móvil (el DOM y el orden del lector de pantalla no cambian) — **opcional, dime si lo quieres**; la escalera de precios en móvil baja a 0 / 24 / 48 px.
4. **Orden de secciones**: sin cambios.

Archivos a tocar: `frontend/app/globals.css`, `frontend/features/hero/components/Hero.tsx` (11 → 12 px), `frontend/features/demo/components/HomeDemo.tsx` (11 → 12 px, gap y, si dices que sí, el `order`), `frontend/features/pain-points/components/PainPoints.tsx` y `frontend/features/pricing/components/Pricing.tsx` (solo el `gap`). Nada de i18n, `Footer`, `privacidad` ni constantes de contacto.

## Verificación prevista

`pg frontend contar` debe dar los mismos 16 / 1 / 7; `pg frontend auditar` sin Piso; `npm run build`, `npm test` y `scripts/verify-landing.sh`. Sin navegador, el resultado visual queda **no verificado**: lo ideal es que el equipo lo mire en el celular con `npm run dev -- -H 0.0.0.0` (ver `docs/caminos.md`, 2026-11-27).

## Qué falta del cliente

Nada para esta pasada. No hay cifras, logos ni testimonios nuevos.

## Resultado (opción B aplicada, 2026-12-15)

Cambios en `globals.css`, `Hero.tsx`, `HomeDemo.tsx`, `PainPoints.tsx` y `Pricing.tsx`. No se tocó el orden de las secciones ni el punto 3 opcional (`order` en `#demo`, móvil).

- E1-E2: `.screen` 160 → 128 px (escritorio) y 96 → 72 px (móvil); `.page-screen` 80/128 y 40/72.
- E3: `.closing-wrap` 128/96 (móvil 72/72).
- E4-E5: gaps 72 → 64 y 88 → 80; márgenes del hero 18 → 16, 14 → 16, 66 → 64 (el cálculo móvil del titular pasa de 106 a 104 px).
- T1: `.price-figure` `min(216px, 15vw)` y, en móvil, `min(124px, 34vw)`; escalera móvil 0 / 24 / 48 px (M3).
- T2-T3: todo 11 px → 12 px (`text-xs` en Hero y HomeDemo; `.chat-bubble-time` y `.sample-label`).
- T4: hero `min-height` `max(640px, min(880px, 100svh))` (móvil con 844 px).
- Sin cambio: M1 (registro de `#demo` en móvil), M2, M4 y el orden de secciones.

**Conteo después:** idéntico al «antes» (`href=16 · form=1 · name=0 · id=7 · data-testid=0`).
**Auditoría después:** sin Piso; quedan 4 Acabado (`fuera-de-escala-4px`, no son de distribución) y 2 Reflejo conservados (`✓✓`, `↻`).
**Comprobaciones:** `npm run lint` sin errores; `npm test` 120/120; `npm run build` compila; `scripts/verify-landing.sh` 43 pasan, 0 fallan.

**No verificado visualmente** (sin navegador): que la cifra del precio quepa entre 901 y 1200 px, el hero en un teléfono bajo, desbordes de titulares de 52 px a 375 px y que 128 px entre pantallas se vea bien. La revisión a ojo está al final.

Commits propuestos (los hace la persona):
1. `fix(layout): tighten section spacing and fluid price figure`
2. `docs: add landing distribution audit`

**Revisión en el celular (2026-12-15):** Katty la abrió en su teléfono con `npm run dev -- -H 0.0.0.0` y se ve bien. Queda sin revisar en escritorio (901-1200 px) y con otros tamaños de teléfono.

**Revisión en escritorio (2026-12-15):** Katty la abrió en el navegador de la Mac, angostando la ventana, y se ve bien. Sin comprobación con herramienta: es revisión a ojo de la persona.
