# Rabot POD

**Self-hosted print-on-demand for the supply chain**

Rabot POD is an open-source print-on-demand platform that lets supply chain companies design, produce, and fulfill custom products — all on their own infrastructure. A self-hosted alternative to Printful, Printify, and Gelato.

---

## Features

### Product Designer
- Web-based canvas design tool for creating custom product artwork
- Template management with print area configuration
- Auto-generate photorealistic mockup images with designs applied
- Support for raster and vector artwork (PNG, SVG, PDF)

### Catalog Management
- Apparel: t-shirts, hoodies, hats, bags
- Accessories: mugs, phone cases, notebooks
- Packaging: custom boxes, mailers, inserts
- Labels: product labels, hang tags, stickers
- Variant management: size, color, material, finish

### Print Provider Network
- Pluggable adapter system for connecting print providers
- Multi-provider routing with rules-based order assignment
- Provider capability matrix (products, locations, lead times)
- Quality control workflow with approval gates

### Order Management
- Order intake from storefront integrations
- Intelligent routing to print providers based on cost, location, capacity
- Real-time status tracking through the fulfillment lifecycle
- Returns and reprint management

### Fulfillment & Shipping
- Shipping label generation
- Native integration with [rabot-shipping](https://github.com/rabot-town/rabot-shipping)
- Multi-carrier support: USPS, UPS, FedEx, DHL
- International fulfillment with customs documentation

### Storefront Integrations
- Shopify app
- WooCommerce plugin
- Headless storefront API (REST + GraphQL)
- Webhook system for real-time order events

### Pricing Engine
- Cost calculation per product, variant, and print provider
- Margin management with price rules
- Dynamic shipping cost estimation
- Bulk pricing and volume discounts

### White-Label Branding
- Custom packing slips and inserts
- Branded tracking pages
- Remove all Rabot POD references for fully private-label operations

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        rabot-pod                            │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  apps/       │  │  apps/       │  │  apps/           │  │
│  │  designer    │  │  dashboard   │  │  storefront      │  │
│  │  (Next.js)   │  │  (Next.js)   │  │  (Next.js)       │  │
│  └──────┬───────┘  └──────┬───────┘  └────────┬─────────┘  │
│         │                 │                    │            │
│         └─────────────────┴────────────────────┘            │
│                           │                                 │
│                    ┌──────▼───────┐                         │
│                    │  apps/api    │                         │
│                    │  (Express)   │                         │
│                    └──────┬───────┘                         │
│                           │                                 │
│         ┌─────────────────┼─────────────────┐               │
│         │                 │                 │               │
│  ┌──────▼──────┐  ┌───────▼──────┐  ┌──────▼──────┐        │
│  │ PostgreSQL  │  │    Redis     │  │    MinIO    │        │
│  │ (orders,    │  │  (queues,    │  │  (artwork,  │        │
│  │  catalog)   │  │   cache)     │  │  mockups)   │        │
│  └─────────────┘  └──────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### Packages
- `packages/shared` — TypeScript types, constants, utilities
- `packages/image-processor` — Sharp-based image processing (resize, composite, color profiles)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express, TypeScript |
| Frontend | Next.js 14, Tailwind CSS, shadcn/ui |
| Database | PostgreSQL (primary), Redis (cache/queues) |
| Storage | S3-compatible (MinIO for self-hosted) |
| Image Processing | Sharp, Canvas API |
| Build System | Turborepo |
| Containerization | Docker, Docker Compose |

---

## Getting Started

### Prerequisites

- Node.js 20+
- Docker and Docker Compose
- pnpm 9+

### 1. Clone and install

```bash
git clone https://github.com/rabot-town/rabot-pod.git
cd rabot-pod
pnpm install
```

### 2. Start infrastructure

```bash
docker compose up -d
```

This starts PostgreSQL, Redis, and MinIO.

### 3. Configure environment

```bash
cp apps/api/.env.example apps/api/.env
cp apps/dashboard/.env.example apps/dashboard/.env
```

Edit each `.env` file with your configuration.

### 4. Run database migrations

```bash
pnpm --filter api db:migrate
```

### 5. Start development servers

```bash
pnpm dev
```

| App | URL |
|---|---|
| Dashboard | http://localhost:3000 |
| Designer | http://localhost:3001 |
| Storefront | http://localhost:3002 |
| API | http://localhost:4000 |

---

## Project Structure

```
rabot-pod/
├── apps/
│   ├── api/              # Node.js/Express backend
│   │   └── src/
│   │       ├── modules/
│   │       │   ├── designer/     # Mockup generation, templates
│   │       │   ├── catalog/      # Products, variants, print areas
│   │       │   ├── orders/       # Order processing and routing
│   │       │   ├── providers/    # Print provider integrations
│   │       │   ├── fulfillment/  # Shipping, tracking, returns
│   │       │   └── pricing/      # Cost calculation, margins
│   │       └── api/
│   │           └── routes/       # REST API endpoints
│   ├── designer/         # Web-based product designer (Next.js)
│   ├── dashboard/        # Merchant admin dashboard (Next.js)
│   └── storefront/       # Customer storefront (Next.js)
├── packages/
│   ├── shared/           # Shared types and utilities
│   └── image-processor/  # Sharp-based image processing
├── docker-compose.yml
├── turbo.json
└── package.json
```

---

## Roadmap

- [ ] Core product designer (canvas tool)
- [ ] Catalog with variants
- [ ] Mockup generation engine
- [ ] Order routing system
- [ ] Print provider adapter SDK
- [ ] Shopify integration
- [ ] WooCommerce integration
- [ ] Shipping label generation
- [ ] White-label packing slips
- [ ] Analytics dashboard
- [ ] Multi-tenant support

---

## Related Projects

- [rabot-shipping](https://github.com/rabot-town/rabot-shipping) — Shipping label generation and carrier management
- [rabot-merch](https://github.com/rabot-town/rabot-merch) — Rabot Town branded merchandise store
- [rabot-town](https://github.com/rabot-town) — Open-source supply chain community

---

## Contributing

See [CONTRIBUTING.md](.github/CONTRIBUTING.md) for guidelines.

Issues tagged [`good first issue`](https://github.com/rabot-town/rabot-pod/issues?q=label%3A%22good+first+issue%22) are great starting points.

---

## License

MIT — see [LICENSE](LICENSE).

---

*Built by the [Rabot Town](https://github.com/rabot-town) community — open-source supply chain infrastructure.*
