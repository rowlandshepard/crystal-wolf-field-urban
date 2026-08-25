import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

const PROJECTS = [
  "tiger-pixel-reef-palm",
  "blend-palm-coral-delta",
  "terra-branch-ruby-coral",
  "timber-cinder-blend-craft",
] as const;

function projectUrl(slug: string) {
  return `https://rowlandshepard.github.io/${slug}/`;
}

function displayName(slug: string) {
  return slug.replaceAll("-", " ");
}

function Home() {
  return (
    <main className="relative min-h-dvh overflow-hidden px-5 py-16 sm:px-8 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_oklab,var(--color-fg)_6%,transparent)_0%,_transparent_55%)]"
      />

      <div className="relative mx-auto w-full max-w-xl">
        <p className="font-mono text-xs tracking-[0.22em] text-subtle uppercase">
          rowlandshepard.github.io
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight text-fg sm:text-5xl">
          Project menu
        </h1>
        <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-muted">
          Choose a project to open it on GitHub Pages.
        </p>

        <nav aria-label="Projects" className="mt-10 flex flex-col gap-3">
          {PROJECTS.map((slug, index) => (
            <a
              key={slug}
              href={projectUrl(slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-14 items-center gap-4 rounded-xl border border-border bg-surface px-4 py-4 transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out-soft)] hover:border-accent-line hover:bg-surface-hover active:scale-[0.99] sm:px-5"
            >
              <span className="font-mono text-xs tabular-nums text-subtle">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-medium capitalize leading-snug tracking-tight text-fg">
                  {displayName(slug)}
                </span>
                <span className="mt-0.5 block truncate font-mono text-xs text-subtle">
                  {projectUrl(slug)}
                </span>
              </span>
              <ArrowUpRight
                className="size-5 shrink-0 text-muted transition-transform duration-150 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
}
