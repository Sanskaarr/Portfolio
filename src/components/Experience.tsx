import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const ROLES = [
  {
    company: "Prekies Babycare",
    role: "Software Developer",
    period: "Feb 2026 – Present",
    description:
      "Built the in-house PO and warehouse platform (FastAPI, React, Supabase, Odoo) used by warehouse staff, with GRN-vs-invoice reconciliation, barcode scanning, B2B and B2C returns, stock tracking with audit logs and Shipmozo shipping integration. Rebuilt the Shopify storefront from scratch with custom Liquid sections, UTM attribution tracking and a GST-compliant invoice template.",
  },
  {
    company: "Littlefeetngo.com",
    role: "Website Developer",
    period: "NGO project",
    description:
      "Designed and built littlefeetngo.com for an NGO teaching children ages 3–10, from information architecture to deployment, featuring curriculum storytelling and automated donation receipts.",
  },
  {
    company: "Karwaanfilms.com",
    role: "Project Lead",
    period: "Jul 2023 – Jan 2024",
    description:
      "Led a talented team to develop karwaanfilms.com, a platform curating human-centric documentaries, photos, and videos using Next.js (Frontend) and MongoDB (Backend). Coordinated testing and validation, ensuring compliance with industry standards. Owned end-to-end delivery — architecture, testing/validation, and deployment — for a scalable, high-performance platform.",
  },
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications",
    school: "Amity University",
    period: "Completed 2026",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "Guru Gobind Singh Indraprastha University",
    period: "Completed",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-[var(--color-line)] bg-[var(--color-paper-dim)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionLabel index="02">Experience</SectionLabel>
          <h2 className="font-display text-2xl text-[var(--color-ink)] md:text-4xl">
            Experience
          </h2>
        </Reveal>

        <div className="mt-12 space-y-12">
          {ROLES.map((r, i) => (
            <Reveal key={r.company} delay={i * 0.04}>
              <div className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-10">
                <p className="text-sm tabular-nums text-[var(--color-ink-faint)] md:pt-1.5">
                  {r.period}
                </p>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                    {r.role}
                    <span className="font-normal text-[var(--color-ink-faint)]">
                      {" "}
                      · {r.company}
                    </span>
                  </h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-[var(--color-ink-soft)]">
                    {r.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-20 font-display text-lg md:text-xl text-[var(--color-ink)]">
            Education
          </h3>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-6 space-y-6">
            {EDUCATION.map((e) => (
              <div
                key={e.degree}
                className="grid gap-1 md:grid-cols-[200px_1fr] md:gap-10"
              >
                <p className="text-sm tabular-nums text-[var(--color-ink-faint)] md:pt-1">
                  {e.period}
                </p>
                <p className="text-[var(--color-ink)]">
                  {e.degree}
                  <span className="text-[var(--color-ink-faint)]">
                    {" "}
                    · {e.school}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
