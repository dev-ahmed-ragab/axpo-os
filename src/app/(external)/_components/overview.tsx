import Link from "next/link";

import { APP_CONFIG } from "@/config/app-config";

const includedScreens = [
  { name: "Analytics", href: "/dashboard/analytics" },
  { name: "CRM", href: "/dashboard/crm" },
  { name: "Finance", href: "/dashboard/finance" },
  { name: "E-commerce", href: "/dashboard/ecommerce" },
  { name: "Productivity", href: "/dashboard/productivity" },
  { name: "File manager", href: "/dashboard/file-manager" },
  { name: "Calendar", href: "/dashboard/calendar" },
];

const stackHighlights = [
  { name: "Next.js 16 (App Router)", href: "https://nextjs.org" },
  { name: "React 19 & Compiler", href: "https://react.dev" },
  { name: "Tailwind CSS v4", href: "https://tailwindcss.com" },
  { name: "shadcn/ui & Radix", href: "https://ui.shadcn.com" },
  { name: "TanStack Table v9", href: "https://tanstack.com/table" },
  { name: "Zustand State Engine", href: "https://github.com/pmndrs/zustand" },
];

export function Overview() {
  return (
    <section aria-labelledby="overview-title">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] md:gap-16">
        <div className="flex flex-col gap-10 md:gap-12">
          <div className="flex flex-col gap-4">
            <p className="text-muted-foreground text-xs font-medium">About AxpoOS</p>
            <h2 className="text-xl leading-7 tracking-tight text-pretty" id="overview-title">
              An enterprise-grade operating console with 25+ business screens, ready for scale.
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-muted-foreground text-xs font-medium">Architecture & Controls</p>
            <p className="text-muted-foreground text-sm leading-6">
              Customize fonts, themes, layouts, content width, and sidebar styles dynamically. Built for real-world B2B
              workflows with zero latency.
            </p>
            <p className="text-muted-foreground text-sm leading-6">
              For architecture details, inspect the{" "}
              <a
                href={APP_CONFIG.repository}
                className="text-foreground underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                repository on GitHub
              </a>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:gap-10">
          <div className="flex flex-col gap-4">
            <h3 className="text-muted-foreground text-xs font-medium">Featured modules</h3>
            <ul className="flex flex-col gap-1 text-sm">
              {includedScreens.map((screen) => (
                <li key={screen.name}>
                  <Link
                    className="decoration-border hover:decoration-foreground underline underline-offset-4 transition-colors"
                    href={screen.href}
                    prefetch={false}
                  >
                    {screen.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4" id="tech-stack">
            <h3 className="text-muted-foreground text-xs font-medium">Tech Stack</h3>
            <ul className="flex flex-col gap-1 text-sm">
              {stackHighlights.map((item) => (
                <li key={item.name}>
                  <a
                    className="decoration-border hover:decoration-foreground underline underline-offset-4 transition-colors"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
