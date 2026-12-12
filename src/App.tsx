import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SECTIONS } from './data/gtaData';
import { LiquidGlassNav } from './components/LiquidGlassNav';
import { HeroKeynoteSection } from './components/HeroKeynoteSection';
import { UniversesScrollySection } from './components/UniversesScrollySection';
import { NumberingBentoSection } from './components/NumberingBentoSection';
import { DualTimelineSection } from './components/DualTimelineSection';
import { CharacterBridgesSection } from './components/CharacterBridgesSection';
import { BrandsGallerySection } from './components/BrandsGallerySection';
import { OtherIpsEpsilonSection } from './components/OtherIpsEpsilonSection';
import { KeynoteFooterSection } from './components/KeynoteFooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger (respects reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track global scroll progress
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(window.scrollY / docHeight);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateToSection = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, index));
    setActiveIndex(clamped);
    const el = document.getElementById(SECTIONS[clamped].id);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const togglePresentationMode = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsPresentationMode(true);
      } else {
        await document.exitFullscreen();
        setIsPresentationMode(false);
      }
    } catch {
      setIsPresentationMode((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsPresentationMode(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Active section detection for adaptive Liquid Glass nav
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          const idx = SECTIONS.findIndex((s) => s.id === id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keyboard presentation controls (← / → or ↑ / ↓ in presentation mode)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || (isPresentationMode && e.key === 'ArrowDown')) {
        e.preventDefault();
        navigateToSection(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' || (isPresentationMode && e.key === 'ArrowUp')) {
        e.preventDefault();
        navigateToSection(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isPresentationMode, navigateToSection]);

  const currentSection = SECTIONS[activeIndex];

  return (
    <div className="min-h-screen bg-black text-[#F5F5F7]">
      <LiquidGlassNav
        activeIndex={activeIndex}
        scrollProgress={scrollProgress}
        onNavigate={navigateToSection}
        isPresentationMode={isPresentationMode}
        onTogglePresentation={togglePresentationMode}
      />

      <main>
        <HeroKeynoteSection
          onStart={() => navigateToSection(1)}
          onTogglePresentation={togglePresentationMode}
        />
        <UniversesScrollySection />
        <NumberingBentoSection />
        <DualTimelineSection />
        <CharacterBridgesSection />
        <BrandsGallerySection />
        <OtherIpsEpsilonSection />
      </main>

      <KeynoteFooterSection onBackToTop={() => navigateToSection(0)} />

      {/* Floating Liquid Glass Presentation HUD */}
      {isPresentationMode && (
        <div
          role="region"
          aria-label="Controles de modo presentación"
          className="fixed bottom-5 right-5 z-50 liquid-glass-dark rounded-full px-3.5 py-2 flex items-center gap-3 text-[13px] text-[#F5F5F7]"
        >
          <span className="w-2 h-2 rounded-full bg-[#30D158]" aria-hidden="true" />
          <span className="font-medium truncate max-w-[160px]">
            {currentSection?.shortTitle} ({activeIndex + 1}/{SECTIONS.length})
          </span>
          <div className="flex items-center gap-1 border-l border-white/15 pl-2.5">
            <button
              type="button"
              onClick={() => navigateToSection(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Sección anterior"
              className="w-7 h-7 rounded-full hover:bg-white/15 disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigateToSection(activeIndex + 1)}
              disabled={activeIndex === SECTIONS.length - 1}
              aria-label="Sección siguiente"
              className="w-7 h-7 rounded-full hover:bg-white/15 disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
