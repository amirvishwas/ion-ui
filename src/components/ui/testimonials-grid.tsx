"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Linkedin, Quote, Twitter } from "lucide-react";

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

function ReviewerPortrait({ reviewer }: { reviewer: Testimonial }) {
  return (
    <span className="relative grid size-full place-items-center overflow-hidden rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
      {reviewer.name.split(" ").map((part) => part[0]).join("")}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={reviewer.image}
        alt=""
        width={64}
        height={64}
        className="absolute inset-0 size-full object-cover"
        onError={(event) => {
          event.currentTarget.hidden = true;
        }}
      />
    </span>
  );
}

const arrowStyle =
  "grid size-11 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-[var(--review-color)] hover:bg-[var(--review-tint)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

interface TestimonialsGridProps extends React.HTMLAttributes<HTMLDivElement> {
  accentColor?: string;
}

export function TestimonialsGrid({
  accentColor = "#8b5cf6",
  className,
  style,
  ...props
}: TestimonialsGridProps) {
  const [active, setActive] = React.useState(0);
  const reviewer = testimonials[active];
  const Platform = reviewer.platform === "linkedin" ? Linkedin : Twitter;
  const count = testimonials.length;

  function move(direction: number) {
    setActive((index) => (index + direction + count) % count);
  }

  return (
    <div
      role="region"
      aria-label="Testimonials"
      aria-roledescription="carousel"
      className={cn(
        "relative isolate mx-auto w-full max-w-4xl text-center text-foreground [container-type:inline-size]",
        className
      )}
      style={{
        ...style,
        "--review-color": accentColor,
        "--review-tint": "color-mix(in srgb, var(--review-color) 15%, transparent)",
      } as React.CSSProperties}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,var(--review-tint),transparent_65%)]"
      />
      <div className="mx-auto flex max-w-xs items-center gap-5 pt-8 text-[color:var(--review-color)]" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-current opacity-40" />
        <Quote className="size-10 rotate-180 fill-current" strokeWidth={0} />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-current opacity-40" />
      </div>

      <figure aria-live="polite" aria-atomic="true" className="mt-6">
        {/* Stack the quotes in one grid cell so navigation never shifts the controls. */}
        <div className="mx-auto grid max-w-[44rem] items-center px-[4cqw]">
          {testimonials.map((item, index) => (
            <blockquote
              key={item.handle}
              aria-hidden={index !== active}
              className={cn(
                "col-start-1 row-start-1 text-balance font-display text-[clamp(1.125rem,3.5cqw,1.75rem)] font-medium leading-[1.45] tracking-[-0.025em]",
                index === active ? "motion-safe:animate-fade-in" : "invisible"
              )}
            >
              {item.text}
            </blockquote>
          ))}
        </div>
        <figcaption className="mt-7">
          <p className="font-semibold tracking-tight">{reviewer.name}</p>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-foreground/65">
            <Platform aria-hidden="true" className="size-3.5" />
            {reviewer.handle}
          </p>
        </figcaption>
      </figure>

      <div
        role="group"
        aria-label="Choose a reviewer"
        className="mx-auto mt-8 grid w-fit grid-cols-6 gap-1 px-1 [@container(min-width:600px)]:grid-cols-12"
      >
        {testimonials.map((item, index) => (
          <button
            key={item.handle}
            type="button"
            aria-label={`Read review by ${item.name}`}
            aria-pressed={active === index}
            title={item.name}
            onClick={() => setActive(index)}
            className={cn(
              "size-[clamp(1.875rem,14cqw,2.75rem)] rounded-full p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition-all",
              active === index
                ? "ring-2 ring-[color:var(--review-color)]"
                : "opacity-60 grayscale hover:opacity-100 hover:grayscale-0 focus-visible:opacity-100"
            )}
          >
            <ReviewerPortrait reviewer={item} />
          </button>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-5 pb-8">
        <button type="button" aria-label="Previous review" onClick={() => move(-1)} className={arrowStyle}>
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <span className="flex items-center gap-3 font-mono text-xs tabular-nums" aria-hidden="true">
          {String(active + 1).padStart(2, "0")}
          <span className="h-px w-12 bg-border">
            <span
              className="block h-full origin-left bg-[var(--review-color)] motion-safe:transition-transform"
              style={{ transform: `scaleX(${(active + 1) / count})` }}
            />
          </span>
          <span className="text-foreground/60">{count}</span>
        </span>
        <button type="button" aria-label="Next review" onClick={() => move(1)} className={arrowStyle}>
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
