"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Box,
  Palette,
  Code2,
  ArrowRight,
  Github,
  Check,
  Layers,
  Shield,
  Gauge,
  ChevronRight,
  Copy,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for performance with zero runtime overhead. Built for production.",
  },
  {
    icon: Palette,
    title: "Fully Customizable",
    description: "Every component ships with full theming support via CSS variables. Make it yours.",
  },
  {
    icon: Shield,
    title: "Accessible by Default",
    description: "WAI-ARIA compliant out of the box. Keyboard navigable. Screen reader friendly.",
  },
  {
    icon: Code2,
    title: "TypeScript First",
    description: "Full TypeScript support with precise type inference and autocomplete everywhere.",
  },
  {
    icon: Layers,
    title: "Composable Design",
    description: "Primitives that compose. Build complex UIs with simple, predictable building blocks.",
  },
  {
    icon: Gauge,
    title: "Production Ready",
    description: "Battle-tested in production across hundreds of applications. Trusted by teams.",
  },
];

const components = [
  "Button", "Input", "Badge", "Card", "Avatar",
  "Switch", "Progress", "Tabs", "Accordion", "Tooltip",
  "Alert", "Dialog", "Dropdown", "Select", "Checkbox",
];

export default function HomePage() {
  const [copied, setCopied] = useState(false);

  const copyCommand = () => {
    navigator.clipboard?.writeText("npx ion-ui@latest init");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden pt-24">
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            <div className="max-w-2xl animate-slide-up">
              <Link 
                href="/docs" 
                className="inline-flex items-center rounded-lg bg-muted px-3 py-1 text-sm font-medium mb-8 hover:bg-muted/80 transition-colors border border-border"
              >
                🎉 <span className="mx-2 h-4 w-[1px] bg-border"></span> Ion UI v1.0 is out <ChevronRight className="ml-1 h-4 w-4 text-muted-foreground" />
              </Link>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                Build your component library.
              </h1>
              
              <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Beautifully designed components that you can copy and paste into your apps. 
                Accessible. Customizable. Open Source.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button size="lg" asChild className="w-full sm:w-auto h-12 px-8 font-medium">
                  <Link href="/components">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto h-12 px-8 font-medium">
                  <a href="https://github.com/amirvishwas/ion-ui" target="_blank" rel="noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative animate-slide-in" style={{ animationDelay: "0.2s" }}>
              <div className="rounded-xl border border-border bg-[#0d0d0d] shadow-2xl overflow-hidden">
                <div className="flex items-center px-4 py-3 border-b border-white/10 bg-[#161616]">
                  <div className="flex space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>
                  <div className="ml-4 text-xs font-mono text-white/40 flex-1 text-center pr-8">
                    terminal
                  </div>
                </div>
                <div className="p-6 font-mono text-sm">
                  <div className="flex items-center text-white/70 mb-2">
                    <span className="text-emerald-400 mr-2">~</span>
                    <span className="text-white/40 mr-2">$</span>
                    <span className="text-white">npx ion-ui@latest init</span>
                  </div>
                  <div className="text-white/40 mb-4">
                    Installing dependencies...
                  </div>
                  <div className="flex items-center text-white/70 mb-2">
                    <span className="text-emerald-400 mr-2">~</span>
                    <span className="text-white/40 mr-2">$</span>
                    <span className="text-white">npx ion-ui@latest add button card input</span>
                  </div>
                  <div className="text-emerald-400/80 mt-4 flex items-center">
                    <Check className="w-4 h-4 mr-2" />
                    Success! Components added to your project.
                  </div>
                </div>
                <div className="absolute top-16 right-4">
                  <button 
                    onClick={copyCommand}
                    className="p-2 rounded-md bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-colors border border-white/5"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div className="absolute -inset-1 bg-gradient-to-tr from-primary/10 to-transparent rounded-2xl blur-2xl -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-10 border-y border-border bg-muted/30 overflow-hidden">
        <div className="flex gap-8 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
          {[...components, ...components, ...components].map((comp, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground cursor-default"
            >
              <Box className="w-4 h-4 text-foreground/30" />
              {comp}
            </span>
          ))}
        </div>
        <style jsx>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      <section id="features" className="py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4 tracking-tight">
              Everything you need to build faster.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beautifully designed, accessible, and customizable components that you can drop straight into your React applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group relative p-8 rounded-2xl border border-border/50 bg-card hover:bg-accent/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500 translate-x-1/2 -translate-y-1/2" />
                  
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mb-6 group-hover:border-primary/50 group-hover:shadow-lg transition-all duration-500">
                      <Icon className="w-6 h-6 text-foreground group-hover:text-primary transition-colors duration-500" />
                    </div>
                    <h3 className="font-display font-bold text-xl mb-3 tracking-tight group-hover:text-primary transition-colors duration-500">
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

      <section className="py-24 lg:py-32 bg-muted/20 border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mb-6 tracking-tight">
                Copy. Paste. Ship.
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Ion UI isn&apos;t a standard npm package. You don&apos;t install it as a dependency. It&apos;s a collection of reusable components that you copy and paste directly into your apps.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Full control over every detail of the component.",
                  "Zero hidden abstractions to fight against.",
                  "Built purely on Tailwind CSS and Radix UI.",
                  "Fully typed with TypeScript.",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-foreground flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-background" />
                    </div>
                    <span className="text-muted-foreground font-medium leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" asChild>
                <Link href="/components">
                  Browse Components <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                  <span className="text-xs text-muted-foreground font-mono">components/ui/button.tsx</span>
                </div>
                <pre className="p-5 text-xs sm:text-sm font-mono overflow-x-auto bg-background">
                  <code className="text-foreground/80">{`import * as React from "react"
                      import { cva, type VariantProps } from "class-variance-authority"
                      import { cn } from "@/lib/utils"

                      const buttonVariants = cva(
                        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors...",
                        {
                          variants: {
                            variant: {
                              default: "bg-primary text-primary-foreground hover:bg-primary/90",
                              destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                              outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                            },
                            size: {
                              default: "h-10 px-4 py-2",
                              sm: "h-9 rounded-md px-3",
                              lg: "h-11 rounded-md px-8",
                              icon: "h-10 w-10",
                            },
                          },
                          defaultVariants: {
                            variant: "default",
                            size: "default",
                          },
                        }
                      )`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 tracking-tight">
            Start building your project today.
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Open source and free to use in personal or commercial projects. 
            Download the code and make it your own.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="px-8 h-12">
              <Link href="/components">
                Browse Components
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="px-8 h-12">
              <a href="https://github.com/amirvishwas/ion-ui" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" /> GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-12 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5" />
              <span className="font-display font-semibold text-lg tracking-tight">Ion UI</span>
            </div>
            
            <p className="text-sm text-muted-foreground">
              Built by you. Open-source under the MIT License.
            </p>
            
            <div className="flex items-center gap-6">
              <a href="https://github.com/amirvishwas/ion-ui" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}