"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import taskflow from "../../../public/showcase/taskflow.webp";

type ShowcaseProject = {
  id: number;
  name: string;
  description: string;
  image: StaticImageData;
  alt: string;
  developer: string;
  link: string;
  repository?: string;
  featured?: boolean;
};

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 2,
    name: "TaskFlow",
    description: "A personal task manager built with React and Vite. Ion UI tabs filter tasks, badges show priorities, and a progress bar tracks completion.",
    image: taskflow,
    alt: "TaskFlow in dark mode with two of five tasks completed and color-coded priority badges",
    developer: "Built by @czcassano",
    link: "https://taskflow-n.netlify.app/",
    repository: "https://github.com/czcassano/TaskFlow",
    featured: true,
  },
];

function ProjectCard({ project, index }: { project: ShowcaseProject; index: number }) {
  return (
    <motion.article
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "overflow-hidden rounded-3xl border bg-card text-card-foreground",
        project.featured && "md:col-span-2"
      )}
    >
      <Image
        src={project.image}
        alt={project.alt}
        priority={index === 0}
        sizes={project.featured
          ? "(min-width: 1072px) 1024px, calc(100vw - 48px)"
          : "(min-width: 1072px) 496px, (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)"}
        quality={90}
        className="h-auto w-full border-b"
      />
      <div className="flex flex-wrap items-center justify-between gap-6 p-5 sm:p-8">
        <div className="min-w-0 flex-auto basis-96">
          <h2 className="text-2xl font-bold tracking-tight">{project.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{project.developer}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/80 sm:text-base">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-3 text-background transition-opacity hover:opacity-80"
          >
            Live demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          {project.repository && (
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-3 transition-colors hover:bg-muted"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ShowcasePage() {
  const hasProjects = SHOWCASE_PROJECTS.length > 0;

  return (
    <div
      className={cn(
        "min-h-[100svh] bg-background px-6 pt-28 pb-20 text-center selection:bg-primary/20",
        hasProjects ? "md:pt-32" : "flex flex-col items-center justify-center"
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
          <div className="mx-auto mt-10 grid max-w-5xl gap-8 text-left md:mt-14 md:grid-cols-2">
            {SHOWCASE_PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <h2 className="mt-20 mb-6 font-display text-4xl font-bold tracking-tight md:mt-24 md:text-5xl">
            Feature Your Project
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Share a live link and screenshot in a public GitHub issue. We review each submission before featuring it here.
          </p>
        </>
      )}

      <motion.div
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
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
