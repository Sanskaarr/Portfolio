// Numbered section marker: it tells you where you are and doubles as the
// partition between sections.
export default function SectionLabel({
  index,
  children,
  tone = "default",
}: {
  index: string;
  children: string;
  tone?: "default" | "inverse";
}) {
  return (
    <p
      className={`mb-6 flex items-baseline gap-3 text-sm tabular-nums ${
        tone === "inverse"
          ? "text-[var(--color-paper)]/55"
          : "text-[var(--color-ink-faint)]"
      }`}
    >
      <span>({index})</span>
      <span>{children}</span>
    </p>
  );
}
