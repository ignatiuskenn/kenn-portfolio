// Compact single-row editorial footer with quick section jump links
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

const FOOTER_LINKS = [
  { href: '#projects', label: 'Archive' },
  { href: '#stack', label: 'Specs' },
  { href: '#background', label: 'Profile' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-subtle)] py-8">
      <div className="section-container flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <p className="m-0 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          © {new Date().getFullYear()} {PROFILE.fullName} · ARCHIVE EDITION
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)] no-underline hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
          <a href="#home" className="btn-outline min-h-10 px-3.5 py-1.5">
            <ArrowUp size={14} aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
