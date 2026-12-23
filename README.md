<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.webp"><img src=".github/assets/banner-light.webp" alt="Suzanne Immobilier, a website for a rental agency" width="100%"></picture>
</p>

A website I built as a **freelance project** in 2025 for a rental agency. It covers the three people who use an
agency's site: visitors looking for a flat, tenants managing their lease, and the agency running its portfolio.

<picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/screens-dark.webp"><img src=".github/assets/screens-light.webp" alt="Home, listings, property page and tenant area"></picture>

## Features

- **Public site.** Home page with featured properties, a searchable list of properties (type, location), a page per
  property with a photo gallery and contact options, a contact form and the legal pages (terms, legal notice, privacy
  policy).
- **Tenant area.** Rent and payment history, documents and receipts, and maintenance requests with their status.
- **Admin area.** A dashboard with alerts (late payments, pending maintenance), revenue and occupancy charts, and the
  list of tenants with a page for each one.

The data in this repository (properties, tenants, contact details) is placeholder content, and the demo accounts are
shown on the login page.

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Interface | Tailwind CSS, Radix UI primitives, lucide icons |
| Charts | Recharts |
| Hosting | Vercel |

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Project structure

| Path | Content |
|---|---|
| `app/` | Pages: home, `biens/` (listings), `contact/`, `connexion/` (login), `locataire/` (tenant area), `admin/`, legal pages |
| `components/` | Navigation, footer and UI components |
| `lib/` | Placeholder data for properties, tenants and the admin dashboard |

<details>
<summary>🇫🇷 En bref</summary>

Site réalisé en freelance en 2025 pour une agence de location : vitrine des biens avec recherche et fiches détaillées,
espace locataire (paiements, documents, demandes de maintenance) et espace d'administration (alertes, graphiques de
revenus et d'occupation, gestion des locataires). Next.js 15, React 19, TypeScript, Tailwind CSS. Les données du dépôt
sont fictives.

</details>
