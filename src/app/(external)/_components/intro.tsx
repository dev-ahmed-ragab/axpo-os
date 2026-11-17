import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { APP_CONFIG } from "@/config/app-config";

import { GitHubStarButton } from "./github-star-button";

const repositoryUrl = APP_CONFIG.repository;
const repositoryStarsUrl = `https://api.github.com/repos/dev-ahmed-ragab/axpo-os/stargazers/count`;

type GitHubStarsResponse = {
  count: number;
};

async function getGitHubStarCount() {
  try {
    const response = await fetch(repositoryStarsUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "axpo-os",
        "X-GitHub-Api-Version": "2026-03-10",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) return null;

    const data = (await response.json()) as GitHubStarsResponse;
    return Number.isFinite(data.count) ? data.count : null;
  } catch {
    return null;
  }
}

export async function Intro() {
  const starCount = await getGitHubStarCount();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl" id="hero-title">
          A unified Enterprise Operating System built for modern business scale.
        </h1>
        <p className="text-muted-foreground text-sm leading-6 sm:text-base">
          Integrated cloud management, financial telemetry, CRM pipelines, and operations cockpit built with Next.js 16,
          React 19, and Tailwind CSS v4.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3">
        <Button asChild>
          <Link href="/dashboard/default" prefetch={false}>
            Live demo
            <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
          </Link>
        </Button>
        <GitHubStarButton initialCount={starCount} repositoryUrl={repositoryUrl} />
      </div>
    </div>
  );
}
