"use client";

import { useState } from "react";

const EMAIL = "sanskarjain2001@outlook.com";
const LINK =
  "-my-2 inline-block py-2 text-sm font-semibold underline decoration-[var(--color-ink)]/25 decoration-2 underline-offset-[6px] hover:decoration-[var(--color-ink)]";
const IDEAS = ["We need an internal tool", "We need a website or store", "We want to add AI"];

export default function Contact() {
  const [problem, setProblem] = useState("");
  // Opens the visitor's own mail app with the message filled in; nothing is stored or sent by the site.
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent("A problem for you to solve")}&body=${encodeURIComponent(problem)}`;

  return (
    <section id="contact" className="bg-[var(--color-accent)] text-[var(--color-ink)]">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36">
        <h2 className="font-display text-3xl leading-[1.15] md:text-7xl">
          Your turn. <em>What&apos;s broken?</em>
        </h2>
        <p className="mt-6 max-w-md leading-relaxed">
          I&apos;m looking for AI Product Engineer roles and I take on project
          work. Tell me the problem in a sentence.
        </p>

        <label htmlFor="problem" className="sr-only">Describe your problem</label>
        <textarea
          id="problem"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          rows={2}
          placeholder="We keep losing track of…"
          className="mt-10 w-full resize-none border-b-2 border-[var(--color-ink)]! bg-transparent py-3 font-display text-lg placeholder:text-[var(--color-ink)]/55 md:text-3xl"
        />
        <div className="mt-5 flex flex-wrap gap-2">
          {IDEAS.map((idea) => (
            <button key={idea} onClick={() => setProblem(idea + " because ")} className="press cursor-pointer rounded-full border border-[var(--color-ink)]/40! px-4 py-2 text-sm hover:bg-[var(--color-paper-dim)]">
              {idea}
            </button>
          ))}
        </div>
        <a href={href} className="press mt-8 inline-block rounded-full bg-[var(--color-paper-dim)] px-8 py-4 font-semibold hover:bg-white">
          Email it to me
        </a>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={`mailto:${EMAIL}`} className={`${LINK} break-all`}>{EMAIL}</a>
          <a href="/sanskar-jain-resume.pdf" target="_blank" rel="noopener noreferrer" className={LINK}>Résumé</a>
          <a href="https://github.com/Sanskaarr" target="_blank" rel="noopener noreferrer" className={LINK}>GitHub</a>
          <a href="https://www.linkedin.com/in/jainsanskar" target="_blank" rel="noopener noreferrer" className={LINK}>LinkedIn</a>
          <a href="tel:+917231878863" className={LINK}>+91 72318 78863</a>
        </div>
      </div>
    </section>
  );
}
