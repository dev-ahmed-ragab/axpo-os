import Link from "next/link";

import { siGithub } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SupportCard() {
  return (
    <Card size="sm" className="overflow-hidden shadow-none group-data-[collapsible=icon]:hidden">
      <CardHeader className="min-w-0 px-4">
        <CardTitle className="truncate text-sm">Need Custom Enterprise Solutions?</CardTitle>
        <CardDescription className="line-clamp-3">
          Engineered by Ahmed Ragab. Explore repositories and connect on&nbsp;
          <Link
            href="https://github.com/dev-ahmed-ragab"
            target="_blank"
            rel="noreferrer"
            aria-label="Connect on GitHub"
            className="text-foreground inline-flex items-center gap-1 font-medium hover:underline"
          >
            <SimpleIcon icon={siGithub} aria-hidden className="fill-foreground size-3" />
            GitHub
          </Link>
          .
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
