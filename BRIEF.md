# Café Tomás y Rosalba — Client Brief

**Customer:** Café Tomás y Rosalba — Finca Las Ruices (Gama, Cundinamarca, Colombia)
**Developer:** Diego Cortés
**Date:** 2026-05-03
**Status:** Draft — pending developer approval

---

## 1. Summary

Landing page MVP, bilingüe (español + inglés), para **Café Tomás y Rosalba**, una marca de café de origen único producido en la **Finca Las Ruices** en Gama, Cundinamarca. El sitio se centra en *storytelling* sobre la familia productora (Tomás y Rosalba), el proceso artesanal y el origen geográfico, con un CTA único: **pedir café por WhatsApp**. No incluye carrito ni pasarela de pago — la venta se cierra por conversación directa.

Es un MVP: el contenido (textos e imágenes) debe poder editarse fácilmente a futuro reemplazando archivos del proyecto.

## 2. Goals & success criteria

- **Primary goal:** construir presencia de marca digital y generar pedidos directos por WhatsApp.
- **Goal secundario:** preparar terreno para futura exportación (por eso versión en inglés).
- **How we'll know it worked:** flujo constante de pedidos por WhatsApp, mensajes de turistas/cafeteros internacionales y construcción de identidad digital coherente con el packaging físico.
- **Target launch date:** sin fecha límite definida (no urgente).
- **Target audience:**
  - Consumidor final colombiano (urbano, Bogotá principalmente)
  - Turistas extranjeros y cafeteros internacionales que visitan Bogotá
  - Futuro: distribuidores y compradores B2B internacionales (preparación para exportar)
- **Expected traffic:** bajo en lanzamiento (productor pequeño, sin presupuesto de pauta inicial); crecimiento orgánico esperado vía SEO + redes sociales del cliente.

## 3. Scope

### In scope

- Landing page (one-page) con secciones bien definidas.
- Bilingüe ES (default) + EN, con switcher visible.
- Hero con identidad de marca, tagline y CTA WhatsApp.
- Sección "Conoce a Tomás y Rosalba" — biografía humana.
- Sección "La Finca Las Ruices" — ubicación + mapa de Gama, Cundinamarca.
- Sección "El Proceso" — timeline ilustrada del proceso (cosecha → despulpe → fermentación → secado → tostado → empaque).
- Sección "El Café" — especificaciones del producto único actual (340g/12oz, grano entero, tostado medio, perfil chocolate/panela/cítricos).
- Sección de contacto: CTA WhatsApp + formulario de contacto general (mock por ahora) + iconos de redes sociales (placeholder hasta que el cliente las cree).
- Footer con créditos, política de privacidad, switcher de idioma.
- Banner de cookies (requerido por uso de Google Maps embebido).
- SEO completo: meta tags, Open Graph, sitemap, structured data Schema.org (Organization + LocalBusiness + Product).
- Accesibilidad WCAG 2.1 AA.
- Animaciones sutiles al scroll, pulidas (estilo "premium").
- Modo claro únicamente.
- Mobile-first.
- Contenido en archivos editables (Markdown / JSON) — sin CMS pero estructurado para facilidad futura.

### Out of scope

- E-commerce real (carrito, checkout, pasarela de pago Wompi/Bold/Stripe).
- Cálculo automático de envíos / integración con Servientrega/Coordinadora.
- Inventario en tiempo real.
- Múltiples productos / catálogo (por ahora hay UN solo producto).
- CMS con panel administrativo para que el cliente edite directamente desde web.
- Blog / sección de noticias.
- Cuentas de usuario / login.
- Producción de video profesional (ni en hero ni en proceso).
- **Sesión fotográfica profesional** (responsabilidad del cliente, ver Open Questions).
- Modo oscuro.
- Suscripción a newsletter.
- Embeds de feed real de Instagram/Facebook (solo iconos/links).
- Manual de marca digital formal (paleta hex, tipografías, espaciados — se infieren del packaging existente).

## 4. Site type & architecture

- **Type:** Landing page (single page, multi-section).
- **Pages:**
  - `/` — landing en español (idioma por defecto)
  - `/en/` — landing en inglés
- **Languages:** `es` (default) + `en`. Traducción **manual** en archivos paralelos, no automática.
- **CMS needed:** No. Contenido en archivos Markdown / JSON dentro del repo (Astro Content Collections) — editable por desarrollador.

## 5. Functionality

