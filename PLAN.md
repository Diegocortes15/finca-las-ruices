# Café Tomás y Rosalba — Draft Plan

**Status:** Draft — pending developer approval
**Companion document:** [`BRIEF.md`](./BRIEF.md)

---

## 1. Recommended stack

| Capa | Elección | Razón |
|---|---|---|
| Framework | **Astro 5** | Static-first, casi 0 JS por defecto, "islands" para animaciones puntuales. Perfecto Lighthouse para landing premium. Astro Content Collections cubre el requisito de "contenido editable a futuro". |
| Lenguaje | **TypeScript estricto** | Costo cero, ataja errores en tiempo de compilación. |
| Estilos | **Tailwind CSS v4** | Tokens de diseño en `tailwind.config.ts`, sin fugas de CSS, fácil mantenimiento. **Sin shadcn/ui** — es un sitio de marketing, no app, los componentes son únicos y custom. |
| Tipografía | **EB Garamond** (display) + **Lora** (body) — *self-hosted* | Iniciamos con Cormorant Garamond (Didone de altísimo contraste) pero su asta delgada hacía ilegible el texto a tamaños medios (subtítulos italic, drop-caps, valores de stats). Cambiado a EB Garamond — revival fiel del Garamond histórico siglo XVI con astas mucho más uniformes, más cálido, más "biblioteca decimonónica" — alineado con la dirección "broadside botánica colombiana". Lora se mantiene para body. |
| Dirección estética | **"Broadside botánica colombiana"** | Herbario del siglo XIX × etiqueta de café boutique. Editorial, sin prisa. Oro oxidado y musgo de bosque sobre papel envejecido. Ilustraciones botánicas SVG como elementos estructurales (no decorativos). Asimetría comedida. Composición tipográfica de imprenta antigua. **No** "modern minimal SaaS landing" — esa estética traicionaría la marca. |
| i18n | **Astro i18n nativo** (`astro:i18n`) | ES default + EN bajo `/en/`. Sin librería externa. |
| Animaciones | **GSAP + ScrollTrigger** + **Lenis** (smooth scroll), aisladas en islands React | Calidad "pulida premium" como pediste. Cargado solo cuando entra en viewport. |
| Iconos | **lucide-astro** | Confirmado por el cliente. |
| Contenido | **Astro Content Collections** (Markdown + frontmatter, JSON para config) | Editable por developer reemplazando archivos. Migración a CMS futura es directa. |
| Imágenes | **`astro:assets`** (`<Image>`) | AVIF/WebP automático, responsive, lazy. |
| Mapa | Google Maps embed detrás de `adapters/map.ts` | Confirmado por cliente. Adapter permite swap futuro a SVG/Mapbox. |
| Analytics | **Plausible** (default) o Umami, detrás de `adapters/analytics.ts` | Sin cookies, ligero, sin GDPR. |
| Banner cookies | Componente custom mínimo `<CookieBanner>` | Solo se activa si el usuario interactúa con el mapa o si decidimos que cargue Google Maps eagerly. |
| Hosting (producción futura) | Cloudflare Pages | Gratis, CDN global, ideal Astro estático. **No** se decide ahora — MVP corre local. |
| Repo | Git local desde día 1 (`git init`) | Historia para revertir. Sin remoto por ahora. |

### Justificación frente a alternativas

- ¿Por qué no Next.js? Overkill — no hay backend, no hay datos dinámicos, no hay auth. Next agrega React runtime que no necesitamos en una landing.
- ¿Por qué no WordPress / un page builder? Performance pobre, dependencia de plugins, mantenimiento eterno. No encaja con la propuesta "premium, liviana".
- ¿Por qué no SvelteKit? Astro encaja mejor para sitios mayoritariamente estáticos con islas puntuales. SvelteKit brilla más cuando todo el sitio es app-like.
- ¿Por qué Tailwind y no CSS modules? Velocidad de iteración + tokens centralizados + bundle final pequeño con purge automático.

---

## 2. Information architecture

Una sola página, dividida en secciones con anclas (la barra de navegación es de "smooth scroll" a cada sección):

