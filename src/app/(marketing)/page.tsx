import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShowcaseGrid } from "@/features/showcase/components/ShowcaseGrid";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar />

      <main className="flex-1">
        <SectionWrapper className="border-b border-border py-16 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium tracking-widest uppercase">
                <span
                  className="h-2 w-2 rounded-full bg-brand"
                  aria-hidden="true"
                />
                <span>Collection 01 · Architectural Utility</span>
              </div>

              <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Precision silhouettes built for{" "}
                <span className="text-brand">everyday motion.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                COLON pairs heavyweight technical textiles with clean, modular
                patternmaking—engineered in a disciplined palette of signal orange,
                mineral mist, and charcoal ink.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#showcase"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-medium tracking-wide text-brand-foreground transition-colors hover:bg-brand-hover"
                >
                  Explore Showcase
                </a>
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-surface-elevated px-6 text-sm font-medium tracking-wide text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  About the Atelier
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-border bg-surface-elevated p-3 shadow-sm">
                <Image
                  src="/images/atelier-lookbook.svg"
                  alt="COLON Atelier geometric lookbook study"
                  width={800}
                  height={600}
                  priority
                  className="h-auto w-full rounded-2xl"
                />
              </div>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper id="showcase">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-brand uppercase">
                Feature // Showcase
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Featured Garment Studies
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-muted">
              Filter by discipline or inspect individual pieces to preview fabric
              specifications and edition details.
            </p>
          </div>

          <ShowcaseGrid />
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
