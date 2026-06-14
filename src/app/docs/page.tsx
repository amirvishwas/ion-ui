"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  BookOpen,
  Rocket,
  Download,
  Palette,
  Type,
  Terminal,
  FileText,
  Copy,
  Check,
  ChevronRight,
  Sparkles,
  Zap,
  Box,
  Code2,
  Menu,
  X,
  ExternalLink,
  Clock,
  ArrowRight,
  Layers,
  Package,
  FolderTree,
  Hash,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ─────────────────────────── Types & Data ─────────────────────────── */

interface DocSection {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const docSections: DocSection[] = [
  { id: "introduction", label: "Introduction", icon: BookOpen },
  { id: "getting-started", label: "Getting Started", icon: Rocket },
  { id: "installation", label: "Installation", icon: Download },
  { id: "theming", label: "Theming", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
  { id: "cli", label: "CLI", icon: Terminal },
  { id: "changelog", label: "Changelog", icon: FileText },
];

const allComponents = [
  "AuroraBackground",
  "Accordion",
  "Alert",
  "Avatar",
  "Badge",
  "Button",
  "Card",
  "CardsMarquee",
  "CardStack",
  "CustomCursor",
  "Dropdown",
  "GlassyText",
  "Input",
  "MagneticElement",
  "MoleculesBg",
  "Progress",
  "SpaceBackground",
  "SpotlightCard",
  "Stepper",
  "Switch",
  "Tabs",
  "TextHighlighter",
  "Tooltip",
];

/* ─────────────────────────── CodeBlock ─────────────────────────── */

function CodeBlock({
  code,
  language = "bash",
  filename,
}: {
  code: string;
  language?: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  return (
    <div className="relative group rounded-2xl overflow-hidden border border-border/60 shadow-2xl my-4">
      {/* macOS window chrome */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-[#0a0a0b]">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-[11px] text-white/30 font-mono">
            {filename || language}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 backdrop-blur-md text-white/50 hover:bg-white/10 hover:text-white transition-all border border-white/10"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
      <pre className="bg-[#0a0a0b] p-5 text-[13px] font-mono overflow-x-auto">
        <code className="text-[#a9b1d6] leading-relaxed whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

/* ─────────────────────── Inline "Pill" badge ─────────────────────── */

function Pill({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "ion" | "coming-soon";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
        variant === "ion" &&
          "bg-ion-500/[0.08] border border-ion-500/[0.15] text-ion-400",
        variant === "coming-soon" &&
          "bg-amber-500/[0.08] border border-amber-500/[0.15] text-amber-400",
        variant === "default" &&
          "bg-white/[0.04] border border-white/[0.08] text-white/60"
      )}
    >
      {children}
    </span>
  );
}

/* ────────────────────── CSS Variable Table Row ──────────────────── */

function VarRow({
  name,
  light,
  dark,
  preview,
}: {
  name: string;
  light: string;
  dark: string;
  preview?: string;
}) {
  return (
    <tr className="border-b border-border/30 hover:bg-white/[0.02] transition-colors">
      <td className="py-3 pr-4">
        <code className="text-[13px] font-mono text-ion-400">{name}</code>
      </td>
      <td className="py-3 pr-4">
        <code className="text-[12px] font-mono text-muted-foreground">
          {light}
        </code>
      </td>
      <td className="py-3 pr-4">
        <code className="text-[12px] font-mono text-muted-foreground">
          {dark}
        </code>
      </td>
      {preview && (
        <td className="py-3">
          <div
            className="w-6 h-6 rounded-md border border-border/40"
            style={{ background: preview }}
          />
        </td>
      )}
    </tr>
  );
}

/* ─────────────────────── Section Components ─────────────────────── */

function IntroductionSection() {
  return (
    <div className="animate-fade-in">
      <Pill variant="ion">
        <Sparkles className="w-3.5 h-3.5" />
        Documentation
      </Pill>

      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-6 mb-4 tracking-tight">
        Ion UI
      </h1>
      <p className="text-xl sm:text-2xl text-muted-foreground font-display font-medium mb-8 max-w-2xl leading-relaxed">
        Stop fighting CSS.{" "}
        <span className="text-foreground">Start orchestrating physics.</span>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {[
          {
            label: "Components",
            value: "23",
            icon: Box,
            desc: "Ready to copy-paste",
          },
          {
            label: "TypeScript",
            value: "Native",
            icon: Code2,
            desc: "Full type safety",
          },
          {
            label: "Runtime",
            value: "0 kB",
            icon: Zap,
            desc: "Zero runtime cost",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="glass-card rounded-2xl p-5 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 text-muted-foreground">
              <stat.icon className="w-4 h-4" />
              <span className="text-xs font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
            <span className="text-2xl font-bold font-display tracking-tight">
              {stat.value}
            </span>
            <span className="text-xs text-muted-foreground">{stat.desc}</span>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-2xl p-6 sm:p-8 mb-8">
        <h2 className="font-display text-xl font-bold mb-4 tracking-tight">
          What is Ion UI?
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Ion UI is a curated collection of{" "}
          <span className="text-foreground font-medium">23 premium React components</span>{" "}
          built on top of Tailwind CSS, Radix UI, and Framer Motion. It is not
          an npm package — it&apos;s a copy-paste component library. You own
          every line of code.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Every component ships with full TypeScript support, dark mode
          compatibility, accessibility baked in via Radix primitives, and
          physics-based animations powered by Framer Motion. From glossy text
          effects to interactive space backgrounds — Ion UI lets you build
          interfaces that feel alive.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Inspired by the best of{" "}
          <span className="text-foreground font-medium">shadcn/ui</span>,{" "}
          <span className="text-foreground font-medium">Radix Themes</span>,
          and{" "}
          <span className="text-foreground font-medium">Magic UI</span> — but
          with a focus on visual richness and motion design.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/components"
          className="inline-flex items-center gap-2 bg-ion-500 hover:bg-ion-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        >
          Browse Components
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 glass-card hover:bg-white/[0.06] px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
        >
          GitHub
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

function GettingStartedSection() {
  return (
    <div className="animate-fade-in">
      <Pill variant="ion">
        <Rocket className="w-3.5 h-3.5" />
        Quick Start
      </Pill>

      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-6 mb-4 tracking-tight">
        Getting Started
      </h1>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
        Get up and running with Ion UI in under 5 minutes. Start with a fresh
        Next.js project or integrate into an existing one.
      </p>

      {/* Step 1 */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-ion-500/10 text-ion-400 font-bold text-sm font-mono border border-ion-500/20">
            1
          </span>
          <h2 className="font-display text-xl font-bold tracking-tight">
            Create a new Next.js project
          </h2>
        </div>
        <p className="text-muted-foreground mb-4 ml-11">
          Ion UI is built for Next.js 14+ with the App Router and Tailwind CSS.
          Create a fresh project with TypeScript and Tailwind enabled:
        </p>
        <div className="ml-11">
          <CodeBlock
            code={`npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`}
            filename="terminal"
          />
        </div>
      </div>

      {/* Step 2 */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-ion-500/10 text-ion-400 font-bold text-sm font-mono border border-ion-500/20">
            2
          </span>
          <h2 className="font-display text-xl font-bold tracking-tight">
            Install dependencies
          </h2>
        </div>
        <p className="text-muted-foreground mb-4 ml-11">
          Ion UI relies on a small set of peer dependencies for animations,
          icons, accessibility primitives, and styling utilities:
        </p>
        <div className="ml-11">
          <CodeBlock
            code={`npm install framer-motion lucide-react @radix-ui/react-slot \\
  class-variance-authority clsx tailwind-merge`}
            filename="terminal"
          />
        </div>
        <p className="text-muted-foreground mt-3 ml-11 text-sm">
          Some components use additional Radix primitives. Install them as needed:
        </p>
        <div className="ml-11">
          <CodeBlock
            code={`# Install Radix primitives for specific components
npm install @radix-ui/react-accordion    # Accordion
npm install @radix-ui/react-avatar       # Avatar
npm install @radix-ui/react-dialog       # Dialog
npm install @radix-ui/react-dropdown-menu # Dropdown
npm install @radix-ui/react-progress     # Progress
npm install @radix-ui/react-switch       # Switch
npm install @radix-ui/react-tabs         # Tabs
npm install @radix-ui/react-tooltip      # Tooltip`}
            filename="terminal"
          />
        </div>
      </div>

      {/* Step 3 */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-ion-500/10 text-ion-400 font-bold text-sm font-mono border border-ion-500/20">
            3
          </span>
          <h2 className="font-display text-xl font-bold tracking-tight">
            Set up the utility function
          </h2>
        </div>
        <p className="text-muted-foreground mb-4 ml-11">
          Create the <code className="text-ion-400 text-sm">cn()</code> helper used across all components for
          conditional class merging:
        </p>
        <div className="ml-11">
          <CodeBlock
            language="ts"
            filename="src/lib/utils.ts"
            code={`import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`}
          />
        </div>
      </div>

      {/* Step 4 */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-ion-500/10 text-ion-400 font-bold text-sm font-mono border border-ion-500/20">
            4
          </span>
          <h2 className="font-display text-xl font-bold tracking-tight">
            Project structure
          </h2>
        </div>
        <div className="ml-11">
          <CodeBlock
            language="text"
            filename="project structure"
            code={`my-app/
├── src/
│   ├── app/
│   │   ├── globals.css        # CSS variables & base styles
│   │   ├── layout.tsx         # Root layout with ThemeProvider
│   │   └── page.tsx           # Home page
│   ├── components/
│   │   └── ui/                # ← Ion UI components live here
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       └── ...
│   └── lib/
│       └── utils.ts           # cn() utility
├── tailwind.config.ts
├── tsconfig.json
└── package.json`}
          />
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 border-ion-500/20">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-ion-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm mb-1">You&apos;re ready!</p>
            <p className="text-sm text-muted-foreground">
              Start copying components from the{" "}
              <Link
                href="/components"
                className="text-ion-400 hover:underline underline-offset-4"
              >
                Components
              </Link>{" "}
              page into your{" "}
              <code className="text-xs bg-white/[0.04] px-1.5 py-0.5 rounded">
                src/components/ui/
              </code>{" "}
              directory.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InstallationSection() {
  return (
    <div className="animate-fade-in">
      <Pill variant="ion">
        <Download className="w-3.5 h-3.5" />
        Installation
      </Pill>

      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-6 mb-4 tracking-tight">
        Installation
      </h1>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
        Ion UI uses a copy-paste model. There is no{" "}
        <code className="text-sm bg-white/[0.04] px-1.5 py-0.5 rounded">
          npm install ion-ui
        </code>{" "}
        — you copy the source files directly into your project and own them
        completely.
      </p>

      <div className="glass-card rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex items-start gap-3 mb-4">
          <Package className="w-5 h-5 text-ion-400 mt-0.5 shrink-0" />
          <h2 className="font-display text-xl font-bold tracking-tight">
            Why copy-paste?
          </h2>
        </div>
        <ul className="space-y-3 ml-8">
          {[
            "Full ownership — modify any component to your exact needs",
            "No version conflicts or dependency hell",
            "Tree-shaking by default — only ship what you use",
            "No lock-in — eject or evolve components freely",
            "Styles are Tailwind utilities, not CSS-in-JS runtime",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-ion-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2 className="font-display text-2xl font-bold mb-4 tracking-tight">
        Adding a component
      </h2>
      <p className="text-muted-foreground mb-4">
        To add a component, simply copy its source file into your project&apos;s{" "}
        <code className="text-sm text-ion-400">src/components/ui/</code>{" "}
        directory. For example, to add the Button component:
      </p>

      <div className="mb-8">
        <CodeBlock
          language="text"
          filename="terminal"
          code={`# 1. Navigate to your project
cd my-app

# 2. Create the ui directory if it doesn't exist
mkdir -p src/components/ui

# 3. Copy the button component source file into your project
cp path/to/ion-ui/src/components/ui/button.tsx src/components/ui/button.tsx`}
        />
      </div>

      <h2 className="font-display text-2xl font-bold mb-4 tracking-tight">
        Recommended directory structure
      </h2>
      <p className="text-muted-foreground mb-4">
        We recommend organizing your components like this. Keep Ion UI
        components in{" "}
        <code className="text-sm text-ion-400">components/ui/</code> and your
        custom application components alongside them:
      </p>

      <CodeBlock
        language="text"
        filename="directory structure"
        code={`src/
├── components/
│   ├── ui/                    # Ion UI primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── accordion.tsx
│   │   ├── AuroraBackground.tsx
│   │   ├── spotlight-card.tsx
│   │   ├── glassy-text.tsx
│   │   └── ...
│   ├── navbar.tsx             # Your app components
│   ├── footer.tsx
│   └── theme-provider.tsx
├── lib/
│   └── utils.ts               # cn() helper
└── app/
    ├── globals.css             # Theme CSS variables
    └── layout.tsx`}
      />

      <div className="glass-card rounded-2xl p-6 mt-8 border-amber-500/20">
        <div className="flex items-start gap-3">
          <FolderTree className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm mb-1">Import paths</p>
            <p className="text-sm text-muted-foreground">
              All Ion UI components use the{" "}
              <code className="text-xs bg-white/[0.04] px-1.5 py-0.5 rounded">
                @/components/ui/
              </code>{" "}
              import alias. Make sure your{" "}
              <code className="text-xs bg-white/[0.04] px-1.5 py-0.5 rounded">
                tsconfig.json
              </code>{" "}
              has the{" "}
              <code className="text-xs bg-white/[0.04] px-1.5 py-0.5 rounded">
                {`"@/*": ["./src/*"]`}
              </code>{" "}
              path alias configured.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThemingSection() {
  return (
    <div className="animate-fade-in">
      <Pill variant="ion">
        <Palette className="w-3.5 h-3.5" />
        Theming
      </Pill>

      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-6 mb-4 tracking-tight">
        Theming
      </h1>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
        Ion UI uses HSL CSS custom properties for its color system. Toggle
        between light and dark mode, or customize every token to match your
        brand.
      </p>

      <h2 className="font-display text-2xl font-bold mb-4 tracking-tight">
        How it works
      </h2>
      <p className="text-muted-foreground mb-4 leading-relaxed">
        Colors are defined as space-separated HSL values (without the{" "}
        <code className="text-sm text-ion-400">hsl()</code> wrapper) in your{" "}
        <code className="text-sm text-ion-400">globals.css</code>. Tailwind
        references them via{" "}
        <code className="text-sm text-ion-400">hsl(var(--variable))</code>.
        This lets you use Tailwind opacity modifiers like{" "}
        <code className="text-sm text-ion-400">bg-primary/50</code> out of the
        box.
      </p>

      <CodeBlock
        language="css"
        filename="src/app/globals.css"
        code={`@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 6%;
    --primary: 258 75% 58%;
    --primary-foreground: 0 0% 100%;
    /* ...other tokens */
  }

  .dark {
    --background: 240 10% 4%;
    --foreground: 0 0% 95%;
    --primary: 258 75% 65%;
    --primary-foreground: 0 0% 100%;
    /* ...other tokens */
  }
}`}
      />

      <h2 className="font-display text-2xl font-bold mt-10 mb-4 tracking-tight">
        CSS Variables Reference
      </h2>
      <p className="text-muted-foreground mb-6">
        Complete list of design tokens used across all components:
      </p>

      <div className="overflow-x-auto rounded-2xl border border-border/40 glass-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/40">
              <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Variable
              </th>
              <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Light
              </th>
              <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Dark
              </th>
              <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Preview
              </th>
            </tr>
          </thead>
          <tbody className="px-4">
            <VarRow
              name="--background"
              light="0 0% 100%"
              dark="240 10% 4%"
              preview="hsl(240 10% 4%)"
            />
            <VarRow
              name="--foreground"
              light="240 10% 6%"
              dark="0 0% 95%"
              preview="hsl(0 0% 95%)"
            />
            <VarRow
              name="--primary"
              light="258 75% 58%"
              dark="258 75% 65%"
              preview="hsl(258 75% 65%)"
            />
            <VarRow
              name="--primary-foreground"
              light="0 0% 100%"
              dark="0 0% 100%"
              preview="hsl(0 0% 100%)"
            />
            <VarRow
              name="--secondary"
              light="240 5% 96%"
              dark="240 4% 14%"
              preview="hsl(240 4% 14%)"
            />
            <VarRow
              name="--muted"
              light="240 5% 96%"
              dark="240 4% 14%"
              preview="hsl(240 4% 14%)"
            />
            <VarRow
              name="--muted-foreground"
              light="240 4% 46%"
              dark="240 5% 55%"
              preview="hsl(240 5% 55%)"
            />
            <VarRow
              name="--accent"
              light="240 5% 96%"
              dark="240 4% 14%"
              preview="hsl(240 4% 14%)"
            />
            <VarRow
              name="--destructive"
              light="0 84% 60%"
              dark="0 63% 31%"
              preview="hsl(0 63% 31%)"
            />
            <VarRow
              name="--border"
              light="240 6% 90%"
              dark="240 4% 16%"
              preview="hsl(240 4% 16%)"
            />
            <VarRow
              name="--input"
              light="240 6% 90%"
              dark="240 4% 16%"
              preview="hsl(240 4% 16%)"
            />
            <VarRow
              name="--ring"
              light="258 75% 58%"
              dark="258 75% 65%"
              preview="hsl(258 75% 65%)"
            />
            <VarRow
              name="--radius"
              light="0.625rem"
              dark="0.625rem"
            />
          </tbody>
        </table>
      </div>

      <h2 className="font-display text-2xl font-bold mt-10 mb-4 tracking-tight">
        Ion brand palette
      </h2>
      <p className="text-muted-foreground mb-6">
        In addition to the semantic tokens above, Ion UI ships with a dedicated
        brand color scale defined in{" "}
        <code className="text-sm text-ion-400">tailwind.config.ts</code>:
      </p>

      <div className="grid grid-cols-5 sm:grid-cols-11 gap-2 mb-6">
        {[
          { shade: "50", hex: "#f0f1ff" },
          { shade: "100", hex: "#e0e3ff" },
          { shade: "200", hex: "#c7cbfe" },
          { shade: "300", hex: "#a4a8fc" },
          { shade: "400", hex: "#8b82f8" },
          { shade: "500", hex: "#7c6bf1" },
          { shade: "600", hex: "#6d4ce5" },
          { shade: "700", hex: "#5e3eca" },
          { shade: "800", hex: "#4d34a3" },
          { shade: "900", hex: "#413081" },
          { shade: "950", hex: "#271c4f" },
        ].map((c) => (
          <div key={c.shade} className="flex flex-col items-center gap-1.5">
            <div
              className="w-full aspect-square rounded-lg border border-white/10"
              style={{ background: c.hex }}
            />
            <span className="text-[10px] font-mono text-muted-foreground">
              {c.shade}
            </span>
          </div>
        ))}
      </div>

      <h2 className="font-display text-2xl font-bold mt-10 mb-4 tracking-tight">
        Customizing your theme
      </h2>
      <p className="text-muted-foreground mb-4">
        To rebrand Ion UI, simply change the HSL values in your{" "}
        <code className="text-sm text-ion-400">globals.css</code>. For example,
        switching to a blue-based brand:
      </p>

      <CodeBlock
        language="css"
        filename="globals.css (custom brand)"
        code={`/* Switch primary from purple to blue */
.dark {
  --primary: 217 91% 60%;        /* blue-500 */
  --ring: 217 91% 60%;
}

/* Then update your tailwind.config.ts ion scale
   to match your new brand color. */`}
      />
    </div>
  );
}

function TypographySection() {
  return (
    <div className="animate-fade-in">
      <Pill variant="ion">
        <Type className="w-3.5 h-3.5" />
        Typography
      </Pill>

      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-6 mb-4 tracking-tight">
        Typography
      </h1>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
        Ion UI uses a carefully curated three-font stack for hierarchy, readability,
        and code.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {[
          {
            name: "Plus Jakarta Sans",
            role: "Headings & Display",
            className: "font-display",
            sample: "Aa Bb Cc 123",
            weights: "600 – 800",
          },
          {
            name: "Inter",
            role: "Body & UI",
            className: "font-sans",
            sample: "Aa Bb Cc 123",
            weights: "300 – 700",
          },
          {
            name: "JetBrains Mono",
            role: "Code & Monospace",
            className: "font-mono",
            sample: "const x = 42;",
            weights: "400 – 500",
          },
        ].map((font) => (
          <div
            key={font.name}
            className="glass-card rounded-2xl p-6 flex flex-col gap-3"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {font.role}
            </span>
            <p
              className={cn(
                "text-3xl font-bold tracking-tight",
                font.className
              )}
            >
              {font.sample}
            </p>
            <p className="text-sm font-medium text-foreground">{font.name}</p>
            <p className="text-xs text-muted-foreground">
              Weights: {font.weights}
            </p>
          </div>
        ))}
      </div>

      <h2 className="font-display text-2xl font-bold mb-4 tracking-tight">
        Font loading
      </h2>
      <p className="text-muted-foreground mb-4 leading-relaxed">
        Fonts are loaded via Google Fonts in{" "}
        <code className="text-sm text-ion-400">globals.css</code>. The base
        styles apply them to the appropriate elements automatically:
      </p>

      <CodeBlock
        language="css"
        filename="globals.css"
        code={`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

@layer base {
  body {
    font-family: 'Inter', system-ui, sans-serif;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    letter-spacing: -0.025em;
  }
  code, pre {
    font-family: 'JetBrains Mono', monospace;
  }
}`}
      />

      <h2 className="font-display text-2xl font-bold mt-10 mb-4 tracking-tight">
        Utility classes
      </h2>
      <p className="text-muted-foreground mb-6">
        Use these Tailwind utilities defined in the config:
      </p>

      <div className="overflow-x-auto rounded-2xl border border-border/40 glass-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/40">
              <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Class
              </th>
              <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Font Family
              </th>
              <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Usage
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                cls: "font-sans",
                font: "Inter",
                usage: "Body text, paragraphs, UI labels",
              },
              {
                cls: "font-display",
                font: "Plus Jakarta Sans",
                usage: "Headings, hero text, emphasis",
              },
              {
                cls: "font-mono",
                font: "JetBrains Mono",
                usage: "Code blocks, inline code, terminals",
              },
            ].map((row) => (
              <tr
                key={row.cls}
                className="border-b border-border/30 hover:bg-white/[0.02] transition-colors"
              >
                <td className="py-3 px-4">
                  <code className="text-[13px] font-mono text-ion-400">
                    {row.cls}
                  </code>
                </td>
                <td className="py-3 px-4 text-muted-foreground">{row.font}</td>
                <td className="py-3 px-4 text-muted-foreground">{row.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="font-display text-2xl font-bold mt-10 mb-4 tracking-tight">
        Heading hierarchy
      </h2>
      <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-mono text-muted-foreground mb-1 block">h1 — 3rem / 48px</span>
          <h1 className="font-display text-5xl font-bold tracking-tight">The quick brown fox</h1>
        </div>
        <div>
          <span className="text-xs font-mono text-muted-foreground mb-1 block">h2 — 2.25rem / 36px</span>
          <h2 className="font-display text-4xl font-bold tracking-tight">The quick brown fox</h2>
        </div>
        <div>
          <span className="text-xs font-mono text-muted-foreground mb-1 block">h3 — 1.5rem / 24px</span>
          <h3 className="font-display text-2xl font-bold tracking-tight">The quick brown fox</h3>
        </div>
        <div>
          <span className="text-xs font-mono text-muted-foreground mb-1 block">h4 — 1.25rem / 20px</span>
          <h4 className="font-display text-xl font-semibold tracking-tight">The quick brown fox</h4>
        </div>
        <div>
          <span className="text-xs font-mono text-muted-foreground mb-1 block">body — 1rem / 16px</span>
          <p className="text-base text-muted-foreground">The quick brown fox jumps over the lazy dog. Typography is the craft of endowing human language with a durable visual form.</p>
        </div>
      </div>
    </div>
  );
}

function CLISection() {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Pill variant="ion">
          <Terminal className="w-3.5 h-3.5" />
          CLI
        </Pill>
        <Pill variant="coming-soon">
          <Clock className="w-3.5 h-3.5" />
          Coming Soon
        </Pill>
      </div>

      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 mb-4 tracking-tight">
        Ion CLI
      </h1>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
        A dedicated CLI tool to scaffold components, configure themes, and
        manage your Ion UI setup — all from the terminal. Currently in
        development.
      </p>

      <div className="glass-card rounded-2xl p-6 sm:p-8 mb-8 border-amber-500/10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-sm font-medium text-amber-400">
            Under active development
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          The Ion CLI will allow you to add components to your project with a
          single command, automatically resolving dependencies and configuring
          import paths. Think{" "}
          <code className="text-xs bg-white/[0.04] px-1.5 py-0.5 rounded">
            shadcn add
          </code>{" "}
          but tailored for Ion UI&apos;s extended component set.
        </p>
      </div>

      <h2 className="font-display text-2xl font-bold mb-4 tracking-tight">
        Preview
      </h2>
      <p className="text-muted-foreground mb-4">
        Here&apos;s what the CLI will look like once released:
      </p>

      <CodeBlock
        filename="terminal"
        code={`# Add a single component
npx ion-ui add button

# Add multiple components at once
npx ion-ui add card badge input tooltip

# Add all components
npx ion-ui add --all

# Initialize Ion UI in an existing project
npx ion-ui init

# List all available components
npx ion-ui list`}
      />

      <div className="glass-card rounded-2xl p-6 mt-8 mb-8">
        <h3 className="font-display font-bold text-lg mb-4 tracking-tight">
          Planned features
        </h3>
        <ul className="space-y-3">
          {[
            "Auto-detect project structure (App Router vs Pages Router)",
            "Resolve and install Radix primitive dependencies automatically",
            "Generate tailwind.config.ts entries for new components",
            "Interactive component browser in the terminal",
            "Theme generator with preset palettes",
            "Update checker — pull latest component versions",
          ].map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-ion-400 mt-0.5 shrink-0" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-muted-foreground">
        Want to be notified when the CLI launches?{" "}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ion-400 hover:underline underline-offset-4"
        >
          Star the repo on GitHub
        </a>{" "}
        to stay updated.
      </p>
    </div>
  );
}

function ChangelogSection() {
  return (
    <div className="animate-fade-in">
      <Pill variant="ion">
        <FileText className="w-3.5 h-3.5" />
        Changelog
      </Pill>

      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-6 mb-4 tracking-tight">
        Changelog
      </h1>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
        All notable changes to Ion UI will be documented here.
      </p>

      {/* v0.1.0 */}
      <div className="relative pl-8 border-l-2 border-border/40 pb-8">
        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-ion-500 border-4 border-background" />

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            v0.1.0
          </h2>
          <span className="text-xs font-mono text-muted-foreground bg-white/[0.04] px-2 py-1 rounded-md">
            Initial Release
          </span>
          <span className="text-xs text-muted-foreground">June 2025</span>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          The first public release of Ion UI — a curated set of 23 premium
          React components built for Next.js, Tailwind CSS, and Framer Motion.
        </p>

        <div className="glass-card rounded-2xl p-6 mb-6">
          <h3 className="font-display font-bold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-ion-400" />
            23 Components
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {allComponents.map((comp) => (
              <div
                key={comp}
                className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg hover:bg-white/[0.03] transition-colors"
              >
                <Hash className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-muted-foreground font-mono text-xs">
                  {comp}
                </span>
              </div>
            ))}
          </div>
        </div>

        <h3 className="font-display font-bold mb-3">Highlights</h3>
        <ul className="space-y-2">
          {[
            "Full TypeScript support with strict types for all components",
            "Dark mode compatible via CSS custom properties",
            "Accessibility built-in via Radix UI primitives",
            "Physics-based animations with Framer Motion",
            "Canvas-based backgrounds: Aurora, Space, Molecules",
            "Interactive effects: Custom Cursor, Magnetic Element, Spotlight Card",
            "Rich text: Glassy Text, Text Highlighter",
            "Copy-paste model — zero runtime dependency",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─────────────────────── Main Page Component ─────────────────────── */

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("introduction");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll spy: track which section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    for (const section of docSections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      setActiveSection(id);
      setMobileMenuOpen(false);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  return (
    <div className="relative min-h-screen pt-16">
      {/* Aurora background */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      <div className="relative z-10 flex min-h-[calc(100vh-4rem)]">
        {/* ── Desktop Sidebar ── */}
        <aside className="hidden lg:block w-72 border-r border-border/40 bg-background/40 backdrop-blur-3xl shrink-0 fixed top-16 bottom-0 z-40 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-4 h-4 text-ion-400" />
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                Documentation
              </h4>
            </div>
            <nav className="space-y-0.5">
              {docSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                      isActive
                        ? "bg-ion-500/10 text-ion-400 font-semibold"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-4 h-4 transition-colors duration-200",
                        isActive
                          ? "text-ion-400"
                          : "text-muted-foreground group-hover:text-foreground/70"
                      )}
                    />
                    {section.label}
                    {section.id === "cli" && (
                      <span className="ml-auto text-[9px] uppercase tracking-wider font-bold bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-sm">
                        Soon
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Sidebar footer */}
            <div className="mt-8 pt-6 border-t border-border/30">
              <Link
                href="/components"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Layers className="w-4 h-4" />
                Browse Components
                <ArrowRight className="w-3 h-3 ml-auto opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </Link>
            </div>
          </div>
        </aside>

        {/* ── Mobile menu trigger ── */}
        <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-2 bg-foreground text-background px-5 py-3 rounded-full font-medium shadow-2xl hover:scale-105 transition-transform"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
            Menu
          </button>
        </div>

        {/* ── Mobile sidebar ── */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-xl animate-fade-in">
            <div className="flex flex-col h-full pt-20 px-6 pb-24 overflow-y-auto">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                Documentation
              </h4>
              <div className="space-y-1">
                {docSections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                        activeSection === section.id
                          ? "bg-ion-500/10 text-ion-400 border border-ion-500/20"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground border border-transparent"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-4 h-4",
                          activeSection === section.id
                            ? "text-ion-400"
                            : "text-muted-foreground"
                        )}
                      />
                      {section.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── Main Content Area ── */}
        <div className="flex-1 lg:ml-72 w-full max-w-[100vw]">
          <div className="max-w-4xl mx-auto px-6 py-10 lg:px-12 lg:py-16 space-y-32">
            <section id="introduction" className="scroll-mt-24">
              <IntroductionSection />
            </section>
            <section id="getting-started" className="scroll-mt-24">
              <GettingStartedSection />
            </section>
            <section id="installation" className="scroll-mt-24">
              <InstallationSection />
            </section>
            <section id="theming" className="scroll-mt-24">
              <ThemingSection />
            </section>
            <section id="typography" className="scroll-mt-24">
              <TypographySection />
            </section>
            <section id="cli" className="scroll-mt-24">
              <CLISection />
            </section>
            <section id="changelog" className="scroll-mt-24">
              <ChangelogSection />
            </section>

            {/* Footer spacer */}
            <div className="h-20" />
          </div>
        </div>
      </div>
    </div>
  );
}
