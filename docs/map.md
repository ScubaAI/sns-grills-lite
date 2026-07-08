# Mapa maestro — SnS Grills Mérida
> Última actualización: **2026-07-07**  
> Stack: Next.js 15 · React 19 · TypeScript 6 · Tailwind 4 · Sanity · BTCPay · GSAP

---

## 1. Estructura de carpetas

```
sns-grills-lite/
├── .env.example                  # Variables requeridas (plantilla)
├── .env.local                    # Variables locales (no commiteado)
├── .eslintrc.json                # Reglas ESLint + TypeScript
├── .gitignore
├── .prettierrc                   # Prettier + plugin tailwindcss
├── LICENSE
├── README.md
├── middleware.ts                 # Auth/redirects de Next.js
├── next-env.d.ts
├── next.config.ts                # Imágenes remotas, redirects, headers
├── package.json                  # v1.0.0 — scripts: dev, build, lint, test
├── postcss.config.js
├── tailwind.config.ts            # Design tokens, fuentes, animaciones
├── tsconfig.json
│
├── app/                          # Next.js App Router (raíz)
│   ├── error.tsx                 # Error boundary global
│   ├── globals.css               # Imports de tokens, animaciones, utilities
│   ├── layout.tsx                # Root layout (fonts, providers, SEO base)
│   ├── manifest.ts               # Web App Manifest (PWA)
│   ├── not-found.tsx             # Página 404
│   ├── providers.tsx             # Proveedores globales (Lenis, etc.)
│   ├── robots.ts                 # robots.txt dinámico
│   ├── sitemap.ts                # Sitemap XML dinámico (Sanity-driven)
│   │
│   ├── (marketing)/              # Route group — layout de marketing
│   │   ├── layout.tsx            # Header + Footer de marketing
│   │   ├── page.tsx              # / — Homepage [IMPLEMENTADO]
│   │   ├── asesoria/
│   │   │   └── page.tsx          # /asesoria [IMPLEMENTADO ~18 KB]
│   │   ├── blog/
│   │   │   ├── page.tsx          # /blog [STUB]
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # /blog/:slug [STUB]
│   │   ├── eventos/
│   │   │   └── page.tsx          # /eventos [STUB]
│   │   └── nosotros/
│   │       └── page.tsx          # /nosotros [STUB]
│   │
│   ├── (shop)/                   # Route group — layout de tienda
│   │   ├── layout.tsx            # HeaderShop + StickyBottomNav
│   │   ├── catalogo/
│   │   │   ├── page.tsx          # /catalogo [IMPLEMENTADO ~9 KB]
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # /catalogo/:slug [IMPLEMENTADO ~7 KB]
│   │   ├── confirmacion/
│   │   │   └── page.tsx          # /confirmacion [IMPLEMENTADO ~3 KB]
│   │   └── cotizar/
│   │       └── [slug]/
│   │           └── page.tsx      # /cotizar/:slug [IMPLEMENTADO ~11 KB]
│   │
│   ├── admin/                    # Panel interno
│   │   ├── layout.tsx            # AdminSidebar + AdminMobileHeader
│   │   ├── page.tsx              # /admin — redirect a dashboard [STUB]
│   │   └── dashboard/
│   │       └── page.tsx          # /admin/dashboard [IMPLEMENTADO ~3 KB]
│   │
│   ├── api/                      # API Routes (Route Handlers)
│   │   ├── btcpay/
│   │   │   ├── invoice/route.ts  # POST /api/btcpay/invoice [STUB]
│   │   │   ├── pos/route.ts      # POST /api/btcpay/pos [STUB]
│   │   │   └── webhook/route.ts  # POST /api/btcpay/webhook [STUB]
│   │   ├── chat/
│   │   │   └── route.ts          # POST /api/chat [STUB]
│   │   ├── leads/
│   │   │   └── route.ts          # POST /api/leads [IMPLEMENTADO — validación Zod]
│   │   ├── sanity/
│   │   │   ├── draft-mode/
│   │   │   │   ├── route.ts      # GET /api/sanity/draft-mode [STUB]
│   │   │   │   └── enable/
│   │   │   │       └── route.ts  # GET /api/sanity/draft-mode/enable [IMPL]
│   │   │   └── revalidate/
│   │   │       └── route.ts      # POST /api/sanity/revalidate [IMPLEMENTADO ~8 KB]
│   │   └── telegram/
│   │       └── route.ts          # POST /api/telegram [STUB]
│   │
│   └── studio/
│       └── [[...tool]]/
│           └── page.tsx          # /studio/* — Sanity Studio embebido
│
├── components/
│   ├── animations/               # Componentes de animación (GSAP / CSS)
│   │   ├── Counter.tsx           # Contador animado
│   │   ├── EmberCanvas.tsx       # Canvas de partículas de brasa (~4 KB)
│   │   ├── FlameIcon.tsx         # Ícono de llama SVG
│   │   ├── HeatDistortion.tsx    # Efecto calor/distorsión (~8 KB)
│   │   ├── MagneticButton.tsx    # Botón con efecto magnético
│   │   ├── ParallaxLayer.tsx     # Capa parallax
│   │   ├── ProgressBar.tsx       # Barra de progreso animada
│   │   ├── ScrollReveal.tsx      # Reveal al scroll (~5 KB)
│   │   ├── TextSplitter.tsx      # Split de texto para animaciones (~7 KB)
│   │   └── index.ts              # Re-exports de animaciones
│   │
│   ├── forms/
│   │   ├── ContactForm.tsx       # Formulario de contacto [STUB]
│   │   ├── DemoForm.tsx          # Formulario agendar demo (~6 KB)
│   │   ├── LeadForm.tsx          # Lead genérico [STUB]
│   │   └── QuoteForm.tsx         # Formulario de cotización (~9 KB)
│   │
│   ├── landing/                  # Secciones de la Homepage
│   │   ├── CategoryRail.tsx      # Carrusel de categorías (~5 KB)
│   │   ├── CTASection.tsx        # Sección CTA final (~4 KB)
│   │   ├── EventsSection.tsx     # Sección de eventos (~6 KB)
│   │   ├── FeaturedProducts.tsx  # Grid productos destacados (~8 KB)
│   │   ├── HeroSection.tsx       # Hero cinematográfico (~8 KB)
│   │   └── Testimonials.tsx      # Carrusel de testimonios (~6 KB)
│   │
│   ├── layout/                   # Componentes de estructura
│   │   ├── AdminMobileHeader.tsx # Header móvil del admin (~3 KB)
│   │   ├── AdminSidebar.tsx      # Sidebar del panel admin (~4 KB)
│   │   ├── Footer.tsx            # Footer global (~20 KB — Rico en contenido)
│   │   ├── Header.tsx            # Header marketing (~5 KB)
│   │   ├── HeaderShop.tsx        # Header tienda (~7 KB)
│   │   ├── MobileFilterSheet.tsx # Sheet de filtros móvil [STUB]
│   │   ├── MobileMenu.tsx        # Menú hamburguesa móvil [STUB]
│   │   ├── StickyBottomNav.tsx   # Navegación sticky inferior (~2 KB)
│   │   └── WhatsAppFloat.tsx     # Botón flotante WhatsApp (~3 KB)
│   │
│   ├── payment/                  # Flujo de pago Bitcoin
│   │   ├── BTCPayButton.tsx      # Botón de pago BTCPay [STUB]
│   │   ├── BTCPayPOS.tsx         # Punto de venta BTCPay (~19 KB) [IMPL]
│   │   ├── EmberQR.tsx           # QR animado (~3 KB)
│   │   ├── ErrorState.tsx        # Estado error de pago (~6 KB)
│   │   ├── PaymentModal.tsx      # Modal de pago (~1 KB)
│   │   ├── PaymentSuccess.tsx    # Pantalla de éxito (~4 KB)
│   │   ├── PaymentTabs.tsx       # Tabs Bitcoin/Tradicional [STUB]
│   │   ├── PendingState.tsx      # Estado pendiente (~7 KB)
│   │   ├── ScheduleDemoButton.tsx # Botón agendar demo [STUB]
│   │   ├── SuccessState.tsx      # Estado exitoso (~10 KB)
│   │   └── index.ts              # Re-exports de payment
│   │
│   ├── sanity/
│   │   ├── PortableTextRenderer.tsx # Renderer de Portable Text [STUB]
│   │   └── SanityImage.tsx          # Wrapper next/image + Sanity [STUB]
│   │
│   ├── shared/                   # Componentes reutilizables transversales
│   │   ├── Breadcrumbs.tsx       # Migas de pan [STUB]
│   │   ├── InterestModal.tsx     # Modal captura de interés [STUB]
│   │   ├── InterestModalTrigger.tsx [STUB]
│   │   ├── LoadingSpinner.tsx    # Spinner de carga [STUB]
│   │   ├── VirtualAssistant.tsx  # Chat asistente virtual [STUB]
│   │   └── VirtualAssistantButton.tsx [STUB]
│   │
│   ├── shop/                     # Componentes de la tienda
│   │   ├── EmptyState.tsx        # Estado vacío del catálogo (~1.4 KB)
│   │   ├── FilterBar.tsx         # Barra de filtros (~7 KB) [IMPL]
│   │   ├── ProductCard.tsx       # Tarjeta de producto (~5 KB) [IMPL]
│   │   ├── ProductCardList.tsx   # Lista de productos [STUB]
│   │   ├── ProductDetails.tsx    # Detalle de producto (~5 KB) [IMPL]
│   │   ├── ProductFilters.tsx    # Filtros avanzados [STUB]
│   │   ├── ProductGallery.tsx    # Galería de imágenes (~2.5 KB) [IMPL]
│   │   ├── ProductInfo.tsx       # Info/precio del producto (~6 KB) [IMPL]
│   │   ├── ProductSpecs.tsx      # Especificaciones técnicas [STUB]
│   │   ├── QuickViewModal.tsx    # Modal vista rápida [STUB]
│   │   └── RelatedProducts.tsx   # Productos relacionados (~0.9 KB)
│   │
│   └── ui/                       # Primitivos UI del design system
│       ├── Badge.tsx             # (~2.3 KB)
│       ├── Button.tsx            # (~4.3 KB) — variantes, sizes, loading
│       ├── Card.tsx              # (~4.4 KB)
│       ├── Input.tsx             # (~4.4 KB) — validación, iconos
│       ├── Modal.tsx             # (~2.4 KB)
│       ├── Select.tsx            # (~3.1 KB)
│       ├── Skeleton.tsx          # (~0.3 KB)
│       ├── Tabs.tsx              # [STUB]
│       ├── Toast.tsx             # (~2.2 KB)
│       └── index.ts              # Re-exports de UI
│
├── data/                         # Datos estáticos (fallback / seed)
│   ├── categories.json           # Categorías de productos
│   ├── events.json               # Eventos y talleres
│   ├── faq.json                  # Preguntas frecuentes [VACÍO]
│   ├── products.json             # Productos de ejemplo
│   └── testimonials.json         # Testimonios de clientes
│
├── docs/                         # Documentación del proyecto
│   ├── API_DOCS.md               # [VACÍO]
│   ├── ARCHITECTURE.md           # [VACÍO]
│   ├── BTCPAY_INTEGRATION.md     # [VACÍO]
│   ├── CHANGELOG.md              # Log de cambios
│   ├── DEPLOYMENT.md             # [VACÍO]
│   ├── MAINTENANCE.md            # [VACÍO]
│   ├── SANITY_GUIDE.md           # [VACÍO]
│   ├── WEBHOOKS.md               # [VACÍO]
│   ├── design-system.md          # Sistema de diseño completo (~17 KB)
│   ├── map.md                    # ← Este archivo
│   ├── assets/
│   │   ├── moodboard.md          # [VACÍO]
│   │   └── references.md         # [VACÍO]
│   └── decisions/                # ADRs (Architecture Decision Records)
│       ├── 001-use-btcpay-over-shopify.md [VACÍO]
│       ├── 002-use-sanity-cms.md          [VACÍO]
│       ├── 003-use-gsap-for-animations.md [VACÍO]
│       └── 004-mobile-first-strategy.md   [VACÍO]
│
├── lib/                          # Lógica de negocio / utilidades
│   ├── ai/
│   │   ├── context-loader.ts     # Cargador de contexto para IA [STUB]
│   │   ├── groq.ts               # Cliente Groq SDK [STUB]
│   │   └── prompts/
│   │       └── bbq-expert.ts     # Prompt sistema BBQ expert [STUB]
│   ├── btcpay/
│   │   ├── client.ts             # Cliente BTCPay [STUB]
│   │   ├── invoice.ts            # Lógica de facturas [STUB]
│   │   ├── types.ts              # Tipos BTCPay [STUB]
│   │   ├── utils.ts              # Utilidades BTCPay [STUB]
│   │   └── webhook-handler.ts    # Handler de webhooks [STUB]
│   ├── constants/
│   │   ├── categories.ts         # Constantes de categorías
│   │   ├── navigation.ts         # Items de navegación
│   │   ├── payment.ts            # Constantes de pago
│   │   ├── routes.ts             # Rutas de la app
│   │   └── site.ts               # Configuración del sitio
│   ├── hooks/
│   │   ├── useCart.ts            # Hook carrito [STUB]
│   │   ├── useGSAP.ts            # Hook GSAP (~2.4 KB) [IMPL]
│   │   ├── useLeads.ts           # Hook leads [STUB]
│   │   ├── useMediaQuery.ts      # Hook media queries [STUB]
│   │   ├── useProductFilters.ts  # Hook filtros de producto [STUB]
│   │   └── useToast.ts           # Hook sistema de toasts [STUB]
│   ├── sanity/
│   │   ├── client.ts             # Cliente Sanity (Next.js) [STUB]
│   │   ├── image.ts              # Helper urlFor [STUB]
│   │   ├── queries/
│   │   │   ├── blog.ts           # Queries GROQ de blog
│   │   │   ├── categories.ts     # Queries de categorías
│   │   │   ├── products.ts       # Queries de productos
│   │   │   └── testimonials.ts   # Queries de testimonios
│   │   └── types/
│   │       └── generated.ts      # Tipos generados [STUB]
│   ├── types/
│   │   ├── api.ts                # Tipos de API
│   │   ├── lead.ts               # Tipo Lead
│   │   ├── payment.ts            # Tipos de pago
│   │   └── product.ts            # Tipo Product
│   └── utils/
│       ├── calendar.ts           # Utilidades calendario
│       ├── cn.ts                 # clsx + tailwind-merge [IMPL ~279 B]
│       ├── constants.ts          # Constantes generales
│       ├── format.ts             # Formateadores
│       ├── telegram.ts           # Notificaciones Telegram
│       ├── validation.ts         # Esquemas Zod (~2 KB) [IMPL]
│       └── whatsapp.ts           # Links WhatsApp (~1.3 KB) [IMPL]
│
├── public/                       # Assets estáticos
│   └── (vacío / imágenes pendientes de agregar)
│
├── sanity/                       # Configuración del Sanity Studio embebido
│   ├── package.json              # (stub mínimo)
│   ├── sanity.config.ts          # Config del studio embebido
│   ├── sanity.env.ts             # Variables de entorno Sanity
│   ├── desk/
│   │   └── structure.ts          # Estructura de escritorio (~1.5 KB)
│   ├── lib/
│   │   ├── client.ts             # Cliente Sanity (~1 KB) [IMPL]
│   │   ├── image.ts              # urlFor helper (~583 B) [IMPL]
│   │   ├── queries/              # Queries GROQ completas
│   │   │   ├── blog.ts           # (~5.8 KB)
│   │   │   ├── categories.ts     # (~1.3 KB)
│   │   │   ├── events.ts         # (~2.5 KB)
│   │   │   ├── index.ts          # Re-exports (~730 B)
│   │   │   ├── products.ts       # (~1.7 KB)
│   │   │   ├── siteSettings.ts   # (~837 B)
│   │   │   └── testimonials.ts   # (~1.2 KB)
│   │   └── types/
│   │       └── index.ts          # Tipos inferidos (~4.8 KB) [IMPL]
│   ├── plugins/
│   │   └── preview-url/
│   │       └── index.ts          # Plugin preview URL [STUB]
│   └── schemas/
│       ├── index.ts              # Registro de schemas (~850 B)
│       ├── schema.ts             # Schema principal [STUB]
│       ├── documents/            # Tipos de documentos Sanity
│       │   ├── accessory.ts      # [STUB]
│       │   ├── blogPost.ts       # (~2.8 KB) [IMPL]
│       │   ├── category.ts       # (~1.4 KB) [IMPL]
│       │   ├── event.ts          # (~5.8 KB) [IMPL] ← nuevo vs map anterior
│       │   ├── faq.ts            # (~1.4 KB) [IMPL]
│       │   ├── grillmaster.ts    # (~1.4 KB) [IMPL]
│       │   ├── product.ts        # (~3.4 KB) [IMPL]
│       │   ├── siteSettings.ts   # (~2.4 KB) [IMPL]
│       │   └── testimonial.ts    # (~1.4 KB) [IMPL]
│       └── objects/              # Tipos de objetos embebidos
│           ├── ctaBlock.ts       # (~1.1 KB)
│           ├── portableText.ts   # [STUB]
│           ├── productCard.ts    # (~600 B)
│           ├── productSpec.ts    # (~529 B)
│           ├── seo.ts            # (~959 B)
│           └── youtube.ts        # (~728 B)
│
├── scripts/                      # Scripts de utilidad (vacío)
│
└── styles/                       # CSS global modular
    ├── animations.css             # Keyframes y animaciones (~8 KB)
    ├── tokens.css                 # Design tokens CSS variables (~6.7 KB)
    └── utilities.css              # Clases utilitarias customizadas (~10 KB)
```

