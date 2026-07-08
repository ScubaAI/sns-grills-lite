# SnS Grills Lite

Sitio web oficial de **SnS Grills Mérida** — distribuidor autorizado de parrillas artesanales Slow 'N Sear en la península de Yucatán. Arquitectos del Fuego.

## Features

- **Catálogo de productos** con filtrado por categoría, búsqueda y ordenamiento
- **Cotización en línea** con checkout guiado
- **Pagos multidivisa**: Bitcoin/Lightning (BTCPay Server) y MercadoPago (MXN/USD)
- **Agendamiento de demostraciones** integrado con Cal.com
- **Blog y asesoría** especializada en BBQ
- **Sistema de eventos** y talleres presenciales
- **Panel de administración** para gestión de leads y contenido
- **Integración WhatsApp** para atención inmediata
- **Asistente virtual** potenciado por Groq AI
- **Diseño responsivo** con identidad "Fuego y Tierra" (Yucatán)
- **PWA lista** con manifest y sitemap dinámico
- **CMS Headless** con Sanity Studio embebido

## Tech Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 15 (App Router) |
| Runtime | React 19 |
| Lenguaje | TypeScript (strict mode) |
| Estilos | Tailwind CSS 4, PostCSS |
| CMS | Sanity (`next-sanity`, `@sanity/client`) |
| Pagos | BTCPay Server, MercadoPago |
| AI | Groq SDK |
| Animaciones | Framer Motion, GSAP, Lenis |
| Formularios | React Hook Form + Zod |
| Iconos | Lucide React |
| Testing | Jest + Testing Library |
| Linting | ESLint + TypeScript ESLint |
| Formato | Prettier + Prettier Tailwind |

## Estructura del Proyecto

```
sns-grills-lite/
├── app/
│   ├── (marketing)/          # Páginas públicas (home, nosotros, eventos, blog, asesoría)
│   ├── (shop)/               # Flujo e-commerce (catálogo, detalle, cotizar, confirmación)
│   ├── admin/                # Panel de administración (protegido)
│   ├── api/                  # API Routes Next.js (leads, pagos, webhooks)
│   └── studio/               # Sanity Studio embebido
├── components/
│   ├── ui/                   # Primitivas UI (Button, Card, Input, Modal, Toast...)
│   ├── layout/               # Header, Footer, MobileMenu, WhatsAppFloat
│   ├── landing/              # Secciones de homepage (Hero, Categories, Featured...)
│   ├── shop/                 # ProductCard, FilterBar, ProductGallery, QuickView
│   ├── forms/                # QuoteForm, ContactForm, LeadForm, DemoForm
│   ├── payment/              # PaymentModal, BTCPayButton, QR, PaymentTabs
│   ├── animations/           # FlameReveal, StoneReveal, Parallax, HeatDistortion
│   ├── sanity/               # SanityImage, PortableTextRenderer
│   └── shared/               # Breadcrumbs, VirtualAssistant, InterestModal
├── lib/
│   ├── sanity/               # Cliente Sanity, consultas GROQ, imageUrlBuilder, tipos
│   ├── btcpay/               # Cliente BTCPay, invoice, webhook, POS, utilidades
│   ├── ai/                   # Integración Groq, prompts, context loader
│   ├── hooks/                # Hooks personalizados (useGSAP, useLeads, useCart...)
│   ├── utils/                # Utilidades (cn, validación, WhatsApp, formato)
│   └── constants/            # Rutas, pagos, categorías, navegación, sitio
├── data/                     # Datos locales JSON (fase MVP)
├── sanity/                   # Workspace Sanity (schemas, desk, config)
├── styles/                   # Tokens, animaciones y utilidades CSS
├── docs/                     # Documentación técnica (ADRs, deployment, APIs)
└── public/                   # Assets estáticos
```

## Quick Start

### Requisitos

- Node.js >= 20.0.0
- npm >= 10.0.0

### Instalación

```bash
# Clona el repositorio
git clone https://github.com/tu-org/sns-grills-lite.git
cd sns-grills-lite

# Instala dependencias
npm install

# Copia variables de entorno
cp .env.example .env.local
```

### Variables de entorno

Edita `.env.local` con tus valores. Las variables principales:

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio |
| `SANITY_PROJECT_ID` / `SANITY_DATASET` | Configuración de Sanity |
| `BTCPAY_SERVER_URL` / `BTCPAY_STORE_ID` | Configuración de BTCPay |
| `MERCADOPAGO_ACCESS_TOKEN` | Credenciales MercadoPago |
| `GROQ_API_KEY` | API key para el asistente virtual |
| `DATABASE_URL` | Connection string Prisma/Neon (para leads/órdenes) |

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo con Turbopack |
| `npm run build` | Build de producción |
| `npm run start` | Inicia servidor en producción |
| `npm run lint` | Ejecuta ESLint |
| `npm run type-check` | Verifica tipos TypeScript |
| `npm run format` | Formatea código con Prettier |
| `npm run test` | Ejecuta suite de pruebas |
| `npm run test:watch` | Ejecuta pruebas en modo watch |

## Despliegue

La aplicación está optimizada para despliegue en Vercel.

### Build

```bash
npm run build
npm run start
```

### Checklist pre-despliegue

1. Configurar todas las variables de entorno en el hosting
2. Asegurar que `NEXT_PUBLIC_SITE_URL` apunte al dominio final
3. Verificar Sanity Studio accesible en `/studio`
4. Configurar webhooks de BTCPay apuntando a `/api/btcpay/webhook`
5. Configurar webhook de MercadoPago si aplica
6. Revisar headers de seguridad en `next.config.ts`

## Roadmap

### Fase 1 — MVP (Actual)
- Catálogo y cotización
- Pagos Bitcoin + MercadoPago
- Blog y asesoría básica
- Integración WhatsApp y Cal.com

### Fase 2.5 — Migración a Sanity CMS
- Tipos de documento completos (product, event, blogPost, testimonial, grillmaster, siteSettings)
- Imágenes y contenido gestionados desde Sanity Studio
- Consultas GROQ dinámicas
- Modo preview/draft

### Fase 3 — E-commerce completo
- Carrito de compras persistente
- Historial de pedidos
- Cupones y descuentos

### Fase 4 — Backend y persistencia
- Base de datos Prisma/Neon para leads y órdenes
- Emails transaccionales (Resend/SendGrid)
- Dashboard admin completo
- Webhooks y notificaciones

## Documentación

- `docs/DEPLOYMENT.md` — Guía de despliegue
- `docs/ARCHITECTURE.md` — Arquitectura del sistema
- `docs/API_DOCS.md` — Documentación de API routes
- `docs/BTCPAY_INTEGRATION.md` — Guía de integración BTCPay
- `docs/SANITY_GUIDE.md` — Guía de Sanity CMS
- `docs/WEBHOOKS.md` — Manejo de webhooks
- `docs/decisions/` — Architecture Decision Records (ADRs)

## Contribuir

1. Fork el proyecto
2. Crea una rama: `git checkout -b feature/mi-feature`
3. Commit: `git commit -m "feat: descripción"`
4. Push: `git push origin feature/mi-feature`
5. Abre un Pull Request

Asegúrate de pasar lint y type-check antes de abrir PR:

```bash
npm run lint && npm run type-check
```

## Licencia

Privado — Todos los derechos reservados © SnS Grills Mérida

## Contacto

- **Sitio web**: https://snsgrillsmerida.com
- **Ubicación**: Mérida, Yucatán, México
- **WhatsApp**: Disponible en el sitio web
