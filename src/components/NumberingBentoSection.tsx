import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Rewind, ChevronDown, Sparkles } from 'lucide-react';
import {
  NUMBERED_GAMES,
  SUBTITLED_GAMES,
  NUMBERING_NUANCES,
  UNIVERSE_TOKENS,
} from '../data/gtaData';
import { AppleSectionHeader } from './AppleSectionHeader';

const CHART_POINTS = [
  { label: 'London 61', release: 1999, setting: 1961, type: 'sub' as const },
  { label: 'VCS', release: 2006, setting: 1984, type: 'sub' as const },
  { label: 'Vice City', release: 2002, setting: 1986, type: 'sub' as const },
  { label: 'San Andreas', release: 2004, setting: 1992, type: 'sub' as const },
  { label: 'GTA (1997)', release: 1997, setting: 1997, type: 'num' as const },
  { label: 'LCS', release: 2005, setting: 1998, type: 'sub' as const },
  { label: 'GTA III', release: 2001, setting: 2001, type: 'num' as const },
  { label: 'GTA IV', release: 2008, setting: 2008, type: 'num' as const },
  { label: 'GTA V', release: 2013, setting: 2013, type: 'num' as const },
  { label: 'GTA VI', release: 2026, setting: 2026, type: 'num' as const },
];