---

## 2. Rutas de la aplicación

### Páginas públicas (`app/(marketing)/`)

| URL | Archivo | Estado | Descripción |
|-----|---------|--------|-------------|
| `/` | `(marketing)/page.tsx` | ✅ Implementado | Homepage — Hero, CategoryRail, FeaturedProducts, Testimonials, EventsSection, CTA |
| `/asesoria` | `(marketing)/asesoria/page.tsx` | ✅ Implementado | Página de asesoría personalizada |
| `/blog` | `(marketing)/blog/page.tsx` | 🔲 Stub | Listado del blog |
| `/blog/:slug` | `(marketing)/blog/[slug]/page.tsx` | 🔲 Stub | Artículo de blog individual |
| `/eventos` | `(marketing)/eventos/page.tsx` | 🔲 Stub | Listado de eventos y talleres |
| `/nosotros` | `(marketing)/nosotros/page.tsx` | 🔲 Stub | Página Nosotros / Equipo |

### Páginas de tienda (`app/(shop)/`)

| URL | Archivo | Estado | Descripción |
|-----|---------|--------|-------------|
| `/catalogo` | `(shop)/catalogo/page.tsx` | ✅ Implementado | Catálogo con filtros server-side (categoría, orden), ISR 1h |
| `/catalogo/:slug` | `(shop)/catalogo/[slug]/page.tsx` | ✅ Implementado | Detalle de producto — galería, info, specs, cotizar |
| `/cotizar/:slug` | `(shop)/cotizar/[slug]/page.tsx` | ✅ Implementado | Flujo de cotización + BTCPay POS |
| `/confirmacion` | `(shop)/confirmacion/page.tsx` | ✅ Implementado | Pantalla de confirmación post-pago |

