"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  motion,
  useInView,
  AnimatePresence,
} from "framer-motion";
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
  Home,
  Search,
  Settings,
  Mail,
  User,
} from "lucide-react";
import { Dock } from "@/components/ui/dock";
import { MagneticElement } from "@/components/ui/magnetic-element";
import { DecryptedText } from "@/components/ui/decrypted-text";
import { PremiumGlowButton } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { StringBackground } from "@/components/ui/string-background";

const smooth = [0.25, 0.4, 0.25, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: d, ease: smooth },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const wordPop = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, damping: 22, stiffness: 120 },
  },
};

const features = [
  {
    icon: Zap,
    title: "Zero Overhead",
    description:
      "No runtime, no bundle bloat. Components compile directly into your app at build time.",
    accent: "from-amber-400 to-orange-500",
    span: "md:col-span-4",
  },
  {
    icon: Palette,
    title: "Theme Everything",
    description:
      "CSS variables drive the entire system. Swap palettes, radii, and typography in seconds.",
    accent: "from-pink-400 to-rose-500",
    span: "md:col-span-2",
  },
  {
    icon: Shield,
    title: "Accessible First",
    description:
      "WAI-ARIA patterns baked in. Keyboard navigation, focus management, screen reader tested.",
    accent: "from-emerald-400 to-green-500",
    span: "md:col-span-2",
  },
  {
    icon: Code2,
    title: "TypeScript Native",
    description:
      "Precise generics, discriminated unions, and autocomplete that actually works.",
    accent: "from-blue-400 to-indigo-500",
    span: "md:col-span-4",
  },
  {
    icon: Puzzle,
    title: "Composable",
    description:
      "Primitives that snap together. Build complex layouts from simple, predictable pieces.",
    accent: "from-violet-400 to-purple-500",
    span: "md:col-span-3",
  },
  {
    icon: Gauge,
    title: "Battle Tested",
    description:
      "Shipped in production across hundreds of apps. Trusted by teams who build seriously.",
    accent: "from-cyan-400 to-teal-500",
    span: "md:col-span-3",
  },
];



