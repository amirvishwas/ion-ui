"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X, Github, Search, Command } from "lucide-react";

const navLinks = [
  { href: "/docs", label: "Docs" },
  { href: "/components", label: "Components" },
  { href: "#features", label: "Features" },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) return null;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/60 backdrop-blur-xl border-b border-border/50 shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-ion-500 via-ion-600 to-ion-700 flex items-center justify-center shadow-lg shadow-ion-500/20 group-hover:shadow-ion-500/40 transition-all duration-300 group-hover:scale-105">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" fillOpacity="0.9"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-display font-bold text-lg tracking-tight">
                Ion UI
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground rounded-md transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden lg:flex items-center gap-2 bg-muted/40 hover:bg-muted/60 border border-border/50 rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-all duration-200 w-56 group">
              <Search className="w-3.5 h-3.5 opacity-50" />
              <span className="flex-1 text-left text-xs">Search components...</span>
              <kbd className="hidden sm:inline-flex h-5 items-center gap-0.5 rounded border border-border bg-background/80 px-1.5 font-mono text-[10px] font-medium text-muted-foreground/70">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>

            <div className="flex items-center gap-0.5">
              <a
                href="https://github.com/amirvishwas/ion-ui"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200"
              >
                <Github className="w-4 h-4" />
              </a>
              <button
                onClick={toggleTheme}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            <div className="hidden md:block pl-2 border-l border-border/50">
              <Button size="sm" asChild className="h-8 px-4 text-xs font-semibold rounded-lg bg-gradient-to-r from-ion-500 to-ion-600 text-white shadow-lg shadow-ion-500/20 hover:shadow-ion-500/30 hover:from-ion-600 hover:to-ion-700 border-0 transition-all duration-300">
                <Link href="/components">Get Started</Link>
              </Button>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-1">
              <div className="mb-3">
                <div className="flex items-center gap-2 bg-muted/40 border border-border/50 rounded-lg px-3 py-2 text-sm text-muted-foreground w-full">
                  <Search className="w-4 h-4 opacity-50" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground text-sm"
                  />
                </div>
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent/50 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-border/50">
                <Button className="w-full bg-gradient-to-r from-ion-500 to-ion-600 text-white border-0" asChild>
                  <Link href="/components">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}