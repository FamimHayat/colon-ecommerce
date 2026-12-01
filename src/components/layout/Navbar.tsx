"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import type { NavItem, ThemeMode } from "@/types";

const THEME_STORAGE_KEY = "colon-theme";
const THEME_EVENT_NAME = "colon-theme-change";

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === "undefined") {
    return;
  }
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function readDocumentTheme(): ThemeMode {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleThemeEvent = () => onStoreChange();
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      const next =
        event.newValue === "dark"
          ? "dark"
          : event.newValue === "light"
            ? "light"
            : window.matchMedia("(prefers-color-scheme: dark)").matches
              ? "dark"
              : "light";
      applyThemeToDocument(next);
      onStoreChange();
    }
  };

  window.addEventListener(THEME_EVENT_NAME, handleThemeEvent);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(THEME_EVENT_NAME, handleThemeEvent);
    window.removeEventListener("storage", handleStorage);
  };
}

function useThemeToggle() {
  const theme = useSyncExternalStore<ThemeMode>(
    subscribeTheme,
    readDocumentTheme,
    () => "light",
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event: MediaQueryListEvent) => {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored !== "light" && stored !== "dark") {
        applyThemeToDocument(event.matches ? "dark" : "light");
        window.dispatchEvent(new Event(THEME_EVENT_NAME));
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
    };
  }, []);

  const toggleTheme = () => {
    const current = readDocumentTheme();
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    applyThemeToDocument(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted browser contexts.
    }
    window.dispatchEvent(new Event(THEME_EVENT_NAME));
  };

  return { theme, toggleTheme };
}

function ThemeToggleButton({
  theme,
  onToggle,
  compact = false,
}: {
  theme: ThemeMode;
  onToggle: () => void;
  compact?: boolean;
}) {
  const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={nextLabel}
      title={nextLabel}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated text-ink transition-colors duration-150",
        "hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand cursor-pointer",
        compact ? "h-10 w-10" : "h-10 px-3.5 text-xs font-medium tracking-wide",
      )}
    >
      {/* Moon icon visible in light mode */}
      <svg
        className="h-4 w-4 dark:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>

      {/* Sun icon visible in dark mode */}
      <svg
        className="hidden h-4 w-4 text-brand dark:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>

      {!compact ? (
        <>
          <span className="dark:hidden">Dark</span>
          <span className="hidden dark:inline">Light</span>
        </>
      ) : null}
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useThemeToggle();

  const isDrawerOpen = menuOpen && !isDesktop;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-semibold tracking-[0.18em] text-ink uppercase"
        >
          <Image
            src="/icons/brand-mark.svg"
            alt="COLON mark"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md"
          />
          <span>COLON</span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "text-brand"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                {item.label}
                {isActive ? (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}

          <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
        </nav>

        {/* Mobile actions: theme toggle + hamburger menu */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggleButton theme={theme} onToggle={toggleTheme} compact />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={isDrawerOpen}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink transition-colors hover:border-brand hover:text-brand cursor-pointer"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" x2="20" y1="7" y2="7" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="17" y2="17" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile slide-out drawer */}
      <Drawer
        open={isDrawerOpen}
        onClose={() => setMenuOpen(false)}
        title="Navigation"
        side="right"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                  isActive
                    ? "bg-brand text-brand-foreground"
                    : "text-ink hover:bg-surface-muted",
                )}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <span className="text-xs uppercase tracking-wider opacity-90">
                    Active
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-border pt-5">
          <p className="mb-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
            Appearance
          </p>
          <div className="flex items-center justify-between rounded-xl border border-border bg-surface-elevated px-4 py-3">
            <span className="text-sm font-medium text-ink">Theme Mode</span>
            <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </Drawer>
    </header>
  );
}
