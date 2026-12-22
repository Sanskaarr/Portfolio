"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import CaseStudyOverlay from "./CaseStudyOverlay";
import { PROJECTS, type Project } from "@/data/projects";

/** Each project takes over the screen and the next one slides up across it. */
function Scene({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  return (
    <article
      className="sticky mb-[8vh] flex h-[82svh] min-h-[32rem] flex-col overflow-hidden rounded-3xl border border-white/60! p-5 shadow-[0_-18px_50px_-24px_rgba(20,26,60,0.5)] last:mb-0 md:p-10"
      style={{
        top: `calc(4.5rem + ${index * 0.6}rem)`,
        background: "var(--color-paper-dim)",
      }}
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <p className="inline-block rounded-full bg-[var(--color-accent)] px-3 py-1 font-mono text-xs">
            {project.number} · {project.year}
          </p>
          <h3 className="mt-2 font-display text-2xl leading-[1.1] md:text-4xl">{project.name}</h3>
        </div>
        <div className="max-w-md">
          <p className="line-clamp-3 text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base">
            {project.description}
          </p>
          <button
            onClick={() => onOpen(project)}
            className="press mt-3 cursor-pointer rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-semibold text-[var(--color-paper-dim)] hover:bg-[var(--color-ink-faint)]"
          >
            Open case study
          </button>
        </div>
      </div>

      <motion.div
        layoutId={`shot-${project.number}`}
        onClick={() => onOpen(project)}
        className="group relative mt-6 min-h-0 flex-1 cursor-pointer overflow-hidden"
        style={{ background: project.tone, borderRadius: 16 }}
      >
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          fill
          sizes="(min-width: 1152px) 1070px, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </motion.div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 pb-24 md:px-10 md:pb-32">
      <h2 className="mb-10 font-display text-3xl leading-[1.15] md:text-6xl">
        Shipped, <em className="hl">not mocked up.</em>
      </h2>
      {PROJECTS.map((p, i) => (
        <Scene key={p.name} project={p} index={i} onOpen={setActive} />
      ))}
      <CaseStudyOverlay project={active} onClose={() => setActive(null)} />
    </section>
  );
}