### Panel Admin (`app/admin/`)

| URL | Archivo | Estado | Descripción |
|-----|---------|--------|-------------|
| `/admin` | `admin/page.tsx` | 🔲 Stub | Redirige al dashboard |
| `/admin/dashboard` | `admin/dashboard/page.tsx` | ✅ Implementado | Panel de control interno |

### Sanity Studio

| URL | Archivo | Estado | Descripción |
|-----|---------|--------|-------------|
| `/studio/*` | `studio/[[...tool]]/page.tsx` | ✅ Implementado | Studio embebido (catch-all) |

---

## 3. API Routes

| Endpoint | Método | Estado | Descripción |
|----------|--------|--------|-------------|
| `POST /api/btcpay/invoice` | POST | 🔲 Stub | Crear factura BTCPay |
| `POST /api/btcpay/pos` | POST | 🔲 Stub | Crear pago POS BTCPay |
| `POST /api/btcpay/webhook` | POST | 🔲 Stub | Recibir notificaciones BTCPay |
| `POST /api/chat` | POST | 🔲 Stub | Chat con asistente IA (Groq) |
| `POST /api/leads` | POST | ✅ Implementado | Guardar lead con validación Zod (DB pendiente en Fase 4) |
| `GET /api/sanity/draft-mode` | GET | 🔲 Stub | Estado de draft mode |
| `GET /api/sanity/draft-mode/enable` | GET | ✅ Implementado | Activar draft mode de Sanity |
| `POST /api/sanity/revalidate` | POST | ✅ Implementado | Webhook ISR — revalida rutas por tipo de documento |
| `GET /api/sanity/revalidate` | GET | ✅ Dev only | Endpoint de prueba del webhook (bloqueado en prod) |
| `POST /api/telegram` | POST | 🔲 Stub | Enviar notificación Telegram |

