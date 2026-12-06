# KAAM-SETU – Har Hunar Ki Pehchaan. Har Worker Ko Kaam.

A responsive React.js + Tailwind CSS web platform connecting skilled and semi-skilled workers (electricians, plumbers, carpenters, painters, masons, welders, AC technicians, and construction workers) directly with homeowners, offices, and contractors.

## Tech Stack
- **React 18** (JavaScript / JSX)
- **Vite** for fast bundling & HMR
- **Tailwind CSS** with custom Navy Blue (`#0b1b3a`), White (`#ffffff`), and Orange (`#f97316`) design tokens
- **React Router DOM** for client-side routing
- **Lucide React** for crisp UI icons

## Folder Structure
```text
src/
├── components/
│   ├── common/      # Reusable Button, Badge, SearchBar, SectionHeader, CategoryIcon, ScrollToTop
│   ├── home/        # Landing page sections (Hero, Stats, Categories, HowItWorks, FeaturedWorkers, Testimonials, DualCTA)
│   ├── layout/      # MainLayout, Navbar, Footer
│   ├── services/    # CategoryCard
│   └── workers/     # WorkerCard, WorkerFilters, BookingModal
├── data/            # Realistic sample data (categories, workers, jobs, testimonials)
├── hooks/           # Custom hooks (useDocumentTitle)
├── pages/           # Route-level pages (Home, Workers, WorkerDetail, Services, PostJob, RegisterWorker, About, NotFound)
├── routes/          # Centralized React Router configuration
├── styles/          # Tailwind CSS entry & utility layers
└── utils/           # Currency and formatting helpers
```

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
