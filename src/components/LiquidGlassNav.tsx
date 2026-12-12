import { Maximize2, Minimize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { SECTIONS } from '../data/gtaData';

interface LiquidGlassNavProps {
  activeIndex: number;
  scrollProgress: number;
  onNavigate: (index: number) => void;
  isPresentationMode: boolean;
  onTogglePresentation: () => void;
}

export function LiquidGlassNav({
  activeIndex,
  scrollProgress,
  onNavigate,
  isPresentationMode,
  onTogglePresentation,
}: LiquidGlassNavProps) {
  const currentTheme = SECTIONS[activeIndex]?.theme ?? 'dark';
  const isLight = currentTheme === 'light';

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      {/* Hairline scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-[#2997FF] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3">
        <nav
          aria-label="Navegación de capítulos"
          className={`pointer-events-auto rounded-full px-3 sm:px-4 h-13 flex items-center justify-between gap-2 transition-colors duration-300 ${
            isLight ? 'liquid-glass-light text-[#1D1D1F]' : 'liquid-glass-dark text-[#F5F5F7]'
          }`}
        >
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => onNavigate(0)}
            className="flex items-center gap-2.5 pl-1.5 pr-2 py-1 rounded-full shrink-0 cursor-pointer transition-opacity hover:opacity-80"
            aria-label="Ir al inicio de la presentación"
          >
            <img
              src="./assets/rockstar-logo.png"
              alt="Rockstar"
              className="w-6 h-6 rounded-md object-contain"
            />
            <span className="text-[14px] font-semibold tracking-tight hidden sm:inline">
              Multiverso GTA
            </span>
          </button>

          {/* Chapter pills — horizontal scroll on compact viewports */}
          <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar py-1">
            {SECTIONS.map((sec, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  aria-current={active ? 'location' : undefined}
                  className={`relative px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? isLight
                        ? 'text-[#1D1D1F]'
                        : 'text-white'
                      : isLight
                        ? 'text-[#515154] hover:text-[#1D1D1F]'
                        : 'text-[#A1A1A6] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isLight ? 'bg-black/[0.07]' : 'bg-white/[0.14]'
                      }`}
                    />
                  )}
                  {sec.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Single prominent action — Presentation Mode (apple-design/liquid-glass.md color budget) */}
          <button
            type="button"
            onClick={onTogglePresentation}
            aria-label={isPresentationMode ? 'Salir de modo presentación' : 'Activar modo presentación'}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
              isPresentationMode
                ? 'bg-[#2997FF] text-white shadow-sm'
                : isLight
                  ? 'bg-[#1D1D1F] text-white hover:bg-[#333336]'
                  : 'bg-[#2997FF] text-white hover:bg-[#1A88F5]'
            }`}
          >
            {isPresentationMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Salir</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Presentar</span>
              </>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
