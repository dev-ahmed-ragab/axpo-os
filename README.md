# ⚡ AxpoOS — Next-Gen Enterprise Cloud Operating System & Cockpit

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Radix_Nova-black?style=for-the-badge)](https://ui.shadcn.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)

> **Architected & Engineered by:** [Ahmed Ragab](https://github.com/dev-ahmed-ragab)  
> **Portfolio:** [iqraa.live](https://iqraa.live) • **Contact:** [ahmedragab.pro@outlook.com](mailto:ahmedragab.pro@outlook.com) • **Status:** Active Flagship Project (2026)  
> **🌐 Live Demo (Instant Preview):** [https://axpo-os.vercel.app](https://axpo-os.vercel.app)

---

## 🚀 Overview

**AxpoOS** is an enterprise-grade cloud operating platform and administrative cockpit designed for modern B2B SaaS companies and cloud infrastructures. It consolidates fragmented operational workflows — including executive telemetry, CRM pipelines, financial accounting, logistics, patient telemetry, and cloud infrastructure monitoring — into a unified, high-performance interface.

### 🌟 Key Highlights

- **Instant Recruiter & Guest Mode:** Direct zero-friction access to all 18 live enterprise modules without authentication barriers.
- **Modern 2026 Stack:** Powered by Next.js 16 (App Router) + React 19 with native React Compiler, Tailwind CSS v4, and Biome tooling.
- **Dynamic Theming Engine:** Runtime switching between 4 distinct design presets (**Neutral**, **Tangerine**, **Neo Brutalism**, and **Soft Pop**), alongside light/dark modes and custom layout toggling (compact, wide, floating sidebars).
- **Comprehensive Workspace Applications:** Native Mail client, real-time-styled internal Chat, Kanban project board, interactive Task manager, and FullCalendar integration.

---

## 📊 Modules & Dashboards

| Module | Route | Capabilities & Focus |
| :--- | :--- | :--- |
| **Executive Cockpit** | `/dashboard/default` | Central KPI telemetry, revenue overview, live system status, and operational triage. |
| **CRM & Deals** | `/dashboard/crm` | Deal pipelines, lead conversion velocity, account health, and sales forecasting. |
| **Finance & Cash Flow** | `/dashboard/finance` | Real-time cash runway, revenue reliability index, spending breakdown, and balance sheets. |
| **Analytics & Drivers** | `/dashboard/analytics` | Anomaly detection, user traffic trends, and interactive forecast modeling. |
| **Cloud Infrastructure**| `/dashboard/infrastructure` | Server load, node cluster telemetry, database health, uptime metrics, and resource saturation. |
| **E-Commerce & Orders** | `/dashboard/ecommerce` | Multi-channel order fulfillment, gross margins, inventory replenishment, and customer retention. |
| **Logistics & Fleet** | `/dashboard/logistics` | Real-time shipment tracking, route optimization, warehouse capacity, and fleet dispatch. |
| **Academy (LMS)** | `/dashboard/academy` | Course progress, student completion metrics, and scheduling calendars. |
| **Patient Telemetry** | `/dashboard/patient-monitoring`| Clinical telemetry, vital monitoring, room occupancy, and patient triage alerts. |
| **HR & Workforce Ops** | `/dashboard/hr` | Global headcount telemetry, payroll run-rate, leave triage, ATS pipeline, and talent directory. |
| **Point of Sale (POS)** | `/dashboard/pos` | In-store checkout terminal, fast-tap catalog, cash drawer reconciliation, and ticket journal. |
| **Crypto & Digital Assets** | `/dashboard/crypto` | Institutional treasury cockpit, multi-chain gas telemetry, staking yields, and real-time transaction ledger. |
| **Restaurant & Dining** | `/dashboard/restaurant` | Interactive dining room floor plan, live kitchen display system (KDS), table turn tracking, and reservations ledger. |
| **Hotel & Hospitality** | `/dashboard/hotel` | Interactive room & floor operations grid, housekeeping turnover queue, RevPAR/ADR telemetry, and guest reservations ledger. |
| **Healthcare & Clinical Ops** | `/dashboard/healthcare` | Hospital ward & bed capacity grid, ER triage queue, physician duty roster, and patient appointments ledger. |
| **Security & Audit Center** | `/dashboard/security` | WAF defense nodes, SOC 2/ISO 27001 compliance controls, CVE triage queue, and immutable security audit ledger. |
| **Enterprise Governance**| `/dashboard/roles` & `/users` | Granular Role-Based Access Control (RBAC), permission matrices, and user audit logs. |
| **Workspace Suite** | `/mail`, `/chat`, `/kanban`, `/tasks`, `/calendar` | Complete productivity ecosystem built with high density and accessible UX. |

---

## 🛠️ Tech Stack & Architecture

- **Core:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React Server Components)
- **Engine:** [React 19](https://react.dev/) + React Compiler
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + CSS variables
- **Primitives:** [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) (`radix-nova` style)
- **Data Tables:** [TanStack Table v9](https://tanstack.com/table/v9) with advanced sorting, pagination, and multi-filter schemas
- **Data Visualization:** [Recharts](https://recharts.org/) & [D3-Geo](https://d3js.org/d3-geo)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand) with persistent theme & layout engine
- **Tooling:** [Biome](https://biomejs.dev/) for sub-millisecond linting and formatting

---

## ⚡ Quick Start

### Prerequisites
- Node.js `20.x` or higher
- npm, pnpm, or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dev-ahmed-ragab/axpo-os.git
   cd axpo-os
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the live dashboard.

4. **Production Build & Verification:**
   ```bash
   npm run build
   npm run check
   ```

---

## 📁 Project Structure (Co-location Pattern)

```
axpo-os/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (external)/           # Landing page & preview showcase
│   │   ├── (main)/               # Core enterprise app
│   │   │   ├── dashboard/        # 15+ vertical dashboards (CRM, Finance, etc.)
│   │   │   ├── mail/             # Full mail client interface
│   │   │   └── chat/             # Internal enterprise chat application
│   │   └── layout.tsx            # Root layout with theme provider & metadata
│   ├── components/               # Shared and shadcn/ui components
│   ├── config/                   # Global application metadata (app-config.ts)
│   ├── data/                     # Mock data, user dossiers, and schemas
│   ├── lib/                      # Utilities, preferences, and theme runtime
│   ├── navigation/               # Sidebar hierarchy and routing config
│   └── stores/                   # Zustand preference stores
└── public/                       # Static assets and icons
```

---

## 📜 License & Attribution

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

Engineered with precision by **Ahmed Ragab** ([@dev-ahmed-ragab](https://github.com/dev-ahmed-ragab)).
