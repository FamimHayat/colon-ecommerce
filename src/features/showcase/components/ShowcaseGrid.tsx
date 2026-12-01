"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { SHOWCASE_ITEMS } from "@/features/showcase/data/showcaseItems";
import type { ShowcaseCategory, ShowcaseItem } from "@/features/showcase/types";
import { cn } from "@/lib/cn";

type FilterOption = "All" | ShowcaseCategory;

const FILTER_OPTIONS: FilterOption[] = ["All", "Outerwear", "Tailoring", "Modular"];

export interface ShowcaseGridProps {
  limit?: number;
  showFilters?: boolean;
}

export function ShowcaseGrid({ limit, showFilters = true }: ShowcaseGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeFilter);

  const visibleItems =
    typeof limit === "number" ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <div className="space-y-8">
      {showFilters ? (
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter showcase collection"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors duration-150 cursor-pointer",
                  isActive
                    ? "bg-brand text-brand-foreground"
                    : "border border-border bg-surface-elevated text-ink-muted hover:border-brand hover:text-ink",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        {visibleItems.map((item) => (
          <Card key={item.id} interactive className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium tracking-widest text-brand uppercase">
                  {item.code}
                </span>
                <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-ink-muted uppercase">
                  {item.season}
                </span>
              </div>
              <CardTitle className="pt-1">{item.title}</CardTitle>
              <CardDescription>{item.summary}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Category</span>
                <span className="font-medium text-ink">{item.category}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Textile</span>
                <span className="font-medium text-ink">{item.material}</span>
              </div>
            </CardContent>

            <CardFooter>
              <span className="font-mono text-sm font-semibold text-ink">
                {item.priceLabel}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedItem(item)}
              >
                Inspect Piece
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Modal
        open={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title ?? ""}
        description={
          selectedItem
            ? `${selectedItem.code} · ${selectedItem.category} · ${selectedItem.season}`
            : undefined
        }
      >
        {selectedItem ? (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              {selectedItem.details}
            </p>

            <div className="rounded-xl border border-border bg-surface-muted p-4 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Fabrication</span>
                <span className="font-medium text-ink">{selectedItem.material}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Edition Price</span>
                <span className="font-mono font-semibold text-brand">
                  {selectedItem.priceLabel}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="ghost" size="sm" onClick={() => setSelectedItem(null)}>
                Close
              </Button>
              <Button variant="primary" size="sm" onClick={() => setSelectedItem(null)}>
                Reserve Look
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
