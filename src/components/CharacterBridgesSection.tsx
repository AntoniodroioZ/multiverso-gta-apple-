import { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, ShieldAlert, Users, Star } from 'lucide-react';
import {
  CHARACTER_BOARD,
  SHARED_GANGS,
  SHARED_CELEBRITIES,
  type CharacterCardData,
} from '../data/gtaData';
import { AppleSectionHeader } from './AppleSectionHeader';

type StatusFilter = 'all' | CharacterCardData['status'];

const STATUS_META: Record<
  CharacterCardData['status'],
  { label: string; color: string; bg: string; border: string }
> = {
  puente: {
    label: 'Puente 3D → HD',
    color: 'text-[#30D158]',
    bg: 'bg-[#30D158]/15',
    border: 'border-[#30D158]/30',
  },
  exclusivo: {
    label: 'Exclusivo 3D',
    color: 'text-[#FF375F]',
    bg: 'bg-[#FF375F]/15',
    border: 'border-[#FF375F]/30',
  },
  separado: {
    label: 'Identidad Separada',
    color: 'text-[#F5A623]',
    bg: 'bg-[#F5A623]/15',
    border: 'border-[#F5A623]/30',
  },
};

export function CharacterBridgesSection() {
  const [filter, setFilter] = useState<StatusFilter>('all');

  const visibleChars =
    filter === 'all'
      ? CHARACTER_BOARD
      : CHARACTER_BOARD.filter((c) => c.status === filter);

  return (
    <section
      id="personajes"
      className="bg-[#0A0A0C] text-[#F5F5F7] py-28 md:py-36 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AppleSectionHeader
          eyebrow="La Regla de los Puentes"
          title="Si tuvo cuerpo en 3D, no cruza a HD."
          subtitle="La norma no escrita de Rockstar explica por qué CJ o Tommy Vercetti permanecen en el mito PS2, mientras Lazlow, Cris Formage y Willy sí debutaron físicamente en GTA V."
          theme="dark"
        />

        {/* Signature Visual Diagram: Voice vs. Physical Appearance Rule */}
        <div className="bento-dark-elevated p-7 sm:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#30D158]/15 text-[#30D158] border border-[#30D158]/30 text-[12px] font-semibold mb-4">
                <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                <span>El truco de Rockstar North</span>
              </div>
              <h3 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-[#F5F5F7] leading-tight">
                Solo voz o mención en 3D = pase libre al Universo HD.
              </h3>
              <p className="text-[16px] leading-relaxed text-[#A1A1A6] mt-3">
                Los personajes que nunca mostraron un modelo 3D en PS2 pudieron aparecer en persona en
                GTA V y GTA Online sin romper la frontera entre continuidades.
              </p>
            </div>

            {/* Clean Apple-style Schematic SVG */}
            <div className="rounded-2xl bg-black/70 border border-white/10 p-5">
              <svg
                viewBox="0 0 520 190"
                className="w-full h-auto"
                role="img"
                aria-label="Esquema de la regla de personajes puente entre el Universo 3D y el Universo HD"
              >
                {/* Top Lane: Blocked */}
                <rect x="14" y="18" width="165" height="62" rx="14" fill="#1D1D1F" stroke="#FF375F" strokeOpacity="0.45" />
                <text x="96" y="44" textAnchor="middle" fill="#F5F5F7" fontSize="13" fontWeight="600">
                  Cuerpo visible en 3D
                </text>
                <text x="96" y="64" textAnchor="middle" fill="#A1A1A6" fontSize="11">
                  CJ · Tommy · Claude
                </text>

                <line x1="179" y1="49" x2="295" y2="49" stroke="#FF375F" strokeWidth="2" strokeDasharray="5 5" />
                <circle cx="295" cy="49" r="12" fill="#FF375F" fillOpacity="0.2" stroke="#FF375F" strokeWidth="1.5" />
                <text x="295" y="53" textAnchor="middle" fill="#FF375F" fontSize="13" fontWeight="700">
                  ✕
                </text>

                <rect x="330" y="18" width="176" height="62" rx="14" fill="#161617" stroke="rgba(255,255,255,0.12)" />
                <text x="418" y="44" textAnchor="middle" fill="#A1A1A6" fontSize="13" fontWeight="600">
                  Bloqueado en HD
                </text>
                <text x="418" y="64" textAnchor="middle" fill="#6E6E73" fontSize="11">
                  Solo guiños o mitos
                </text>

                {/* Bottom Lane: Allowed Bridge */}
                <rect x="14" y="108" width="165" height="62" rx="14" fill="#1D1D1F" stroke="#30D158" strokeOpacity="0.5" />
                <text x="96" y="134" textAnchor="middle" fill="#F5F5F7" fontSize="13" fontWeight="600">
                  Solo voz / oculto en 3D
                </text>
                <text x="96" y="154" textAnchor="middle" fill="#A1A1A6" fontSize="11">
                  Lazlow · Cris · Willy
                </text>

                <motion.line
                  x1="179"
                  y1="139"
                  x2="322"
                  y2="139"
                  stroke="#30D158"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
                <polygon points="328,139 318,133 318,145" fill="#30D158" />

                <rect x="330" y="108" width="176" height="62" rx="14" fill="#30D158" fillOpacity="0.14" stroke="#30D158" strokeOpacity="0.5" />
                <text x="418" y="134" textAnchor="middle" fill="#F5F5F7" fontSize="13" fontWeight="600">
                  Debut físico en HD
                </text>
                <text x="418" y="154" textAnchor="middle" fill="#30D158" fontSize="11" fontWeight="600">
                  GTA V & GTA Online
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Filtrar personajes por estado">
          {[
            { id: 'all' as const, label: 'Todos los casos (5)' },
            { id: 'puente' as const, label: 'Puente 3D → HD (3)' },
            { id: 'exclusivo' as const, label: 'Solo 3D (1)' },
            { id: 'separado' as const, label: '2D vs. 3D (1)' },
          ].map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#F5F5F7] text-[#1D1D1F] border-transparent'
                    : 'bg-[#161617] text-[#A1A1A6] border-white/10 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Character Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleChars.map((char) => {
            const meta = STATUS_META[char.status];
            return (
              <motion.article
                layout
                key={char.id}
                className="bento-dark overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 bg-black overflow-hidden border-b border-white/8">
                    <img
                      src={char.image}
                      alt={char.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161617] to-transparent" />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[12px] font-semibold border backdrop-blur-md ${meta.bg} ${meta.color} ${meta.border}`}
                    >
                      {char.badge}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-[22px] font-bold tracking-tight text-[#F5F5F7]">
                      {char.name}
                    </h3>
                    <p className="text-[14px] font-medium text-[#2997FF] mt-1">
                      {char.shortCaption}
                    </p>
                    <p className="text-[15px] leading-relaxed text-[#D2D2D7] mt-3.5">
                      {char.ruleExplanation}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/8 bg-black/30">
                  <p className="font-mono-tech text-[12px] text-[#A1A1A6]">
                    {char.appearances}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Shared Gangs & Celebrities Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14">
          <div className="bento-dark-elevated p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-2xl bg-[#FF375F]/15 text-[#FF375F] flex items-center justify-center">
                <Users className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[21px] font-bold tracking-tight text-[#F5F5F7]">
                  Bandas y Facciones Recurrentes
                </h3>
                <p className="text-[14px] text-[#A1A1A6]">
                  Mismos colores y rivalidades, nueva historia en cada era
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {SHARED_GANGS.map((g) => (
                <div key={g.name} className="p-4 rounded-2xl bg-black/50 border border-white/8">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-[16px] font-semibold text-[#F5F5F7]">{g.name}</h4>
                    <span className="font-mono-tech text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-[#D2D2D7]">
                      {g.eraTag}
                    </span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#A1A1A6]">{g.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bento-dark-elevated p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-2xl bg-[#F5A623]/15 text-[#F5A623] flex items-center justify-center">
                <Star className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[21px] font-bold tracking-tight text-[#F5F5F7]">
                  Celebridades y Cultura Pop
                </h3>
                <p className="text-[14px] text-[#A1A1A6]">
                  Sobreviven como estrellas de Vinewood, discos y voces de radio
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {SHARED_CELEBRITIES.map((c) => (
                <div key={c.name} className="p-4 rounded-2xl bg-black/50 border border-white/8">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-[16px] font-semibold text-[#F5F5F7]">{c.name}</h4>
                    <span className="font-mono-tech text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F5A623]/15 text-[#F5A623]">
                      {c.eraTag}
                    </span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#A1A1A6]">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle Footnote */}
        <div className="mt-8 flex items-start gap-2.5 text-[14px] text-[#A1A1A6] max-w-3xl">
          <ShieldAlert className="w-4 h-4 mt-0.5 text-[#2997FF] shrink-0" aria-hidden="true" />
          <p>
            Nota de canon: las estrellas en el Paseo de la Fama de Vinewood confirman que existen
            versiones mediáticas de estas celebridades en el Universo HD, no que los sucesos exactos
            de la era PS2 hayan ocurrido en esa línea temporal.
          </p>
        </div>
      </div>
    </section>
  );
}