```
┌─ Hero ───────────────────────────────────────────────────┐
│  Logo · Tagline ("De la Finca Las Ruices a tu taza")     │
│  Foto/video grande de fondo                              │
│  CTA primario: "Pedir por WhatsApp"                      │
│  CTA secundario: "Conoce nuestra historia"  (scroll)     │
│  Switcher idioma ES / EN                                 │
└──────────────────────────────────────────────────────────┘

┌─ Conoce a Tomás y Rosalba ───────────────────────────────┐
│  Foto real de la pareja (cuando esté disponible)         │
│  Biografía: quiénes son, cuántos años llevan en la finca │
│  Cita destacada                                          │
└──────────────────────────────────────────────────────────┘

┌─ La Finca Las Ruices ────────────────────────────────────┐
│  Galería pequeña: paisaje, casita, cafetales             │
│  Datos: altitud, microclima, año de fundación (2021)     │
│  Mapa de Gama, Cundinamarca (Google Maps embed)          │
└──────────────────────────────────────────────────────────┘

┌─ El Proceso ─────────────────────────────────────────────┐
│  Timeline horizontal (desktop) / vertical (mobile)       │
│  Pasos: 1.Cosecha → 2.Despulpe → 3.Fermentación →        │
│  4.Secado → 5.Tostado → 6.Empaque                        │
│  Cada paso: ilustración + foto + texto corto             │
└──────────────────────────────────────────────────────────┘

┌─ El Café ────────────────────────────────────────────────┐
│  Foto del producto (la bolsa)                            │
│  Especificaciones: 340g / 12oz, grano entero,            │
│  tostado medio, origen único                             │
│  Perfil: chocolate · panela · cítricos                   │
│  CTA: "Pedir por WhatsApp"                               │
└──────────────────────────────────────────────────────────┘

┌─ Pedir / Contacto ───────────────────────────────────────┐
│  Botón WhatsApp grande                                   │
│  Formulario de contacto general (mock)                   │
│  Iconos redes sociales (placeholder)                     │
│  Email de contacto del cliente                           │
└──────────────────────────────────────────────────────────┘

┌─ Footer ─────────────────────────────────────────────────┐
│  Logo pequeño · Copyright · Política privacidad ·        │
│  Switcher idioma · "Hecho con amor desde Gama"           │
└──────────────────────────────────────────────────────────┘
```

---

## 3. Component breakdown

Cada componente respeta **Single Responsibility** — un archivo, una cosa.

```
src/components/
├── layout/
│   ├── Navigation.astro          # Barra superior con logo + idiomas + anclas
│   ├── Footer.astro
│   └── LangSwitcher.astro
├── sections/
│   ├── Hero.astro                # Sección 1
│   ├── BiographySection.astro    # Sección 2
│   ├── FarmSection.astro         # Sección 3
│   ├── ProcessSection.astro      # Sección 4
│   ├── ProductSection.astro      # Sección 5
│   └── ContactSection.astro      # Sección 6
├── ui/
│   ├── WhatsAppButton.astro      # CTA reutilizable
│   ├── SocialLinks.astro         # Iconos de redes
│   ├── ProcessStep.astro         # Un paso del proceso
│   ├── BotanicalAccent.astro     # Ilustraciones decorativas (rama, hojas)
│   └── CookieBanner.astro
├── media/
│   ├── MapEmbed.astro            # Wrapper de Google Maps con lazy load
│   └── ResponsiveImage.astro     # Wrapper sobre <Image> de Astro
└── animations/
    └── ScrollReveal.tsx          # Island React con GSAP ScrollTrigger
```

---

## 4. Data / content model

No hay base de datos. Todo el contenido vive en archivos versionados:

```
src/content/
├── config.ts                     # Schemas Zod de las collections
├── site/
│   ├── es.json                   # Tagline, datos de contacto, redes
│   └── en.json
├── biography/
│   ├── es.md
│   └── en.md
├── farm/
│   ├── es.md
│   └── en.md
├── process/
│   ├── es/
│   │   ├── 01-cosecha.md
│   │   ├── 02-despulpe.md
│   │   ├── 03-fermentacion.md
│   │   ├── 04-secado.md
│   │   ├── 05-tostado.md
│   │   └── 06-empaque.md
│   └── en/  (idem)
└── product/
    ├── es.md
    └── en.md
```

**Esquema `site/*.json`:**

```ts
{
  tagline: string;
  whatsapp: { number: string; defaultMessage: string };
  email: string;
  socials: { instagram?: string; facebook?: string; tiktok?: string };
  location: { town: string; department: string; country: string; mapEmbed: string };
}
```

Todo cambio futuro de tagline, número de WhatsApp, redes sociales o textos = editar el archivo y rebuild. Cero código tocado.

---

## 5. Integrations (cada una detrás de un adapter)

```
src/adapters/
├── whatsapp.ts        # buildWhatsAppUrl(number, message) → string
├── analytics.ts       # initAnalytics(), trackEvent(name, props)
└── map.ts             # MapAdapter — interfaz; impl GoogleMapsAdapter
```

**Por qué adapters:** las páginas dependen de la *interfaz*, no del SDK. Si mañana cambiamos Google Maps por un SVG ilustrado, solo se cambia la implementación detrás de `map.ts`. Esto es **Dependency Inversion** aplicado.

---

## 6. Folder structure completa

