// Floating glass navigation bar with active-section state, theme/motion toggles, and mobile drawer
import { useCallback, useRef, useState } from 'react';
import { Menu, Moon, Pause, Play, Sun, X } from 'lucide-react';
import { useModalA11y } from '../../hooks/useModalA11y';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Archive' },
  { id: 'stack', label: 'Specs' },
  { id: 'background', label: 'Profile' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  motionPaused,
  onToggleMotion,
  activeSection,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  const closeDrawer = useCallback(() => setMenuOpen(false), []);

  // Lock page scroll, close on Escape, and return focus to Menu button when drawer closes
  useModalA11y({
    isOpen: menuOpen,
    onClose: closeDrawer,
    initialFocusRef: closeBtnRef,
    returnFocusRef: menuBtnRef,
  });

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[200] px-[clamp(0.75rem,3vw,2rem)] pt-3.5">
      <nav
        aria-label="Primary navigation"
        className="chrome-edge-top pointer-events-auto mx-auto flex max-w-[1180px] items-center justify-between gap-3 rounded-sm border border-[var(--border)] bg-[var(--nav-bg)] py-1.5 pr-2 pl-3.5 shadow-[var(--shadow-nav)] backdrop-blur-md"
      >
        {/* Brand monogram and name */}
        <a
          href="#home"
          className="inline-flex min-h-11 items-center gap-2.5 px-1 text-sm font-bold tracking-tight text-[var(--ink)] no-underline"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-xs border border-[var(--border-strong)] bg-[var(--ink)] font-[var(--font-display)] text-xs font-extrabold text-[var(--bg)]"
          >
            KA
          </span>
          <span className="font-[var(--font-display)] uppercase tracking-tight">
            Kenn Apolinario
          </span>
        </a>

        {/* Desktop section links */}
        <ul className="m-0 hidden list-none items-center gap-1 p-0 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={`inline-flex min-h-10 items-center rounded-xs px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider no-underline transition-colors duration-150 ${
                    isCurrent
                      ? 'bg-[var(--accent)] font-medium text-[var(--on-accent)]'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--surface-raised)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Controls: motion pause, theme switch, desktop CTA, mobile menu button */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionPaused}
            aria-label={motionPaused ? 'Resume background animations' : 'Pause background animations'}
            title={motionPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-xs border px-3 text-xs transition-colors duration-150 ${
              motionPaused
                ? 'border-[var(--ink)] bg-[var(--surface-raised)] text-[var(--ink)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]'
            }`}
          >
            {motionPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            <span className="sr-only">
              {motionPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xs border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]"
          >
            {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            <span className="font-mono text-xs uppercase tracking-wider">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </button>

          <a href="#contact" className="btn-chrome hidden min-h-10 px-4 py-1.5 lg:inline-flex">
            Contact
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen(true)}
            className="btn-outline px-3.5 lg:hidden"
          >
            <Menu size={16} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </nav>

      {/* Slide-in mobile navigation drawer */}
      {menuOpen && (
        <div
          className="pointer-events-auto fixed inset-0 z-[250] flex justify-end bg-[var(--modal-backdrop)] backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="flex h-full w-[min(86vw,340px)] flex-col justify-between gap-6 overflow-y-auto border-l border-[var(--border)] bg-[var(--bg)] p-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <span className="font-mono text-xs tracking-wider text-[var(--ink-muted)]">
                  INDEX // NAV
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeDrawer}
                  className="modal-close-btn"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-5 flex list-none flex-col gap-2 p-0">
                {NAV_ITEMS.map((item, index) => {
                  const isCurrent = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={isCurrent ? 'location' : undefined}
                        onClick={closeDrawer}
                        className={`flex min-h-12 items-center justify-between rounded-xs border px-4 py-3 font-mono text-sm uppercase tracking-wider no-underline transition-colors ${
                          isCurrent
                            ? 'border-[var(--ink)] bg-[var(--surface-raised)] font-medium text-[var(--ink)]'
                            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-[var(--ink-muted)]">
                          0{index + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[var(--border)] pt-4">
              <button type="button" onClick={onToggleTheme} className="btn-outline w-full">
                {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              </button>
              <button type="button" onClick={onToggleMotion} className="btn-ghost w-full">
                {motionPaused ? 'Resume Background Motion' : 'Pause Background Motion'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
