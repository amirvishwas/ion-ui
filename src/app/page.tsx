"use client";

import React, { useRef, useState, MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import {
  ArrowRight,
  Github,
  Terminal,
  Layers,
  Zap,
  Palette,
  Code2,
  Home,
  Search,
  Settings,
  Mail,
  User,
  Shield,
  Gauge,
  Puzzle,
  CheckCircle2,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Dock } from "@/components/ui/dock";
import { MagneticElement } from "@/components/ui/magnetic-element";
import { DecryptedText } from "@/components/ui/decrypted-text";
import { Button, PremiumGlowButton } from "@/components/ui/button";
import { AnimatedTerminal } from "@/components/ui/animated-terminal";
import { StringBackground } from "@/components/ui/string-background";
import { LogoMarquee } from "@/components/ui/logo-marquee";

const smooth = [0.25, 0.4, 0.25, 1] as const;

function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className={`relative overflow-hidden rounded-2xl border border-border/40 bg-card/30 backdrop-blur-md transition-colors duration-300 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(124,107,241,0.12), transparent 40%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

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

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  return (
    <div className="relative overflow-hidden">
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 opacity-50">
          <Canvas
            camera={{ position: [0, 4, 10], fov: 50 }}
            dpr={[1, 1.5]}
            style={{ pointerEvents: "none" }}
          >
            <StringBackground />
          </Canvas>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background z-[1] pointer-events-none" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 mx-auto max-w-5xl w-full px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: smooth }}
          >
            <h1 className="text-[clamp(3rem,7vw,6rem)] font-display font-bold tracking-tight leading-[1.05] text-foreground mb-8">
              Design{" "}
              <span className="text-ion-500 font-serif italic">less.</span>
              <br />
              Ship{" "}
              <span className="text-ion-500 font-serif italic">faster.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: smooth }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Premium React components with built-in accessibility, Framer Motion
            physics, and complete TypeScript coverage. Copy, paste, own.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: smooth }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button
              size="lg"
              asChild
              className="h-12 px-8 font-semibold rounded-full bg-ion-500 text-white shadow-[0_0_24px_rgba(124,107,241,0.35)] hover:bg-ion-600 hover:shadow-[0_0_32px_rgba(124,107,241,0.5)] border-0 transition-all duration-300"
            >
              <Link
                href="/components"
                className="inline-flex items-center justify-center gap-2"
              >
                Start building
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 px-6 font-semibold rounded-full border-border/60 bg-transparent hover:bg-card/50 transition-all duration-300"
            >
              <a
                href="https://github.com/amirvishwas/ion-ui"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <Github className="h-4 w-4" />
                Star on GitHub
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: smooth }}
            className="max-w-2xl mx-auto"
          >
            <AnimatedTerminal
              title="terminal"
              prompt="❯"
              promptClassName="text-ion-400"
              lines={[
                {
                  text: "npx ion-ui-cli init",
                  isCommand: true,
                  delay: 600,
                  typingSpeed: 35,
                },
                { text: "✓ Project initialized", delay: 500 },
                {
                  text: "npx ion-ui-cli add button card dock",
                  isCommand: true,
                  delay: 700,
                  typingSpeed: 30,
                },
                {
                  text: "✓ 3 components added. 0 dependencies.",
                  delay: 400,
                  className: "text-emerald-400",
                },
              ]}
            />
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[28%] left-[8%] hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-border/40 bg-card/20 backdrop-blur-lg text-sm font-medium text-muted-foreground z-10"
        >
          <Code2 className="w-4 h-4 text-cyan-400" />
          React
        </motion.div>
        <motion.div
          animate={{ y: [0, 14, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-[32%] right-[8%] hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-border/40 bg-card/20 backdrop-blur-lg text-sm font-medium text-muted-foreground z-10"
        >
          <Terminal className="w-4 h-4 text-blue-400" />
          TypeScript
        </motion.div>
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute bottom-[28%] left-[12%] hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-border/40 bg-card/20 backdrop-blur-lg text-sm font-medium text-muted-foreground z-10"
        >
          <Palette className="w-4 h-4 text-pink-400" />
          Tailwind CSS
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute bottom-[32%] right-[12%] hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-border/40 bg-card/20 backdrop-blur-lg text-sm font-medium text-muted-foreground z-10"
        >
          <Layers className="w-4 h-4 text-purple-400" />
          Framer Motion
        </motion.div>
      </section>

      <section className="py-12 border-y border-border/30 bg-card/10">
        <LogoMarquee>
          {[
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Radix UI",
            "Three.js",
            "GSAP",
          ].map((tech) => (
            <span
              key={tech}
              className="text-muted-foreground/40 font-display font-semibold text-xl tracking-wider select-none"
            >
              {tech}
            </span>
          ))}
        </LogoMarquee>
      </section>

      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: smooth }}
            className="text-center mb-20"
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mb-5">
              Everything you need.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Carefully crafted to accelerate your workflow without sacrificing
              quality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {features.map((f, idx) => {
              const Icon = f.icon;

              return (
                <SpotlightCard
                  key={f.title}
                  className={`${f.span} flex flex-col p-7 group`}
                >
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
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="line-glow" />
      </div>

      <section className="py-28 lg:py-36">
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

              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mb-5">
                Copy. Paste. Own it.
              </h2>
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                No npm packages to install. No opaque dependencies hiding in
                your node_modules. Just beautiful, accessible React code that
                you copy directly into your project.
              </p>
              <div className="space-y-4 mb-9">
                {[
                  "Full ownership of every line of code",
                  "Customize everything with Tailwind",
                  "Built on accessible Radix primitives",
                  "Smooth Framer Motion animations",
                ].map((point, i) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.12, ease: smooth }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-ion-500 flex-shrink-0" />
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
            >
              <AnimatedTerminal
                title="terminal"
                prompt="❯"
                promptClassName="text-ion-400"
                lines={[
                  {
                    text: "npx ion-ui-cli add button",
                    isCommand: true,
                    delay: 500,
                    typingSpeed: 35,
                  },
                  {
                    text: "✓ Created components/ui/button.tsx",
                    delay: 400,
                  },
                  {
                    text: "✓ No dependencies added",
                    delay: 300,
                  },
                  { text: "", delay: 200 },
                  {
                    text: "npx ion-ui-cli add dock",
                    isCommand: true,
                    delay: 600,
                    typingSpeed: 35,
                  },
                  {
                    text: "✓ Created components/ui/dock.tsx",
                    delay: 400,
                  },
                  {
                    text: "✓ Ready to use. You own the code.",
                    delay: 300,
                    className: "text-emerald-400",
                  },
                ]}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="line-glow" />
      </div>

      <section className="py-28 lg:py-36 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: smooth }}
            className="text-center mb-20"
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mb-5">
              Crafted with care.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Hover, click, and interact. Real components running natively in
              the browser.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SpotlightCard className="col-span-1 lg:col-span-2 min-h-[380px] flex flex-col p-8 group/card">
              <div className="mb-auto">
                <h3 className="font-display font-semibold text-xl mb-2">
                  Floating Dock
                </h3>
                <p className="text-sm text-muted-foreground">
                  Physics-based macOS style dock with spring magnification.
                </p>
              </div>
              <div className="flex-grow flex items-center justify-center py-12">
                <Dock
                  items={[
                    {
                      icon: <Home className="w-5 h-5" />,
                      label: "Home",
                    },
                    {
                      icon: <Search className="w-5 h-5" />,
                      label: "Search",
                    },
                    {
                      icon: <Settings className="w-5 h-5" />,
                      label: "Settings",
                    },
                    {
                      icon: <Mail className="w-5 h-5" />,
                      label: "Messages",
                    },
                    {
                      icon: <User className="w-5 h-5" />,
                      label: "Profile",
                    },
                  ]}
                />
              </div>
              <div className="flex justify-end opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                <Link
                  href="/components#dock"
                  className="group text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                >
                  View code
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </SpotlightCard>

            <SpotlightCard className="col-span-1 min-h-[380px] flex flex-col p-8 group/card">
              <div className="mb-auto">
                <h3 className="font-display font-semibold text-xl mb-2">
                  Magnetic
                </h3>
                <p className="text-sm text-muted-foreground">
                  Cursor-attracted elements with smooth physics.
                </p>
              </div>
              <div className="flex-grow flex items-center justify-center py-12">
                <MagneticElement>
                  <PremiumGlowButton>Hover & Drag Me</PremiumGlowButton>
                </MagneticElement>
              </div>
              <div className="flex justify-end opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                <Link
                  href="/components#magnetic-element"
                  className="group text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                >
                  View code
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </SpotlightCard>

            <SpotlightCard className="col-span-1 lg:col-span-3 flex flex-col p-8 group/card">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 w-full">
                <div>
                  <h3 className="font-display font-semibold text-xl mb-2">
                    Decrypted Text
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Matrix-style text reveal effect on hover.
                  </p>
                </div>
                <div className="px-8 py-5 rounded-xl bg-background/50 border border-border/50 backdrop-blur-sm">
                  <span className="font-mono text-lg md:text-xl font-medium tracking-tight text-foreground">
                    <DecryptedText
                      text="This text decrypts itself when you hover."
                      animateOn="hover"
                    />
                  </span>
                </div>
              </div>
              <div className="flex justify-end mt-6 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                <Link
                  href="/components#decrypted-text"
                  className="group text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                >
                  View code
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <section className="relative py-40 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-40 h-1 bg-ion-500 rounded-full shadow-[0_0_60px_15px_rgba(124,107,241,0.5)]" />
          <div
            className="w-[42rem] h-[32rem] bg-gradient-to-b from-ion-500/20 via-ion-500/5 to-transparent"
            style={{
              clipPath: "polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)",
            }}
          />
        </div>

        <div className="relative z-10 text-center pt-48 mx-auto max-w-4xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: smooth }}
            className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-6 leading-tight"
          >
            Start building something
            <br />
            <span className="hero-gradient-text">extraordinary.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: smooth }}
            className="text-muted-foreground max-w-xl mx-auto text-lg mb-11 leading-relaxed"
          >
            Open source, physics-ready, and fully customizable. Grab the
            components and make them yours.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: smooth }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Button
              size="lg"
              asChild
              className="px-8 h-12 rounded-full bg-gradient-to-r from-ion-500 to-ion-600 text-white shadow-xl shadow-ion-500/20 hover:shadow-ion-500/40 border-0 font-semibold transition-all duration-300 group"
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
          </motion.div>
        </div>
      </section>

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
