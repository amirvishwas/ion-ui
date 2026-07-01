"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, ArrowRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";

const SHOWCASE_PROJECTS = [
  {
    id: 1,
    name: "Nexus Analytics",
    description: "A highly interactive dashboard for real-time web analytics and user tracking. Built entirely with Ion UI's data visualization primitives.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    developer: "Acme Corp",
    link: "https://example.com",
    tags: ["Dashboard", "SaaS", "Analytics"],
    featured: true 
  },
  {
    id: 2,
    name: "Aura Portfolio",
    description: "A creative developer portfolio featuring heavy use of Ion UI's physics components.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    developer: "Jane Doe",
    link: "https://example.com",
    tags: ["Portfolio", "Creative"]
  },
  {
    id: 3,
    name: "DevOS Web",
    description: "A browser-based development environment utilizing the Floating Dock and Terminal.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
    developer: "Tech Start",
    link: "https://example.com",
    tags: ["Tools"]
  },
  {
    id: 4,
    name: "FinTech Pro",
    description: "A modern banking application with sleek data visualization and dark mode first design.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    developer: "Finance Hub",
    link: "https://example.com",
    tags: ["Finance", "App"],
    featured: true
  },
  {
    id: 5,
    name: "Starlight Agency",
    description: "A web design agency landing page using SpaceBackground and Premium Glow elements.",
    image: "https://images.unsplash.com/photo-1481481115468-232fb53ff33b?q=80&w=800&auto=format&fit=crop",
    developer: "Starlight",
    link: "https://example.com",
    tags: ["Agency"]
  },
  {
    id: 6,
    name: "Code Snippet Manager",
    description: "A desktop-class web app for saving and sharing code snippets with the community.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    developer: "DevTools Inc",
    link: "https://example.com",
    tags: ["Utility"]
  }
];

function BentoCard({ project, index }: { project: typeof SHOWCASE_PROJECTS[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 40 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 40 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      className={cn(
        "group relative rounded-[2rem] overflow-hidden bg-white/[0.01] border border-white/[0.05] perspective-1000",
        project.featured ? "md:col-span-2 md:aspect-[21/9]" : "md:col-span-1 md:aspect-[4/5]",
        "aspect-[4/5]"
      )}
    >
      {/* Background Image with Monochrome to Color Reveal */}
      <div 
        className="absolute inset-0 w-full h-full transform-gpu transition-all duration-700 ease-out group-hover:scale-105"
        style={{ transform: "translateZ(-20px)" }}
      >
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10 transition-opacity duration-500 group-hover:opacity-0" />
        <img 
          src={project.image} 
          alt={project.name}
          className="object-cover w-full h-full grayscale-[0.8] opacity-60 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-20" />
      </div>

      {/* Content overlay */}
      <div 
        className="absolute inset-0 z-30 p-8 md:p-10 flex flex-col justify-end"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className="flex flex-col gap-2 transform transition-transform duration-500 group-hover:-translate-y-4">
          <div className="flex items-center gap-3 mb-2">
            {project.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-white/50 bg-white/10 px-2 py-1 rounded-sm backdrop-blur-md">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
            {project.name}
          </h3>
          <p className="text-white/60 text-sm md:text-base max-w-lg line-clamp-2 mt-1">
            {project.description}
          </p>
        </div>

        {/* Floating Action Button - Appears on hover */}
        <div className="absolute bottom-8 right-8 md:bottom-10 md:right-10 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <a 
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-black hover:scale-110 transition-transform duration-300"
          >
            <ArrowRight className="w-5 h-5 -rotate-45" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShowcasePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const headerY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#030303] selection:bg-white/20 pb-32">
      {/* Dynamic Header */}
      <motion.div 
        style={{ y: headerY, opacity: headerOpacity }}
        className="pt-40 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center"
      >

        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 tracking-tighter mb-6"
        >
          Built with Ion
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-white/40 max-w-2xl font-light"
        >
          Explore the stunning, physics-driven web experiences being created by developers around the world.
        </motion.p>
      </motion.div>

      {/* Bento Grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {SHOWCASE_PROJECTS.map((project, i) => (
            <BentoCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>

      {/* CTA Footer */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto px-6 mt-40 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-6">
          Feature Your Project
        </h2>
        <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
          Have you built something incredible using Ion UI? We are actively curating the gallery and would love to see your work.
        </p>
        <a 
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform duration-300"
        >
          <Github className="w-5 h-5" />
          Submit on GitHub
        </a>
      </motion.div>
    </div>
  );
}
