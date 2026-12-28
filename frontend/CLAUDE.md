# Landing Page Project

## 📋 Project Overview
Landing de AIworks (consultora de software con IA, Quito) construida con Next.js 16, React 19, TypeScript y Tailwind CSS 4, siguiendo Screaming Architecture.

## 🏗️ Architecture: Screaming Architecture

This project follows **Screaming Architecture** - the folder structure screams what the application does, not what framework it uses.

### Directory Structure

```
frontend/
├── app/                          # Next.js App Router (infraestructura)
│   ├── layout.tsx               # <html>, fuente, script del <head> (idioma y versión de la portada)
│   ├── not-found.tsx            # 404 sin encabezado ni chat: Next la incluye en todas las rutas
│   ├── (sitio)/                 # Páginas públicas; el grupo no cambia las direcciones
│   │   ├── layout.tsx           # Metadata, datos estructurados, encabezado, pie y chat
│   │   ├── page.tsx             # Inicio: productos, cómo trabajamos, precios, contacto
│   │   ├── como-trabajamos/ · preguntas/ · privacidad/ (único lugar con el RUC)
│   │   ├── demo/page.tsx        # /demo#<slug> (sin hash: galería)
│   │   └── wa/                  # Redirecciones a WhatsApp, genérica y por canal
│   ├── consola/page.tsx         # Redirige al portal de clientes; noindex, fuera del sitemap
│   ├── globals.css              # Tokens v4 y clases compartidas
│   ├── home.css · pages.css · chat.css
│   ├── manifest.ts · sitemap.ts
│
├── features/                     # Bloques de negocio (EL NÚCLEO)
│   ├── products/                # Portada: cuatro formas, un producto por tramo de scroll
│   │   ├── lib/stepPlan.ts      # Altura del scroll → producto (puro, con pruebas)
│   │   └── lib/pinned.ts        # Cuándo va la versión fija y cuándo la apilada
│   ├── approach/                # Línea de tiempo y tecnología (#como, #tecnologia)
│   ├── pricing/                 # Precios (#precios)
│   ├── contact/                 # Cierre (#contacto)
│   ├── demo/                    # La página /demo
│   ├── how-we-work/ · faq/ · legal/ # Páginas internas
│
├── shared/
│   ├── components/
│   │   ├── ui/                 # Wordmark, WaRedirect, NotFoundMessage, chat/
│   │   ├── layout/             # SiteHeader, Footer, LanguageSelector, SkipLink
│   │   ├── providers/          # LocaleSync, ScrollToAnchor
│   │   └── seo/                # StructuredData (Organization + Service), FaqStructuredData
│   ├── hooks/                   # useTranslation
│   ├── lib/                     # i18n (es/en), anchorAliases, whatsapp, waChannels, demoSlug, publicUrl
│   ├── store/                   # Zustand: idioma, UI
│   ├── types/ · constants/
│
└── public/                      # CNAME, og-image, íconos del manifest, robots.txt
```

## 🎯 Key Principles

### 1. **Feature-Based Organization**
- Each feature is self-contained in its own folder
- Features contain their own components, hooks, and types
- Easy to locate and modify business logic

### 2. **Screaming Intent**
- Folder names describe business capabilities, not technical layers
- `features/pricing/` tells you more than `components/PricingCard/`
- New developers immediately understand what the app does

### 3. **Dependency Rules**
- Features can use `shared/` code
- `shared/` code cannot depend on features
- Features should not depend on each other (use shared for that)

### 4. **Colocation**
- Keep related code close together
- Component, styles, tests, and types live near each other
- Reduces cognitive load when working on a feature

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router), export estático (`output: "export"`) a GitHub Pages
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + tokens propios en `app/globals.css`
- **Animación**: solo CSS; sin librerías
- **State Management**: Zustand
- **Linting**: ESLint
- **Package Manager**: npm

> `next.config.ts` desactiva `turbopackFileSystemCacheForDev`: la caché de Turbopack en disco
> sirvió dos veces un `globals.css` viejo en `next dev`. Si algo de CSS "no se aplica" en
> local, borra `.next/` y vuelve a arrancar antes de buscar el error en el código.

## 🤖 Skills de diseño

### Instalada y vigente

- **`frontend-design`** (oficial de Anthropic, desde `claude-plugins-official`), en
  `.claude/skills/frontend-design/`: dirección estética, tipografía y clichés a evitar.
- **UI/UX Pro Max** (`npm install -g ui-ux-pro-max-cli`, luego `uipro init --ai claude`).
  Su base de datos se consulta con
  `python3 "$(npm root -g)/ui-ux-pro-max-cli/assets/scripts/search.py" "<consulta>" --domain ux`
  (dominios: `ux`, `landing`, `typography`, `color`, `react`, `web`…; `--stack nextjs`).
  Úsala para pautas de UX, accesibilidad y movimiento. Sus recomendaciones de paleta y
  tipografía son genéricas: las decisiones de marca de abajo mandan.

