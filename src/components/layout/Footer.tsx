import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-muted/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-brand"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-ink uppercase">
              COLON Atelier
            </p>
            <p className="text-xs text-ink-muted">
              Architectural silhouettes in #EE6200, #F3F6F4, and #262626.
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-sm">
          <Link href="/" className="text-ink-muted transition-colors hover:text-brand">
            Home
          </Link>
          <Link
            href="/about"
            className="text-ink-muted transition-colors hover:text-brand"
          >
            About
          </Link>
          <Link
            href="/api/health"
            className="font-mono text-xs text-ink-muted transition-colors hover:text-brand"
          >
            /api/health
          </Link>
        </nav>
      </div>
    </footer>
  );
}