```
cafe-tomas-y-rosalba/
├── BRIEF.md                  ← este brief
├── PLAN.md                   ← este plan
├── README.md                 ← setup + scripts (se escribe en M1)
├── package.json
├── astro.config.mjs          ← config de i18n, integrations, image
├── tailwind.config.ts        ← tokens (paleta, tipografía, espaciados)
├── tsconfig.json
├── .gitignore
├── .prettierrc
├── .eslintrc.cjs
├── public/
│   ├── fonts/                ← Cormorant + Inter self-hosted
│   ├── images/               ← fotos reales (cuando lleguen) + placeholders
│   ├── favicon/
│   ├── robots.txt
│   └── sitemap.xml           ← auto-generado por @astrojs/sitemap
├── src/
│   ├── components/           ← (ver sección 3)
│   ├── content/              ← (ver sección 4)
│   ├── adapters/             ← (ver sección 5)
│   ├── layouts/
│   │   └── BaseLayout.astro  ← <head>, meta tags, JSON-LD, Nav, Footer
│   ├── pages/
│   │   ├── index.astro       ← landing ES (default)
│   │   └── en/index.astro    ← landing EN
│   ├── lib/
│   │   ├── seo.ts            ← helpers para meta + JSON-LD
│   │   └── i18n.ts           ← helpers de traducción
│   ├── styles/
│   │   └── global.css        ← Tailwind base + tokens
│   └── types/
│       └── content.ts
└── tests/
    └── lighthouse.spec.ts    ← smoke test perf (opcional)
```

---

## 7. Milestones

| # | Milestone | Esfuerzo | Output |
|---|---|---|---|
| M0 | Discovery + Brief + Plan | 1 día | `BRIEF.md`, `PLAN.md` ✅ |
| M1 | Scaffold (Astro + TS + Tailwind), tokens de diseño desde packaging, setup i18n, content schemas, adapters esqueleto | 1 día | proyecto compila, `localhost:4321` muestra "hello world" en ES y EN |
| M2 | Layout base, Navigation, Footer, LangSwitcher, paleta y tipografía aplicadas, BaseLayout con `<head>` SEO | 1–2 días | navegación funcional, branding visible |
| M3 | Hero + BiographySection + FarmSection (con MapEmbed) | 2 días | tres primeras secciones live con placeholders |
| M4 | ProcessSection + ProductSection + ContactSection (con WhatsAppButton funcional) | 2 días | landing completa de pe a pa con placeholders |
| M5 | Animaciones GSAP/Lenis en islands, microinteracciones, ilustraciones botánicas como acentos | 1–2 días | sensación "premium" cumplida |
| M6 | SEO completo (meta + sitemap + robots + JSON-LD), banner cookies, auditoría a11y (axe), auditoría performance (Lighthouse > 95) | 1 día | scores objetivo cumplidos |
| M7 | QA cross-browser (Chrome, Safari, Firefox), responsive (320px / 768px / 1280px / 1920px), README escrito | 0.5 día | listo para presentar al cliente |
| **— GATE —** | **Cliente entrega:** fotos reales, copy final ES + EN, traducción, número WhatsApp, vectoriales del logo | **bloqueado en cliente** | habilita M8 |
| M8 | Reemplazar todos los placeholders por contenido real, último Lighthouse pass, deploy a hosting de producción | 0.5–1 día | sitio en producción 🚀 |

**Total dev (sin bloqueadores externos):** ~8–10 días hábiles.

---

## 8. Out of scope (recordatorio)

(Repetido del brief porque esto es lo que típicamente causa malentendidos al final.)

- E-commerce / pasarela de pago
- CMS con panel admin
- Múltiples productos
- Sesión fotográfica (responsabilidad del cliente)
- Producción de video
- Modo oscuro
- Newsletter
- Feed real de Instagram
- Manual de marca digital formal
- Blog

---

## 9. Open questions (deben resolverse antes de cierto punto)

| Pregunta | Bloquea | Quién resuelve |
|---|---|---|
| Fotografía real de la finca y la familia | Lanzamiento | Cliente |
| Vectoriales del logo (.ai/.svg) | Pulido visual | Diseñador del packaging o re-trazado por dev |
| Copy final ES + EN | Lanzamiento | Cliente + traductor |
| Número de WhatsApp | Lanzamiento | Cliente |
| Email para formulario | M4 | Cliente (o seguir con mock hasta lanzamiento) |
| Plausible vs Umami | M6 | Developer (default Plausible) |
| Hosting de producción | M8 | Developer + cliente |
| Dominio | M8 | Cliente |
| Mantenimiento post-launch | Post-launch | Developer + cliente |
| Google Maps vs SVG ilustrado | M3 | Developer + cliente (recomendación: SVG por estética y performance) |

---

## 10. Aprobación

- [ ] Approve as-is
- [ ] Modify (especificar)
- [ ] Cancel
