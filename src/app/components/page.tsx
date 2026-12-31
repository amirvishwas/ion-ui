"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Button, PremiumGlowButton, FluidButton, GlassReflectionButton, ElasticButton, HolographicButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CardStack } from "@/components/ui/cardstack";
import { AnimatedDropdown } from "@/components/ui/dropdown";
import { TiltedMarquee } from "@/components/ui/cardsmarquee";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { GlassCard } from "@/components/ui/glass-card";
import { MagneticElement } from "@/components/ui/magnetic-element";
import { GlassyText } from "@/components/ui/glassy-text";
import { KineticText } from "@/components/ui/kinetic-text";
import { JellyText, JellyLine, JellyWord } from "@/components/ui/jelly-text";
import { ImageTrail } from "@/components/ui/image-trail";
import { TextHighlighter, YellowHighlighter, PinkHighlighter, GreenHighlighter, IonHighlighter } from "@/components/ui/text-highlighter";
import { CircleCursor } from "@/components/ui/custom-cursor";
import { SpaceBackground } from "@/components/ui/space-background";
import { ParticleGalaxy } from "@/components/ui/particle-galaxy";
import { StringBackground } from "@/components/ui/string-background";
import { Canvas } from "@react-three/fiber";
import { Dock } from "@/components/ui/dock";
import { AnimatedStepper } from "@/components/ui/stepper";
import { DecryptedText } from "@/components/ui/decrypted-text";
import { ScrollRevealText } from "@/components/ui/scroll-reveal-text";
import { ProximityText } from "@/components/ui/proximity-text";
import { AnimatedTerminal } from "@/components/ui/animated-terminal";
import { AnimatedFAQ } from "@/components/ui/animated-faq";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { TestimonialsGrid } from "@/components/ui/testimonials-grid";
import { Calendar } from "@/components/ui/calendar";
import { Carousel } from "@/components/ui/carousel";
import { DotMatrixBackground } from "@/components/ui/dot-matrix-background";
import {
  Zap, Search, Bell, Settings, Mail, User, AlertCircle, CheckCircle, Info,
  Code2, Copy, Check, ChevronRight, Sparkles, Layers, Github, RefreshCw, BarChart3, Heart, MousePointerClick, LayoutDashboard, Users, CreditCard, LogOut, Menu, X, Stars, Maximize2, Minimize2, Navigation, Palette, Type, Highlighter, MousePointer2, GalleryHorizontal, Terminal, Folder
} from "lucide-react";

import { cn } from "@/lib/utils";

