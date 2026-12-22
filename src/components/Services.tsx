import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const SERVICES = [
  {
    title: "Internal business tools",
    text: "Inventory, purchase orders, returns and reporting that replace spreadsheets and guesswork.",
    proof: "Prekies WMS & PO system",
  },
  {
    title: "Websites and online stores",
    text: "Company sites, Shopify storefronts and NGO platforms, from page structure to launch.",
    proof: "prekies.com, littlefeetngo.com",
  },
  {
    title: "AI features",
    text: "LLM APIs put to work inside a product: recommendations, planning and assistants.",
    proof: "Tripwise travel assistant",
  },
  {
    title: "Prototypes",
    text: "A working first version of an idea, so you can try it before you spend on it.",
    proof: "Smart health band under ₹3,000",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-[var(--color-line)] bg-[var(--color-paper-dim)]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-28">
        <Reveal>
          <SectionLabel index="01">What I can do for you</SectionLabel>
          <h2 className="max-w-2xl font-display text-2xl leading-snug md:text-4xl">
            Bring me the problem, not the spec.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-xl bg-[var(--color-paper)] p-6 md:p-8">
                <h3 className="font-display text-lg md:text-xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{s.text}</p>
                <p className="mt-auto pt-6 text-sm text-[var(--color-ink-faint)]">
                  Built before: {s.proof}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
