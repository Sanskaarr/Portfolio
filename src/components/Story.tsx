"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";

const ACTS = [
  { name: "Problem", title: "It starts as a sentence.", text: "No spec, no design. Just something in the business that keeps going wrong." },
  { name: "Plan", title: "I draw the system.", text: "Screens, data, APIs and the rules that must never break, decided before anything is built." },
  { name: "Build", title: "AI builds. I direct.", text: "Small pieces, one at a time, each read back against the plan." },
  { name: "Test", title: "Then I try to break it.", text: "The wrong clicks matter as much as the right ones." },
  { name: "Ship", title: "Now it has a job.", text: "Warehouse staff use it, and stock changes are kept in audit logs." },
];

const QUERY = "(prefers-reduced-motion: reduce)";
function useStill() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(QUERY);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

const pop = (on: boolean, i: number) => ({
  initial: false,
  animate: on ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 },
  transition: { type: "spring" as const, bounce: 0.2, duration: 0.7, delay: on ? 0.1 + i * 0.09 : 0 },
});

function Problem({ on }: { on: boolean }) {
  return (
    <div className="flex h-full items-center justify-center text-center">
      <p className="max-w-3xl font-display text-[clamp(1.6rem,4.4vw,3.5rem)] leading-[1.2]">
        {"“We keep losing track of our stock.”".split(" ").map((word, i) => (
          <motion.span key={i} {...pop(on, i)} className="mr-[0.22em] inline-block">
            {word}
          </motion.span>
        ))}
      </p>
    </div>
  );
}

function Node({ on, i, title, sub }: { on: boolean; i: number; title: string; sub: string }) {
  return (
    <motion.div {...pop(on, i)} className="rounded-xl border border-[var(--color-line)] bg-[var(--color-paper-dim)] px-3 py-4 text-center md:px-6">
      <p className="text-sm font-semibold md:text-base">{title}</p>
      <p className="mt-1 font-mono text-[11px] text-[var(--color-ink-faint)]">{sub}</p>
    </motion.div>
  );
}

function Wire({ on, i }: { on: boolean; i: number }) {
  return (
    <motion.span
      aria-hidden
      className="mx-auto block h-7 w-0.5 origin-top bg-[var(--color-ink)] md:h-10"
      initial={false}
      animate={{ scaleY: on ? 1 : 0 }}
      transition={{ duration: 0.4, delay: on ? i * 0.15 : 0 }}
    />
  );
}

function Plan({ on }: { on: boolean }) {
  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col justify-center">
      <div className="mx-auto w-2/3"><Node on={on} i={0} title="Staff screens" sub="React" /></div>
      <Wire on={on} i={1} />
      <div className="mx-auto w-2/3"><Node on={on} i={2} title="Rules and APIs" sub="FastAPI" /></div>
      <Wire on={on} i={3} />
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        <Node on={on} i={4} title="Stock data" sub="Supabase" />
        <Node on={on} i={5} title="Business system" sub="Odoo" />
        <Node on={on} i={6} title="Shipping" sub="Shipmozo CSV" />
      </div>
    </div>
  );
}

const MENU = ["Purchase inward", "Customer returns", "Dispatch", "Stock overview"];
const CARDS = ["Sellable", "Reserved", "Quarantine", "Products"];
const COLUMNS = ["Product", "SKU", "Sellable"];

/** A grey stand-in for text that hasn't been written yet. */
function Bar({ width }: { width: string }) {
  return <span className="block h-2 rounded-full bg-[var(--color-ink)]/15" style={{ width }} />;
}