### Sistema visual (v4, dic 2026)

La idea y las decisiones están en `../changes/rediseno-landing-v4/design.md`; los tokens y su
contraste, al inicio de `app/globals.css`.

- **Blanco, tinta y petróleo.** Sin sombras ni degradados. `--niebla` es el único bloque de color de fondo.
- **Una sola letra**, Zalando Sans. Títulos `.title` con `.title-xl/-l/-m/-s`, peso 400; texto `.lede`,
  `.soft`, `.small`. Sin mayúsculas espaciadas, sin monoespaciada, sin una palabra en color.
- **La audacia va en las formas de la portada**, y en nada más.
- **Contraste**: todo texto ≥ 4,5:1.
- **Anclas**: `#productos`, `#servicios`, `#facturas`, `#idea`, `#como`, `#tecnologia`, `#precios` y
  `#contacto`. Las viejas se resuelven en `shared/lib/anchorAliases.ts`. Si quita o renombra un id,
  agregue su alias y actualice `app/sitemap.ts`.
- **Afirmaciones**: cero cifras inventadas, cero sellos, cero superlativos. Lo que no está construido se
  rotula como ejemplo. `scripts/verify-landing.sh` lo comprueba sobre el build.

### Portada (`features/products/`)

- **Dos versiones del mismo HTML.** Por defecto, apilada. `html.pinned` activa la escena fija; lo pone el
  script del `<head>` y se quita si React no llega en 6 segundos. **Todo cambio se prueba en las dos.**
- Cada forma tiene dos lugares en `products.css`: en la familia (`--f*`) y sola (`--e*`), en fracciones de `--s`.
- Un producto fuera de turno lleva `opacity: 0` y `pointer-events: none`, nunca `visibility: hidden`: así no
  recibe clics, pero el teclado y el lector de pantalla sí llegan, y el foco trae su paso.
- Los enlaces `#producto` los atiende `useProductSteps`, porque un elemento fijo no tiene dónde desplazarse.
- Curvas: `--morph` para las formas, `--out` para lo que aparece. Nada de entradas por sección.

### Idioma

- El HTML sale en inglés. `shared/lib/i18n/locale.ts` decide antes de pintar: elección guardada, luego
  navegador, luego inglés. `LocaleSync` cambia los textos, `lang` y el título.
- El cambio manual va en el encabezado (`LanguageSelector`) y, a 900 px o menos, en el pie (`OtherLanguage`).
- Un texto nuevo va en `en.ts` y en `es.ts`; una página nueva suma su título en `meta` y en `LocaleSync`.
- Los scripts del `<head>` se escriben en una sola plantilla (ver `../docs/caminos.md`, 2026-12-28).

## Rutas /wa

- Son enlaces cortos a WhatsApp para Instagram, Facebook y volantes: abren el chat del negocio
  con un mensaje inicial que dice de dónde viene la persona.
- `/wa` usa el mensaje genérico; `/wa/ig`, `/wa/fb` y `/wa/volante` usan el de su canal.
- Los canales y sus mensajes viven en `WA_CHANNELS` (`shared/lib/waChannels.ts`). Para agregar uno,
  se agrega ahí y la ruta se genera sola.
- Un canal que no existe da 404 (`dynamicParams = false` en `app/(sitio)/wa/[channel]/page.tsx`).
- Las páginas llevan `noindex` y no están en `app/sitemap.ts`: no deben aparecer en buscadores.
- Las pruebas del enlace están en `shared/lib/waChannels.test.ts`.

## 📝 Development Guidelines

### Creating a New Feature

1. Create feature folder: `features/my-feature/`
2. Add components: `features/my-feature/components/`
3. Add hooks if needed: `features/my-feature/hooks/`
4. Define types: `features/my-feature/types.ts`
5. Export main component: `features/my-feature/index.ts`

### Example Feature Structure:
```
features/
└── hero/
    ├── components/
    │   ├── HeroTitle.tsx
    │   ├── HeroSubtitle.tsx
    │   └── HeroCTA.tsx
    ├── hooks/
    │   └── useHeroAnimation.ts
    ├── types.ts
    └── index.ts  (exports Hero component)
```

### Shared Components

Create reusable UI components in `shared/components/ui/`:
- Button, Input, Card, Modal, etc.
- These should be generic and feature-agnostic
- Use composition patterns for flexibility

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📦 Scripts