---

## 4. Sanity CMS — Schemas

### Documentos
| Schema | Archivo | Estado |
|--------|---------|--------|
| `product` | `schemas/documents/product.ts` | ✅ |
| `category` | `schemas/documents/category.ts` | ✅ |
| `blogPost` | `schemas/documents/blogPost.ts` | ✅ |
| `event` | `schemas/documents/event.ts` | ✅ |
| `faq` | `schemas/documents/faq.ts` | ✅ |
| `grillmaster` | `schemas/documents/grillmaster.ts` | ✅ |
| `testimonial` | `schemas/documents/testimonial.ts` | ✅ |
| `siteSettings` | `schemas/documents/siteSettings.ts` | ✅ |
| `accessory` | `schemas/documents/accessory.ts` | 🔲 Stub |

### Objetos embebidos
| Schema | Archivo |
|--------|---------|
| `ctaBlock` | `schemas/objects/ctaBlock.ts` |
| `portableText` | `schemas/objects/portableText.ts` |
| `productCard` | `schemas/objects/productCard.ts` |
| `productSpec` | `schemas/objects/productSpec.ts` |
| `seo` | `schemas/objects/seo.ts` |
| `youtube` | `schemas/objects/youtube.ts` |

### Queries GROQ disponibles (`sanity/lib/queries/`)
- `getAllProducts()` / `getFeaturedProducts()` / `getProductBySlug()`
- `getAllCategories()`
- `getAllBlogPosts()` / `getBlogPostBySlug()`
- `getFeaturedEvents()` / `getAllEvents()`
- `getFeaturedTestimonials()`
- `getSiteSettings()`

