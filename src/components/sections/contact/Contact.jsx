// Contact section pairing direct contact actions (copy email, phone, resume, socials) with ContactForm
import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../../data/portfolio';
import ContactForm from './ContactForm';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  // Copy email address to clipboard with a mailto fallback if clipboard access is blocked
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const rowClasses =
    'flex min-h-[52px] items-center justify-between gap-3 rounded-xs border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] no-underline transition-colors hover:border-[var(--ink)] hover:bg-[var(--surface-raised)]';

  return (
    <section id="contact" className="section-shell">
      <div className="section-container">
        <div className="reveal-block section-kicker">
          <span className="font-mono text-xs font-medium tracking-widest whitespace-nowrap text-[var(--ink-muted)]">
            + 05 // DIRECT INQUIRY
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
          {/* Left column: direct channels and social links */}
          <div className="reveal-block min-w-0">
            <h2 className="section-title">
              <span className="font-[var(--font-display)] font-extrabold uppercase">Start a</span>{' '}
              <span className="font-serif text-[1.16em] font-normal italic tracking-[-0.01em]">
                conversation
              </span>
            </h2>
            <p className="section-lead">
              Open to Web or Software Development Internship (OJT) roles in Cebu and remote teams.
              Use the contact form or reach out through any direct channel below.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied to clipboard' : `Copy email ${PROFILE.email}`}
                className={`${rowClasses} text-left`}
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Mail size={16} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                  <span className="font-mono text-xs break-all">{PROFILE.email}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--ink)]">
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </span>
              </button>

              <a href={PROFILE.phoneHref} className={rowClasses}>
                <span className="inline-flex items-center gap-2.5">
                  <Phone size={16} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                  <span className="font-mono text-xs">{PROFILE.phoneDisplay}</span>
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Call
                </span>
              </a>

              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className={rowClasses}>
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <FileText size={16} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                  <span className="truncate font-mono text-xs">
                    Kenn_Ignatius_Apolinario_Resume.pdf
                  </span>
                </span>
                <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center border-b border-transparent font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)] no-underline transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={13} className="ml-1" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right column: validated contact form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
