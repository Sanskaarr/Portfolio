"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { href: "#story", label: "How I work" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <div className="nav-material relative z-10 mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/60! shadow-[0_10px_30px_-16px_rgba(20,26,60,0.45)]">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 md:px-8">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]"
          >
            Sanskar Jain
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group -my-3 inline-block py-3 text-sm font-medium text-[var(--color-ink)]/70 transition-colors hover:text-[var(--color-ink)]"
                >
                  <span className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    (
                  </span>
                  {link.label}
                  <span className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    )
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="press -m-2 flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <motion.span
              className="h-[1.5px] w-6 bg-[var(--color-ink)]"
              animate={{ y: open ? 3.75 : 0, rotate: open ? 45 : 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
            />
            <motion.span
              className="h-[1.5px] w-6 bg-[var(--color-ink)]"
              animate={{ y: open ? -3.75 : 0, rotate: open ? -45 : 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
            />
          </button>
        </nav>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="menu"
              className="overflow-hidden md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            >
              <ul className="flex flex-col px-6 pb-5 pt-1">
                {LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 font-display text-2xl font-medium tracking-[-0.02em] text-[var(--color-ink)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </header>
  );
}
