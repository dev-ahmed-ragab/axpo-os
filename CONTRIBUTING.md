# Contributing to AxpoOS

Thanks for showing interest in improving **AxpoOS**.
This guide will help you set up your environment and understand how to contribute.

---

## Overview

This project is built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui**.
The goal is to keep the codebase modular, scalable, and easy to extend.

---

## Project Layout

We use a **colocation-based file system**. Each feature keeps its own pages, components, and logic.

```
src
├── app               # Next.js routes (App Router)
│   ├── (auth)        # Auth layouts & screens
│   ├── (main)        # Main dashboard routes
│   │   └── (dashboard)
│   │       ├── crm
│   │       ├── finance
│   │       ├── default
│   │       └── ...
│   └── layout.tsx
├── components        # Shared UI components
├── hooks             # Reusable hooks
├── lib               # Config & utilities
├── styles            # Tailwind / theme setup
└── types             # TypeScript definitions
```

---

## Getting Started

1. Clone the Repository
   ```bash
   git clone https://github.com/dev-ahmed-ragab/axpo-os.git
   ```

2. Navigate into the Project
   ```bash
   cd axpo-os
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Run the dev server**
   ```bash
   npm run dev
   ```
   App will be available at [http://localhost:3000](http://localhost:3000).

---

## Guidelines

- Prefer **TypeScript types** over `any`
- Follow **shadcn/ui** and **Tailwind CSS v4** conventions
- Keep accessibility in mind (ARIA, keyboard nav)
- Use clear commit messages with conventional prefixes (`feat:`, `fix:`, `chore:`, etc.)
- Avoid unnecessary dependencies — prefer existing utilities where possible

---

## Questions & Support

- Report bugs, suggestions, or issues via [GitHub Issues](https://github.com/dev-ahmed-ragab/axpo-os/issues)
