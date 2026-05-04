# Café Tomás y Rosalba

Landing page MVP bilingüe (ES/EN) para **Café Tomás y Rosalba — Finca Las Ruices** (Gama, Cundinamarca, Colombia). Café de origen único promocionado para venta directa por WhatsApp.

Para alcance, decisiones de stack y bloqueadores de lanzamiento ver [BRIEF.md](./BRIEF.md) y [PLAN.md](./PLAN.md).

## Stack

- **Astro 5** (static-first, islands para animaciones)
- **TypeScript** estricto
- **Tailwind CSS v4** vía `@tailwindcss/vite`
- **Astro Content Collections** (Markdown + JSON, contenido editable por archivos)
- **Astro i18n** nativo — `es` (default) + `en` bajo `/en/`
- **@lucide/astro** para iconografía
- **@fontsource/cormorant-garamond** + **@fontsource/inter** (fuentes self-hosted)
- **@astrojs/sitemap** para sitemap multilingüe

## Setup

```bash
npm install
npm run dev      # http://localhost:4321 (es) y /en (en)
```

## Scripts

| Script | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción a `dist/` |
| `npm run preview` | Servir el build de producción local |
| `npm run astro` | CLI de Astro (`npm run astro -- check`, `add`, etc.) |

## Estructura

```
src/
├── adapters/         # Integraciones externas detrás de interfaces (whatsapp, analytics, map)
├── components/       # UI por dominio (layout, sections, ui, media, animations)
├── content/          # Contenido editable (Markdown + JSON, bilingüe)
├── content.config.ts # Schemas Zod de Content Collections
├── layouts/          # Layouts compartidos (BaseLayout)
├── lib/              # Helpers puros (i18n, seo)
├── pages/            # Routing — index.astro (es), en/index.astro (en)
├── styles/           # Tailwind theme + tokens de marca
└── types/            # Tipos compartidos
```

## Cómo editar contenido

Toda la copia y los datos del sitio viven en `src/content/`. No se necesita CMS.

| Archivo | Qué edita |
|---|---|
| `src/content/site/site.json` | Tagline, número WhatsApp, email, redes, ubicación, mapa |
| `src/content/biography/{es,en}.md` | Biografía de Tomás y Rosalba |
| `src/content/farm/{es,en}.md` | Información de la Finca Las Ruices |
| `src/content/process/{es,en}/*.md` | Pasos del proceso (cosecha → empaque) |
| `src/content/product/{es,en}.md` | Especificaciones del producto |

Para cambiar la **paleta o tipografía**, editar los tokens `@theme` en `src/styles/global.css`.

## Variables de entorno

Aún no se usan (MVP local). Cuando se active analytics o email transaccional, documentar aquí:

```env
PUBLIC_PLAUSIBLE_DOMAIN=
PUBLIC_WHATSAPP_NUMBER=
```

## Estado actual

- [x] **M0** Discovery + Brief + Plan
- [x] **M1** Scaffold + tokens + i18n + content schemas + adapters esqueleto
- [ ] **M2** Layout + Hero + Navigation + Footer
- [ ] **M3** Secciones de storytelling (Bio + Finca + Proceso + Producto)
- [ ] **M4** Animaciones + mapa + WhatsApp CTA
- [ ] **M5** SEO completo + cookie banner + a11y + perf
- [ ] **M6** QA cross-browser + responsive + Lighthouse
- [ ] **M7** Bloqueadores externos resueltos (fotos reales, copy final, vectoriales, número WhatsApp)
- [ ] **M8** Deploy a producción

## Bloqueadores de lanzamiento

Ver [BRIEF.md § 14 Open questions](./BRIEF.md#14-open-questions). Los de mayor prioridad:

1. Fotografía real (las imágenes provistas son AI-generated → no publicables)
2. Vectoriales del logo (.ai/.svg)
3. Copy final ES + EN
4. Número de WhatsApp del cliente
