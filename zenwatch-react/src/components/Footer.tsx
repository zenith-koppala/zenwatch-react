export default function Footer() {
  return (
    <footer className="mt-10 border-t border-ink3 px-6 py-10 text-[0.82rem] text-muted md:px-10">
      <span className="mb-2.5 block font-display text-[1.1rem] italic text-paper">Zen · Watch</span>
      <p className="max-w-[560px] leading-relaxed">
        A portfolio demo streaming app — every title, cast credit and synopsis here is fictional, and posters are
        generated, not scraped. Playback uses openly-licensed sample films (Big Buck Bunny, Elephants Dream). Built
        with React, TypeScript, Tailwind, Zustand and Framer Motion to show off front-end architecture, not to
        replace your actual watchlist.
      </p>
    </footer>
  );
}
