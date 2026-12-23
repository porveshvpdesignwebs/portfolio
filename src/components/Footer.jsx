import { ArrowUp } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Interests', href: '#interests' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Goal', href: '#goal' },
  { label: 'Discord', href: '#discord' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-[var(--glass-border)] bg-[var(--nav-bg)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="editorial-serif text-2xl text-[var(--text-primary)]">
            Porvesh<span className="text-bordo dark:text-cream">.</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Gamer • Tech Enthusiast • Creator
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[var(--text-muted)]">© {year} Porvesh</span>
          <a
            href="#top"
            aria-label="Back to top"
            className="glass-panel flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-primary)] transition-transform hover:-translate-y-0.5 hover:border-cream/50"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