function Build({ on }: { on: boolean }) {
  const block = "rounded-lg border border-[var(--color-ink)]/25! bg-[var(--color-paper-dim)]";
  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col justify-center">
      <div className="grid aspect-[4/3] max-h-full w-full grid-cols-[28%_1fr] gap-2 text-[10px] md:aspect-[16/10] md:gap-3 md:text-sm">
        <motion.div {...pop(on, 0)} className="flex flex-col gap-2 rounded-lg bg-[var(--color-ink)] p-2 text-[var(--color-paper-dim)] md:p-4">
          <p className="font-semibold">Warehouse</p>
          {MENU.map((item) => (
            <p key={item} className={`rounded-md px-1.5 py-1 leading-tight md:px-2 ${item === "Stock overview" ? "bg-[var(--color-accent)] font-semibold text-[var(--color-ink)]" : "opacity-80"}`}>
              {item}
            </p>
          ))}
        </motion.div>
        <div className="flex min-h-0 flex-col gap-2 md:gap-3">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
            {CARDS.map((card, i) => (
              <motion.div key={card} {...pop(on, i + 1)} className={`${block} space-y-2 p-1.5 md:p-3`}>
                <p className="truncate font-semibold">{card}</p>
                <Bar width="60%" />
              </motion.div>
            ))}
          </div>
          <motion.div {...pop(on, 5)} className={`${block} px-3 py-2 text-[var(--color-ink-faint)]`}>
            Search barcode, SKU or name
          </motion.div>
          <motion.div {...pop(on, 6)} className={`${block} grid grid-cols-[2fr_1fr_1fr] gap-3 px-3 py-2 font-semibold`}>
            {COLUMNS.map((column) => <p key={column}>{column}</p>)}
          </motion.div>
          {["80%", "65%", "90%", "70%"].map((width, i) => (
            <motion.div key={width} {...pop(on, i + 7)} className={`${block} grid min-h-0 flex-1 grid-cols-[2fr_1fr_1fr] items-center gap-3 px-3`}>
              <Bar width={width} />
              <Bar width="70%" />
              <Bar width="40%" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

const CHECKS = [
  ["Reserve more than you have", "Refused"],
  ["Dispatch before scanning", "Locked"],
  ["Click the order twice", "Counted once"],
  ["Return a damaged item", "Quarantined"],
];

function Test({ on }: { on: boolean }) {
  return (
    <ul className="mx-auto flex h-full max-w-2xl flex-col justify-center gap-3">
      {CHECKS.map(([attempt, result], i) => (
        <motion.li key={attempt} {...pop(on, i * 2)} className="flex items-center justify-between gap-4 rounded-xl border border-[var(--color-line)] bg-[var(--color-paper-dim)] px-4 py-4 md:px-6 md:py-5">
          <span className="md:text-lg">{attempt}</span>
          <motion.span {...pop(on, i * 2 + 2)} className="shrink-0 rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-bold md:text-sm">
            {result}
          </motion.span>
        </motion.li>
      ))}
    </ul>
  );
}

function Ship({ on }: { on: boolean }) {
  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        initial={false}
        animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.8 }}
        transition={{ type: "spring", bounce: 0.15, duration: 0.9 }}
        className="relative aspect-[2940/1846] max-h-full w-full max-w-3xl overflow-hidden rounded-xl shadow-[0_30px_80px_-20px_rgba(20,26,60,0.45)]"
      >
        <Image src="/projects/prekies-pos.png" alt="The finished warehouse customer returns screen" fill sizes="(min-width: 768px) 768px, 100vw" loading="eager" className="object-cover object-top" />
      </motion.div>
    </div>
  );
}

const SCENES = [Problem, Plan, Build, Test, Ship];

function Caption({ i }: { i: number }) {
  return (
    <>
      <p className="font-mono text-xs font-bold">
        {i + 1} / {ACTS.length} · {ACTS[i].name}
      </p>
      <h3 className="mt-2 font-display text-xl leading-tight md:text-4xl">{ACTS[i].title}</h3>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base">{ACTS[i].text}</p>
    </>
  );
}

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(0);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setAct(Math.min(ACTS.length - 1, Math.floor(p * ACTS.length))),
  );

  return (
    <section id="story" aria-label="How one product got built">
      {still ? (
        <div className="mx-auto max-w-4xl space-y-24 px-6 py-24">
          {SCENES.map((Scene, i) => (
            <div key={ACTS[i].name} className="text-center">
              <Caption i={i} />
              <div className="mt-8 h-96"><Scene on /></div>
            </div>
          ))}
        </div>
      ) : (
        <div ref={ref} style={{ height: `${ACTS.length * 90}vh` }}>
          <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-6 pb-6 pt-24 md:px-10">
            <div className="relative h-44 shrink-0 text-center md:h-40">
              {ACTS.map((a, i) => (
                <motion.div key={a.name} aria-hidden={i !== act} className="absolute inset-0" initial={false} animate={{ opacity: i === act ? 1 : 0, y: i === act ? 0 : 16 }}>
                  <Caption i={i} />
                </motion.div>
              ))}
            </div>
            <div className="relative mx-auto min-h-0 w-full max-w-4xl flex-1">
              {SCENES.map((Scene, i) => (
                <motion.div key={ACTS[i].name} aria-hidden={i !== act} className="absolute inset-0" initial={false} animate={{ opacity: i === act ? 1 : 0 }}>
                  <Scene on={i === act} />
                </motion.div>
              ))}
            </div>
            <div className="mx-auto mt-4 h-1.5 w-full max-w-4xl overflow-hidden rounded-full bg-[var(--color-paper-dim)]">
              <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-[var(--color-accent)]" />
            </div>
          </div>
        </div>
      )}

      <p className="mx-auto max-w-4xl px-6 py-24 text-center font-display text-2xl leading-[1.3] md:py-40 md:text-4xl">
        AI writes much of the code. <em className="hl">The product is my job:</em> what
        gets built, how it fits together and whether it really works.
      </p>
    </section>
  );
}
