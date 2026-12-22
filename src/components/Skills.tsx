import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const GROUPS = [
  {
    title: "Product",
    items: ["Requirements", "Architecture planning", "Testing real user flows", "Deployment"],
  },
  {
    title: "AI",
    items: ["AI-assisted development", "LLM API integration", "Prompt-driven feature design"],
  },
  {
    title: "Web stack",
    items: ["Next.js", "React", "FastAPI", "Node.js", "Shopify"],
  },
  {
    title: "Data and tools",
    items: ["Supabase/PostgreSQL", "MongoDB", "REST APIs", "Git", "Vercel", "Render"],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionLabel index="03">Toolkit</SectionLabel>
          <h2 className="font-display text-2xl text-[var(--color-ink)] md:text-4xl">
            What I build with
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-[var(--color-ink)]">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-[var(--color-ink-soft)]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
