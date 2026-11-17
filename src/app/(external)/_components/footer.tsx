import { siGithub } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer>
      <div className="text-muted-foreground flex flex-row items-center justify-between gap-6 text-sm">
        <p>
          Architected & Engineered by{" "}
          <a
            className="text-foreground decoration-border hover:decoration-foreground underline underline-offset-4 transition-colors"
            href="https://github.com/dev-ahmed-ragab"
            target="_blank"
            rel="noreferrer"
          >
            Ahmed Ragab
          </a>
        </p>
        <div className="flex items-center gap-3">
          <Button asChild size="icon-sm" variant="link">
            <a
              href="https://github.com/dev-ahmed-ragab/axpo-os"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit project repository on GitHub"
            >
              <SimpleIcon icon={siGithub} aria-hidden className="size-4.5 fill-current" />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