export function NumberingBentoSection() {
  const [openNuance, setOpenNuance] = useState<string>(NUMBERING_NUANCES[0].id);

  return (
    <section
      id="numeracion"
      className="bg-[#F5F5F7] text-[#1D1D1F] py-28 md:py-36"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AppleSectionHeader
          eyebrow="Regla de Numeración"
          title="Numerados viven el presente. Subtitulados miran al pasado."
          subtitle="Un patrón casi matemático atraviesa tres décadas de Grand Theft Auto: el título del juego revela si retrata su año de estreno o viaja atrás en el tiempo."
          theme="light"
        />

        {/* Animated SVG Temporal Delta Visualization — Apple Keynote Data Tile */}
        <div className="bento-light p-7 sm:p-10 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0066CC]">
                Brecha temporal (Ambientación vs. Estreno)
              </p>
              <h3 className="text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1D1D1F] mt-1">
                Distancia en años respecto al lanzamiento
              </h3>
            </div>
            <div className="flex items-center gap-4 text-[13px] font-medium text-[#515154]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" aria-hidden="true" />
                Numerado (0 años)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C41E3A]" aria-hidden="true" />
                Subtitulado (salto al pasado)
              </span>
            </div>
          </div>

          <div className="overflow-x-auto no-scrollbar">
            <svg
              viewBox="0 0 880 220"
              className="w-full min-w-[640px] h-auto"
              role="img"
              aria-label="Gráfica comparativa de diferencia en años entre estreno y ambientación de los juegos de GTA"
            >
              {/* Zero baseline (Present) */}
              <line x1="40" y1="48" x2="850" y2="48" stroke="#D2D2D7" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="40" y="34" fill="#515154" fontSize="11" fontWeight="600">
                0 años (Ambientado en su propio año de estreno)
              </text>

              {CHART_POINTS.map((pt, i) => {
                const delta = pt.setting - pt.release; // 0 or negative
                const x = 72 + i * 82;
                const barHeight = Math.min(125, Math.abs(delta) * 3.1);
                const isNum = pt.type === 'num';
                const color = isNum ? '#0066CC' : '#C41E3A';
                return (
                  <g key={pt.label}>
                    {!isNum && (
                      <motion.line
                        x1={x}
                        y1={48}
                        x2={x}
                        y2={48 + barHeight}
                        stroke={color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.65, delay: i * 0.05, ease: 'easeOut' }}
                      />
                    )}
                    <motion.circle
                      cx={x}
                      cy={48 + barHeight}
                      r={isNum ? 7 : 6}
                      fill={color}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.35, delay: i * 0.05 + 0.2 }}
                    />
                    <text
                      x={x}
                      y={48 + barHeight + 20}
                      textAnchor="middle"
                      fill="#1D1D1F"
                      fontSize="11.5"
                      fontWeight="600"
                    >
                      {pt.label}
                    </text>
                    <text
                      x={x}
                      y={48 + barHeight + 35}
                      textAnchor="middle"
                      fill={color}
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="var(--font-mono)"
                    >
                      {delta === 0 ? '0a' : `${delta}a`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Two Main Bento Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Numerados = Presente */}
          <div className="bento-light p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-[#0066CC]/10 text-[#0066CC] flex items-center justify-center">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[22px] font-bold tracking-tight text-[#1D1D1F]">
                    Títulos Numerados
                  </h3>
                  <p className="text-[14px] text-[#515154]">Reflejan el presente de su estreno</p>
                </div>
              </div>
              <span className="font-mono-tech text-[13px] font-semibold px-3 py-1 rounded-full bg-[#0066CC]/10 text-[#0066CC]">
                Δ = 0 años
              </span>
            </div>

            <div className="space-y-3.5">
              {NUMBERED_GAMES.map((g) => {
                const t = UNIVERSE_TOKENS[g.universe];
                return (
                  <div
                    key={g.title}
                    className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.05]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-[16px] font-semibold text-[#1D1D1F]">{g.title}</h4>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${t.lightBg} ${t.lightText} ${t.lightBorder}`}
                        >
                          {g.universe}
                        </span>
                        <span className="font-mono-tech text-[13px] font-semibold text-[#0066CC]">
                          {g.releaseYear} → {g.settingYear}
                        </span>
                      </div>
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#515154] mt-2">
                      {g.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subtitulados = Pasado */}
          <div className="bento-light p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-[#C41E3A]/10 text-[#C41E3A] flex items-center justify-center">
                  <Rewind className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[22px] font-bold tracking-tight text-[#1D1D1F]">
                    Títulos Subtitulados
                  </h3>
                  <p className="text-[14px] text-[#515154]">Viajan al pasado como precuelas</p>
                </div>
              </div>
              <span className="font-mono-tech text-[13px] font-semibold px-3 py-1 rounded-full bg-[#C41E3A]/10 text-[#C41E3A]">
                −4 a −38 años
              </span>
            </div>

            <div className="space-y-3.5">
              {SUBTITLED_GAMES.map((g) => {
                const t = UNIVERSE_TOKENS[g.universe];
                return (
                  <div
                    key={g.title}
                    className="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.05]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-[16px] font-semibold text-[#1D1D1F]">{g.title}</h4>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${t.lightBg} ${t.lightText} ${t.lightBorder}`}
                        >
                          {g.universe}
                        </span>
                        <span className="font-mono-tech text-[13px] font-semibold text-[#C41E3A]">
                          {g.deltaLabel}
                        </span>
                      </div>
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#515154] mt-2">
                      {g.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 Nuances & Exceptions — Expandable Apple Disclosure Cards */}
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-4 h-4 text-[#0066CC]" aria-hidden="true" />
            <h3 className="text-[18px] font-semibold text-[#1D1D1F]">
              Tres matices importantes de la regla
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NUMBERING_NUANCES.map((item) => {
              const isOpen = openNuance === item.id;
              return (
                <div key={item.id} className="bento-light p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#0066CC]">
                      {item.tag}
                    </span>
                    <h4 className="text-[19px] font-bold tracking-tight text-[#1D1D1F] mt-2">
                      {item.title}
                    </h4>
                    <p className="text-[15px] leading-relaxed text-[#515154] mt-2.5">
                      {item.explanation}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="text-[14px] leading-relaxed text-[#1D1D1F] mt-3 pt-3 border-t border-black/8">
                            {item.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenNuance(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0066CC] hover:text-[#004C99] cursor-pointer self-start"
                  >
                    <span>{isOpen ? 'Ocultar detalle' : 'Ver detalle completo'}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
