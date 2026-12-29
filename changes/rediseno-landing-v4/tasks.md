# Tasks: rediseno-landing-v4

## 1. Idioma
- [x] 1.1 Idioma por navegador y elección recordada (3 h, M)
  - Archivos: `frontend/shared/lib/i18n/**`, `frontend/shared/store/useLanguageStore.ts`, `frontend/shared/components/{providers/LocaleSync,layout/LanguageSelector}.tsx`, `frontend/app/layout.tsx`
  - Consume: nada
  - Produce: la página en el idioma del visitante antes del primer pintado
  - REQ: REQ-7, REQ-8
  - Pasos:
    1. Probar el script del `<head>` con `npm test` y luego sobre el build
  - Terminado cuando:
    - cmd: npm --prefix frontend test

## 2. Portada
- [x] 2.1 Cuatro formas, un producto por tramo y campo de la idea (8 h, L)
  - Archivos: `frontend/features/products/**`, textos es/en
  - Consume: 1.1
  - Produce: la escena fija y su versión apilada
  - REQ: REQ-1, REQ-2, REQ-3, REQ-4, REQ-5, REQ-6
  - Pasos:
    1. Probar `stepPlan` antes de escribirlo
    2. Componer a 1440 px, 390 px y 360 px en los dos idiomas
  - Terminado cuando:
    - cmd: bash scripts/e2e-landing.sh
- [~] 2.2 Verla en teléfonos reales (1 h, S)
  - Archivos: ninguno
  - Consume: 2.1
  - Produce: visto bueno en iPhone y en un Android modesto
  - REQ: REQ-2
  - Pasos:
    1. Abrir la página en ambos y recorrerla
  - Terminado cuando:
    - humano: se ve fluida y completa en los dos

## 3. Resto del sitio
- [x] 3.1 Cómo trabajamos, precios, contacto, páginas internas, chat y buscadores (5 h, M)
  - Archivos: `frontend/features/{approach,pricing,contact,demo,how-we-work}/**`, `frontend/app/**`, `frontend/shared/components/**`
  - Consume: 1.1
  - Produce: una sola identidad en todo el sitio
  - REQ: REQ-5, REQ-9, REQ-10
  - Pasos:
    1. Construir y correr las comprobaciones del build
  - Terminado cuando:
    - cmd: bash scripts/verify-landing.sh
