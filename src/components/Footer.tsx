export default function Footer() {
  return (
    <footer className="bg-[var(--color-paper)] px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between border-t border-[var(--color-ink)]/15 pt-6 text-sm text-[var(--color-ink)]/55">
        <p>© {new Date().getFullYear()} Sanskar Jain</p>
        <a
          href="#top"
          className="-m-3 inline-block p-3 transition-colors hover:text-[var(--color-ink)]"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
