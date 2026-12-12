import { ArrowUp, ExternalLink, CalendarCheck2 } from 'lucide-react';
import { CONCLUSIONS, SOURCES } from '../data/gtaData';
import { AppleSectionHeader } from './AppleSectionHeader';

interface KeynoteFooterSectionProps {
  onBackToTop: () => void;
}

export function KeynoteFooterSection({ onBackToTop }: KeynoteFooterSectionProps) {
  return (
    <footer
      id="cierre"
      className="bg-[#F5F5F7] text-[#1D1D1F] pt-28 pb-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AppleSectionHeader
          eyebrow="Conclusión Keynote"
          title="Tres claves para entender el Multiverso GTA."
          subtitle="Por qué la arquitectura narrativa de Rockstar sigue siendo un referente en diseño de mundos interactivos."
          theme="light"
          align="center"
        />

        {/* 3 Conclusions Bento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CONCLUSIONS.map((c) => (
            <div key={c.title} className="bento-light p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-[21px] font-bold tracking-tight text-[#1D1D1F] leading-snug">
                  {c.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#515154] mt-3.5">
                  {c.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* GTA VI Horizon Banner */}
        <div className="rounded-[28px] bg-[#000000] text-[#F5F5F7] p-8 sm:p-11 mb-16 overflow-hidden relative border border-black/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at 85% 50%, rgba(255, 55, 95, 0.22), transparent 65%), radial-gradient(ellipse 50% 70% at 20% 20%, rgba(41, 151, 255, 0.16), transparent 65%)',
            }}
          />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#F5F5F7] text-[12px] font-semibold mb-4">
                <CalendarCheck2 className="w-3.5 h-3.5 text-[#2997FF]" aria-hidden="true" />
                <span>Próximo capítulo del Universo HD</span>
              </div>
              <h3 className="text-[30px] sm:text-[40px] font-bold tracking-tight leading-tight">
                Grand Theft Auto VI
              </h3>
              <p className="text-[17px] text-[#D2D2D7] mt-3 max-w-2xl leading-relaxed">
                Estreno oficial el <strong className="text-white">19 de noviembre de 2026</strong> en
                PlayStation 5 y Xbox Series X/S. Jason Duval y Lucia Caminos inauguran la era moderna
                de Vice City y el estado de Leonida.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <div className="w-40 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="./assets/cover-gta6.png"
                  alt="Arte oficial de Grand Theft Auto VI"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Verified Sources */}
        <div className="bento-light p-7 sm:p-9 mb-12">
          <h3 className="text-[18px] font-bold tracking-tight text-[#1D1D1F] mb-5">
            Fuentes y referencias verificadas
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SOURCES.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] transition-colors"
                >
                  <span className="text-[14px] leading-snug text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors">
                    {src.title}
                  </span>
                  <ExternalLink
                    className="w-4 h-4 mt-0.5 text-[#515154] group-hover:text-[#0066CC] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Colophon */}
        <div className="pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#515154]">
          <div className="flex items-center gap-3">
            <img
              src="./assets/rockstar-logo.png"
              alt="Rockstar"
              className="w-5 h-5 rounded object-contain"
            />
            <span>
              Presentación interactiva sobre el Multiverso de Grand Theft Auto · Edición Apple Keynote.
            </span>
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] hover:bg-[#333336] text-white text-[13px] font-medium transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Volver al inicio</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
