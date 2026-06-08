"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button, RippleButton, ExpandButton, LiftButton, PillButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CardStack } from "@/components/ui/cardstack";
import { AnimatedDropdown } from "@/components/ui/dropdown";
import {
  Zap, Search, Bell, Settings, Mail, Lock, User, AlertCircle, CheckCircle, Info,
  Code2, Copy, Check, ChevronRight, Sparkles, Layers, Github, RefreshCw, BarChart3, Heart, MousePointerClick, LayoutDashboard, Users, CreditCard, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ComponentSection {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const componentSections: ComponentSection[] = [
  { id: "buttons", label: "Button", icon: Zap },
  { id: "badges", label: "Badge", icon: Sparkles },
  { id: "cards", label: "Card", icon: Layers },
  { id: "card-stack", label: "Card Stack", icon: Copy },
  { id: "dropdown", label: "Dropdown", icon: MousePointerClick },
  { id: "inputs", label: "Input", icon: Search },
  { id: "avatars", label: "Avatar", icon: User },
  { id: "switches", label: "Switch", icon: Settings },
  { id: "progress", label: "Progress", icon: CheckCircle },
  { id: "tabs", label: "Tabs", icon: Layers },
  { id: "accordion", label: "Accordion", icon: ChevronRight },
  { id: "tooltip", label: "Tooltip", icon: Info },
  { id: "alerts", label: "Alert", icon: AlertCircle },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative group rounded-xl overflow-hidden border border-border">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <button
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="flex h-8 w-8 items-center justify-center rounded-md bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <pre className="bg-[#09090b] p-6 text-sm font-mono overflow-x-auto min-h-[350px]">
        <code className="text-[#a9b1d6]">{code}</code>
      </pre>
    </div>
  );
}

function ComponentShowcase({ children, code }: { children: React.ReactNode, code: string }) {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="mt-8">
      <Tabs defaultValue="preview" className="w-full relative">
        <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0">
          <TabsTrigger 
            value="preview" 
            className="relative h-10 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            Preview
          </TabsTrigger>
          <TabsTrigger 
            value="code" 
            className="relative h-10 rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            Code
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="preview" className="mt-6">
          <div className="relative flex min-h-[400px] w-full items-center justify-center rounded-xl border border-border bg-background p-10 ring-offset-background overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
            <div className="absolute top-4 right-4 z-10">
               <button 
                 onClick={() => setRefreshKey(prev => prev + 1)}
                 className="flex items-center justify-center w-8 h-8 rounded-md bg-background/50 backdrop-blur-sm border border-border text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                 title="Refresh preview"
               >
                 <RefreshCw className="w-4 h-4" />
               </button>
            </div>
            <div key={refreshKey} className="flex flex-wrap gap-6 items-center justify-center w-full relative z-10 animate-in fade-in duration-500">
              {children}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-6">
          <CodeBlock code={code} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ButtonsContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Button</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Displays a button or a component that looks like a button. Used to trigger an action or event, such as submitting a form, opening a dialog, canceling an action, or performing a delete operation.
      </p>
      
      <ComponentShowcase 
        code={`import { Button, RippleButton, ExpandButton, LiftButton, PillButton } from "@/components/ui/button"\n\nexport default function ButtonDemo() {\n  return (\n    <div className="flex gap-4">\n      <Button variant="ion">Ion Primary</Button>\n      <ExpandButton>Hover Me !</ExpandButton>\n      <PillButton>Continue</PillButton>\n      <LiftButton>LEARN MORE</LiftButton>\n      <RippleButton variant="ion">Ripple Effect</RippleButton>\n      <Button variant="outline">Outline</Button>\n      <Button variant="glass">Glassmorphism</Button>\n    </div>\n  )\n}`}
      >
        <Button variant="ion">Ion Primary</Button>
        <ExpandButton>Hover Me !</ExpandButton>
        <PillButton>Continue</PillButton>
        <LiftButton>LEARN MORE</LiftButton>
        <RippleButton variant="ion">Ripple Effect</RippleButton>
        <Button variant="outline">Outline</Button>
        <Button variant="glass">Glassmorphism</Button>
      </ComponentShowcase>
    </div>
  );
}

function BadgesContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Badge</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Displays a badge or a component that looks like a badge. Used to display properties, status, or a notification count.
      </p>
      
      <ComponentShowcase 
        code={`import { Badge } from "@/components/ui/badge"\n\nexport default function BadgeDemo() {\n  return (\n    <div className="flex gap-4">\n      <Badge>Default</Badge>\n      <Badge variant="secondary">Secondary</Badge>\n      <Badge variant="outline">Outline</Badge>\n      <Badge variant="ion">Ion</Badge>\n      <Badge variant="success">Success</Badge>\n    </div>\n  )\n}`}
      >
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="ion">Ion</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
      </ComponentShowcase>
    </div>
  );
}

function CardsContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Card</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Displays a card with header, content, and footer. Used to group related information and actions in a structured format.
      </p>
      
      <ComponentShowcase 
        code={`import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"\nimport { Button } from "@/components/ui/button"\nimport { BarChart3, Layers, Heart } from "lucide-react"\n\nexport default function CardDemo() {\n  return (\n    <div className="flex flex-wrap gap-6">\n    </div>\n  )\n}`}
      >
        <Card className="w-[320px] bg-[#121212] text-white border-white/5 relative overflow-hidden shadow-2xl">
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

        <Card className="group relative w-[300px] bg-[#13111c] border-white/5 overflow-hidden text-white shadow-2xl">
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
            <CardTitle className="text-4xl font-black uppercase tracking-tighter leading-none mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50">Syntax<br/>Error '26</CardTitle>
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

        <Card className="w-[280px] bg-[#c6f10c] border-none shadow-xl relative overflow-hidden">
          <CardHeader className="pt-8">
            <CardDescription className="text-black/60 font-bold tracking-widest uppercase text-[11px]">
              Quote of the month
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 pb-8">
            <div className="relative">
              <span className="absolute -top-12 -left-6 text-[140px] text-black/10 font-serif font-black leading-none pointer-events-none">"</span>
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
        That's one small step for man,{" "}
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
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Card Stack</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Cards that automatically animate to cycle through content. Great for testimonials or feature highlights.
      </p>
      
      <ComponentShowcase 
        code={`import { CardStack } from "@/components/ui/card-stack"\n\nconst SPACE_CARDS = [\n  {\n    id: 0,\n    name: "Neil Armstrong",\n    designation: "NASA Astronaut",\n    content: <p>That's one small step for man...</p>,\n  }\n];\n\nexport default function CardStackDemo() {\n  return (\n    <div className="flex items-center justify-center w-full h-[350px]">\n      <CardStack items={SPACE_CARDS} />\n    </div>\n  )\n}`}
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
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Dropdown</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Three distinct animations: Scale, Slide, and 3D Perspective.
      </p>

      <ComponentShowcase 
        code={`<AnimatedDropdown variant="scale" triggerLabel="Scale" items={items} />\n<AnimatedDropdown variant="slide" triggerLabel="Slide" items={items} />\n<AnimatedDropdown variant="perspective" triggerLabel="3D Perspective" items={items} />`}
      >
        <div className="flex flex-wrap gap-8 items-start h-[300px]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Scale</p>
            <AnimatedDropdown variant="scale" triggerLabel="Scale In" items={items} />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Slide</p>
            <AnimatedDropdown variant="slide" triggerLabel="Slide In" items={items} />
          </div>
          <div className="space-y-2">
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
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Input</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Displays a form input field or a component that looks like an input field.
      </p>
      
      <ComponentShowcase 
        code={`import { Input } from "@/components/ui/input"\nimport { Search } from "lucide-react"\n\nexport default function InputDemo() {\n  return (\n    <div className="w-full max-w-sm space-y-4">\n      <Input type="email" placeholder="Email" />\n      <div className="relative">\n        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />\n        <Input type="search" placeholder="Search..." className="pl-9" />\n      </div>\n    </div>\n  )\n}`}
      >
        <div className="w-full max-w-sm space-y-4">
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input type="search" placeholder="Search components..." className="pl-9" />
          </div>
          <Input disabled placeholder="Disabled input" />
        </div>
      </ComponentShowcase>
    </div>
  );
}

function AvatarsContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Avatar</h1>
      <p className="text-lg text-muted-foreground mb-8">
        An image element with a fallback for representing the user.
      </p>
      
      <ComponentShowcase 
        code={`import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"\n\nexport default function AvatarDemo() {\n  return (\n    <div className="flex gap-4">\n      <Avatar>\n        <AvatarImage src="https://github.com/shadcn.png" />\n        <AvatarFallback>CN</AvatarFallback>\n      </Avatar>\n    </div>\n  )\n}`}
      >
        <div className="flex items-center gap-6">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-ion-500/10 text-ion-500">JD</AvatarFallback>
          </Avatar>
          <Avatar className="w-12 h-12">
            <AvatarFallback className="bg-violet-500/10 text-violet-500">MT</AvatarFallback>
          </Avatar>
          <Avatar className="w-16 h-16">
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
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Switch</h1>
      <p className="text-lg text-muted-foreground mb-8">
        A control that allows the user to toggle between checked and not checked.
      </p>
      
      <ComponentShowcase 
        code={`import { Switch } from "@/components/ui/switch"\nimport { Bell } from "lucide-react"\n\nexport default function SwitchDemo() {\n  return (\n    <div className="flex items-center justify-between p-4 border rounded-lg w-full max-w-sm bg-background">\n      <div className="flex items-center gap-4">\n        <Bell className="w-5 h-5 text-muted-foreground" />\n        <div className="flex flex-col">\n          <span className="text-sm font-medium">Push Notifications</span>\n          <span className="text-xs text-muted-foreground">Receive alerts on activity.</span>\n        </div>\n      </div>\n      <Switch defaultChecked />\n    </div>\n  )\n}`}
      >
        <div className="flex items-center justify-between p-5 border border-border rounded-xl w-full max-w-sm bg-background">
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
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Progress</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.
      </p>
      
      <ComponentShowcase 
        code={`import { Progress } from "@/components/ui/progress"\n\nexport default function ProgressDemo() {\n  return (\n    <div className="w-full max-w-md space-y-4">\n      <div className="flex justify-between text-sm">\n        <span className="font-medium">Uploading data...</span>\n        <span className="text-muted-foreground">65%</span>\n      </div>\n      <Progress value={65} className="h-2" />\n    </div>\n  )\n}`}
      >
        <div className="w-full max-w-md space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-foreground">Uploading data...</span>
              <span className="text-muted-foreground">65%</span>
            </div>
            <Progress value={65} className="h-2" />
          </div>
          <div className="space-y-2 pt-4">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-foreground">System updates</span>
              <span className="text-muted-foreground">30%</span>
            </div>
            <Progress value={30} className="h-2" />
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}