interface ComponentCategory {
  title: string;
  items: {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const componentCategories: ComponentCategory[] = [
  {
    title: "Text Animations",
    items: [
      { id: "glassy-text", label: "Glassy Text", icon: Type },
      { id: "kinetic-text", label: "Kinetic Text", icon: Type },
      { id: "jelly-text", label: "Jelly Text", icon: Type },
      { id: "text-highlighter", label: "Text Highlighter", icon: Highlighter },
      { id: "decrypted-text", label: "Decrypted Text", icon: Type },
      { id: "scroll-reveal-text", label: "Scroll Reveal", icon: Type },
      { id: "proximity-text", label: "Proximity Text", icon: Type },
    ]
  },
  {
    title: "Backgrounds",
    items: [
      { id: "string-background", label: "String BG", icon: Layers },
      { id: "space-background", label: "Space BG", icon: Stars },
      { id: "particle-galaxy", label: "Particle Galaxy", icon: Stars },
      { id: "dot-matrix-bg", label: "Dot Matrix BG", icon: Layers },
    ]
  },
  {
    title: "Cards & Layouts",
    items: [
      { id: "glass-card", label: "Glass Card", icon: Layers },
      { id: "spotlight-card", label: "Spotlight Card", icon: Layers },
      { id: "cards", label: "Card", icon: Layers },
      { id: "tilted-marquee", label: "Cards Marquee", icon: Layers },
      { id: "bento-grid", label: "Bento Grid", icon: LayoutDashboard },
      { id: "card-stack", label: "Card Stack", icon: Copy },
      { id: "testimonials-grid", label: "Testimonials", icon: LayoutDashboard },
    ]
  },
  {
    title: "Interactive UI",
    items: [
      { id: "carousel", label: "Carousel", icon: GalleryHorizontal },
      { id: "image-trail", label: "Image Trail", icon: MousePointer2 },
      { id: "dock", label: "Floating Dock", icon: LayoutDashboard },
      { id: "custom-cursor", label: "Custom Cursor", icon: MousePointer2 },
      { id: "magnetic-element", label: "Magnetic Element", icon: Navigation },
      { id: "stepper", label: "Stepper", icon: Layers },
      { id: "animated-faq", label: "Animated FAQ", icon: Layers },
      { id: "animated-terminal", label: "Terminal", icon: Code2 },
    ]
  },
  {
    title: "Base Components",
    items: [
      { id: "buttons", label: "Button", icon: Zap },
      { id: "badges", label: "Badge", icon: Sparkles },
      { id: "dropdown", label: "Dropdown", icon: MousePointerClick },
      { id: "inputs", label: "Input", icon: Search },
      { id: "calendar", label: "Calendar", icon: Layers },
      { id: "avatars", label: "Avatar", icon: User },
      { id: "switches", label: "Switch", icon: Settings },
      { id: "progress", label: "Progress", icon: CheckCircle },
      { id: "tabs", label: "Tabs", icon: Layers },
      { id: "accordion", label: "Accordion", icon: ChevronRight },
      { id: "tooltip", label: "Tooltip", icon: Info },
      { id: "alerts", label: "Alert", icon: AlertCircle },
    ]
  }
];

function CodeBlock({ code, compact = false }: { code: string, compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={cn("relative group overflow-hidden shadow-xl", compact ? "rounded-xl border border-white/10 dark:border-white/10" : "rounded-2xl border border-white/10 dark:border-white/10")}>
      <div className={cn("absolute flex items-center gap-2 z-10", compact ? "top-3 right-3" : "top-4 right-4")}>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className={cn("flex items-center justify-center rounded-lg transition-all", compact ? "w-7 h-7 text-white/30 hover:text-white/80 hover:bg-white/5" : "h-8 w-8 bg-white/5 backdrop-blur-md text-white/60 hover:bg-white/10 hover:text-white border border-white/10")}
        >
          {copied ? <Check className={cn(compact ? "w-3 h-3" : "w-4 h-4", "text-emerald-400")} /> : <Copy className={compact ? "w-3 h-3" : "w-4 h-4"} />}
        </button>
      </div>
      
      {!compact && (
        <div className="flex items-center px-4 py-3 border-b border-white/[0.06] bg-[#0a0a0b]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="ml-3 text-[11px] text-white/30 font-mono">code</div>
        </div>
      )}
      <pre className={cn("bg-[#0a0a0b] font-mono overflow-x-auto", compact ? "px-4 py-4 pr-12 text-[12px]" : "p-6 text-[13px] min-h-[350px]")}>
        <code className="text-[#a9b1d6] leading-relaxed">{code}</code>
      </pre>
    </div>
  );
}

type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

function InstallSnippet({ componentName }: { componentName: string }) {
  const [copied, setCopied] = useState(false);
  const [pm, setPm] = useState<PackageManager>("npm");

  const commands = {
    npm: `npx ion-ui-cli add ${componentName}`,
    pnpm: `pnpm dlx ion-ui-cli add ${componentName}`,
    yarn: `yarn dlx ion-ui-cli add ${componentName}`,
    bun: `bunx ion-ui-cli add ${componentName}`
  };

  const code = commands[pm];

  return (
    <div className="rounded-xl border border-white/10 dark:border-white/10 bg-[#09090b] shadow-md flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-4 text-[13px] font-sans text-white/40">
          <div className="flex items-center justify-center bg-white/10 text-[10px] px-1.5 py-0.5 rounded text-white/70 tracking-tighter font-mono">&gt;_</div>
          <div className="flex items-center gap-3">
            {(["pnpm", "npm", "yarn", "bun"] as PackageManager[]).map((manager) => (
              <span
                key={manager}
                onClick={() => setPm(manager)}
                className={cn(
                  "cursor-pointer transition-colors px-2 py-0.5 rounded",
                  pm === manager ? "bg-white/10 text-white" : "hover:text-white"
                )}
              >
                {manager}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-white/40 transition-all hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>
      <div className="px-4 py-4 overflow-x-auto text-[13px] font-mono text-white/70">
        <code className="whitespace-nowrap">{code}</code>
      </div>
    </div>
  );
}

function UsageSnippet({ componentName }: { componentName: string }) {
  const [copied, setCopied] = useState(false);
  const componentNamePascal = componentName.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
  const code = `import { ${componentNamePascal} } from "@/components/ui/${componentName}"`;
  
  return (
    <div className="relative group flex items-center justify-between rounded-xl border border-white/10 dark:border-white/10 bg-[#09090b] px-4 py-4 shadow-md">
      <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide text-[13px] font-mono">
        <span className="text-white/30 select-none">1</span>
        <code className="whitespace-nowrap leading-none">
          <span className="text-[#ff7b72]">import</span> {"{ "}
          <span className="text-white">{componentNamePascal}</span>
          {" }"} <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">&quot;@/components/ui/{componentName}&quot;</span>
        </code>
      </div>
      <button
        onClick={() => {
          navigator.clipboard?.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-white/40 transition-all hover:bg-white/10 hover:text-white"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}

interface PropDef {
  prop: string;
  type: string;
  default: string;
  desc: string;
}

function ComponentShowcase({ 
  children, 
  code, 
  componentName, 
  propsData 
}: { 
  children: React.ReactNode, 
  code: string, 
  componentName?: string, 
  propsData?: PropDef[] 
}) {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="mt-8 animate-fade-up">
      <Tabs defaultValue="preview" className="w-full relative">
        <TabsList className="w-full justify-start rounded-none border-b border-border/50 bg-transparent p-0 overflow-x-auto scrollbar-hide">
          <TabsTrigger 
            value="preview" 
            className="relative h-10 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 text-[13px] font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none whitespace-nowrap"
          >
            Preview
          </TabsTrigger>
          <TabsTrigger 
            value="code" 
            className="relative h-10 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 text-[13px] font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none whitespace-nowrap"
          >
            Code
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="preview" className="mt-8">
          <div className="relative flex min-h-[400px] w-full items-center justify-center rounded-2xl border border-border/60 bg-zinc-50/50 dark:bg-black/20 backdrop-blur-sm p-4 sm:p-10 ring-offset-background overflow-hidden shadow-sm dark:shadow-2xl">
            <div className="absolute inset-0 grid-pattern opacity-[0.05] dark:opacity-[0.15] pointer-events-none" />
            <div className="absolute top-4 right-4 z-10">
               <button 
                 onClick={() => setRefreshKey(prev => prev + 1)}
                 className="flex items-center justify-center w-8 h-8 rounded-lg bg-foreground/5 dark:bg-white/5 backdrop-blur-md border border-foreground/10 dark:border-white/10 text-foreground/60 hover:bg-foreground/10 dark:hover:bg-white/10 hover:text-foreground dark:hover:text-white transition-all shadow-sm"
                 title="Refresh preview"
               >
                 <RefreshCw className="w-4 h-4" />
               </button>
            </div>
            <div key={refreshKey} className="flex flex-wrap gap-6 items-center justify-center w-full relative z-10 animate-fade-in">
              {children}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-8">
          <CodeBlock code={code} />
        </TabsContent>
      </Tabs>

      {componentName && (
        <div className="mt-16 space-y-10">
          <div className="space-y-4">
            <h3 className="text-xl font-display font-semibold tracking-tight">Installation</h3>
            <InstallSnippet componentName={componentName} />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-display font-semibold tracking-tight">Usage</h3>
            <UsageSnippet componentName={componentName} />
          </div>

          {propsData && propsData.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-xl font-display font-bold tracking-tight">Props</h3>
              <div className="overflow-x-auto rounded-2xl border border-border/40 glass-card">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/40 bg-muted/50 dark:bg-black/20">
                      <th className="text-left py-4 px-6 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Prop</th>
                      <th className="text-left py-4 px-6 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Type</th>
                      <th className="text-left py-4 px-6 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Default</th>
                      <th className="text-left py-4 px-6 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {propsData.map((row) => (
                      <tr key={row.prop} className="border-b border-border/30 hover:bg-muted/30 dark:hover:bg-white/[0.02] transition-colors">
                        <td className="py-4 px-6"><code className="text-[12px] font-mono px-1.5 py-0.5 rounded-md bg-foreground/5 dark:bg-white/10 text-foreground dark:text-white">{row.prop}</code></td>
                        <td className="py-4 px-6"><code className="text-[12px] font-mono text-ion-600 dark:text-ion-400">{row.type}</code></td>
                        <td className="py-4 px-6"><code className="text-[12px] font-mono text-muted-foreground">{row.default}</code></td>
                        <td className="py-4 px-6 text-muted-foreground text-[13px] leading-relaxed">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ImageTrailContent() {
  const images = [
    "https://picsum.photos/id/237/800/800",
    "https://picsum.photos/id/10/800/800",
    "https://picsum.photos/id/17/800/800",
    "https://picsum.photos/id/28/800/800",
    "https://picsum.photos/id/39/800/800",
    "https://picsum.photos/id/43/800/800",
  ];

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Image Trail</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly sought-after GSAP mouse interaction. A trail of images smoothly pops out and follows your cursor, fading away naturally.
      </p>

      <ComponentShowcase componentName="image-trail" propsData={[]} 
        code={`import { ImageTrail } from "@/components/ui/image-trail"

export default function ImageTrailDemo() {
  const images = [
    "https://picsum.photos/id/237/800/800",
    "https://picsum.photos/id/10/800/800",
    "https://picsum.photos/id/17/800/800",
    "https://picsum.photos/id/28/800/800",
  ];

  return (
    <div className="h-[500px] w-full rounded-2xl bg-[#060608] cursor-crosshair">
      <ImageTrail images={images}>
        <div className="flex h-full items-center justify-center pointer-events-none">
          <h2 className="text-6xl font-black text-white/20 tracking-tighter">Hover Me</h2>
        </div>
      </ImageTrail>
    </div>
  )
}`}
      >
        <div className="flex w-full items-center justify-center h-[500px] bg-[#060608] border border-white/10 rounded-2xl relative cursor-crosshair overflow-hidden">
          <ImageTrail images={images} distance={50} className="rounded-2xl">
            <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
              <h2 className="text-6xl md:text-8xl font-black text-white/5 tracking-tighter pointer-events-none">
                TRAIL
              </h2>
            </div>
          </ImageTrail>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function CarouselContent() {
  const [autoPlay, setAutoPlay] = useState(false);
  const [perspective, setPerspective] = useState(false);
  const [showArrows, setShowArrows] = useState(true);
  const [showDots, setShowDots] = useState(true);

  const demoSlides = [
    {
      title: "Performance First",
      desc: "Zero dependencies. Buttery smooth 60fps animations powered by CSS transforms and spring physics.",
      gradient: "from-violet-600 to-indigo-600",
      icon: <Zap className="w-8 h-8" />,
    },
    {
      title: "Touch & Drag",
      desc: "Native-feeling swipe gestures with momentum scrolling. Works beautifully on mobile and desktop.",
      gradient: "from-fuchsia-600 to-pink-600",
      icon: <MousePointerClick className="w-8 h-8" />,
    },
    {
      title: "Perspective Mode",
      desc: "Enable 3D perspective transforms for a stunning carousel with depth and rotation.",
      gradient: "from-cyan-500 to-blue-600",
      icon: <Layers className="w-8 h-8" />,
    },
    {
      title: "Fully Customizable",
      desc: "Control every aspect — autoplay, arrows, dots, gap, and perspective. Make it yours.",
      gradient: "from-amber-500 to-orange-600",
      icon: <Settings className="w-8 h-8" />,
    },
  ];

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Carousel</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A beautifully smooth animated carousel with drag-to-swipe, auto-play, perspective 3D mode, and spring-based transitions.
      </p>

      <ComponentShowcase componentName="carousel" propsData={[]} 
        code={`import { Carousel } from "@/components/ui/carousel"\n\nexport default function CarouselDemo() {\n  return (\n    <Carousel\n      autoPlay={${autoPlay}}\n      perspective={${perspective}}\n      showArrows={${showArrows}}\n      showDots={${showDots}}\n    >\n      <div className="h-[300px] bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl p-10 flex flex-col justify-end">\n        <h3 className="text-2xl font-bold text-white">Slide 1</h3>\n        <p className="text-white/70 mt-2">Your content here</p>\n      </div>\n      <div className="h-[300px] bg-gradient-to-br from-fuchsia-600 to-pink-600 rounded-2xl p-10 flex flex-col justify-end">\n        <h3 className="text-2xl font-bold text-white">Slide 2</h3>\n        <p className="text-white/70 mt-2">Your content here</p>\n      </div>\n    </Carousel>\n  )\n}`}
      >
        <div className="w-full max-w-3xl mx-auto">
          <Carousel
            autoPlay={autoPlay}
            perspective={perspective}
            showArrows={showArrows}
            showDots={showDots}
          >
            {demoSlides.map((slide, i) => (
              <div
                key={i}
                className={cn(
                  "h-[300px] bg-gradient-to-br rounded-2xl p-10 flex flex-col justify-end relative overflow-hidden",
                  slide.gradient
                )}
              >
                <div className="absolute top-8 right-8 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white/90 border border-white/10">
                  {slide.icon}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2">{slide.title}</h3>
                  <p className="text-white/70 text-sm max-w-md leading-relaxed">{slide.desc}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </ComponentShowcase>

      <div className="flex flex-col gap-5 mt-6 p-6 rounded-xl border border-border/40 bg-card/50">
        <h3 className="text-sm font-semibold text-foreground">Options</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/30 border border-border/30">
            <span className="text-xs font-medium text-foreground">Auto Play</span>
            <Switch checked={autoPlay} onCheckedChange={setAutoPlay} />
          </div>
          <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/30 border border-border/30">
            <span className="text-xs font-medium text-foreground">Perspective</span>
            <Switch checked={perspective} onCheckedChange={setPerspective} />
          </div>
          <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/30 border border-border/30">
            <span className="text-xs font-medium text-foreground">Arrows</span>
            <Switch checked={showArrows} onCheckedChange={setShowArrows} />
          </div>
          <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/30 border border-border/30">
            <span className="text-xs font-medium text-foreground">Dots</span>
            <Switch checked={showDots} onCheckedChange={setShowDots} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomCursorContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Custom Cursor</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A smooth circle cursor with a trailing ring. Uses Framer Motion springs for buttery-smooth movement and reacts to interactive elements.
      </p>

      <ComponentShowcase componentName="custom-cursor" propsData={[]} 
        code={`import { CircleCursor } from "@/components/ui/custom-cursor"

export default function App() {
  return (
    <>
      <CircleCursor
        color="#ffffff"
        dotSize={8}
        ringSize={36}
      />
    </>
  )
}`}
      >
        <div className="flex flex-col items-center gap-6 w-full">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-ion-500/20 bg-ion-500/5">
            <span className="w-2 h-2 rounded-full bg-ion-400 animate-pulse" />
            <span className="text-xs font-medium text-ion-400 tracking-wide">
              Circle cursor active — move your mouse anywhere
            </span>
          </div>

          <div className="w-full rounded-xl border border-border/60 bg-black/30 p-8 space-y-6">
            <p className="text-sm text-muted-foreground text-center">
              The dot follows tightly while the ring trails behind. Both scale differently on hover.
            </p>
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <Button variant="ion">Hover Me</Button>
              <Button variant="outline">Interactive</Button>
              <Button variant="glass">Elements</Button>
              <a href="#" onClick={(e) => e.preventDefault()} className="text-ion-400 underline underline-offset-4 text-sm font-medium">
                Link hover
              </a>
            </div>
            <div className="flex justify-center">
              <Input variant="glow" placeholder="Try hovering the input..." className="max-w-xs" />
            </div>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function GlassyTextContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Glassy Text</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A glossy, glass-like text component that shines and tilts on hover. The cursor-tracking reflection and 3D tilt give text a premium, physical feel.
      </p>

      <ComponentShowcase componentName="glassy-text" propsData={[]} 
        code={`import { GlassyText } from "@/components/ui/glassy-text"

export default function GlassyTextDemo() {
  return (
    <div className="flex flex-col items-center gap-8">
      <GlassyText size="text-6xl" weight="font-extrabold">
        Ion UI
      </GlassyText>

      <GlassyText
        bordered
        maxTilt={15}
        gradientFrom="from-pink-400"
        gradientTo="to-purple-600"
        size="text-5xl"
        weight="font-bold"
      >
        Premium Glass
      </GlassyText>
    </div>
  )
}`}
      >
        <div className="flex flex-col items-center gap-10 py-8">
          <GlassyText size="text-5xl sm:text-7xl" weight="font-extrabold">
            Ion UI
          </GlassyText>

          <GlassyText
            bordered
            maxTilt={15}
            gradientFrom="from-pink-400"
            gradientTo="to-purple-600"
            size="text-4xl sm:text-5xl"
            weight="font-bold"
          >
            Premium Glass
          </GlassyText>

          <GlassyText
            maxTilt={10}
            gradientFrom="from-emerald-300"
            gradientTo="to-cyan-500"
            size="text-3xl sm:text-4xl"
            weight="font-semibold"
          >
            Hover & Tilt ✨
          </GlassyText>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function KineticTextContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Kinetic Text</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A physics-based typography component powered by GSAP. Letters magnetically repel from the cursor in 3D space and elastically snap back.
      </p>

      <ComponentShowcase componentName="kinetic-text" propsData={[]} 
        code={`import { KineticText } from "@/components/ui/kinetic-text"

export default function KineticTextDemo() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <KineticText 
        text="KINETIC" 
        className="text-6xl md:text-9xl font-black tracking-tighter text-white/50" 
      />
    </div>
  )
}`}
      >
        <div className="flex w-full items-center justify-center min-h-[500px] bg-[#060608] border border-white/10 rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50" />
          <KineticText 
            text="KINETIC" 
            className="text-7xl md:text-[9rem] font-display font-black tracking-tighter"
          />
        </div>
      </ComponentShowcase>
    </div>
  );
}

function TextHighlighterContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Text Highlighter</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A flat 2D animated text highlight effect that mimics a real highlighter pen. Sweeps across text on scroll with clean, crisp edges.
      </p>

      <ComponentShowcase componentName="text-highlighter" propsData={[]} 
        code={`import {
  TextHighlighter,
  YellowHighlighter,
  PinkHighlighter,
  GreenHighlighter,
  IonHighlighter,
} from "@/components/ui/text-highlighter"

export default function TextHighlighterDemo() {
  return (
    <div className="space-y-6 text-2xl font-semibold">
      <p>
        This is{" "}
        <YellowHighlighter>really important</YellowHighlighter>{" "}
        text.
      </p>
      <p>
        A <PinkHighlighter>pink highlight</PinkHighlighter> for emphasis.
      </p>
      <p>
        <TextHighlighter color="#c4b5fd" thickness="lg">
          Custom color
        </TextHighlighter>
      </p>
      <p>
        <IonHighlighter animationStyle="grow">
          Ion themed
        </IonHighlighter>
      </p>
    </div>
  )
}`}
      >
        <div className="flex flex-col items-center gap-8 py-8 text-center">
          <p className="text-2xl sm:text-3xl font-bold text-foreground leading-relaxed">
            Build{" "}
            <YellowHighlighter thickness="md" duration={1}>
              beautiful
            </YellowHighlighter>{" "}
            interfaces with Ion UI.
          </p>

          <p className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed">
            Highlight what{" "}
            <PinkHighlighter thickness="lg" delay={0.3} duration={0.9}>
              matters most
            </PinkHighlighter>{" "}
            in your content.
          </p>

          <p className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed">
            Use{" "}
            <GreenHighlighter thickness="md" delay={0.6}>
              green for success
            </GreenHighlighter>{" "}
            messages.
          </p>

          <p className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed">
            Or the{" "}
            <IonHighlighter thickness="lg" delay={0.9} animationStyle="grow">
              Ion gradient
            </IonHighlighter>{" "}
            for brand emphasis.
          </p>

          <p className="text-lg sm:text-xl font-medium text-foreground leading-relaxed">
            <TextHighlighter color="#fca5a5" colorTo="#fde68a" thickness="full" delay={1.2} duration={1.2}>
              Full-width gradient — clean and flat!
            </TextHighlighter>
          </p>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function GlassCardContent() {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [customWidth, setCustomWidth] = useState<number | undefined>(undefined);
  const [variant, setVariant] = useState<"ios" | "2d">("ios");

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Glass Card</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A stunning frosted glass card inspired by iOS widgets and notifications, or an optimized lightweight CSS 2D backdrop-filter variant.
      </p>

      <ComponentShowcase componentName="glass-card" propsData={[]} 
        code={`import { GlassCard } from "@/components/ui/glass-card"\n\nexport default function GlassCardDemo() {\n  return (\n    <div className="h-[500px]">\n      <GlassCard size="${size}"${customWidth ? ` customWidth={${customWidth}}` : ""}${variant === "2d" ? ` variant="2d"` : ""}>\n        <h2 className="text-4xl font-bold mb-2">Glass</h2>\n        <p className="text-sm opacity-80">iOS frosted glass</p>\n      </GlassCard>\n    </div>\n  )\n}`}
      >
        <div className="w-full h-[500px]">
          <GlassCard size={size} customWidth={customWidth} variant={variant}>
            <h2 className="text-4xl font-bold mb-2 drop-shadow-md text-white">Glassmorphism</h2>
            <p className="text-sm text-white/80 max-w-[200px] text-center drop-shadow-md">
              {variant === "ios" ? "iOS-style frosted glass with backdrop-blur and saturation" : "Optimized pure CSS glass card using backdrop-filter"}
            </p>
          </GlassCard>
        </div>
      </ComponentShowcase>

      <div className="flex flex-col gap-6 mt-6 p-6 rounded-xl border border-border/40 bg-card/50">
        
        <div className="flex items-center justify-between border-b border-border/40 pb-5">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Rendering Mode</h3>
            <p className="text-xs text-muted-foreground mt-1">
              {variant === "ios" ? "iOS frosted glass with heavy blur & saturation" : "Lightweight CSS 2D backdrop filter"}
            </p>
          </div>
          <div className="flex items-center gap-3 bg-background rounded-full px-3 py-2 border border-border/40 shadow-sm">
            <span className={cn("text-xs font-semibold transition-colors", variant === "ios" ? "text-ion-500" : "text-muted-foreground")}>iOS</span>
            <Switch checked={variant === "2d"} onCheckedChange={(c) => setVariant(c ? "2d" : "ios")} />
            <span className={cn("text-xs font-semibold transition-colors", variant === "2d" ? "text-ion-500" : "text-muted-foreground")}>2D</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Card Size Preset</h3>
          <div className="flex flex-wrap gap-3">
            {(["sm", "md", "lg"] as const).map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSize(s);
                  setCustomWidth(undefined);
                }}
                className={cn(
                  "px-4 py-2 text-xs font-medium rounded-lg transition-all",
                  size === s && customWidth === undefined
                    ? "bg-ion-500 text-white shadow-md shadow-ion-500/20" 
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border/40 pt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground">Custom Width Overlay</h3>
            <span className="text-xs text-muted-foreground font-mono">{customWidth ? customWidth.toFixed(1) : "Auto"}</span>
          </div>
          <input 
            type="range" 
            min="1.5" 
            max="6.0" 
            step="0.1" 
            value={customWidth ?? (size === "sm" ? 2.0 : size === "md" ? 2.8 : 3.8)} 
            onChange={(e) => setCustomWidth(parseFloat(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-ion-500"
          />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-muted-foreground">Narrow</span>
            <span className="text-xs text-muted-foreground">Wide</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpotlightCardContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Spotlight Card</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly interactive card that uses radial gradients to track cursor movement, creating a beautiful realistic lighting effect.
      </p>

      <ComponentShowcase componentName="spotlight-card" propsData={[]} 
        code={`import { SpotlightCard } from "@/components/ui/spotlight-card"\n\nexport default function SpotlightDemo() {\n  return (\n    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">\n      <SpotlightCard>\n        <h3 className="font-bold text-xl mb-2">Hover me</h3>\n        <p className="text-muted-foreground text-sm">A spotlight effect will follow your cursor over this card.</p>\n      </SpotlightCard>\n      <SpotlightCard spotlightColor="rgba(59, 130, 246, 0.25)">\n        <h3 className="font-bold text-xl mb-2">Custom Color</h3>\n        <p className="text-muted-foreground text-sm">Pass a custom spotlightColor prop to change the gradient.</p>\n      </SpotlightCard>\n    </div>\n  )\n}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
          <SpotlightCard className="h-[200px] flex flex-col justify-end">
            <div className="w-10 h-10 rounded-xl bg-ion-500/20 flex items-center justify-center mb-4">
              <MousePointerClick className="w-5 h-5 text-ion-400" />
            </div>
            <h3 className="font-display font-bold text-xl mb-2">Interactive Light</h3>
            <p className="text-muted-foreground text-sm">The background gradient naturally tracks the exact position of your cursor.</p>
          </SpotlightCard>
          <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.25)" className="h-[200px] flex flex-col justify-end">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4">
              <Palette className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="font-display font-bold text-xl mb-2">Custom Tints</h3>
            <p className="text-muted-foreground text-sm">Easily pass custom hex or rgba values to match your brand identity.</p>
          </SpotlightCard>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function MagneticElementContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Magnetic Element</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A wrapper component that creates a physics-based magnetic attraction effect on hover. Perfect for CTA buttons or icons.
      </p>

      <ComponentShowcase componentName="magnetic-element" propsData={[]} 
        code={`import { MagneticElement } from "@/components/ui/magnetic-element"\nimport { Button } from "@/components/ui/button"\n\nexport default function MagneticDemo() {\n  return (\n    <div className="flex gap-8 items-center justify-center">\n      <MagneticElement intensity={0.4}>\n        <Button size="lg" className="rounded-full h-14 px-8 text-lg">\n          Catch Me\n        </Button>\n      </MagneticElement>\n\n      <MagneticElement intensity={0.2} springiness={0.3}>\n        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg">\n          <Zap className="text-white w-6 h-6" />\n        </div>\n      </MagneticElement>\n    </div>\n  )\n}`}
      >
        <div className="flex gap-12 items-center justify-center">
          <MagneticElement intensity={0.4} springiness={0.1}>
            <Button size="xl" className="rounded-full bg-gradient-to-r from-ion-500 to-ion-600 text-white shadow-xl shadow-ion-500/20 border-0 font-semibold px-10">
              Hover near me
            </Button>
          </MagneticElement>

          <MagneticElement intensity={0.3} springiness={0.2}>
            <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex items-center justify-center shadow-xl hover:bg-white/[0.06] transition-colors cursor-pointer">
              <Navigation className="text-white w-8 h-8" />
            </div>
          </MagneticElement>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function ParticleGalaxyContent() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Error attempting to enable fullscreen:", err);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Particle Galaxy</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly interactive WebGL 3D particle system built with React Three Fiber, featuring true mouse-driven depth parallax.
      </p>

      <ComponentShowcase componentName="particle-galaxy" propsData={[]} 
        code={`import { Canvas } from "@react-three/fiber"
import { ParticleGalaxy } from "@/components/ui/particle-galaxy"

export default function GalaxyDemo() {
  return (
    <div className="relative w-full h-[500px] bg-[#030305] overflow-hidden rounded-2xl">
      <ParticleGalaxy />
    </div>
  )
}`}
      >
        <div ref={containerRef} className={cn("relative w-full bg-[#030305] overflow-hidden group", isFullscreen ? "h-screen fixed inset-0 z-50 rounded-none" : "h-[400px] sm:h-[500px] border border-white/[0.06] shadow-2xl rounded-2xl")}>
          <div className="absolute inset-0 z-0 opacity-80 transition-opacity duration-700">
             <ParticleGalaxy />
          </div>
          
          <button 
            onClick={toggleFullscreen}
            className="absolute bottom-4 right-4 z-20 flex items-center justify-center w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function SpaceBackgroundContent() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Error attempting to enable fullscreen:", err);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Space Background</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly detailed HTML Canvas space scene featuring hundreds of slowly blinking stars that drift randomly in all directions.
      </p>

      <ComponentShowcase componentName="space-background" propsData={[]} 
        code={`import { SpaceBackground } from "@/components/ui/space-background"

export default function SpaceDemo() {
  return (
    <div className="relative w-full h-[400px]">
      <SpaceBackground 
        starCount={500} 
      />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-white drop-shadow-lg">
          Explore the cosmos.
        </h2>
      </div>
    </div>
  )
}`}
      >
        <div className="w-full">
          <div 
            ref={containerRef}
            className={cn(
              "transition-all duration-500 z-50 relative",
              isFullscreen ? "fixed inset-0 bg-black" : "relative w-full h-[420px] rounded-2xl overflow-hidden border border-border shadow-2xl"
            )}
          >
            <SpaceBackground className="absolute inset-0" />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 animate-fade-up">
                <span className="text-xs font-medium text-white/80 tracking-widest uppercase">Deep Space Canvas</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight drop-shadow-lg mb-6 animate-fade-up stagger-1">
                Infinite scale.
              </h2>
            </div>
            
            <button
              onClick={toggleFullscreen}
              className="absolute top-4 right-4 z-20 p-2 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function StringBackgroundContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">String Background</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly interactive 3D string wave mesh using Three.js and React Three Fiber. Adapts natively to light and dark modes.
      </p>

      <ComponentShowcase componentName="string-background" propsData={[]} 
        code={`import { Canvas } from "@react-three/fiber"\nimport { StringBackground } from "@/components/ui/string-background"\n\nexport default function StringDemo() {\n  return (\n    <div className="relative w-full h-[400px] bg-background border border-border/60 rounded-2xl overflow-hidden">\n      <Canvas\n        camera={{ position: [0, 4, 10], fov: 50 }}\n        dpr={[1, 1.5]}\n        style={{ pointerEvents: "none" }}\n      >\n        <StringBackground />\n      </Canvas>\n    </div>\n  )\n}`}
      >
        <div className="w-full relative rounded-2xl overflow-hidden min-h-[400px] border border-border/60 bg-background/50">
          <div className="absolute inset-0">
            <Canvas
              camera={{ position: [0, 4, 10], fov: 50 }}
              dpr={[1, 1.5]}
              style={{ pointerEvents: "none" }}
            >
              <StringBackground />
            </Canvas>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function ButtonsContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">Premium</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Interactive Buttons</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A masterclass in interaction design. Five incredibly polished, physics-driven, and visually stunning buttons for modern web apps.
      </p>
      
      <ComponentShowcase componentName="button" propsData={[]}  
        code={`import { 
  PremiumGlowButton, 
  FluidButton, 
  GlassReflectionButton, 
  ElasticButton, 
  HolographicButton 
} from "@/components/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-8 items-center justify-center p-8 bg-zinc-950/50 rounded-xl">
      <PremiumGlowButton>Premium Glow</PremiumGlowButton>
      <FluidButton>Fluid Aura</FluidButton>
      <GlassReflectionButton>Glass Reflect</GlassReflectionButton>
      <ElasticButton>Elastic Physics</ElasticButton>
      <HolographicButton>Holographic</HolographicButton>
    </div>
  )
}`}
      >
        <div className="flex flex-wrap gap-12 items-center justify-center w-full min-h-[400px] p-10 bg-[#050505] rounded-xl border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.03] to-transparent pointer-events-none" />
          <div className="relative z-10 flex flex-wrap gap-10 items-center justify-center w-full">
            <PremiumGlowButton>Premium Glow</PremiumGlowButton>
            <FluidButton>Fluid Aura</FluidButton>
            <GlassReflectionButton>Glass Reflect</GlassReflectionButton>
            <ElasticButton>Elastic Physics</ElasticButton>
            <HolographicButton>Holographic</HolographicButton>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function BadgesContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Badge</h1>
      <ComponentShowcase componentName="badge" propsData={[]}  
        code={`<Badge>Default</Badge>\n<Badge variant="ion">Ion</Badge>\n<Badge variant="glass">Glass</Badge>\n<Badge variant="glow">Glow</Badge>\n<Badge variant="brutal">Brutal</Badge>\n<Badge variant="gradient">Gradient</Badge>\n<Badge variant="neon">Neon</Badge>`}
      >
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <Badge>Default</Badge>
          <Badge variant="ion">Ion</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="glass">Glass</Badge>
          <Badge variant="glow">Glow</Badge>
          <Badge variant="brutal">Brutal</Badge>
          <Badge variant="gradient">Gradient</Badge>
          <Badge variant="neon">Neon</Badge>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function CardsContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Card</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        Displays a card with header, content, and footer. Used to group related information and actions in a structured format.
      </p>
      
      <ComponentShowcase componentName="card" propsData={[]}  
        code={`import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"\nimport { Button } from "@/components/ui/button"\nimport { BarChart3, Layers, Heart } from "lucide-react"\n\nexport default function CardDemo() {\n  return (\n    <div className="flex flex-wrap gap-6 justify-center">\n      {}\n    </div>\n  )\n}`}
      >
        <div className="flex flex-wrap gap-6 justify-center">
          <Card className="w-full max-w-[320px] bg-[#121212] text-white border-white/5 relative overflow-hidden shadow-2xl">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#b5ed0e]/10 rounded-xl">
                  <BarChart3 className="w-5 h-5 text-[#b5ed0e]" />
                </div>
                <div>
                  <CardTitle className="text-lg font-medium">Monthly Balance</CardTitle>
                  <CardDescription className="text-zinc-500">Updated just now</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between border-b border-white/5 pb-6 mb-6">
                <div>
                  <p className="text-sm text-zinc-500 mb-1">Revenue</p>
                  <p className="text-2xl font-bold tracking-tight">$51,274</p>
                  <p className="text-xs text-[#b5ed0e] mt-1 font-medium">+8.5%</p>
                </div>
                <div className="w-[1px] bg-white/5"></div>
                <div className="pr-4">
                  <p className="text-sm text-zinc-500 mb-1">Costs</p>
                  <p className="text-2xl font-bold tracking-tight">$12,818</p>
                  <p className="text-xs text-rose-400 mt-1 font-medium">+2.1%</p>
                </div>
              </div>
              <div className="relative h-16 w-full mb-6">
                <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible">
                  <path d="M0,20 C20,0 40,30 60,20 S80,10 100,25" fill="none" stroke="#b5ed0e" strokeWidth="2.5" />
                  <path d="M0,20 C20,0 40,30 60,20 S80,10 100,25 L100,40 L0,40 Z" fill="url(#grad)" opacity="0.15" />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#b5ed0e" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="25" r="3.5" fill="#b5ed0e" className="animate-pulse shadow-[0_0_10px_#b5ed0e]" />
                </svg>
              </div>
              <Button variant="outline" className="w-full border-white/10 bg-transparent text-[#b5ed0e] hover:bg-white/5 hover:text-[#b5ed0e] transition-colors rounded-xl font-medium">
                View Full Report
              </Button>
            </CardContent>
          </Card>

          <Card className="group relative w-full max-w-[300px] bg-[#13111c] border-white/5 overflow-hidden text-white shadow-2xl">
            <div className="absolute inset-0 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-[150%] transition-transform duration-1000 z-20 pointer-events-none skew-x-12" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />
            
            <CardHeader className="relative z-10 pb-4 pt-8">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold tracking-widest text-sm uppercase">ION UI</span>
                </div>
                <Badge variant="outline" className="border-indigo-500/30 text-indigo-300 text-[10px] uppercase tracking-widest bg-indigo-500/10 rounded-full px-3 py-0.5">Dev Pass</Badge>
              </div>
              <CardTitle className="text-4xl font-black uppercase tracking-tighter leading-none mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50">Syntax<br/>Error &apos;26</CardTitle>
              <CardDescription className="text-indigo-300/60 text-xs font-medium">Global Developer Conference</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 pt-4 space-y-5">
              <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                <div>
                  <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mb-1">Name</p>
                  <p className="text-sm font-bold text-white/90">Alex Developer</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mb-1">Date</p>
                  <p className="text-sm font-bold text-white/90">Oct 24, 2026</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mb-1">Venue</p>
                  <p className="text-sm font-bold text-white/90">Neon Nexus</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mb-1">Gateway</p>
                  <p className="text-sm font-bold text-white/90">Sector 7G</p>
                </div>
              </div>
            </CardContent>
            
            <div className="relative z-10 mt-6 border-t border-dashed border-white/10 bg-black/50 p-6 flex justify-between items-center h-[100px]">
              <div className="absolute -left-3 top-0 -translate-y-1/2 w-6 h-6 bg-background rounded-full border-r border-transparent" />
              <div className="absolute -right-3 top-0 -translate-y-1/2 w-6 h-6 bg-background rounded-full border-l border-transparent" />
              
              <div className="flex gap-[3px] h-12 items-end opacity-80">
                {[1,4,1,2,1,5,1,1,3,2,1,4,1,1,3].map((w, i) => (
                  <div key={i} className="bg-white/90 rounded-sm" style={{ width: `${w * 2}px`, height: i%3===0 ? '100%' : '75%' }} />
                ))}
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mb-1">Seat</p>
                <p className="text-4xl font-black text-indigo-400 leading-none">42</p>
              </div>
            </div>
          </Card>

          <Card className="w-full max-w-[280px] bg-[#c6f10c] border-none shadow-xl relative overflow-hidden">
            <CardHeader className="pt-8">
              <CardDescription className="text-black/60 font-bold tracking-widest uppercase text-[11px]">
                Quote of the month
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4 pb-8">
              <div className="relative">
                <span className="absolute -top-12 -left-6 text-[140px] text-black/10 font-serif font-black leading-none pointer-events-none">&quot;</span>
                <CardTitle className="text-[28px] font-black text-black leading-[1.1] relative z-10 tracking-tight">
                  Fortune<br/>favors the<br/>bold.
                </CardTitle>
              </div>
            </CardContent>
            <CardFooter className="pt-6 pb-8 flex justify-between items-end">
               <p className="text-black font-semibold text-sm group cursor-pointer transition-all duration-300">
                 - by <span className="relative inline-block hover:text-black/70 transition-colors after:content-[''] after:absolute after:w-full after:scale-x-0 hover:after:scale-x-100 after:h-[2px] after:bg-black after:bottom-[-2px] after:left-0 after:origin-left after:transition-transform after:duration-300">Virgil</span>
                 <br/><span className="text-black/60 text-xs font-medium ml-4">(Latin poet)</span>
               </p>
               <Heart className="w-5 h-5 text-black fill-black/90 mb-1" />
            </CardFooter>
          </Card>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function TiltedMarqueeContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Cards Marquee</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A seamless, diagonal scrolling marquee with a hover-pause effect and 3D card interactions.
      </p>
      
      <ComponentShowcase componentName="cardsmarquee" propsData={[]}  
        code={`import { TiltedMarquee } from "@/components/ui/cardsmarquee"\n\nexport default function MarqueeDemo() {\n  return (\n    <div className="w-full h-[800px] overflow-hidden rounded-xl border border-white/10">\n      <TiltedMarquee />\n    </div>\n  )\n}`}
      >
        <div className="w-full h-[850px] overflow-hidden rounded-xl relative shadow-2xl border-none">
          <div className="absolute inset-0 scale-[0.90] origin-center -translate-y-4">
             <TiltedMarquee />
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

const SPACE_CARDS = [
  {
    id: 0,
    name: "Neil Armstrong",
    designation: "NASA Astronaut",
    content: (
      <p>
        That&apos;s one small step for man,{" "}
        <span className="text-ion-500 bg-ion-500/10 px-1 py-0.5 rounded-sm font-medium">
          one giant leap
        </span>{" "}
        for mankind. The surface is fine and powdery. I can kick it up loosely with my toe.
      </p>
    ),
  },
  {
    id: 1,
    name: "Carl Sagan",
    designation: "Astronomer & Author",
    content: (
      <p>
        The cosmos is within us. We are made of{" "}
        <span className="text-ion-500 bg-ion-500/10 px-1 py-0.5 rounded-sm font-medium">
          star-stuff
        </span>
        . We are a way for the universe to know itself.
      </p>
    ),
  },
  {
    id: 2,
    name: "Stephen Hawking",
    designation: "Theoretical Physicist",
    content: (
      <p>
        To confine our attention to terrestrial matters would be to limit the{" "}
        <span className="text-ion-500 bg-ion-500/10 px-1 py-0.5 rounded-sm font-medium">
          human spirit
        </span>
        . Look up at the stars and not down at your feet.
      </p>
    ),
  },
];

function CardStackContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Card Stack</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        Cards that automatically animate to cycle through content. Great for testimonials or feature highlights.
      </p>
      
      <ComponentShowcase componentName="cardstack" propsData={[]}  
        code={`import { CardStack } from "@/components/ui/cardstack"\n\nconst SPACE_CARDS = [\n  {\n    id: 0,\n    name: "Neil Armstrong",\n    designation: "NASA Astronaut",\n    content: <p>That's one small step for man...</p>,\n  }\n];\n\nexport default function CardStackDemo() {\n  return (\n    <div className="flex items-center justify-center w-full h-[350px]">\n      <CardStack items={SPACE_CARDS} />\n    </div>\n  )\n}`}
      >
        <div className="flex items-center justify-center w-full h-[320px] pt-8">
          <CardStack items={SPACE_CARDS} />
        </div>
      </ComponentShowcase>
    </div>
  );
}

function DropdownContentArea() {
  const items = [
    { label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Team", icon: <Users className="w-4 h-4" /> },
    { label: "Billing", icon: <CreditCard className="w-4 h-4" /> },
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Dropdown</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        Three distinct animations: Scale, Slide, and 3D Perspective.
      </p>

      <ComponentShowcase 
        code={`<AnimatedDropdown variant="scale" triggerLabel="Scale" items={items} />\n<AnimatedDropdown variant="slide" triggerLabel="Slide" items={items} />\n<AnimatedDropdown variant="perspective" triggerLabel="3D Perspective" items={items} />`}
      >
        <div className="flex flex-wrap gap-8 items-start justify-center min-h-[300px] w-full max-w-3xl">
          <div className="space-y-2 w-full max-w-[200px]">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Scale</p>
            <AnimatedDropdown variant="scale" triggerLabel="Scale In" items={items} />
          </div>
          <div className="space-y-2 w-full max-w-[200px]">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Slide</p>
            <AnimatedDropdown variant="slide" triggerLabel="Slide In" items={items} />
          </div>
          <div className="space-y-2 w-full max-w-[200px]">
            <p className="text-xs font-semibold uppercase text-muted-foreground">3D Perspective</p>
            <AnimatedDropdown variant="perspective" triggerLabel="Perspective" items={items} />
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function InputsContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Input</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A collection of beautiful, animated input fields inspired by modern design trends.
      </p>
      
      <ComponentShowcase componentName="input" propsData={[]}  
        code={`import { Input } from "@/components/ui/input"\nimport { Search, Mail } from "lucide-react"\n\nexport default function InputDemo() {\n  return (\n    <div className="w-full max-w-sm space-y-4">\n      <Input variant="default" placeholder="Default Input" />\n      <Input variant="filled" placeholder="Filled Input" />\n      <Input variant="glow" placeholder="Glowing Input" />\n      <Input variant="underline" placeholder="Underline Input" />\n      <Input variant="neobrutal" placeholder="Neobrutal Input" />\n    </div>\n  )\n}`}
      >
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Default</label>
            <Input variant="default" placeholder="Email address..." />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filled</label>
            <Input variant="filled" placeholder="Email address..." />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Glow</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input variant="glow" placeholder="Try hovering the input..." className="max-w-xs" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Underline</label>
            <Input variant="underline" placeholder="Email address..." />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Neo-Brutal</label>
            <Input variant="neobrutal" placeholder="Email address..." />
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function AvatarsContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Avatar</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        An image element with a fallback for representing the user.
      </p>
      
      <ComponentShowcase componentName="avatar" propsData={[]}  
        code={`import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"\n\nexport default function AvatarDemo() {\n  return (\n    <div className="flex gap-4 items-center justify-center">\n      <Avatar>\n        <AvatarImage src="https://github.com/shadcn.png" />\n        <AvatarFallback>CN</AvatarFallback>\n      </Avatar>\n    </div>\n  )\n}`}
      >
        <div className="flex flex-wrap gap-6 items-center justify-center">
          <Avatar className="w-10 h-10 shadow-lg border border-white/10">
            <AvatarFallback className="bg-ion-500/10 text-ion-500">JD</AvatarFallback>
          </Avatar>
          <Avatar className="w-12 h-12 shadow-lg border border-white/10">
            <AvatarFallback className="bg-violet-500/10 text-violet-500">MT</AvatarFallback>
          </Avatar>
          <Avatar className="w-16 h-16 shadow-lg border border-white/10">
            <AvatarFallback className="text-lg bg-emerald-500/10 text-emerald-500">PN</AvatarFallback>
          </Avatar>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function SwitchesContent() {
  const [checked, setChecked] = useState(true);
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Switch</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A control that allows the user to toggle between checked and not checked.
      </p>
      
      <ComponentShowcase componentName="switch" propsData={[]}  
        code={`import { Switch } from "@/components/ui/switch"\nimport { Bell } from "lucide-react"\n\nexport default function SwitchDemo() {\n  return (\n    <div className="flex items-center justify-between p-4 border rounded-lg w-full max-w-sm bg-background">\n      <div className="flex items-center gap-4">\n        <Bell className="w-5 h-5 text-muted-foreground" />\n        <div className="flex flex-col">\n          <span className="text-sm font-medium">Push Notifications</span>\n          <span className="text-xs text-muted-foreground">Receive alerts on activity.</span>\n        </div>\n      </div>\n      <Switch defaultChecked />\n    </div>\n  )\n}`}
      >
        <div className="flex items-center justify-between p-5 border border-border/60 rounded-xl w-full max-w-sm bg-black/20 backdrop-blur-sm shadow-xl">
          <div className="flex items-center gap-4">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">Push Notifications</span>
              <span className="text-xs text-muted-foreground">Receive alerts on activity.</span>
            </div>
          </div>
          <Switch checked={checked} onCheckedChange={setChecked} />
        </div>
      </ComponentShowcase>
    </div>
  );
}

function ProgressContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Progress</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.
      </p>
      
      <ComponentShowcase componentName="progress" propsData={[]}  
        code={`import { Progress } from "@/components/ui/progress"\n\nexport default function ProgressDemo() {\n  return (\n    <div className="w-full max-w-md space-y-4">\n      <div className="flex justify-between text-sm">\n        <span className="font-medium">Uploading data...</span>\n        <span className="text-muted-foreground">65%</span>\n      </div>\n      <Progress value={65} className="h-2" />\n    </div>\n  )\n}`}
      >
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <Progress value={65} className="h-3" />
          </div>
          <div className="space-y-2 pt-4">
            <Progress value={30} className="h-3" indicatorClassName="bg-emerald-500" />
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function TabsContentArea() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Tabs</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A set of layered sections of content—known as tab panels—that are displayed one at a time.
      </p>
      
      <ComponentShowcase componentName="tabs" propsData={[]}  
        code={`import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"\n\nexport default function TabsDemo() {\n  return (\n    <Tabs defaultValue="account" className="w-[400px]">\n      <TabsList className="w-full">\n        <TabsTrigger value="account" className="flex-1">Account</TabsTrigger>\n        <TabsTrigger value="password" className="flex-1">Password</TabsTrigger>\n      </TabsList>\n      <TabsContent value="account" className="p-4 border rounded-xl mt-2 bg-background">\n        Make changes to your account here.\n      </TabsContent>\n    </Tabs>\n  )\n}`}
      >
        <Tabs defaultValue="account" className="w-full max-w-md">
          <TabsList className="w-full bg-black/20 p-1 border border-border/30">
            <TabsTrigger value="account" className="flex-1 whitespace-nowrap data-[state=active]:bg-card data-[state=active]:shadow-md">Account</TabsTrigger>
            <TabsTrigger value="password" className="flex-1 whitespace-nowrap data-[state=active]:bg-card data-[state=active]:shadow-md">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="p-6 border border-border/50 rounded-xl mt-4 bg-card/40 backdrop-blur-sm shadow-xl">
            <h3 className="font-display font-medium mb-1 text-foreground text-lg">Account Settings</h3>
            <p className="text-sm text-muted-foreground">Update your personal information and preferences here.</p>
          </TabsContent>
          <TabsContent value="password" className="p-6 border border-border/50 rounded-xl mt-4 bg-card/40 backdrop-blur-sm shadow-xl">
            <h3 className="font-display font-medium mb-1 text-foreground text-lg">Password</h3>
            <p className="text-sm text-muted-foreground">Change your password and secure your account.</p>
          </TabsContent>
        </Tabs>
      </ComponentShowcase>
    </div>
  );
}

function AnimatedFAQContentArea() {
  const faqItems = [
    {
      question: "How do I install these components?",
      answer: "You don't! Ion UI is not a component library you install via npm. It's a collection of reusable components that you can copy and paste directly into your applications."
    },
    {
      question: "Do you plan to release it as an npm package?",
      answer: "No. The goal is to give you full ownership and control over the code, allowing you to customize the components to fit your exact needs without fighting against library constraints."
    },
    {
      question: "Which frameworks are supported?",
      answer: "The components are designed for Next.js App Router and React 18+. They use Tailwind CSS for styling and Framer Motion for animations."
    }
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Animated FAQ</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A premium, smoothly animated accordion for frequently asked questions, featuring spring physics and active state glows.
      </p>
      
      <ComponentShowcase componentName="animated-faq" propsData={[]}  
        code={`import { AnimatedFAQ } from "@/components/ui/animated-faq"

export default function FAQDemo() {
  const items = [
    {
      question: "Is it customizable?",
      answer: "Yes, fully customizable with Tailwind CSS."
    }
  ];

  return <AnimatedFAQ items={items} />
}`}
      >
        <div className="w-full py-8">
          <AnimatedFAQ items={faqItems} />
        </div>
      </ComponentShowcase>
    </div>
  );
}

function AccordionContentArea() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Accordion</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A vertically stacked set of interactive headings that each reveal a section of content.
      </p>
      
      <ComponentShowcase componentName="accordion" propsData={[]}  
        code={`import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"\n\nexport default function AccordionDemo() {\n  return (\n    <Accordion type="single" defaultValue="item-1" className="w-full max-w-lg bg-background p-4 rounded-xl border">\n      <AccordionItem value="item-1">\n        <AccordionTrigger>Is it accessible?</AccordionTrigger>\n        <AccordionContent>\n          Yes. It adheres to the WAI-ARIA design pattern.\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  )\n}`}
      >
        <Accordion type="single" defaultValue="item-1" className="w-full max-w-lg bg-card/40 backdrop-blur-sm p-4 px-6 rounded-2xl border border-border/50 shadow-xl">
          <AccordionItem value="item-1" className="border-border/40">
            <AccordionTrigger className="hover:no-underline font-display font-medium">Is it accessible?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Yes. It adheres to the WAI-ARIA design pattern and is fully keyboard navigable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border-border/40">
            <AccordionTrigger className="hover:no-underline font-display font-medium">Is it animated?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Yes. The content area expands and collapses smoothly using CSS transitions.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border-b-0">
            <AccordionTrigger className="hover:no-underline font-display font-medium">Can it be customized?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Absolutely. You can easily override the default Tailwind classes to match your design system.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ComponentShowcase>
    </div>
  );
}

function TooltipContentArea() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Tooltip</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.
      </p>
      
      <ComponentShowcase componentName="tooltip" propsData={[]}  
        code={`import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"\nimport { Button } from "@/components/ui/button"\n\nexport default function TooltipDemo() {\n  return (\n    <TooltipProvider>\n      <Tooltip>\n        <TooltipTrigger asChild>\n          <Button variant="outline">Hover</Button>\n        </TooltipTrigger>\n        <TooltipContent>\n          <p>Add to library</p>\n        </TooltipContent>\n      </Tooltip>\n    </TooltipProvider>\n  )\n}`}
      >
        <TooltipProvider>
          <div className="flex gap-4 items-center justify-center">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" className="shadow-lg">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-foreground text-background font-medium shadow-2xl">
                Add to library
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="glass" size="icon" className="shadow-lg">
                  <Settings className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-foreground text-background font-medium shadow-2xl">
                Settings
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </ComponentShowcase>
    </div>
  );
}

function AlertsContentArea() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Alert</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        Displays a callout for user attention.
      </p>
      
      <ComponentShowcase componentName="alert" propsData={[]}  
        code={`import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"\nimport { Zap, AlertCircle } from "lucide-react"\n\nexport default function AlertDemo() {\n  return (\n    <div className="space-y-4 w-full max-w-xl">\n      <Alert variant="info">\n        <Zap className="h-4 w-4" />\n        <AlertTitle>Update Available</AlertTitle>\n      </Alert>\n    </div>\n  )\n}`}
      >
        <div className="w-full max-w-xl space-y-4">
          <Alert className="bg-card/40 backdrop-blur-md shadow-xl border-border/60">
            <Info className="h-4 w-4" />
            <AlertTitle className="font-display font-bold tracking-tight">Default Alert</AlertTitle>
            <AlertDescription className="text-muted-foreground">
              This is a standard informational message.
            </AlertDescription>
          </Alert>
          <Alert variant="info" className="shadow-xl">
            <Zap className="h-4 w-4" />
            <AlertTitle className="font-display font-bold tracking-tight">Ion Update Available</AlertTitle>
            <AlertDescription>
              A new version of Ion UI is available. Run <code className="font-mono text-[11px] bg-ion-500/10 text-ion-300 px-1.5 py-0.5 rounded border border-ion-500/20">npm update</code>.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive" className="shadow-xl">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-display font-bold tracking-tight">Error Detected</AlertTitle>
            <AlertDescription>
              Your session has expired. Please log in again to continue.
            </AlertDescription>
          </Alert>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function StepperContentArea() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Animated Stepper</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly interactive step-by-step progress component. Features fluid line animations, glowing active states, and a beautiful success screen upon completion.
      </p>

      <ComponentShowcase componentName="stepper" propsData={[]}  
        code={`import { AnimatedStepper } from "@/components/ui/stepper"

const steps = [
  {
    title: "Step 1",
    description: "Initiate Process"
  },
  {
    title: "Step 2",
    description: "Configure Settings"
  },
  {
    title: "Step 3",
    description: "Finalize & Launch"
  }
]

export default function StepperDemo() {
  return (
    <AnimatedStepper steps={steps} />
  )
}`}
      >
        <AnimatedStepper 
          steps={[
            { title: "Step 1", description: "Initiate Process" },
            { title: "Step 2", description: "Configure Settings" },
            { title: "Step 3", description: "Finalize & Launch" }
          ]} 
        />
      </ComponentShowcase>
    </div>
  );
}

function DecryptedTextContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Decrypted Text</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A hacker-style text decryption effect that cycles through characters before revealing the final text.
      </p>

      <ComponentShowcase componentName="decrypted-text" propsData={[]} 
        code={`import { DecryptedText } from "@/components/ui/decrypted-text"

export default function DecryptedTextDemo() {
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-4xl font-bold">
        <DecryptedText text="System initialized." />
      </h2>

      <div className="text-2xl text-muted-foreground">
        <DecryptedText 
          text="Hover over me to decrypt" 
          animateOn="hover" 
          sequential={false} 
          speed={40}
          maxIterations={15}
        />
      </div>
      
      <div className="text-xl text-ion-400">
        <DecryptedText 
          text="01001000 01101001" 
          characters="01" 
          animateOn="view" 
          sequential={true} 
        />
      </div>
    </div>
  )
}`}
      >
        <div className="w-full max-w-2xl p-8 bg-background/40 border border-border/50 rounded-xl backdrop-blur-sm flex flex-col gap-10">
          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">On Mount / Sequential</div>
            <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-foreground drop-shadow-md">
              <DecryptedText text="ACCESS GRANTED" speed={60} maxIterations={12} />
            </h2>
          </div>

          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Hover / Simultaneous</div>
            <div className="text-xl sm:text-2xl font-medium text-muted-foreground">
              <DecryptedText 
                text="Hover to decrypt this message" 
                animateOn="hover" 
                sequential={false} 
                speed={30}
                maxIterations={20}
                className="hover:text-foreground transition-colors"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Custom Characters</div>
            <div className="text-lg font-mono text-ion-400 p-4 rounded-lg bg-ion-500/10 border border-ion-500/20 shadow-[0_0_15px_rgba(124,107,241,0.15)] inline-block">
              <DecryptedText 
                text="INITIALIZING PROTOCOL SIGMA" 
                characters="01" 
                animateOn="view" 
                sequential={true} 
                speed={40}
              />
            </div>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function ScrollRevealTextContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Scroll Reveal Text</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A premium scroll-triggered text animation that reveals content character by character as it enters the viewport. Perfect for hero sections and dramatic copy.
      </p>

      <ComponentShowcase componentName="scroll-reveal-text" propsData={[]} 
        code={`import { ScrollRevealText } from "@/components/ui/scroll-reveal-text"

export default function ScrollRevealDemo() {
  return (
    <div className="py-20">
      <ScrollRevealText 
        text="Design systems shouldn't be boring. Build interfaces that feel alive, intuitive, and effortlessly premium."
        className="text-4xl md:text-5xl font-bold max-w-4xl"
        baseOpacity={0.15}
        enableY={true}
        enableBlur={true}
      />
    </div>
  )
}`}
      >
        <div className="w-full relative min-h-[800px] p-8 bg-background/40 border border-border/50 rounded-xl backdrop-blur-sm">
          <div className="h-[300px] flex items-center justify-center border-b border-border/40 mb-10">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <span className="animate-bounce">↓</span> Scroll Down <span className="animate-bounce">↓</span>
            </span>
          </div>

          <div className="py-32 px-4 sm:px-10">
            <ScrollRevealText 
              text="Design systems shouldn't be boring. Build interfaces that feel alive, intuitive, and effortlessly premium."
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-foreground max-w-4xl leading-[1.1]"
              baseOpacity={0.15}
              enableY={true}
              enableBlur={true}
            />
          </div>

          <div className="h-[200px]"></div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function BentoGridContent() {
  const [variant, setVariant] = React.useState<"glass" | "neo-brutalism" | "solid">("glass");
  const [gap, setGap] = React.useState(16);
  const [radius, setRadius] = React.useState(24);
  const [boxes, setBoxes] = React.useState([
    { id: 1, colSpan: 2, rowSpan: 2, title: 'Lightning Fast', subtitle: 'React Server Components' },
    { id: 2, colSpan: 2, rowSpan: 1, title: 'Modular Design', subtitle: 'Easily compose layouts' },
    { id: 3, colSpan: 1, rowSpan: 1, title: '99.9%', subtitle: 'Uptime' },
    { id: 4, colSpan: 1, rowSpan: 1, title: '100k+', subtitle: 'Users' },
  ]);

  const dragState = React.useRef<{
    isDragging: boolean;
    boxId: number | null;
    startX: number;
    startY: number;
    startColSpan: number;
    startRowSpan: number;
    type: 'right' | 'bottom' | 'corner' | null;
  }>({ isDragging: false, boxId: null, startX: 0, startY: 0, startColSpan: 1, startRowSpan: 1, type: null });

  const addBox = () => {
    setBoxes([...boxes, { 
      id: Date.now(), 
      colSpan: 1, 
      rowSpan: 1, 
      title: `Box ${boxes.length + 1}`, 
      subtitle: 'Dynamic content' 
    }]);
  };

  const updateBox = (id: number, updates: Partial<{ id: number, colSpan: number, rowSpan: number, title: string, subtitle: string }>) => {
    setBoxes(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const removeBox = (id: number) => {
    setBoxes(prev => prev.filter(b => b.id !== id));
  };

  const handlePointerDown = (e: React.PointerEvent, id: number, colSpan: number, rowSpan: number, type: 'right' | 'bottom' | 'corner') => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragState.current = {
      isDragging: true,
      boxId: id,
      startX: e.clientX,
      startY: e.clientY,
      startColSpan: colSpan,
      startRowSpan: rowSpan,
      type
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.isDragging || dragState.current.boxId === null) return;
    
    const THRESHOLD = 100;
    
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    
    const colDelta = Math.round(dx / THRESHOLD);
    const rowDelta = Math.round(dy / THRESHOLD);
    
    const newColSpan = Math.max(1, Math.min(4, dragState.current.startColSpan + colDelta));
    const newRowSpan = Math.max(1, Math.min(4, dragState.current.startRowSpan + rowDelta));
    
    const currentBox = boxes.find(b => b.id === dragState.current.boxId);
    if (!currentBox) return;

    let updates: Partial<{ id: number, colSpan: number, rowSpan: number, title: string, subtitle: string }> = {};
    if ((dragState.current.type === 'right' || dragState.current.type === 'corner') && currentBox.colSpan !== newColSpan) {
      updates.colSpan = newColSpan;
    }
    if ((dragState.current.type === 'bottom' || dragState.current.type === 'corner') && currentBox.rowSpan !== newRowSpan) {
      updates.rowSpan = newRowSpan;
    }

    if (Object.keys(updates).length > 0) {
      updateBox(dragState.current.boxId, updates);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragState.current.isDragging) {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      dragState.current.isDragging = false;
      dragState.current.boxId = null;
    }
  };

  const getColSpanClass = (span: number) => {
    const map: Record<number, string> = { 1: "md:col-span-1 lg:col-span-1", 2: "md:col-span-2 lg:col-span-2", 3: "md:col-span-3 lg:col-span-3", 4: "md:col-span-4 lg:col-span-4" };
    return map[span] || "md:col-span-1 lg:col-span-1";
  };
  
  const getRowSpanClass = (span: number) => {
    const map: Record<number, string> = { 1: "row-span-1", 2: "row-span-2", 3: "row-span-3", 4: "row-span-4" };
    return map[span] || "row-span-1";
  };

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Interactive Bento Grid</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly responsive, animated bento box grid layout. Use the controls below to dynamically add boxes, and <strong>drag the edges of any box</strong> to resize them independently!
      </p>

      <ComponentShowcase componentName="bento-grid" propsData={[]} 
        code={`import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"

`}
      >
        <div className="w-full flex flex-col p-4 sm:p-8 bg-background/50 rounded-xl overflow-hidden">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-white/10 mb-8">
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/10 overflow-x-auto w-full sm:w-auto">
              <button 
                onClick={() => { setVariant("glass"); setRadius(24); }}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap", variant === "glass" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
              >
                Glass (Default)
              </button>
              <button 
                onClick={() => { setVariant("neo-brutalism"); setRadius(12); }}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap", variant === "neo-brutalism" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
              >
                Brutalism
              </button>
              <button 
                onClick={() => { setVariant("solid"); setRadius(20); }}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap", variant === "solid" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
              >
                Solid
              </button>
            </div>

            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
              <button 
                onClick={addBox}
                className="px-4 py-2 bg-ion-500 hover:bg-ion-600 text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap"
              >
                + Add Box
              </button>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Gap Size</span>
                  <span>{gap}px</span>
                </div>
                <input 
                  type="range" 
                  min="4" 
                  max="32" 
                  step="4" 
                  value={gap} 
                  onChange={(e) => setGap(Number(e.target.value))} 
                  className="w-24 accent-ion-500" 
                />
              </div>
            </div>
          </div>

          <div className="w-full relative">
            <BentoGrid variant={variant} style={{ gap: `${gap}px` }} className="max-w-4xl mx-auto">
              {boxes.map((box, index) => (
                <BentoCard 
                  key={box.id}
                  style={{ borderRadius: `${radius}px` }} 
                  index={index} 
                  className={cn("col-span-1 p-6 flex flex-col justify-between group/card relative select-none", getColSpanClass(box.colSpan), getRowSpanClass(box.rowSpan))}
                >
                  <button 
                    onClick={() => removeBox(box.id)}
                    className="absolute top-4 right-4 opacity-0 group-hover/card:opacity-100 px-2 py-1 text-xs bg-red-500/50 hover:bg-red-500/80 rounded text-white font-bold z-40 transition-opacity"
                    title="Remove Box"
                  >X</button>

                  <div 
                    className="absolute top-0 right-0 w-2 h-full cursor-ew-resize hover:bg-white/10 transition-colors z-20"
                    onPointerDown={(e) => handlePointerDown(e, box.id, box.colSpan, box.rowSpan, 'right')}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                  />
                  <div 
                    className="absolute bottom-0 left-0 w-full h-2 cursor-ns-resize hover:bg-white/10 transition-colors z-20"
                    onPointerDown={(e) => handlePointerDown(e, box.id, box.colSpan, box.rowSpan, 'bottom')}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                  />
                  <div 
                    className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize hover:bg-white/30 bg-white/5 transition-colors z-30 rounded-tl-sm rounded-br-[inherit]"
                    onPointerDown={(e) => handlePointerDown(e, box.id, box.colSpan, box.rowSpan, 'corner')}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                  />

                  <div className="relative z-10 flex flex-col h-full items-center justify-center text-center pointer-events-none">
                     <div className="text-xl md:text-2xl font-bold text-black dark:text-white mb-2">{box.title}</div>
                     {box.subtitle && <div className="text-sm text-muted-foreground">{box.subtitle}</div>}
                  </div>
                </BentoCard>
              ))}
            </BentoGrid>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function AnimatedTerminalContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Animated Terminal</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly detailed, animated pseudo-terminal component. Perfect for showcasing CLI tools, commands, or adding a developer aesthetic to your landing pages.
      </p>

      <ComponentShowcase componentName="animated-terminal" propsData={[]} 
        code={`import { AnimatedTerminal } from "@/components/ui/animated-terminal"

export default function TerminalDemo() {
  return (
    <AnimatedTerminal
      title="ion-ui - bash"
      lines={[
        { text: "npx create-ion-app@latest my-app", isCommand: true, delay: 500, typingSpeed: 30 },
        { text: "Creating a new ion-ui app in ./my-app", delay: 400 },
        { text: "Installing dependencies...", delay: 800 },
        { text: "added 142 packages in 1.2s", className: "text-green-500", delay: 200 },
        { text: "npm run dev", isCommand: true, delay: 1000, typingSpeed: 40 },
        { text: "ready - started server on 0.0.0.0:3000", className: "text-blue-400", delay: 600 }
      ]}
    />
  )
}`}
      >
        <div className="flex flex-col p-6 sm:p-10 w-full max-w-3xl mx-auto">
          <AnimatedTerminal
            title="bash - installation"
            className="w-full"
            lines={[
              { text: "npm install @ion-ui/react", isCommand: true, delay: 500, typingSpeed: 40 },
              { text: "Resolving packages...", delay: 600, className: "text-muted-foreground" },
              { text: "Fetching dependencies...", delay: 400, className: "text-muted-foreground" },
              { text: "added 124 packages, and audited 125 packages in 0.8s", className: "text-green-500", delay: 300 },
              { text: "npx ion-ui-cli init", isCommand: true, delay: 1200, typingSpeed: 50 },
              { text: "Initializing project configuration...", delay: 600, className: "text-muted-foreground" },
              { text: "Success! ion-ui configuration written to components.json", className: "text-ion-400 drop-shadow-[0_0_8px_rgba(124,107,241,0.5)]", delay: 400 }
            ]}
          />
          <p className="text-xs text-muted-foreground mt-6 text-center">Click the terminal to restart the animation</p>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function CalendarContent() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Calendar</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A sleek and highly customizable calendar component. Completely native, lightweight, and built without heavy date libraries.
      </p>

      <ComponentShowcase componentName="calendar" propsData={[]} 
        code={`import { Calendar } from "@/components/ui/calendar"
import { useState } from "react"

export default function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <Calendar
      selected={date}
      onSelect={setDate}
      className="mx-auto"
    />
  )
}`}
      >
        <div className="flex flex-col items-center justify-center p-10 min-h-[400px]">
          <Calendar
            selected={date}
            onSelect={((d: Date) => setDate(d)) as any}
            className="w-full max-w-[340px]"
          />
          <div className="mt-8 text-sm text-muted-foreground font-mono">
            Selected: <span className="text-foreground font-semibold">{date ? date.toDateString() : "None"}</span>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function DotMatrixBackgroundContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Dot Matrix Background</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A premium LED/halftone style background. Features drifting gradient orbs behind a crisp dot matrix mask, with dynamic mouse tracking.
      </p>

      <ComponentShowcase componentName="dot-matrix-background" propsData={[]} 
        code={`import { DotMatrixBackground } from "@/components/ui/dot-matrix-background"

export default function DotMatrixDemo() {
  return (
    <div className="w-full h-[500px] relative rounded-xl overflow-hidden">
      <DotMatrixBackground
        dotSize={3}
        spacing={10}
        glowColors={[
          "rgba(255, 255, 255, 0.6)",
          "rgba(124, 107, 241, 0.4)",
          "rgba(255, 255, 255, 0.4)"
        ]}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-6xl font-extrabold text-white tracking-tighter flex items-center gap-2">
            miracle<Sparkles className="w-10 h-10" />
          </h2>
        </div>
      </DotMatrixBackground>
    </div>
  )
}`}
      >
        <div className="w-full h-[600px] relative rounded-xl overflow-hidden border border-border/50">
          <DotMatrixBackground
            dotSize={2}
            spacing={8}
            glowColors={[
              "rgba(255, 255, 255, 0.6)",
              "rgba(124, 107, 241, 0.5)",
              "rgba(255, 255, 255, 0.4)"
            ]}
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <h2 className="text-5xl sm:text-7xl font-extrabold text-white tracking-tighter flex items-start drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                miracle<Sparkles className="w-8 h-8 sm:w-12 sm:h-12 ml-1" />
              </h2>
            </div>
          </DotMatrixBackground>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function DockContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Floating Dock</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly interactive floating dock component that magnifies on hover, replicating the iconic macOS dock feel using Framer Motion physics.
      </p>

      <ComponentShowcase componentName="dock" propsData={[]} 
        code={`import { Dock } from "@/components/ui/dock"
import { LayoutDashboard, Terminal, User, Folder, Settings } from "lucide-react"

export default function DockDemo() {
  return (
    <div className="flex h-[400px] items-center justify-center bg-[#050505]">
      <Dock 
        items={[
          { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard", onClick: () => console.log("Dashboard") },
          { icon: <Terminal className="w-5 h-5" />, label: "Terminal", onClick: () => console.log("Terminal") },
          { icon: <Folder className="w-5 h-5" />, label: "Projects", onClick: () => console.log("Star") },
          { icon: <User className="w-5 h-5" />, label: "Profile", onClick: () => console.log("Heart") },
          { icon: <Settings className="w-5 h-5" />, label: "Settings", onClick: () => console.log("Settings") },
        ]}
      />
    </div>
  )
}`}
      >
        <div className="w-full relative rounded-2xl overflow-hidden min-h-[400px] border border-border/60 bg-black flex flex-col justify-end p-6 pb-12">
          <div className="absolute inset-0 bg-gradient-to-t from-ion-500/10 to-transparent" />
          <div className="relative z-10 flex items-center justify-center">
            <Dock 
              items={[
                { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard" },
                { icon: <Terminal className="w-5 h-5" />, label: "Terminal" },
                { icon: <Folder className="w-5 h-5" />, label: "Projects" },
                { icon: <User className="w-5 h-5" />, label: "Profile" },
                { icon: <Settings className="w-5 h-5" />, label: "Settings" },
              ]}
            />
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function TestimonialsGridContent() {
  const [accentColor, setAccentColor] = useState("#8b5cf6");

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold tracking-tight mb-2">Testimonials</h2>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        Select a reviewer or use the arrows to browse one testimonial at a time.
      </p>

      <ComponentShowcase
        componentName="testimonials-grid"
        propsData={[{
          prop: "accentColor",
          type: "string",
          default: "#8b5cf6",
          desc: "CSS color for the gradient, quote, selected portrait, and navigation.",
        }]}
        code={`import { TestimonialsGrid } from "@/components/ui/testimonials-grid"

export default function TestimonialsDemo() {
  return (
    <TestimonialsGrid accentColor="${accentColor}" />
  )
}`}
      >
        <TestimonialsGrid accentColor={accentColor} />
        <div className="flex w-full justify-center">
          <label className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs font-medium focus-within:ring-2 focus-within:ring-ring">
            <span
              className="size-4 rounded-full ring-1 ring-foreground/20"
              style={{ backgroundColor: accentColor }}
            />
            Accent color
            <input
              type="color"
              value={accentColor}
              onChange={(event) => setAccentColor(event.currentTarget.value)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </label>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function JellyTextContent() {
  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Jelly Text</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A two-layer springy typography component where each word or phrase reacts magnetically to the cursor with an elastic squash-and-stretch pop, then snaps back cleanly to rest.
      </p>

      <ComponentShowcase
        componentName="jelly-text"
        propsData={[
          { prop: "text", type: "string", default: "undefined", desc: "Plain text string (supports newlines) automatically split into interactive JellyWords." },
          { prop: "lines", type: "(string | JellyToken[])[]", default: "undefined", desc: "Structured lines of strings or token objects with per-word variants." },
          { prop: "variant", type: "\"default\" | \"muted\" | \"gradient\" | \"pill\"", default: "\"default\"", desc: "Visual style variant applied to JellyWord (or default for text/lines)." },
          { prop: "as", type: "\"div\" | \"h1\" | \"h2\" | \"h3\" | \"h4\" | \"p\"", default: "\"div\"", desc: "Semantic HTML element tag for the JellyText container." },
          { prop: "driftX", type: "number", default: "5", desc: "Maximum horizontal magnetic cursor drift in pixels." },
          { prop: "driftY", type: "number", default: "4", desc: "Maximum vertical magnetic cursor drift in pixels." },
          { prop: "maxTilt", type: "number", default: "1.6", desc: "Maximum cursor tilt rotation in degrees." },
          { prop: "className", type: "string", default: "undefined", desc: "Custom classes for JellyText container or JellyWord inner text span." },
        ]}
        code={`import { JellyText, JellyLine, JellyWord } from "@/components/ui/jelly-text"

export default function JellyTextDemo() {
  return (
    <div className="flex min-h-[400px] items-center justify-center rounded-2xl bg-[#050508] p-8">
      <JellyText>
        <JellyLine>
          <JellyWord>Craft</JellyWord>
          <JellyWord variant="pill">tactile</JellyWord>
          <JellyWord>interfaces</JellyWord>
        </JellyLine>
        <JellyLine>
          <JellyWord variant="muted">diagrams,</JellyWord>
          <JellyWord variant="gradient">jelly</JellyWord>
          <JellyWord variant="muted">dots.</JellyWord>
        </JellyLine>
      </JellyText>
    </div>
  )
}`}
      >
        <div className="flex w-full items-center justify-center min-h-[420px] bg-[#050508] border border-white/10 rounded-2xl px-6 py-12 sm:p-12 relative overflow-hidden">
          <JellyText>
            <JellyLine>
              <JellyWord>Craft</JellyWord>
              <JellyWord variant="pill">tactile</JellyWord>
              <JellyWord>interfaces</JellyWord>
            </JellyLine>
            <JellyLine>
              <JellyWord variant="muted">diagrams,</JellyWord>
              <JellyWord variant="gradient">jelly</JellyWord>
              <JellyWord variant="muted">dots.</JellyWord>
            </JellyLine>
          </JellyText>
        </div>
      </ComponentShowcase>

      <div className="mt-10 space-y-4 text-left">
        <h3 className="text-xl font-display font-semibold tracking-tight">Global CSS</h3>
        <p className="text-sm text-muted-foreground">
          Add the <code className="text-xs font-mono text-ion-400">jelly-pop</code> keyframes and reduced-motion rules to your <code className="text-xs font-mono text-ion-400">globals.css</code>.
        </p>
        <CodeBlock
          compact
          code={`@keyframes jelly-pop {
  0% { transform: scale3d(1, 1, 1); }
  30% { transform: scale3d(1.06, 0.94, 1); }
  55% { transform: scale3d(0.97, 1.03, 1); }
  78% { transform: scale3d(1.02, 0.99, 1); }
  100% { transform: scale3d(1, 1, 1); }
}

.jelly-active {
  animation: jelly-pop 420ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

@media (prefers-reduced-motion: reduce) {
  .jelly-word, .jelly-active {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
}`}
        />
      </div>
    </div>
  );
}

function ProximityTextContent() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold tracking-tight mb-2">Proximity Text</h2>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        A magnetic variable font effect where characters near your cursor become bold.
      </p>

      <ComponentShowcase componentName="proximity-text" propsData={[]} 
        code={`import { ProximityText } from "@/components/ui/proximity-text"

export default function HoverFillDemo() {
  return (
    <ProximityText text="PROXIMITY TEXT" />
  )
}`}
      >
        <div className="w-full relative min-h-[400px] flex items-center justify-center p-8 bg-background/40 border border-border/50 rounded-xl backdrop-blur-sm overflow-hidden">
          <ProximityText text="PROXIMITY TEXT" />
        </div>
      </ComponentShowcase>
    </div>
  );
}

export default function ComponentsPage() {
  const [activeSection, setActiveSection] = useState("glassy-text");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setActiveSection(hash);
      }
    };

    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case "carousel": return <CarouselContent />;
      case "image-trail": return <ImageTrailContent />;
      case "dock": return <DockContent />;
      case "custom-cursor": return <CustomCursorContent />;
      case "glassy-text": return <GlassyTextContent />;
      case "kinetic-text": return <KineticTextContent />;
      case "jelly-text": return <JellyTextContent />;
      case "text-highlighter": return <TextHighlighterContent />;
      case "decrypted-text": return <DecryptedTextContent />;
      case "scroll-reveal-text": return <ScrollRevealTextContent />;
      case "proximity-text": return <ProximityTextContent />;
      case "animated-terminal": return <AnimatedTerminalContent />;
      case "calendar": return <CalendarContent />;
      case "bento-grid": return <BentoGridContent />;
      case "testimonials-grid": return <TestimonialsGridContent />;
      case "glass-card": return <GlassCardContent />;
      case "spotlight-card": return <SpotlightCardContent />;
      case "magnetic-element": return <MagneticElementContent />;
      case "string-background": return <StringBackgroundContent />;
      case "dot-matrix-bg": return <DotMatrixBackgroundContent />;
      case "space-background": return <SpaceBackgroundContent />;
      case "particle-galaxy": return <ParticleGalaxyContent />;
      case "buttons": return <ButtonsContent />;
      case "badges": return <BadgesContent />;
      case "cards": return <CardsContent />;
      case "tilted-marquee": return <TiltedMarqueeContent />;
      case "card-stack": return <CardStackContent />;
      case "dropdown": return <DropdownContentArea />;
      case "inputs": return <InputsContent />;
      case "avatars": return <AvatarsContent />;
      case "switches": return <SwitchesContent />;
      case "progress": return <ProgressContent />;
      case "tabs": return <TabsContentArea />;
      case "animated-faq": return <AnimatedFAQContentArea />;
      case "accordion": return <AccordionContentArea />;
      case "tooltip": return <TooltipContentArea />;
      case "stepper": return <StepperContentArea />;
      case "alerts": return <AlertsContentArea />;
      default: return <SpotlightCardContent />;
    }
  };

  return (
    <div className="relative min-h-screen pt-16 bg-background">
      {activeSection === "custom-cursor" && <CircleCursor />}
      <div className="relative z-10 flex min-h-[calc(100vh-4rem)]">
        <div className="hidden lg:block w-72 border-r border-border bg-background overflow-y-auto shrink-0 fixed top-16 bottom-0 z-40">
          <div className="p-6">
            <div className="space-y-8">
              {componentCategories.map((category) => (
                <div key={category.title}>
                  <h4 className="text-[11px] uppercase tracking-widest font-semibold text-muted-foreground mb-4 px-4">{category.title}</h4>
                  <div className="space-y-1 relative before:absolute before:inset-y-1 before:left-[19px] before:w-[1px] before:bg-border/50">
                    {category.items.map((section) => {
                      const isActive = activeSection === section.id;
                      return (
                        <button
                          key={section.id}
                          onClick={() => {
                            window.location.hash = section.id;
                          }}
                          className={cn(
                            "w-full flex items-center px-4 py-2.5 text-xs tracking-wide font-medium transition-all duration-200 group relative",
                            isActive 
                              ? "text-foreground font-bold"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {isActive && (
                            <span className="absolute left-[18.5px] top-1/2 -translate-y-1/2 w-[2px] h-5 bg-foreground rounded-full" />
                          )}
                          <span className="ml-5 flex items-center gap-2">
                            {section.label}
                            {["custom-cursor", "glassy-text", "text-highlighter", "spotlight-card", "magnetic-element", "decrypted-text", "kinetic-text", "jelly-text", "image-trail"].includes(section.id) && (
                              <span className="text-[9px] uppercase tracking-wider font-bold bg-ion-500/20 text-ion-400 px-1.5 py-0.5 rounded-sm">New</span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-2 bg-foreground text-background px-5 py-3 rounded-full font-medium shadow-2xl hover:scale-105 transition-transform"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            Menu
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-xl animate-fade-in">
            <div className="flex flex-col h-full pt-20 px-6 pb-24 overflow-y-auto">
              <div className="space-y-8">
                {componentCategories.map((category) => (
                  <div key={category.title}>
                    <h4 className="text-sm font-semibold text-muted-foreground/80 mb-3 px-4">{category.title}</h4>
                    <div className="space-y-1 relative before:absolute before:inset-y-1 before:left-[19px] before:w-[1px] before:bg-border/50">
                      {category.items.map((section) => {
                        const isActive = activeSection === section.id;
                        return (
                          <button
                            key={section.id}
                            onClick={() => {
                              window.location.hash = section.id;
                              setMobileMenuOpen(false);
                            }}
                            className={cn(
                              "w-full flex items-center px-4 py-3 text-base font-medium transition-all duration-200 group relative",
                              isActive 
                                ? "text-foreground font-semibold" 
                                : "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {isActive && (
                              <span className="absolute left-[18.5px] top-1/2 -translate-y-1/2 w-[2px] h-6 bg-ion-500 rounded-full" />
                            )}
                            <span className="ml-5 flex items-center gap-2">
                              {section.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 lg:ml-72 w-full max-w-[100vw] bg-background">
          <div className="max-w-5xl mx-auto px-6 py-10 lg:px-12 lg:py-20 [&>div]:text-center [&>div>h1]:font-display [&>div>h1]:text-4xl [&>div>h1]:md:text-5xl [&>div>h1]:tracking-tighter [&>div>h1]:mb-6 [&>div>p]:mx-auto [&>div>p]:mb-12 [&>div>p]:max-w-2xl [&>div>p]:text-muted-foreground [&>div>div.mt-8]:text-left">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
