// Accessible image lightbox modal for inspecting a selected Coursera certificate
import { useRef } from 'react';
import { X } from 'lucide-react';
import { useModalA11y } from '../../../hooks/useModalA11y';

export default function CertModal({ cert, onClose, returnFocusRef }) {
  const closeBtnRef = useRef(null);

  useModalA11y({
    isOpen: Boolean(cert),
    onClose,
    initialFocusRef: closeBtnRef,
    returnFocusRef,
  });

  if (!cert) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-dialog-title"
        className="chrome-edge-top modal-card"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <p className="m-0 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              {cert.issuer} · {cert.date}
            </p>
            <h3
              id="cert-dialog-title"
              className="mt-1 font-[var(--font-display)] text-lg leading-snug font-bold text-[var(--ink)]"
            >
              {cert.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close certificate preview"
            onClick={onClose}
            className="modal-close-btn"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <img
          src={cert.image}
          alt={`${cert.title} certificate from ${cert.issuer}`}
          width="1200"
          height="900"
          className="mt-4 h-auto max-h-[70dvh] w-full rounded-xs border border-[var(--border)] bg-[var(--surface)] object-contain"
        />
      </div>
    </div>
  );
}