function TabsContentArea() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Tabs</h1>
      <p className="text-lg text-muted-foreground mb-8">
        A set of layered sections of content—known as tab panels—that are displayed one at a time.
      </p>
      
      <ComponentShowcase 
        code={`import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"\n\nexport default function TabsDemo() {\n  return (\n    <Tabs defaultValue="account" className="w-[400px]">\n      <TabsList className="w-full">\n        <TabsTrigger value="account" className="flex-1">Account</TabsTrigger>\n        <TabsTrigger value="password" className="flex-1">Password</TabsTrigger>\n      </TabsList>\n      <TabsContent value="account" className="p-4 border rounded-xl mt-2 bg-background">\n        Make changes to your account here.\n      </TabsContent>\n      <TabsContent value="password" className="p-4 border rounded-xl mt-2 bg-background">\n        Change your password here.\n      </TabsContent>\n    </Tabs>\n  )\n}`}
      >
        <Tabs defaultValue="account" className="w-full max-w-md">
          <TabsList className="w-full">
            <TabsTrigger value="account" className="flex-1">Account</TabsTrigger>
            <TabsTrigger value="password" className="flex-1">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="p-6 border border-border rounded-xl mt-2 bg-background">
            <h3 className="font-medium mb-1 text-foreground">Account Settings</h3>
            <p className="text-sm text-muted-foreground">Update your personal information and preferences here.</p>
          </TabsContent>
          <TabsContent value="password" className="p-6 border border-border rounded-xl mt-2 bg-background">
            <h3 className="font-medium mb-1 text-foreground">Password</h3>
            <p className="text-sm text-muted-foreground">Change your password and secure your account.</p>
          </TabsContent>
        </Tabs>
      </ComponentShowcase>
    </div>
  );
}

function AccordionContentArea() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Accordion</h1>
      <p className="text-lg text-muted-foreground mb-8">
        A vertically stacked set of interactive headings that each reveal a section of content.
      </p>
      
      <ComponentShowcase 
        code={`import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"\n\nexport default function AccordionDemo() {\n  return (\n    <Accordion type="single" defaultValue="item-1" className="w-full max-w-lg bg-background p-4 rounded-xl border">\n      <AccordionItem value="item-1">\n        <AccordionTrigger>Is it accessible?</AccordionTrigger>\n        <AccordionContent>\n          Yes. It adheres to the WAI-ARIA design pattern.\n        </AccordionContent>\n      </AccordionItem>\n      <AccordionItem value="item-2">\n        <AccordionTrigger>Is it styled?</AccordionTrigger>\n        <AccordionContent>\n          Yes. It comes with default styles that matches the other components.\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  )\n}`}
      >
        <Accordion type="single" defaultValue="item-1" className="w-full max-w-lg bg-background p-4 rounded-xl border border-border">
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It adheres to the WAI-ARIA design pattern and is fully keyboard navigable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is it animated?</AccordionTrigger>
            <AccordionContent>
              Yes. The content area expands and collapses smoothly using CSS transitions.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border-b-0">
            <AccordionTrigger>Can it be customized?</AccordionTrigger>
            <AccordionContent>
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
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Tooltip</h1>
      <p className="text-lg text-muted-foreground mb-8">
        A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.
      </p>
      
      <ComponentShowcase 
        code={`import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"\nimport { Button } from "@/components/ui/button"\n\nexport default function TooltipDemo() {\n  return (\n    <TooltipProvider>\n      <Tooltip>\n        <TooltipTrigger asChild>\n          <Button variant="outline">Hover</Button>\n        </TooltipTrigger>\n        <TooltipContent>\n          <p>Add to library</p>\n        </TooltipContent>\n      </Tooltip>\n    </TooltipProvider>\n  )\n}`}
      >
        <TooltipProvider>
          <div className="flex gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent side="top">
                Add to library
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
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
      <h1 className="font-display text-4xl font-bold mb-4 tracking-tight">Alert</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Displays a callout for user attention.
      </p>
      
      <ComponentShowcase 
        code={`import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"\nimport { Zap, AlertCircle } from "lucide-react"\n\nexport default function AlertDemo() {\n  return (\n    <div className="space-y-4 w-full max-w-xl">\n      <Alert variant="info">\n        <Zap className="h-4 w-4" />\n        <AlertTitle>Update Available</AlertTitle>\n        <AlertDescription>\n          A new version is available. Please update.\n        </AlertDescription>\n      </Alert>\n      \n      <Alert variant="destructive">\n        <AlertCircle className="h-4 w-4" />\n        <AlertTitle>Error</AlertTitle>\n        <AlertDescription>\n          Your session has expired. Please log in again.\n        </AlertDescription>\n      </Alert>\n    </div>\n  )\n}`}
      >
        <div className="w-full max-w-xl space-y-4">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Default Alert</AlertTitle>
            <AlertDescription>
              This is a standard informational message.
            </AlertDescription>
          </Alert>
          <Alert variant="info">
            <Zap className="h-4 w-4" />
            <AlertTitle>Ion Update Available</AlertTitle>
            <AlertDescription>
              A new version of Ion UI is available. Run <code className="font-mono text-xs bg-ion-500/10 px-1 py-0.5 rounded">npm update</code>.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error Detected</AlertTitle>
            <AlertDescription>
              Your session has expired. Please log in again to continue.
            </AlertDescription>
          </Alert>
        </div>
      </ComponentShowcase>
    </div>
  );
}

