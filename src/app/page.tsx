"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Zap,
  ArrowRight,
  Github,
  Check,
  Shield,
  Gauge,
  Copy,
  Palette,
  Code2,
  Layers,
  Puzzle,
  Sparkles,
  Terminal,
  MousePointerClick,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Zero Overhead",
    description: "No runtime, no bundle bloat. Components are compiled into your app at build time.",
    accent: "from-amber-400 to-orange-500",
  },
  {
    icon: Palette,
    title: "Theme Everything",
    description: "CSS variables drive the entire system. Swap palettes, radii, and typography in seconds.",
    accent: "from-pink-400 to-rose-500",
  },
  {
    icon: Shield,
    title: "Accessible First",
    description: "WAI-ARIA patterns baked in. Keyboard navigation, focus management, screen reader tested.",
    accent: "from-emerald-400 to-green-500",
  },
  {
    icon: Code2,
    title: "TypeScript Native",
    description: "Precise generics, discriminated unions, and autocomplete that actually works.",
    accent: "from-blue-400 to-indigo-500",
  },
  {
    icon: Puzzle,
    title: "Composable",
    description: "Primitives that snap together. Build complex layouts from simple, predictable pieces.",
    accent: "from-violet-400 to-purple-500",
  },
  {
    icon: Gauge,
    title: "Battle Tested",
    description: "Shipped in production across hundreds of apps. Trusted by teams who build seriously.",
    accent: "from-cyan-400 to-teal-500",
  },
];

