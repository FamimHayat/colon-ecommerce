import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ShowcaseGrid } from "@/features/showcase/components/ShowcaseGrid";

const COLOR_TOKENS = [
  {
    name: "Primary Brand",
    hex: "#EE6200",
    role: "Invariant accent across light & dark modes",
    swatchClass: "bg-brand",
  },
  {
    name: "Light Surface / Dark Ink",
    hex: "#F3F6F4",
    role: "Background in light mode · Primary ink in dark mode",
    swatchClass: "bg-[#F3F6F4]",
  },
  {
    name: "Dark Surface / Light Ink",
    hex: "#262626",
    role: "Primary ink in light mode · Background in dark mode",
    swatchClass: "bg-[#262626]",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar />

      <main className="flex-1">
        <SectionWrapper className="border-b border-border py-16 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs font-medium tracking-widest text-brand uppercase">
              Studio Manifesto
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              Reduced to structure, contrast, and tactile permanence.
            </h1>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              COLON is an independent apparel study focused on modular outerwear
              and clean tailoring. Every release is anchored by a strict
              two-surface, one-accent visual system that inverts effortlessly
              between daylight and night environments.
            </p>
          </div>
        </SectionWrapper>

        <SectionWrapper className="border-b border-border">
          <div className="mb-8 space-y-2">
            <p className="font-mono text-xs font-medium tracking-widest text-brand uppercase">
              Design System
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Polarity &amp; Accent Tokens
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {COLOR_TOKENS.map((token) => (
              <Card key={token.hex}>
                <CardHeader>
                  <div
                    className={`mb-2 h-16 w-full rounded-xl border border-border ${token.swatchClass}`}
                    aria-hidden="true"
                  />
                  <CardTitle className="flex items-center justify-between text-base">
                    <span>{token.name}</span>
                    <code className="font-mono text-xs text-brand">{token.hex}</code>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-ink-muted">{token.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-brand uppercase">
                Archive Preview
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                Selected Works
              </h2>
            </div>
            <Link
              href="/"
              className="text-sm font-medium text-brand transition-opacity hover:opacity-80"
            >
              View full collection &rarr;
            </Link>
          </div>

          <ShowcaseGrid limit={2} showFilters={false} />
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
