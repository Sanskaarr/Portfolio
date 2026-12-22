"use client";

import {
  AnimatePresence,
  motion,
  useDragControls,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

// Where a release at `velocity` (px/s) would coast to — the exponential
// decay form scroll views use, not v²/2a.
function project(velocity: number, rate = 0.99) {
  return ((velocity / 1000) * rate) / (1 - rate);
}

const LINK =
  "-my-2 inline-block py-2 text-sm font-medium text-[var(--color-ink-soft)] underline decoration-[var(--color-line)] decoration-2 underline-offset-[6px] transition-colors hover:text-[var(--color-ink)] hover:decoration-[var(--color-accent)]";

export default function CaseStudyOverlay({
  project: p,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const isOpen = !!p;
  const controls = useDragControls();
  const scrollYRef = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const prevBodyStyleRef = useRef({
    position: "",
    top: "",
    left: "",
    right: "",
    width: "",
    overflow: "",
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Trap Tab inside the dialog — the page behind is scroll-locked but
      // still in the tab order, so without this, keyboard focus walks out
      // of the modal into invisible content.
      if (e.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === dialogRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    // Lock the body in place (not just overflow: hidden) so the page can't
    // shift or scroll behind the modal — overflow alone still lets iOS
    // Safari rubber-band the background and lets the scrollbar-width
    // change nudge the layout.
    scrollYRef.current = window.scrollY;
    const body = document.body;
    prevBodyStyleRef.current = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    body.style.position = "fixed";
    body.style.top = `-${scrollYRef.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  // Restore scroll only once the exit has finished: doing it the instant
  // the project goes null snaps the body back mid-animation.
  const handleExitComplete = () => {
    const body = document.body;
    const prev = prevBodyStyleRef.current;
    body.style.position = prev.position;
    body.style.top = prev.top;
    body.style.left = prev.left;
    body.style.right = prev.right;
    body.style.width = prev.width;
    body.style.overflow = prev.overflow;
    // `<html>` has Tailwind's `scroll-smooth`, so an unqualified scrollTo
    // would glide back from 0 and read like a page reload. Force instant.
    window.scrollTo({ top: scrollYRef.current, left: 0, behavior: "instant" });
    prevFocusRef.current?.focus();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {p && (
        <motion.div
          key="case-study"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-10"
        >
          {/* Dim to focus. Not gated on anything: a click closes it at any
              point of the transition. */}
          <motion.button
            aria-label="Close case study"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[var(--color-ink)]/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`${p.name} case study`}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl bg-[var(--color-paper-dim)] shadow-[0_32px_80px_-24px_rgba(23,20,15,0.55)] focus:outline-none"
            // Drag starts from the handle only, so the body can still scroll.
            drag="y"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              // Decide from where the release is headed, not where it is.
              if (info.offset.y + project(info.velocity.y) > 140) onClose();
            }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
          >
            <div
              onPointerDown={(e) => controls.start(e)}
              className="sticky top-0 z-10 flex cursor-grab touch-none items-center justify-between bg-[var(--color-paper-dim)]/85 px-6 py-3 backdrop-blur-md active:cursor-grabbing md:px-8"
            >
              <span className="text-sm text-[var(--color-ink-faint)]">
                {p.year}
              </span>
              <span
                aria-hidden
                className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-[var(--color-ink)]/15"
              />
              <button
                type="button"
                onClick={onClose}
                onPointerDown={(e) => e.stopPropagation()}
                className="press -m-3 cursor-pointer p-3 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
              >
                Close
              </button>
            </div>

            <motion.div
              layoutId={`shot-${p.number}`}
              className="relative aspect-[3/2] w-full overflow-hidden"
              style={{ background: p.tone, borderRadius: 0 }}
            >
              <Image
                src={p.image}
                alt={`${p.name} screenshot`}
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-cover object-top"
              />
            </motion.div>

            <div className="px-6 pb-10 pt-8 md:px-10 md:pb-12">
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--color-ink)] md:text-4xl">
                {p.name}
              </h3>
              <p className="mt-4 max-w-xl leading-relaxed text-[var(--color-ink-soft)]">
                {p.description}
              </p>
              <p className="mt-4 text-sm text-[var(--color-ink-faint)]">
                {p.tags.join(" · ")}
              </p>

              {(p.liveUrl || p.demoUrl || p.codeUrl) && (
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press inline-flex items-center rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium text-[var(--color-paper-dim)] transition-colors hover:bg-[var(--color-ink-faint)]"
                    >
                      Visit the live site
                    </a>
                  )}
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK}
                    >
                      Watch the demo
                    </a>
                  )}
                  {p.codeUrl && (
                    <a
                      href={p.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK}
                    >
                      Read the code
                    </a>
                  )}
                </div>
              )}

              <ul className="mt-10 space-y-3 border-t border-[var(--color-line)] pt-8">
                {p.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-3 text-[0.95rem] leading-relaxed text-[var(--color-ink)]"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]"
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