const componentShowcase = [
  { name: "Button", category: "Actions", color: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
  { name: "Dialog", category: "Overlay", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  { name: "Tabs", category: "Navigation", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  { name: "Input", category: "Forms", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  { name: "Avatar", category: "Display", color: "bg-pink-500/10 text-pink-400 border-pink-500/20" },
  { name: "Card", category: "Layout", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
  { name: "Badge", category: "Display", color: "bg-rose-500/10 text-rose-400 border-rose-500/20" },
  { name: "Switch", category: "Forms", color: "bg-teal-500/10 text-teal-400 border-teal-500/20" },
  { name: "Tooltip", category: "Overlay", color: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" },
  { name: "Accordion", category: "Display", color: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
  { name: "Progress", category: "Feedback", color: "bg-lime-500/10 text-lime-400 border-lime-500/20" },
  { name: "Select", category: "Forms", color: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20" },
  { name: "Dropdown", category: "Overlay", color: "bg-sky-500/10 text-sky-400 border-sky-500/20" },
  { name: "Alert", category: "Feedback", color: "bg-red-500/10 text-red-400 border-red-500/20" },
  { name: "Checkbox", category: "Forms", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
];

function useIntersection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        obs.disconnect();
      }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function TerminalBlock() {
  const [copied, setCopied] = useState(false);
  const [lines, setLines] = useState<number[]>([]);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    [0, 1, 2, 3].forEach((i) => {
      timers.push(setTimeout(() => setLines((prev) => [...prev, i]), 300 + i * 500));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  const copyCommand = () => {
    navigator.clipboard?.writeText("npx ion-ui@latest init");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-ion-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="relative rounded-2xl border border-border/60 bg-[#0a0a0b] shadow-2xl shadow-black/40 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="ml-3 flex items-center gap-1.5 text-[11px] text-white/30 font-mono">
              <Terminal className="w-3 h-3" />
              <span>terminal</span>
            </div>
          </div>
          <button
            onClick={copyCommand}
            className="p-1.5 rounded-md hover:bg-white/[0.06] text-white/30 hover:text-white/60 transition-all duration-200"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
        <div className="p-5 font-mono text-[13px] leading-relaxed min-h-[180px]">
          {lines.includes(0) && (
            <div className="flex items-center gap-2 mb-1 animate-fade-in">
              <span className="text-ion-400">❯</span>
              <span className="text-white/90">npx ion-ui@latest init</span>
            </div>
          )}
          {lines.includes(1) && (
            <div className="text-white/25 mb-3 animate-fade-in text-xs">
              ✓ Scaffolding project structure...
            </div>
          )}
          {lines.includes(2) && (
            <div className="flex items-center gap-2 mb-1 animate-fade-in">
              <span className="text-ion-400">❯</span>
              <span className="text-white/90">npx ion-ui@latest add button card input</span>
            </div>
          )}
          {lines.includes(3) && (
            <div className="flex items-center gap-2 mt-3 animate-fade-in">
              <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-emerald-400" />
              </div>
              <span className="text-emerald-400/90 text-xs">Done. 3 components added to your project.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ComponentShowcase() {
  const { ref, visible } = useIntersection();
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(componentShowcase.map((c) => c.category)))];

  const filtered = activeFilter === "All"
    ? componentShowcase
    : componentShowcase.filter((c) => c.category === activeFilter);

  return (
    <div ref={ref}>
      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border ${
              activeFilter === cat
                ? "bg-foreground text-background border-foreground shadow-lg"
                : "bg-transparent text-muted-foreground border-border/50 hover:border-border hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {filtered.map((comp, i) => (
          <Link
            href="/components"
            key={comp.name}
            className={`component-grid-item group relative px-4 py-3.5 rounded-xl border border-border/40 bg-card/50 hover:bg-card hover:border-border transition-all duration-400 cursor-pointer ${
              visible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-1.5 h-1.5 rounded-full ${comp.color.split(" ")[0].replace("/10", "")}`} />
              <span className="text-sm font-medium text-foreground/90 group-hover:text-foreground transition-colors">
                {comp.name}
              </span>
            </div>
            <div className="mt-1 ml-4">
              <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wider font-medium">
                {comp.category}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function HomePage() {
  const heroRef = useIntersection();
  const featuresRef = useIntersection();
  const codeRef = useIntersection();
  const ctaRef = useIntersection();

  return (
    <div className="relative overflow-hidden">
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      <div className="relative z-10">
        <section className="relative pt-32 pb-16 lg:pt-44 lg:pb-24">
          <div className="mx-auto max-w-6xl px-6">
            <div
              ref={heroRef.ref}
              className={`max-w-3xl mx-auto text-center ${heroRef.visible ? "" : ""}`}
            >
              <div
                className={`inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-4 py-1.5 mb-8 ${
                  heroRef.visible ? "animate-fade-up" : "opacity-0"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-ion-400" />
                <span className="text-xs font-semibold text-ion-400 tracking-wide">v1.0 — Now Available</span>
              </div>

              <h1
                className={`font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold tracking-[-0.035em] leading-[1.05] mb-6 ${
                  heroRef.visible ? "animate-fade-up stagger-1" : "opacity-0"
                }`}
              >
                <span className="text-foreground">Components that </span>
                <span className="hero-gradient-text">developers</span>
                <br />
                <span className="text-foreground">actually want to use.</span>
              </h1>

              <p
                className={`text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10 font-light ${
                  heroRef.visible ? "animate-fade-up stagger-2" : "opacity-0"
                }`}
              >
                Copy-paste React primitives with built-in accessibility,
                complete TypeScript coverage, and a design system that
                gets out of your way.
              </p>

            <div
                className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 ${
                  heroRef.visible ? "animate-fade-up stagger-3" : "opacity-0"
                }`}
              >
                <Button
                  size="lg"
                  asChild
                  className="w-full sm:w-auto h-12 px-7 font-semibold rounded-xl bg-gradient-to-r from-ion-500 to-ion-600 text-white shadow-xl shadow-ion-500/20 hover:shadow-ion-500/30 hover:from-ion-600 hover:to-ion-700 border-0 transition-all duration-300 group"
                >
                  <Link href="/components" className="inline-flex items-center justify-center gap-2">
                    Browse Components
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="w-full sm:w-auto h-12 px-7 font-semibold rounded-xl border-border/60 bg-background/50 backdrop-blur-sm hover:bg-accent/50 transition-all duration-300"
                >
                  <a
                    href="https://github.com/amirvishwas/ion-ui"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <Github className="h-5 w-5" />
                    Star on GitHub
                  </a>
                </Button>
              </div>

              <div
                className={`max-w-md mx-auto ${heroRef.visible ? "animate-fade-up stagger-4" : "opacity-0"}`}
              >
                <TerminalBlock />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 border-y border-border/30">
          <div className="mx-auto max-w-4xl px-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              <StatBlock value="15+" label="Components" />
              <StatBlock value="100%" label="TypeScript" />
              <StatBlock value="A11y" label="Compliant" />
              <StatBlock value="0kb" label="Runtime" />
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-3">
                Explore the library
              </h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Every component is designed to be dropped in and customized. Filter by category to find what you need.
              </p>
            </div>
            <ComponentShowcase />
          </div>
        </section>

        <section className="py-2">
          <div className="mx-auto max-w-6xl px-6">
            <div className="line-glow" />
          </div>
        </section>

        <section id="features" className="py-20 lg:py-28" ref={featuresRef.ref}>
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center mb-16">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-3">
                Why teams choose Ion
              </h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Engineered for real-world products, not toy demos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className={`group relative p-6 rounded-2xl border border-border/40 bg-card/30 hover:bg-card/60 transition-all duration-500 hover:-translate-y-1 ${
                      featuresRef.visible ? "animate-fade-up" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.accent} flex items-center justify-center mb-5 shadow-lg opacity-90 group-hover:opacity-100 transition-opacity`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-display font-bold text-base mb-2 tracking-tight">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-2">
          <div className="mx-auto max-w-6xl px-6">
            <div className="line-glow" />
          </div>
        </section>

        <section className="py-20 lg:py-28" ref={codeRef.ref}>
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className={codeRef.visible ? "animate-fade-up" : "opacity-0"}>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/[0.08] border border-emerald-500/[0.15] px-3 py-1 mb-6">
                  <MousePointerClick className="w-3 h-3 text-emerald-400" />
                  <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">Your Code</span>
                </div>

                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-4">
                  Copy. Paste. Own it.
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Ion UI is not a dependency. Every component lives in your codebase — you have full control to modify, extend, or rip apart anything you need.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    "Full ownership of every line of code",
                    "No hidden abstractions or magic",
                    "Tailwind CSS + Radix UI under the hood",
                    "Complete TypeScript coverage",
                  ].map((point) => (
                    <div key={point} className="flex items-center gap-3 text-sm">
                      <div className="w-5 h-5 rounded-md bg-ion-500/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-ion-400" />
                      </div>
                      <span className="text-muted-foreground">{point}</span>
                    </div>
                  ))}
                </div>
                <Button 
                    asChild 
                    className="rounded-xl bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 h-10 px-6 font-semibold text-sm"
                  >
                    <Link href="/components" className="inline-flex items-center justify-center gap-2">
                      Browse Components 
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
              </div>

              <div className={`relative ${codeRef.visible ? "animate-fade-up stagger-2" : "opacity-0"}`}>
                <div className="relative rounded-2xl border border-border/60 bg-[#0a0a0b] overflow-hidden shadow-2xl shadow-black/30">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <span className="ml-3 text-[11px] text-white/25 font-mono">components/ui/button.tsx</span>
                  </div>
                  <pre className="p-5 text-[12px] sm:text-[13px] font-mono overflow-x-auto leading-relaxed">
                    <code>
                      <span className="text-violet-400">import</span><span className="text-white/60"> * </span><span className="text-violet-400">as</span><span className="text-white/80"> React </span><span className="text-violet-400">from</span><span className="text-emerald-400"> &quot;react&quot;</span>{"\n"}
                      <span className="text-violet-400">import</span><span className="text-white/60"> {"{ "}</span><span className="text-white/80">cva</span><span className="text-white/60">{", "}</span><span className="text-violet-400">type</span><span className="text-white/80"> VariantProps</span><span className="text-white/60">{" }"} </span><span className="text-violet-400">from</span><span className="text-emerald-400"> &quot;class-variance-authority&quot;</span>{"\n"}
                      {"\n"}
                      <span className="text-violet-400">const</span><span className="text-blue-300"> buttonVariants</span><span className="text-white/60"> = </span><span className="text-yellow-300">cva</span><span className="text-white/60">(</span>{"\n"}
                      <span className="text-emerald-400">  &quot;inline-flex items-center justify-center</span>{"\n"}
                      <span className="text-emerald-400">   rounded-md text-sm font-medium&quot;</span><span className="text-white/60">,</span>{"\n"}
                      <span className="text-white/60">  {"{"}</span>{"\n"}
                      <span className="text-white/80">    variants</span><span className="text-white/60">: {"{"}</span>{"\n"}
                      <span className="text-white/80">      variant</span><span className="text-white/60">: {"{"}</span>{"\n"}
                      <span className="text-white/80">        default</span><span className="text-white/60">: </span><span className="text-emerald-400">&quot;bg-primary text-white&quot;</span><span className="text-white/60">,</span>{"\n"}
                      <span className="text-white/80">        outline</span><span className="text-white/60">: </span><span className="text-emerald-400">&quot;border bg-transparent&quot;</span><span className="text-white/60">,</span>{"\n"}
                      <span className="text-white/60">      {"}"},</span>{"\n"}
                      <span className="text-white/60">    {"}"},</span>{"\n"}
                      <span className="text-white/60">  {"}"},</span>{"\n"}
                      <span className="text-white/60">)</span>
                    </code>
                  </pre>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-tr from-ion-500/[0.06] to-transparent rounded-3xl blur-2xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32" ref={ctaRef.ref}>
          <div className="mx-auto max-w-6xl px-6">
            <div
              className={`relative rounded-3xl border border-border/40 bg-card/30 p-12 sm:p-16 text-center overflow-hidden ${
                ctaRef.visible ? "animate-fade-up" : "opacity-0"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-ion-500/[0.04] via-transparent to-pink-500/[0.03]" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-ion-500/40 to-transparent" />

              <div className="relative z-10">
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-4">
                  Start building something great.
                </h2>
                <p className="text-muted-foreground mb-10 max-w-md mx-auto text-sm leading-relaxed">
                  Open source, MIT licensed, and free forever.
                  Grab the components and make them yours.
                </p>
               <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button 
                    size="lg" 
                    asChild 
                    className="px-8 h-12 rounded-full bg-gradient-to-r from-ion-500 to-ion-600 text-white shadow-xl shadow-ion-500/20 hover:shadow-ion-500/30 border-0 font-semibold transition-all duration-300"
                  >
                    <Link href="/components" className="inline-flex items-center justify-center gap-2">
                      Get Started
                    </Link>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="lg" 
                    asChild 
                    className="px-8 h-12 rounded-full border-border/60 bg-background/50 backdrop-blur-sm font-semibold transition-all duration-300"
                  >
                    <a 
                      href="https://github.com/amirvishwas/ion-ui" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      <Github className="w-4 h-4" /> 
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-border/30 py-10">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-ion-500 to-ion-600 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" fillOpacity="0.9"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-display font-bold text-sm tracking-tight">Ion UI</span>
              </div>

              <p className="text-xs text-muted-foreground">
                Built for developers who care about craft.
              </p>

              <div className="flex items-center gap-4">
                <a href="https://github.com/amirvishwas/ion-ui" className="text-muted-foreground hover:text-foreground transition-colors duration-200">
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}