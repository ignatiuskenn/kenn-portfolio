// Validated Name/Email/Message contact form with GSAP feedback and client-side success state
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../../../data/portfolio';
import { validateContactForm } from '../../../utils/validateContact';

const INITIAL_FORM = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const cardRef = useRef(null);
  const successRef = useRef(null);

  // Update field value and clear any stale error on that field
  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  // Validate inputs, shake gently on error, or show animated confirmation panel on success
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (!prefersReduced && cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { x: -7 },
          { x: 0, duration: 0.32, ease: 'elastic.out(1.2, 0.35)', clearProps: 'transform' }
        );
      }
      return;
    }

    setErrors({});
    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setForm(INITIAL_FORM);

    requestAnimationFrame(() => {
      if (!prefersReduced && successRef.current) {
        gsap.fromTo(
          successRef.current,
          { y: 12, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.36, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    });
  };

  const inputBase =
    'w-full rounded-xs border bg-[var(--bg)] px-3.5 py-2.5 text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--ink)]';

  return (
    <div
      ref={cardRef}
      className="chrome-edge-top reveal-block rounded-sm border border-[var(--border)] bg-[var(--surface)] p-[clamp(1.25rem,3vw,2rem)]"
    >
      {submittedData ? (
        /* Client-side confirmation alert after a valid submission */
        <div
          ref={successRef}
          role="status"
          aria-live="polite"
          className="flex flex-col gap-3.5 rounded-xs border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-6"
        >
          <div className="flex items-center gap-2.5 font-[var(--font-display)] text-lg font-bold uppercase text-[var(--ink)]">
            <CheckCircle2 size={20} aria-hidden="true" />
            <span>Message Received</span>
          </div>
          <p className="m-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Thanks, <strong>{submittedData.name}</strong>. Your message from{' '}
            <strong>{submittedData.email}</strong> has been recorded on this demo form.
          </p>
          <p className="m-0 text-xs leading-relaxed text-[var(--ink-muted)]">
            For a real email thread, you can also send directly to{' '}
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                `Portfolio inquiry from ${submittedData.name}`
              )}`}
              className="text-[var(--ink)] underline"
            >
              {PROFILE.email}
            </a>
            .
          </p>
          <div>
            <button type="button" onClick={() => setSubmittedData(null)} className="btn-outline">
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        /* Form inputs with visible labels and inline error messages */
        <form className="flex flex-col gap-4.5" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink)]"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange('name')}
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              required
              className={`min-h-[46px] ${inputBase} ${
                errors.name ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]'
              }`}
            />
            {errors.name && (
              <p id="contact-name-error" className="m-0 text-xs text-[var(--danger)]" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink)]"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              required
              className={`min-h-[46px] ${inputBase} ${
                errors.email ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]'
              }`}
            />
            {errors.email && (
              <p id="contact-email-error" className="m-0 text-xs text-[var(--danger)]" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink)]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Share details about the internship, role, or project..."
              value={form.message}
              onChange={handleChange('message')}
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              required
              className={`min-h-[132px] resize-y leading-relaxed ${inputBase} ${
                errors.message ? 'border-[var(--danger)]' : 'border-[var(--border-strong)]'
              }`}
            />
            {errors.message && (
              <p id="contact-message-error" className="m-0 text-xs text-[var(--danger)]" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button type="submit" className="btn-chrome">
              Send Message
            </button>
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              Client-side confirmation · No tracking
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
