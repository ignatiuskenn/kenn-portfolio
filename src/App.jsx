// Root application shell coordinating theme, ambient motion state, active nav tracking, and scroll reveals
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from './hooks/useTheme';
import Preloader from './components/layout/Preloader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/hero/Hero';
import Projects from './components/sections/projects/Projects';
import StackAndCapabilities from './components/sections/stack/StackAndCapabilities';
import BackgroundSection from './components/sections/background/BackgroundSection';
import Contact from './components/sections/contact/Contact';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['home', 'projects', 'stack', 'background', 'contact'];

export default function App() {
  const appRef = useRef(null);
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');

  // Pause ambient animations automatically if the OS prefers reduced motion
  const [motionPaused, setMotionPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Show the intro preloader once per browser session (skipped under reduced motion)
  const [preloaderDone, setPreloaderDone] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
      return sessionStorage.getItem('envy-preloader-seen') === '1';
    } catch {
      return false;
    }
  });

  // Highlight the current section in Navbar using IntersectionObserver
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.2, 0.4] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll-reveal every .reveal-block once as it enters the viewport
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.reveal-block').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        });
      }, appRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleToggleMotion = useCallback(() => {
    setMotionPaused((prev) => !prev);
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setPreloaderDone(true);
    try {
      sessionStorage.setItem('envy-preloader-seen', '1');
    } catch {
      // Ignore storage errors
    }
    ScrollTrigger.refresh();
  }, []);

  return (
    <div ref={appRef}>
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[1000] -translate-y-[160%] rounded-xs bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--on-accent)] no-underline transition-transform duration-150 focus:translate-y-0"
      >
        Skip to main content
      </a>

      {!preloaderDone && <Preloader onComplete={handlePreloaderDone} />}

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        motionPaused={motionPaused}
        onToggleMotion={handleToggleMotion}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero theme={theme} motionPaused={motionPaused} />
        <Projects />
        <StackAndCapabilities motionPaused={motionPaused} />
        <BackgroundSection />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