- **WhatsApp CTA** → adapter `adapters/whatsapp.ts` que construye URL `https://wa.me/<numero>?text=<mensaje>`. Número de teléfono en variable de entorno o config (TBD).
- **Formulario de contacto general** → mock por ahora; destino email TBD.
- **Mapa** → Google Maps embebido (decisión del cliente). Adapter `adapters/map.ts` para poder cambiar a SVG ilustrado o Mapbox sin tocar componentes.
- **Analytics** → Plausible **o** Umami (a decidir; default sugerido: **Plausible** por madurez). Adapter `adapters/analytics.ts`.
- **Switcher de idioma** ES/EN.
- **Banner de cookies** (requerido por Google Maps).
- **No:** auth, payments, bookings, search, comments, chat, newsletter.

## 6. Branding & design

- **Brand assets:**
  - Logo y empaque: **disponibles solo en PNG/JPG**. Vectoriales (.ai/.svg) **NO** disponibles. → Bandera roja, ver Open Questions.
  - Paleta inferida del packaging: kraft / crema cálida (~#E8DFC9), dorado (~#C7A85C), verde bosque (~#2D4A2A), marrón cálido (~#6B4F2A).
  - Tipografía inferida: serif clásica romana (Trajan-like) para headers + serif secundaria para detalles. *Para web, usar combinación equivalente: ej. **Cormorant Garamond** o **Playfair Display** (headers) + **Inter** o **Lora** (cuerpo).*
- **Reference sites:** ninguno provisto explícitamente; el packaging existente actúa como referencia visual primaria.
- **Design taste:**
  - **Rústico-artesanal premium** (kraft, ilustraciones botánicas, dorado) **+** **Minimal moderno** (composición limpia, mucho espacio, jerarquía clara).
  - NO es estilo "letrero de pueblo"; es estilo "boutique de café especial".
- **Light / dark mode:** light only.
- **Animations:** sutiles al scroll, pulidas (fade-in, parallax suave, reveal por secciones). Sin sobrecarga.
- **Existing design file:** ninguno (no hay Figma).
- **Iconos:** **Lucide** (línea minimalista). Las ilustraciones decorativas (rama de café, hojas, pájaro, casita) se reutilizan del packaging — necesitan vectorizarse.

## 7. Content

- **Copy source:** cliente (pendiente de entrevista). El developer puede pulir/redactar a partir de inputs del cliente.
- **Status of copy:** **TBD** — no hay textos definitivos. Se construirá con placeholders y se reemplazará cuando el cliente provea.
- **Imagery source:**
  - ⚠️ Las imágenes provistas hasta ahora **son generadas por IA** (retratos AI de "Tomás y Rosalba", escena AI de la finca con cartel) más un mockup limpio del empaque que puede o no ser AI.
  - **Decisión MVP (2026-05-04):** durante la demo al cliente, se usan estas imágenes AI como *imágenes referenciales* (`public/images/{tomas-rosalba,finca-paisaje,product-bag}.png`) con leyenda visible *"Imagen referencial · MVP — será reemplazada con fotografía profesional"* para que el demo se sienta vivo.
  - **Imagery para producción:** **fotografía real** de Tomás y Rosalba, la finca, el proceso y el producto. **No se lanza con AI** — ver bloqueadores en Open Questions.
- **Translation:** manual (ES → EN), por el cliente o un traductor profesional.

## 8. Integrations

| Servicio | Adapter | Estado |
|---|---|---|
| WhatsApp | `adapters/whatsapp.ts` | Por implementar — número TBD |
| Google Maps embed | `adapters/map.ts` | Por implementar — confirmado por cliente |
| Plausible / Umami | `adapters/analytics.ts` | Por implementar — proveedor TBD |
| Iconos redes sociales | Componente `SocialLinks.astro` | Placeholder — links TBD |

Toda integración externa vive detrás de un adapter para cumplir Dependency Inversion: las páginas dependen de la interfaz, no del SDK directo.

## 9. Technical

- **Hosting:** **localhost** durante desarrollo (build local con `npm run dev`). **Producción TBD** — recomendación cuando se decida lanzar: Cloudflare Pages (free tier, CDN global, ideal para Astro estático).
- **Domain:** TBD — no registrado.
- **Email service:** TBD (mock por ahora). Cuando se active formulario, recomendación: **Resend** (free tier 100 emails/día, fácil setup).
- **Repo:** **local Git** desde el día 1 (sin GitHub remoto por ahora). Crear `.gitignore`, hacer commits frecuentes con conventional commits.
- **Staging environment:** N/A en MVP.
- **CI:** N/A (sin GitHub).
- **Error monitoring:** ninguno en MVP.

## 10. SEO, accessibility & compliance

- **SEO scope:** **Completo**:
  - Meta tags por idioma (title, description, canonical, hreflang).
  - Open Graph / Twitter Cards (preview en WhatsApp y redes).
  - `sitemap.xml` y `robots.txt`.
  - Structured data JSON-LD: `Organization`, `LocalBusiness` (con dirección Gama, Cundinamarca), `Product`.
  - Mobile-friendly + Core Web Vitals como criterio de aceptación.
- **Accessibility target:** WCAG 2.1 AA (contraste ≥ 4.5:1, navegación por teclado completa, alt text en todas las imágenes, foco visible, semántica HTML correcta).
- **GDPR / cookie banner:** **Sí** — requerido por uso de Google Maps embebido (carga cookies de Google).
- **Privacy policy & terms:** drafted desde plantilla por el developer; ajustes legales bajo responsabilidad del cliente.
- **Industry compliance:** ninguno especial.

## 11. Performance targets

- **LCP:** < 2.5s
- **CLS:** < 0.1
- **INP:** < 200ms
- **Mobile-first:** sí (la mayoría del tráfico colombiano es móvil).
- **PWA / offline:** no.
- **Imágenes:** servidas vía `<Image>` de Astro (responsive, formats AVIF/WebP, lazy loading).
- **Fonts:** self-hosted (no Google Fonts CDN para no romper privacy).
- **JS bundle:** mínimo. Animaciones de scroll en islands de Astro (React/Vanilla con GSAP/Lenis solo donde se usen).

## 12. Ownership & handover

- **Code owner after launch:** Developer (Diego) por ahora; transferencia al cliente TBD.
- **Repo owner:** local en máquina del developer; sin remoto.
- **Account ownership:**
  - Hosting: TBD (recomendado: a nombre del cliente desde día 1 cuando se contrate)
  - Dominio: TBD (recomendado: a nombre del cliente)
  - Analytics: TBD
- **Maintenance plan:** **TBD**.
- **Documentation expected:**
  - `README.md` con setup, scripts, variables de entorno, deploy.
  - `BRIEF.md` (este documento).
  - `PLAN.md` (plan de implementación).

## 13. Budget & timeline

- **Budget band:** **Medio** — animaciones pulidas. (Rango aproximado: $1.5M – $4M COP, aunque no se ha cerrado número exacto).
- **Inclusión de hosting/dominio/mantenimiento en presupuesto:** **TBD**.
- **Timeline:** sin fecha límite. Estimado interno (puede variar):
  - Discovery: 1 día (completado)
  - Scaffold + tokens + i18n: 1 día
  - Layout + Hero + Nav + Footer: 1–2 días
  - Secciones de storytelling: 2–3 días
  - Animaciones + mapa + WhatsApp: 1–2 días
  - SEO + a11y + cookies + auditoría perf: 1 día
  - QA cross-browser + responsive: 0.5 día
  - **Total dev:** ~8–10 días hábiles, sin contar bloqueadores externos.

## 14. Open questions

> Esta sección es lo que **bloquea el lanzamiento**. El sitio se puede *construir* con placeholders, pero no se publica hasta resolver al menos los marcados como BLOQUEADOR.

### Bloqueadores de lanzamiento

- **🚩 [BLOQUEADOR] Fotografía real:** las imágenes actuales (retratos de Tomás y Rosalba, mockups con familia) son AI-generated. Una marca cuya propuesta es *autenticidad* y *origen único* no puede lanzar con retratos AI. Requiere sesión fotográfica en la finca de Gama (medio día, fotógrafo local ~$300k–800k COP) o mínimo fotos del cliente con celular en buena luz natural.
- **🚩 [BLOQUEADOR] Vectoriales del logo y las ilustraciones del packaging:** actualmente solo PNG. Pedir originales (.ai/.svg) al diseñador del packaging, o re-trazar a SVG.
- **🚩 [BLOQUEADOR] Copy real para todas las secciones:** entrevista al cliente para reunir historia de Tomás y Rosalba, descripción del proceso paso a paso, descripción del producto.
- **🚩 [BLOQUEADOR] Traducción al inglés** del copy (manual).
- **🚩 [BLOQUEADOR] Número de WhatsApp del cliente.**

### No bloqueadores pero pendientes

- Email del cliente para formulario de contacto (mock por ahora).
- Decisión Plausible vs Umami (default sugerido: Plausible).
- Hosting de producción.
- Dominio (verificar disponibilidad de varios candidatos: `cafetomasyrosalba.com`, `cafefincalasruices.com`, `tomasyrosalba.coffee`, etc.).
- Plan de mantenimiento post-launch.
- Confirmación: ¿mantener Google Maps embebido o cambiar a SVG ilustrado de Gama (más liviano, sin cookies, más alineado al estilo botánico)?
- ¿Las redes sociales se crearán antes del lanzamiento o se lanzan los iconos sin links activos?

## 15. Sign-off

- **Customer approved:** pending — el desarrollador presenta este brief al cliente.
- **Developer approved:** pending — siguiente paso de este flujo.
