"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";

type ShowcaseProject = {
  id: number;
  name: string;
  description: string;
  image: string;
  developer: string;
  link: string;
  tags: string[];
  featured?: boolean;
};

const SHOWCASE_PROJECTS: ShowcaseProject[] = [];

function ProjectCard({ project, index }: { project: ShowcaseProject, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(
        "group relative rounded-[2rem] overflow-hidden bg-black border border-white/10 hover:border-white/30 transition-colors duration-500",
        project.featured ? "md:col-span-2 lg:col-span-2 aspect-square md:aspect-[2/1]" : "col-span-1 aspect-square md:aspect-[4/5]"
      )}
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={project.image} 
          alt={project.name}
          className="object-cover w-full h-full transform transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-70 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="absolute top-6 right-6 z-30 opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
        <a 
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-2xl transition-colors duration-300"
        >
          Visit Site <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8">
        <div className="flex flex-wrap gap-2 mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          {project.tags.map(tag => (
            <span key={tag} className="text-[9px] uppercase tracking-widest font-bold text-white bg-white/20 backdrop-blur-sm border border-white/10 px-2 py-1 rounded-sm">
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight mb-2 group-hover:text-ion-300 transition-colors duration-300">
          {project.name}
        </h3>
        
        <div className="overflow-hidden">
          <p className="text-white/60 text-sm md:text-base leading-relaxed transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/[0.05] transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150">
          <span className="text-xs font-medium text-white/50 uppercase tracking-widest">
            Developed by <span className="text-white font-bold">{project.developer}</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShowcasePage() {
  const hasProjects = SHOWCASE_PROJECTS.length > 0;

  return (
    <div
      className={cn(
        "min-h-[100svh] bg-background px-6 pt-28 pb-20 text-center selection:bg-primary/20",
        hasProjects ? "md:pt-40" : "flex flex-col items-center justify-center"
      )}
    >
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
        className="mb-6 bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text font-display text-6xl font-bold tracking-tighter text-transparent md:text-8xl"
      >
        Built with Ion
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="mx-auto max-w-2xl text-balance text-xl font-light text-muted-foreground md:text-2xl"
      >
        {hasProjects
          ? "Explore projects built with Ion UI."
          : "Be the first to share what you built with Ion UI."}
      </motion.p>

      {hasProjects && (
        <>
          <div className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-6 text-left md:mt-20 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {SHOWCASE_PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <h2 className="mt-24 mb-6 font-display text-4xl font-bold tracking-tight md:mt-40 md:text-5xl">
            Feature Your Project
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Share a live link and screenshot in a public GitHub issue. We review each submission before featuring it here.
          </p>
        </>
      )}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10"
      >
        <a
          href="https://github.com/amirvishwas/ion-ui/issues/new?template=showcase.yml"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 font-semibold text-background transition-transform duration-300 hover:scale-105"
        >
          <Github className="h-5 w-5" aria-hidden="true" />
          Submit on GitHub
        </a>
      </motion.div>
    </div>
  );
}
