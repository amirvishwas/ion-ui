"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Star, Linkedin, Twitter } from "lucide-react";

interface Testimonial {
  name: string;
  handle: string;
  image: string;
  text: string;
  platform: "linkedin" | "twitter";
}

const testimonials: Testimonial[] = [
  {
    name: "Alex Rivera",
    handle: "@arivera_dev",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    text: "Building solo means zero time to maintain a design system. Ion's copy-paste components just work. Clean TypeScript, solid animations, and our dashboard went from looking like a side project to production ready.",
    platform: "linkedin",
  },
  {
    name: "Sarah Chen",
    handle: "@sarah_codes",
    image: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
    text: "I really liked how clean and modern the UI feels. The components look well-designed and make the overall product feel more polished. It's great for building something that looks professional without overcomplicating things.",
    platform: "twitter",
  },
  {
    name: "Marcus Johnson",
    handle: "@marcusj_tech",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    text: "Tried Ion and it's actually pretty good. The components look clean and the animations feel smooth. Also liked the documentation, it's easy to follow and helps while integrating.",
    platform: "linkedin",
  },
  {
    name: "Elena Rodriguez",
    handle: "@elena_builds",
    image: "https://i.pravatar.cc/150?u=a04258114e29026702d",
    text: "As someone who focuses more on backend, Ion helps a lot with UI. I can quickly add components and not worry much about design.",
    platform: "linkedin",
  },
  {
    name: "David Kim",
    handle: "@dkim_dev",
    image: "https://i.pravatar.cc/150?u=a048581f4e29026701d",
    text: "I'm not into frontend much, but Ion made it easier to add a clean UI. It's useful when you just want things to work without spending too much time on design.",
    platform: "twitter",
  },
  {
    name: "Priya Patel",
    handle: "@priya_design",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026024e",
    text: "Lovely designs, easy to use and easy to understand. The GSAP animations are buttery smooth and truly give a 400fps feel.",
    platform: "linkedin",
  },
  {
    name: "James Wilson",
    handle: "@jwilson_code",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026024f",
    text: "The components I saw are really good and quite unique. Excited to use them in my projects. Also, the UI of Ion is clean and responsive.",
    platform: "twitter",
  },
  {
    name: "Sophie Taylor",
    handle: "@sophie_t",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026024g",
    text: "Ion has a really solid component library. The animations feel smooth and well thought out, and I can definitely see myself using some of these motion components in future projects. Great work.",
    platform: "linkedin",
  },
  {
    name: "Michael Chang",
    handle: "@mchang_dev",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026024h",
    text: "As a founder, tools that help teams move faster are always valuable. Ion makes it easier to build clean interfaces without spending too much time on UI from scratch. It's a helpful resource for startups trying to ship products quickly.",
    platform: "twitter",
  },
  {
    name: "Isabella Martinez",
    handle: "@isa_designs",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026025a",
    text: "The dark mode implementation is flawless. Every component perfectly respects the global CSS variables. It saved our team weeks of UI iteration.",
    platform: "linkedin",
  },
  {
    name: "William Wright",
    handle: "@will_builds",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026025b",
    text: "Finally, a library that gives me full control! No weird abstract layers or un-overrideable styles. Just straight up clean React code.",
    platform: "twitter",
  },
  {
    name: "Emily Davis",
    handle: "@em_davis_dev",
    image: "https://i.pravatar.cc/150?u=a042581f4e29026025c",
    text: "GSAP integration out of the box is a game changer. The micro-interactions feel like they were crafted by a high-end agency.",
    platform: "linkedin",
  }
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="relative rounded-2xl border border-white/5 bg-[#09090b] p-6 transition-all hover:bg-[#0c0c0e] hover:border-white/10 shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h4 className="text-sm font-semibold text-zinc-100">{testimonial.name}</h4>
            <p className="text-xs text-zinc-500">{testimonial.handle}</p>
          </div>
        </div>
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/5">
          {testimonial.platform === "linkedin" ? (
            <Linkedin className="w-3.5 h-3.5 text-zinc-400" />
          ) : (
            <Twitter className="w-3.5 h-3.5 text-zinc-400" />
          )}
        </div>
      </div>

      {/* Body */}
      <p className="text-sm text-zinc-400 leading-relaxed mb-6">
        &quot;{testimonial.text}&quot;
      </p>

      {/* Footer (Stars) */}
      <div className="flex gap-1">
        {[...Array(5)].map((_, j) => (
          <Star
            key={j}
            className="w-3.5 h-3.5 text-purple-600 fill-purple-600"
          />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsGrid({
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  // Split testimonials into 3 columns
  const col1 = testimonials.filter((_, i) => i % 3 === 0);
  const col2 = testimonials.filter((_, i) => i % 3 === 1);
  const col3 = testimonials.filter((_, i) => i % 3 === 2);

  return (
    <div 
      className={cn("flex flex-row items-start justify-center gap-6 max-w-6xl mx-auto h-[600px] overflow-hidden relative", className)}
      style={{
        maskImage: "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
      }}
    >
      {/* Column 1 - Moving Up */}
      <div className="flex-1 flex flex-col gap-6 animate-marquee-vertical hover:[animation-play-state:paused]">
        {[...col1, ...col1].map((testimonial, i) => (
          <TestimonialCard key={i} testimonial={testimonial} />
        ))}
      </div>

      {/* Column 2 - Moving Down */}
      <div className="flex-1 hidden md:flex flex-col gap-6 animate-marquee-vertical-reverse hover:[animation-play-state:paused]">
        {[...col2, ...col2].map((testimonial, i) => (
          <TestimonialCard key={i} testimonial={testimonial} />
        ))}
      </div>

      {/* Column 3 - Moving Up */}
      <div className="flex-1 hidden lg:flex flex-col gap-6 animate-marquee-vertical hover:[animation-play-state:paused]">
        {[...col3, ...col3].map((testimonial, i) => (
          <TestimonialCard key={i} testimonial={testimonial} />
        ))}
      </div>
    </div>
  );
}