export default function ComponentsPage() {
  const [activeSection, setActiveSection] = useState("buttons");

  const renderContent = () => {
    switch (activeSection) {
      case "buttons": return <ButtonsContent />;
      case "badges": return <BadgesContent />;
      case "cards": return <CardsContent />;
      case "card-stack": return <CardStackContent />;
      case "dropdown": return <DropdownContentArea />;
      case "inputs": return <InputsContent />;
      case "avatars": return <AvatarsContent />;
      case "switches": return <SwitchesContent />;
      case "progress": return <ProgressContent />;
      case "tabs": return <TabsContentArea />;
      case "accordion": return <AccordionContentArea />;
      case "tooltip": return <TooltipContentArea />;
      case "alerts": return <AlertsContentArea />;
      default: return <ButtonsContent />;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        <div className="flex flex-col lg:flex-row gap-10">
          
          <aside className="hidden lg:block w-60 flex-shrink-0">
            <div className="sticky top-28">
              <div className="mb-8">
                <h4 className="font-medium text-sm mb-3 text-foreground px-2">Getting Started</h4>
                <div className="flex flex-col space-y-0.5 border-l border-border/50 ml-2">
                  <button className="text-sm text-muted-foreground hover:text-foreground text-left pl-4 py-1.5 border-l border-transparent hover:border-muted-foreground/50 transition-colors">Introduction</button>
                  <button className="text-sm text-muted-foreground hover:text-foreground text-left pl-4 py-1.5 border-l border-transparent hover:border-muted-foreground/50 transition-colors">Installation</button>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-3 text-foreground px-2">Components</h4>
                <div className="flex flex-col space-y-0.5 border-l border-border/50 ml-2">
                  {componentSections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={cn(
                        "text-sm text-left pl-4 py-1.5 border-l transition-colors",
                        activeSection === section.id
                          ? "text-foreground border-foreground font-medium"
                          : "text-muted-foreground border-transparent hover:border-muted-foreground/50 hover:text-foreground"
                      )}
                    >
                      {section.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <main className="flex-1 min-w-0 max-w-4xl">
            <div className="mb-8 text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Link href="/docs" className="hover:text-foreground transition-colors">Docs</Link> 
              <ChevronRight className="w-3.5 h-3.5" /> 
              <Link href="/components" className="hover:text-foreground transition-colors">Components</Link> 
              <ChevronRight className="w-3.5 h-3.5" /> 
              <span className="text-foreground capitalize">{activeSection.replace('-', ' ')}</span>
            </div>
            
            {renderContent()}
          </main>

          <aside className="hidden xl:block w-48 flex-shrink-0">
            <div className="sticky top-28 space-y-10">
              <div>
                <h4 className="font-semibold text-sm mb-4 text-foreground">Contents</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-muted-foreground/50"></div> Overview
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-muted-foreground/50"></div> Examples
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-muted-foreground/50"></div> API Reference
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-4 text-foreground">Community</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>
                    <a href="https://github.com/amirvishwas/ion-ui" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors flex items-center gap-2">
                      <Github className="w-4 h-4" /> Open Issue
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/amirvishwas/ion-ui" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors flex items-center gap-2">
                      <Code2 className="w-4 h-4" /> Edit this page
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
          
        </div>
      </div>
    </div>
  );
}