- `dev` - Start development server
- `build` - Build for production
- `start` - Start production server
- `lint` - Run ESLint
- `test` - Run unit tests (`node --test`, Node >= 24)

## Convenciones de código

- **Todo el código en inglés**: identificadores, nombres de archivos y carpetas, tipos, claves de
  i18n, clases CSS de componentes, comentarios. En español solo el texto visible (valores de
  i18n, `aria-label`, copy) y la documentación.
- **Comentarios mínimos**: el código se lee solo. Solo un "por qué" no obvio, en una línea.
  Nada de comentarios narrativos, banners ni referencias a diseños o decisiones fechadas.
- Se mantienen en español por contrato externo: rutas públicas y anclas (`/privacidad`,
  `#servicios`, `#ejemplos`…), campos JSON de la API (`sesion_id`, `mensaje`…), tokens de
  `globals.css` (`--papel`, `--tinta`, `--marca`…) y claves de `localStorage`.

- **Módulos puros testeados con `node --test`**: se importan con extensión `.ts` y rutas relativas, sin el alias `@/` (Node no lo resuelve); solo `import type` puede usar el alias.

## 🎨 Styling Conventions

- Utilidades de Tailwind para layout; tokens de `globals.css` para color y tipografía.
- Las clases compartidas viven en `@layer components` de `globals.css` y una utilidad las sobrescribe.
  Las de una sola pantalla van en su propio archivo (`products.css`, `home.css`, `pages.css`, `chat.css`).
- No hay `tailwind.config.ts`: Tailwind 4 se configura con `@theme` en `globals.css`.

## 🔄 State Management with Zustand

This project uses **Zustand** for global state management - a lightweight, scalable solution perfect for modern React applications.

### Why Zustand?
- Minimal boilerplate compared to Redux
- TypeScript-first with excellent type inference
- No providers needed - works directly with hooks
- Small bundle size (~1kb gzipped)
- Built-in devtools support

### Store Structure

Create stores in `shared/store/` for global state or within features for feature-specific state:

```
shared/
└── store/
    ├── useUIStore.ts         # UI state (modals, sidebar, etc.)
    ├── useUserStore.ts       # User data and auth
    └── useFormStore.ts       # Form state if needed

features/
└── contact/
    └── store/
        └── useContactStore.ts  # Contact form specific state
```

### Creating a Store

**Example: UI Store**
```typescript
// shared/store/useUIStore.ts
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface UIState {
  isMenuOpen: boolean;
  isModalOpen: boolean;
  modalContent: string | null;
  toggleMenu: () => void;
  openModal: (content: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      isMenuOpen: false,
      isModalOpen: false,
      modalContent: null,
      toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
      openModal: (content) => set({ isModalOpen: true, modalContent: content }),
      closeModal: () => set({ isModalOpen: false, modalContent: null }),
    }),
    { name: 'UIStore' }
  )
);
```

### Using Stores in Components

```typescript
// In any component
import { useUIStore } from '@/shared/store/useUIStore';

export function Header() {
  const { isMenuOpen, toggleMenu } = useUIStore();

  return (
    <button onClick={toggleMenu}>
      {isMenuOpen ? 'Close' : 'Open'} Menu
    </button>
  );
}
```

### Best Practices

1. **Keep stores focused**: One store per domain (UI, User, Form, etc.)
2. **Colocate feature stores**: Feature-specific state lives in the feature folder
3. **Use selectors for optimization**: `const isMenuOpen = useUIStore(state => state.isMenuOpen)`
4. **Actions in the store**: Keep all state mutations as store methods
5. **TypeScript everything**: Always type your store interfaces
6. **Use devtools in development**: Wrap stores with `devtools()` middleware

### Zustand + Server Components

With Next.js App Router, remember:
- Zustand works in **Client Components** only (use `'use client'` directive)
- For server-side data, use Server Components and pass props
- Use Zustand for client-side interactive state only

## 🧪 Testing Strategy (Future)

- Unit tests: Feature-specific logic and hooks
- Integration tests: Feature flows
- E2E tests: Critical user journeys

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Screaming Architecture](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html)
- [Vercel Skills](https://skills.sh)

## 🤝 Contributing

When adding new features:
1. Follow the feature-based structure
2. Keep features independent
3. Use shared components for reusable UI
4. Document complex logic
5. Use TypeScript strictly

## ⚠️ Important Instructions for AI Assistants

### Documentation Files
- **DO NOT** create summary documentation files (like OPTIMIZATIONS.md, SUMMARY.md, CHANGES.md, etc.) unless explicitly requested by the user
- Only create .md files when the user specifically asks for documentation
- Focus on code changes and verbal summaries instead of generating additional documentation files

---

**Last Updated**: 2026-12-28
**Version**: 4.0.0
