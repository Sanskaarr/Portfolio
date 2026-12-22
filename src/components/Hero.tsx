"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const SHOTS = [
  ["/projects/prekies-wms.png", "Warehouse system"],
  ["/projects/littlefeetngo.jpg", "Little Feet NGO website"],
  ["/projects/tripwise.jpg", "Tripwise travel assistant"],
  ["/projects/prekies.jpg", "Prekies online store"],
  ["/projects/karwaan.jpg", "Karwaan Films website"],
];

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", bounce: 0, duration: 1.1, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-between overflow-hidden pt-24">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-10 md:px-10">
        <p className="flex items-center gap-2.5 text-sm text-[var(--color-ink-soft)]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-accent)] ring-2 ring-[var(--color-ink)]" />
          Sanskar Jain, AI Product Engineer. Open to work.
        </p>
        <h1 className="mt-6 font-display text-[clamp(1.9rem,8.2vw,6.5rem)] leading-[1.08]">
          <Line delay={0.05}>You bring</Line>
          <Line delay={0.15}>the problem.</Line>
          <Line delay={0.3}>
            <em className="hl">I ship it.</em>
          </Line>
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-[var(--color-ink-soft)]">
            I plan the product, direct AI to build it, connect the APIs, test
            it and put it live.
          </p>
          <div className="flex gap-3">
            <a href="#story" className="press rounded-full bg-[var(--color-paper-dim)] px-6 py-3.5 text-sm font-semibold hover:bg-[var(--color-accent)]">
              Watch one get built
            </a>
            <a href="#contact" className="press rounded-full border border-[var(--color-ink)]/30! px-6 py-3.5 text-sm font-semibold hover:bg-[var(--color-ink)]/10">
              Hire me
            </a>
          </div>
        </div>
      </div>

      {/* The list is doubled so the loop has no seam. */}
      <div className="relative pb-6">
        <div className="marquee flex w-max">
          {[...SHOTS, ...SHOTS].map(([src, alt], i) => (
            <div key={i} aria-hidden={i >= SHOTS.length} className="relative mr-4 h-28 w-44 overflow-hidden rounded-lg border border-[var(--color-line)] md:h-40 md:w-64">
              <Image src={src} alt={alt} fill sizes="256px" loading="eager" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