function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2200;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function TerminalBlock() {
  const [copied, setCopied] = useState(false);
  const [lines, setLines] = useState<number[]>([]);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    [0, 1, 2, 3].forEach((i) => {
      timers.push(
        setTimeout(() => setLines((prev) => [...prev, i]), 400 + i * 600)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  const copyCommand = () => {
    navigator.clipboard?.writeText("npx ion-ui-cli init");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-ion-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="relative rounded-2xl border border-border/60 bg-[#0a0a0b] shadow-2xl shadow-black/50 overflow-hidden">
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
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
        <div className="p-5 font-mono text-[13px] leading-relaxed min-h-[160px]">
          {lines.includes(0) && (
            <div className="flex items-center gap-2 mb-1 animate-fade-in">
              <span className="text-ion-400">❯</span>
              <span className="text-white/90">npx ion-ui-cli init</span>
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
              <span className="text-white/90">
                npx ion-ui-cli add button card input
              </span>
            </div>
          )}
          {lines.includes(3) && (
            <div className="flex items-center gap-2 mt-3 animate-fade-in">
              <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-emerald-400" />
              </div>
              <span className="text-emerald-400/90 text-xs">
                Done. 3 components added to your project.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {

  return (
    <div className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pt-28 pb-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-24 left-[15%] w-[500px] h-[500px] bg-ion-500/[0.04] rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 right-[20%] w-[600px] h-[300px] bg-violet-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

          <Canvas
            camera={{ position: [0, 4, 10], fov: 50 }}
            dpr={[1, 1.5]}
            style={{ pointerEvents: "none" }}
          >
            <StringBackground />
          </Canvas>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent z-[1]" />

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-6 flex flex-col flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-8 items-center mb-16 lg:mb-24 flex-1">
            
            {/* Left side: Heading */}
            <motion.div 
               variants={staggerContainer}
               initial="hidden"
               animate="visible"
               className="max-w-2xl"
            >
              <h1 className="text-[clamp(3.5rem,6vw,5.5rem)] font-display font-medium tracking-tight leading-[1.05] text-foreground">
                <motion.span variants={wordPop} className="inline-block">Design</motion.span>{" "}
                <motion.span variants={wordPop} className="inline-block text-ion-500 font-serif italic pr-2">less.</motion.span>
                <br />
                <motion.span variants={wordPop} className="inline-block mt-2">Ship</motion.span>{" "}
                <motion.span variants={wordPop} className="inline-block text-ion-500 font-serif italic pr-2">faster.</motion.span>
              </h1>
            </motion.div>

            {/* Right side: Content & Buttons */}
            <motion.div 
              custom={0.5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="lg:max-w-md lg:ml-auto space-y-8"
            >
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Copy-paste React primitives with built-in accessibility, complete TypeScript coverage, and a design system that gets out of your way.
              </p>
              
              <div>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Button
                    size="lg"
                    asChild
                    className="w-full sm:w-auto h-12 px-8 font-semibold rounded-lg bg-ion-500 text-white shadow-[0_0_20px_rgba(124,107,241,0.3)] hover:bg-ion-600 border-0 transition-all duration-300 group"
                  >
                    <Link href="/components" className="inline-flex items-center justify-center gap-2">
                      Start building &rarr;
                    </Link>
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="w-full sm:w-auto h-12 px-6 font-semibold rounded-lg border-border/60 bg-transparent hover:bg-white/5 transition-all duration-300 group"
                  >
                    <a href="https://github.com/amirvishwas/ion-ui" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2">
                      <Github className="h-4 w-4" />
                      Star on GitHub
                    </a>
                  </Button>
                </div>
                <div className="mt-5 flex items-start gap-2 text-xs text-muted-foreground/60">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-3.5 h-3.5 mt-0.5 opacity-50 rotate-90 stroke-[2]"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  <span>Zero runtime overhead — you own the code.</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom side: Terminal Blocks */}
          <motion.div
            custom={0.8}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto"
          >
            {/* Left: Normal */}
            <div className="group">
              <div className="mb-3 flex items-center gap-2.5 opacity-50">
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="text-sm font-semibold text-white/70">Standard Library</span>
                <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/5 text-white/30 border border-white/5 ml-1">Bloated</span>
              </div>
              <div className="rounded-2xl border border-white/5 bg-[#0a0a0b] p-6 font-mono text-[13px] leading-relaxed min-h-[240px] text-white/40 relative overflow-hidden transition-all duration-500">
                <div className="flex items-start gap-2 mb-4">
                  <span className="text-white/20">❯</span>
                  <span className="text-white/50 leading-snug">npm install @mui/material @emotion/react @emotion/styled framer-motion tailwindcss clsx tailwind-merge lucide-react radix-ui ...</span>
                </div>
                <div className="mt-6 flex items-center gap-2">
                  <div className="w-3 h-3 border-2 border-white/10 border-t-white/40 rounded-full animate-spin" />
                  <span className="text-white/30">Resolving dependencies...</span>
                </div>
                <div className="mt-3 text-white/20 text-xs">
                  Installing 148 packages. Here is a quick summary.
                </div>
                <div className="absolute bottom-6 left-6 flex items-center gap-2 opacity-30">
                  <div className="w-4 h-4 flex items-center justify-center rounded-full bg-white/10">
                    <span className="text-[10px]">!</span>
                  </div>
                  <span className="text-xs">Still installing...</span>
                </div>
              </div>
            </div>

            {/* Right: Ion */}
            <div className="relative">
              <div className="absolute -inset-6 bg-ion-500/[0.08] blur-2xl rounded-[3rem] -z-10" />
              <div className="mb-3 flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-ion-500 shadow-[0_0_8px_#7c6bf1]" />
                <span className="text-sm font-semibold text-white">Ion UI</span>
                <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-ion-500/10 text-ion-500 border border-ion-500/20 ml-1">Zero Overhead</span>
              </div>
              <div className="rounded-2xl border border-ion-500/20 bg-[#0a0a0b] p-6 font-mono text-[13px] leading-relaxed min-h-[240px] shadow-[0_0_30px_rgba(124,107,241,0.05)] relative flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-5">
                    <span className="text-ion-400">❯</span>
                    <span className="text-white/90">npx ion-ui-cli add button card</span>
                  </div>
                  <div className="space-y-2.5 text-white/70 text-xs">
                    <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
                      <Check className="w-3.5 h-3.5 text-ion-400" />
                      <span>Adding button.tsx - 1 component</span>
                    </div>
                    <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
                      <Check className="w-3.5 h-3.5 text-ion-400" />
                      <span>Adding card.tsx - 1 component</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-4 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
                  <div className="flex items-center gap-4 text-xs text-white/40">
                    <span>2 components</span>
                    <span>0 dependencies</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-16 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-ion-500 w-full" />
                    </div>
                    <span className="text-xs text-ion-400">~1s • 0kb</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-14 border-y border-border/30 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-ion-500/30 to-transparent" />
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { target: 30, suffix: "+", label: "Components" },
              { target: 100, suffix: "%", label: "TypeScript" },
              { target: 0, suffix: "kb", label: "Runtime", isZero: true },
              { target: 400, suffix: "fps", label: "Smooth Physics" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  {s.isZero ? (
                    "0kb"
                  ) : (
                    <AnimatedCounter target={s.target} suffix={s.suffix} />
                  )}
                </div>
                <div className="text-xs text-muted-foreground mt-1.5 font-medium uppercase tracking-wider">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES BENTO */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-3"
            >
              Why teams choose Ion
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-sm text-muted-foreground max-w-md mx-auto"
            >
              Engineered for real-world products, not toy demos.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-6 gap-4"
          >
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  variants={fadeUp}
                  onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--mx",
                      `${e.clientX - r.left}px`
                    );
                    e.currentTarget.style.setProperty(
                      "--my",
                      `${e.clientY - r.top}px`
                    );
                  }}
                  className={`${f.span} group relative p-7 rounded-2xl border border-border/40 bg-card/30 hover:bg-card/60 hover:border-border/60 transition-all duration-500 hover:-translate-y-1 overflow-hidden`}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(124, 58, 237, 0.06), transparent 40%)",
                    }}
                  />
                  <div className="relative z-10">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.accent} flex items-center justify-center mb-5 shadow-lg opacity-90 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-base mb-2 tracking-tight">
                      {f.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="line-glow" />
      </div>

      {/* CODE PHILOSOPHY */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: smooth }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/[0.08] border border-emerald-500/[0.15] px-3 py-1 mb-6">
                <Code2 className="w-3 h-3 text-emerald-400" />
                <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">
                  Your Code
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-4">
                Copy. Paste. Own it.
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Ion UI is not a dependency. Every component lives in your
                codebase — you have full control to modify, extend, or rip apart
                anything you need.
              </p>
              <div className="space-y-3.5 mb-9">
                {[
                  "Full ownership of every line of code",
                  "Powered by GSAP & Framer Motion physics",
                  "Tailwind CSS + Radix UI under the hood",
                  "Complete TypeScript coverage",
                ].map((point, i) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, ease: smooth }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="w-5 h-5 rounded-md bg-ion-500/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-ion-400" />
                    </div>
                    <span className="text-muted-foreground">{point}</span>
                  </motion.div>
                ))}
              </div>
              <Button
                asChild
                className="rounded-xl bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 h-10 px-6 font-semibold text-sm"
              >
                <Link
                  href="/components"
                  className="inline-flex items-center justify-center gap-2"
                >
                  Browse Components
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: smooth }}
              className="relative"
            >
              <div className="relative rounded-2xl border border-border/60 bg-[#0a0a0b] overflow-hidden shadow-2xl shadow-black/30">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="ml-3 text-[11px] text-white/25 font-mono">
                    components/ui/button.tsx
                  </span>
                </div>
                <pre className="p-5 text-[12px] sm:text-[13px] font-mono overflow-x-auto leading-relaxed">
                  <code>
                    <span className="text-violet-400">import</span>
                    <span className="text-white/60"> * </span>
                    <span className="text-violet-400">as</span>
                    <span className="text-white/80"> React </span>
                    <span className="text-violet-400">from</span>
                    <span className="text-emerald-400">
                      {" "}
                      &quot;react&quot;
                    </span>
                    {"\n"}
                    <span className="text-violet-400">import</span>
                    <span className="text-white/60">{" { "}</span>
                    <span className="text-white/80">cva</span>
                    <span className="text-white/60">{", "}</span>
                    <span className="text-violet-400">type</span>
                    <span className="text-white/80"> VariantProps</span>
                    <span className="text-white/60">{" } "}</span>
                    <span className="text-violet-400">from</span>
                    <span className="text-emerald-400">
                      {" "}
                      &quot;class-variance-authority&quot;
                    </span>
                    {"\n\n"}
                    <span className="text-violet-400">const</span>
                    <span className="text-blue-300"> buttonVariants</span>
                    <span className="text-white/60"> = </span>
                    <span className="text-yellow-300">cva</span>
                    <span className="text-white/60">(</span>
                    {"\n"}
                    <span className="text-emerald-400">
                      {"  "}&quot;inline-flex items-center justify-center
                    </span>
                    {"\n"}
                    <span className="text-emerald-400">
                      {"   "}rounded-md text-sm font-medium&quot;
                    </span>
                    <span className="text-white/60">,</span>
                    {"\n"}
                    <span className="text-white/60">{"  {"}</span>
                    {"\n"}
                    <span className="text-white/80">{"    "}variants</span>
                    <span className="text-white/60">{": {"}</span>
                    {"\n"}
                    <span className="text-white/80">{"      "}variant</span>
                    <span className="text-white/60">{": {"}</span>
                    {"\n"}
                    <span className="text-white/80">{"        "}default</span>
                    <span className="text-white/60">: </span>
                    <span className="text-emerald-400">
                      &quot;bg-primary text-white&quot;
                    </span>
                    <span className="text-white/60">,</span>
                    {"\n"}
                    <span className="text-white/80">{"        "}outline</span>
                    <span className="text-white/60">: </span>
                    <span className="text-emerald-400">
                      &quot;border bg-transparent&quot;
                    </span>
                    <span className="text-white/60">,</span>
                    {"\n"}
                    <span className="text-white/60">{"      }"},</span>
                    {"\n"}
                    <span className="text-white/60">{"    }"},</span>
                    {"\n"}
                    <span className="text-white/60">{"  }"},</span>
                    {"\n"}
                    <span className="text-white/60">)</span>
                  </code>
                </pre>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-tr from-ion-500/[0.06] to-transparent rounded-3xl blur-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="line-glow" />
      </div>

      {/* COMPONENT SHOWCASE */}
      <section className="py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-3"
            >
              See them in action
            </motion.h2>
            <motion.p variants={fadeUp} className="text-sm text-muted-foreground max-w-md mx-auto">
              Hover, click, and interact. These are real components running natively in the browser without video trickery.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Dock Component */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group/card col-span-1 lg:col-span-2 rounded-3xl border border-border/40 bg-card/30 p-8 flex flex-col justify-between overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-ion-500/[0.03] to-transparent pointer-events-none" />
              <div className="mb-8">
                <h3 className="font-display font-semibold text-lg mb-1">Floating Dock</h3>
                <p className="text-xs text-muted-foreground">Physics-based macOS style dock</p>
              </div>
              <div className="flex-1 flex items-center justify-center py-12">
                <Dock 
                  items={[
                    { icon: <Home className="w-5 h-5" />, label: "Home" },
                    { icon: <Search className="w-5 h-5" />, label: "Search" },
                    { icon: <Settings className="w-5 h-5" />, label: "Settings" },
                    { icon: <Mail className="w-5 h-5" />, label: "Messages" },
                    { icon: <User className="w-5 h-5" />, label: "Profile" }
                  ]}
                />
              </div>
              <div className="flex justify-end mt-4 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                <Link href="/components#dock" className="group text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                  View code
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Premium Glow Button & Magnetic Element */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group/card rounded-3xl border border-border/40 bg-card/30 p-8 flex flex-col justify-between overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-pink-500/[0.03] pointer-events-none" />
              <div className="mb-8">
                <h3 className="font-display font-semibold text-lg mb-1">Magnetic Elements</h3>
                <p className="text-xs text-muted-foreground">Buttons that pull towards your cursor</p>
              </div>
              <div className="flex-1 flex items-center justify-center py-12">
                <MagneticElement>
                  <PremiumGlowButton>
                    Hover & Drag Me
                  </PremiumGlowButton>
                </MagneticElement>
              </div>
              <div className="flex justify-end mt-4 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                <Link href="/components#magnetic-element" className="group text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                  View code
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Decrypted Text */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group/card col-span-1 lg:col-span-3 rounded-3xl border border-border/40 bg-card/30 p-8 flex flex-col justify-between overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-bl from-emerald-500/[0.03] to-transparent pointer-events-none" />
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h3 className="font-display font-semibold text-lg mb-1">Decrypted Text</h3>
                  <p className="text-xs text-muted-foreground">Matrix-style text reveal on hover</p>
                </div>
                <div className="px-8 py-4 rounded-xl bg-background/50 border border-border/50 backdrop-blur-sm">
                  <span className="font-mono text-lg md:text-xl font-medium tracking-tight text-foreground">
                    <DecryptedText text="This text decrypts itself when you hover over it." animateOn="hover" />
                  </span>
                </div>
              </div>
              <div className="flex justify-end mt-4 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                <Link href="/components#decrypted-text" className="group text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                  View code
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: smooth }}
            className="relative rounded-3xl border border-border/40 bg-card/30 p-14 sm:p-20 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-ion-500/[0.04] via-transparent to-pink-500/[0.03]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-ion-500/40 to-transparent" />
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-ion-500/[0.06] rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10">
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight mb-5 leading-tight">
                Start building something
                <br />
                <span className="hero-gradient-text">great.</span>
              </h2>
              <p className="text-muted-foreground mb-11 max-w-md mx-auto text-sm leading-relaxed">
                Open source, physics-ready, and fully customizable. Grab the components
                and make them yours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  size="lg"
                  asChild
                  className="px-8 h-12 rounded-full bg-gradient-to-r from-ion-500 to-ion-600 text-white shadow-xl shadow-ion-500/20 hover:shadow-ion-500/35 border-0 font-semibold transition-all duration-300 group"
                >
                  <Link
                    href="/components"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/30 py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 flex items-center justify-center">
                <Logo className="w-6 h-6 text-ion-500" />
              </div>
              <span className="font-display text-base tracking-tight flex items-center">
                <span className="font-bold">ion</span>
                <span className="text-ion-500 font-medium ml-[1px]">ui</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Built for developers who care about craft.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/amirvishwas/ion-ui"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}