---

## 5. Stack de dependencias

| Categoría | Paquete | Versión |
|-----------|---------|---------|
| Framework | `next` | 15.1.7 |
| UI | `react` / `react-dom` | 19.0.0 |
| Tipado | `typescript` | 6.0.3 |
| Estilos | `tailwindcss` | 4.0.0 |
| Animaciones | `framer-motion` | 11.0.0 |
| Animaciones | `gsap` | 3.12.0 |
| Scroll suave | `lenis` | 1.3.25 |
| Formularios | `react-hook-form` + `zod` | 7.53.0 / 3.23.0 |
| CMS | `@sanity/client` + `next-sanity` | 5.0.0 / 4.0.0 |
| Pagos | `mercadopago` + `qrcode.react` | 2.4.0 / 4.2.0 |
| IA | `groq-sdk` | 0.11.0 |
| Utilidades | `clsx` + `tailwind-merge` | 2.1.0 / 2.5.0 |
| Íconos | `lucide-react` | 0.400.0 |

---

## 6. Log de actualizaciones

### 2026-07-07
- ✅ Corrección de versiones inválidas en `package.json` (`next`, `@sanity/image-url`, `qrcode.react`, `lenis`, `typescript`)
- ✅ `npm install` exitoso con `--legacy-peer-deps`
- ✅ Repositorio git inicializado y commit inicial enviado a `https://github.com/ScubaAI/sns-grills-lite` (rama `main`)
- ✅ **Homepage** (`/`) completamente implementada — fetch paralelo desde Sanity, ISR 1h, mapeo de tipos, 6 secciones
- ✅ **Catálogo** (`/catalogo`) — filtrado y ordenamiento server-side, ISR 1h
- ✅ **Detalle de producto** (`/catalogo/:slug`) — galería, info, botón cotizar
- ✅ **Cotizar** (`/cotizar/:slug`) — formulario + BTCPayPOS integrado (~11 KB)
- ✅ **Confirmación** (`/confirmacion`) — pantalla post-pago
- ✅ **Asesoría** (`/asesoria`) — página completa (~18 KB)
- ✅ **Admin dashboard** (`/admin/dashboard`) — panel básico
- ✅ **Webhook ISR** (`/api/sanity/revalidate`) — revalidación por tipo de documento, seguridad Bearer token
- ✅ **API Leads** (`/api/leads`) — validación Zod, estructura DB lista para Fase 4
- ✅ Schemas Sanity completos: 8 documentos + 6 objetos
- ✅ Queries GROQ completas para todos los tipos de contenido
- ✅ Nuevo schema `event.ts` (5.8 KB) — no estaba en el mapa anterior
- 🔲 **Pendiente**: Blog (`/blog`, `/blog/:slug`), Eventos (`/eventos`), Nosotros (`/nosotros`)
- 🔲 **Pendiente Fase 4**: BTCPay API routes, Chat IA, Telegram, base de datos leads (Prisma/Neon)
- 🔲 **Pendiente**: Stubs de componentes (`MobileMenu`, `MobileFilterSheet`, `SanityImage`, `PortableTextRenderer`, `VirtualAssistant`, etc.)

---

*Leyenda: ✅ Implementado · 🔲 Stub / Pendiente*
