import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Quote, Layers, CheckCircle2 } from 'lucide-react';
import {
  UNIVERSES,
  CITY_COMPARISONS,
  UNIVERSE_TOKENS,
  type UniverseId,
} from '../data/gtaData';
import { AppleSectionHeader } from './AppleSectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function UniversesScrollySection() {
  const [activeUniverse, setActiveUniverse] = useState<UniverseId>('2D');
  const [activeCityId, setActiveCityId] = useState<'liberty' | 'san-andreas' | 'vice-city'>('liberty');
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const universeId = UNIVERSES[idx].id;
        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveUniverse(universeId),
          onEnterBack: () => setActiveUniverse(universeId),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentUniverse = UNIVERSES.find((u) => u.id === activeUniverse) ?? UNIVERSES[0];
  const currentTokens = UNIVERSE_TOKENS[activeUniverse];
  const currentCity = CITY_COMPARISONS.find((c) => c.id === activeCityId) ?? CITY_COMPARISONS[0];

  return (
    <section
      id="universos"
      ref={sectionRef}
      className="relative bg-[#000000] text-[#F5F5F7] py-28 md:py-36 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AppleSectionHeader
          eyebrow="Arquitectura Narrativa"
          title="Tres continuidades. Cero contradicciones."
          subtitle="Rockstar no dividió la saga por capricho técnico: cada salto generacional permitió reimaginar tono, escala y memoria histórica desde cero."
          theme="dark"
        />

        {/* Quick Era Selector (supports direct agency alongside scroll) */}
        <div
          role="tablist"
          aria-label="Seleccionar universo"
          className="inline-flex items-center p-1.5 rounded-full bg-[#161617] border border-white/10 mb-12"
        >
          {UNIVERSES.map((u) => {
            const isSelected = u.id === activeUniverse;
            const t = UNIVERSE_TOKENS[u.id];
            return (
              <button
                key={u.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveUniverse(u.id)}
                className={`relative px-5 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                  isSelected ? 'text-white' : 'text-[#A1A1A6] hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="universe-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{ backgroundColor: t.darkHex }}
                  />
                )}
                {u.name}
              </button>
            );
          })}
        </div>

        {/* Sticky Scrollytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bento-dark-elevated p-6 sm:p-8 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                style={{ background: currentTokens.glow }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentUniverse.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="relative z-10"
                >
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-semibold border ${currentTokens.darkBg} ${currentTokens.darkText} ${currentTokens.darkBorder}`}
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      {currentUniverse.name}
                    </span>
                    <span className="font-mono-tech text-[13px] text-[#A1A1A6]">
                      {currentUniverse.years}
                    </span>
                  </div>

                  <div className="aspect-[4/5] max-h-[380px] mx-auto rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                    <img
                      src={currentUniverse.cover}
                      alt={currentUniverse.coverAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[13px] text-[#A1A1A6]">Estudio principal</p>
                      <p className="text-[15px] font-medium text-[#F5F5F7] mt-0.5">
                        {currentUniverse.studio}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p
                        className="font-mono-tech text-[28px] font-bold leading-none"
                        style={{ color: currentTokens.darkHex }}
                      >
                        {currentUniverse.statValue}
                      </p>
                      <p className="text-[12px] text-[#A1A1A6] mt-1 whitespace-nowrap">
                        {currentUniverse.statLabel}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Narrative Chapters */}
          <div className="lg:col-span-7 space-y-6">
            {UNIVERSES.map((u, idx) => {
              const t = UNIVERSE_TOKENS[u.id];
              const isActive = u.id === activeUniverse;
              return (
                <div
                  key={u.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveUniverse(u.id)}
                  className={`bento-dark p-7 sm:p-9 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'ring-1 ring-white/25 bg-[#1D1D1F]'
                      : 'opacity-70 hover:opacity-95'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span
                      className={`font-mono-tech text-[13px] font-semibold uppercase tracking-wider ${t.darkText}`}
                    >
                      {u.name} · {u.years}
                    </span>
                    <span className="text-[13px] text-[#A1A1A6]">{u.games.length} títulos</span>
                  </div>

                  <h3 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-[#F5F5F7] leading-tight">
                    {u.tagline}
                  </h3>

                  <p className="text-[17px] leading-relaxed text-[#D2D2D7] mt-4">
                    {u.summary}
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#A1A1A6] mt-3">
                    {u.narrativeFocus}
                  </p>

                  {/* Hallmarks */}
                  <ul className="mt-6 space-y-2.5">
                    {u.hallmarks.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[15px] text-[#F5F5F7]">
                        <CheckCircle2
                          className="w-4 h-4 mt-1 shrink-0"
                          style={{ color: t.darkHex }}
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Dan Houser / Rockstar Note */}
                  <div className="mt-6 p-4 rounded-2xl bg-black/60 border border-white/8 flex items-start gap-3">
                    <Quote
                      className="w-4 h-4 mt-1 shrink-0 text-[#A1A1A6]"
                      aria-hidden="true"
                    />
                    <p className="text-[14px] leading-relaxed text-[#A1A1A6]">
                      {u.houserNote}
                    </p>
                  </div>

                  {/* Games list pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {u.games.map((g) => (
                      <span
                        key={g}
                        className="px-3 py-1 rounded-full bg-white/[0.06] text-[13px] text-[#D2D2D7]"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* City Rewrite Comparator — Apple Bento Sub-Showcase */}
        <div className="mt-24 pt-20 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="apple-eyebrow text-[#2997FF] mb-3">Reescritura Geográfica</p>
              <h3 className="text-[30px] sm:text-[40px] font-bold tracking-tight leading-tight text-[#F5F5F7]">
                Mismo nombre. Otra ciudad.
              </h3>
              <p className="text-[17px] text-[#A1A1A6] mt-3 max-w-2xl">
                Liberty City, San Andreas y Vice City cambian de forma, escala e historia fundacional
                cada vez que cruzan de un universo al siguiente.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Comparar ciudades entre eras"
              className="inline-flex items-center p-1.5 rounded-full bg-[#161617] border border-white/10 self-start"
            >
              {CITY_COMPARISONS.map((city) => {
                const selected = city.id === activeCityId;
                return (
                  <button
                    key={city.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveCityId(city.id)}
                    className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                      selected ? 'text-white' : 'text-[#A1A1A6] hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="city-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/15 -z-10"
                      />
                    )}
                    {city.name}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCity.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bento-dark-elevated p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-[14px] text-[#A1A1A6] mb-1">
                    <MapPin className="w-4 h-4 text-[#2997FF]" aria-hidden="true" />
                    <span>Inspiración: {currentCity.inspiration}</span>
                  </div>
                  <h4 className="text-[24px] sm:text-[28px] font-bold text-[#F5F5F7] tracking-tight">
                    {currentCity.headline}
                  </h4>
                </div>
              </div>

              {currentCity.image && (
                <div className="mb-8 rounded-2xl overflow-hidden bg-black border border-white/10">
                  <img
                    src={currentCity.image}
                    alt={`Evolución de ${currentCity.name} a través de las eras`}
                    className="w-full max-h-[340px] object-contain bg-[#0A0A0C]"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {currentCity.eras.map((era) => {
                  const t = UNIVERSE_TOKENS[era.universe];
                  return (
                    <div
                      key={era.universe}
                      className="rounded-2xl bg-black/55 border border-white/8 p-5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold border ${t.darkBg} ${t.darkText} ${t.darkBorder}`}
                        >
                          Era {era.universe}
                        </span>
                        <span className="font-mono-tech text-[12px] text-[#A1A1A6]">
                          {era.period}
                        </span>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#D2D2D7]">
                        {era.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 p-5 rounded-2xl bg-[#2997FF]/10 border border-[#2997FF]/25">
                <p className="text-[13px] font-semibold uppercase tracking-wider text-[#2997FF] mb-1">
                  Prueba definitiva de reinicio
                </p>
                <p className="text-[15px] leading-relaxed text-[#F5F5F7]">
                  {currentCity.keyRewrite}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
