import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Link2 } from 'lucide-react';
import {
  MANHUNT_EVIDENCE,
  BULLY_EVIDENCE,
  EPSILON_FOR_CLUES,
  EPSILON_AGAINST_CLUES,
} from '../data/gtaData';
import { AppleSectionHeader } from './AppleSectionHeader';

export function OtherIpsEpsilonSection() {
  const [epsilonTab, setEpsilonTab] = useState<'for' | 'against'>('for');

  return (
    <section
      id="otras-ips"
      className="bg-[#000000] text-[#F5F5F7] py-28 md:py-36"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AppleSectionHeader
          eyebrow="Conexiones con otras IPs"
          title="Manhunt, Bully y el enigma de Red Dead."
          subtitle="El mapa ficticio de Rockstar se extiende más allá de GTA: ciudades vecinas confirmadas en canon y un culto que desafía las fronteras del tiempo."
          theme="dark"
        />

        {/* Manhunt & Bully Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Manhunt */}
          <article className="bento-dark-elevated p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-5 mb-6">
                <div className="w-24 h-32 rounded-2xl overflow-hidden bg-black border border-white/10 shrink-0">
                  <img
                    src="./assets/cover-manhunt.png"
                    alt="Portada de Manhunt"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#30D158]/15 text-[#30D158] border border-[#30D158]/30 text-[12px] font-semibold">
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Canon confirmado (3D y HD)
                  </span>
                  <h3 className="text-[26px] font-bold tracking-tight text-[#F5F5F7] mt-2">
                    Manhunt · Carcer City
                  </h3>
                  <p className="text-[14px] text-[#A1A1A6] mt-1">
                    La ciudad industrial vecina a Liberty City, referenciada desde GTA III hasta GTA V y GTA VI.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {MANHUNT_EVIDENCE.map((ev) => (
                  <div key={ev.id} className="p-4 rounded-2xl bg-black/55 border border-white/8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-[15px] font-semibold text-[#F5F5F7]">{ev.label}</h4>
                      <span className="font-mono-tech text-[11px] text-[#2997FF]">{ev.game}</span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#A1A1A6]">{ev.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Bully */}
          <article className="bento-dark-elevated p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-5 mb-6">
                <div className="w-24 h-32 rounded-2xl overflow-hidden bg-black border border-white/10 shrink-0">
                  <img
                    src="./assets/cover-bully.png"
                    alt="Portada de Bully"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5A623]/15 text-[#F5A623] border border-[#F5A623]/30 text-[12px] font-semibold">
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Vínculo televisivo y comercial
                  </span>
                  <h3 className="text-[26px] font-bold tracking-tight text-[#F5F5F7] mt-2">
                    Bully · Academia Bullworth
                  </h3>
                  <p className="text-[14px] text-[#A1A1A6] mt-1">
                    Presente en televisión dentro de GTA IV y conectada por Sprunk y Bean Machine.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {BULLY_EVIDENCE.map((ev) => (
                  <div key={ev.id} className="p-4 rounded-2xl bg-black/55 border border-white/8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-[15px] font-semibold text-[#F5F5F7]">{ev.label}</h4>
                      <span className="font-mono-tech text-[11px] text-[#F5A623]">{ev.game}</span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#A1A1A6]">{ev.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Signature Module: Expediente Epsilon & Red Dead Redemption */}
        <div className="bento-dark-elevated p-7 sm:p-10 relative overflow-hidden">
          {/* Subtle Epsilon Cyan Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #5AC8FA, transparent 70%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Visual Dossier */}
            <div className="lg:col-span-5 min-w-0">
              <p className="apple-eyebrow text-[#5AC8FA] mb-3">Expediente Epsilon · Kifflom</p>
              <h3 className="text-[28px] sm:text-[36px] font-bold tracking-tight leading-tight text-[#F5F5F7]">
                ¿Red Dead Redemption comparte universo con GTA?
              </h3>
              <p className="text-[16px] leading-relaxed text-[#A1A1A6] mt-4">
                El misterio más debatido de Rockstar: pistas explícitas de viajes en el tiempo y
                el culto Epsilon frente a contradicciones geográficas directas.
              </p>

              {/* Visual Evidence Trio */}
              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="rounded-2xl overflow-hidden bg-black border border-white/10 aspect-[3/4]">
                  <img
                    src="./assets/cover-rdr2.png"
                    alt="Red Dead Redemption 2"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden bg-black border border-white/10 aspect-[3/4]">
                  <img
                    src="./assets/char-francis-sinclair.png"
                    alt="Francis Sinclair en RDR2"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="rounded-2xl bg-[#0B1622] border border-[#5AC8FA]/30 aspect-[3/4] flex flex-col items-center justify-center p-3 relative overflow-hidden">
                  {/* Subtle orbital SVG ring */}
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute inset-0 w-full h-full opacity-30"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke="#5AC8FA"
                      strokeWidth="0.75"
                      strokeDasharray="3 4"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="30"
                      fill="none"
                      stroke="#5AC8FA"
                      strokeWidth="0.75"
                    />
                  </svg>
                  <img
                    src="./assets/logo-epsilon.png"
                    alt="Emblema del Programa Epsilon"
                    loading="lazy"
                    className="w-16 h-16 object-contain relative z-10"
                  />
                  <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#5AC8FA] mt-2 relative z-10">
                    Kraff · 1856
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Evidence Toggle */}
            <div className="lg:col-span-7 min-w-0">
              <div
                role="tablist"
                aria-label="Evidencia sobre la conexión entre Red Dead y GTA"
                className="inline-flex items-center p-1.5 rounded-full bg-black border border-white/12 mb-6"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={epsilonTab === 'for'}
                  onClick={() => setEpsilonTab('for')}
                  className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-colors cursor-pointer ${
                    epsilonTab === 'for' ? 'text-white' : 'text-[#A1A1A6] hover:text-white'
                  }`}
                >
                  {epsilonTab === 'for' && (
                    <motion.span
                      layoutId="epsilon-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#2997FF] -z-10"
                    />
                  )}
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Pruebas a favor (4)</span>
                </button>

                <button
                  role="tab"
                  type="button"
                  aria-selected={epsilonTab === 'against'}
                  onClick={() => setEpsilonTab('against')}
                  className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-colors cursor-pointer ${
                    epsilonTab === 'against' ? 'text-white' : 'text-[#A1A1A6] hover:text-white'
                  }`}
                >
                  {epsilonTab === 'against' && (
                    <motion.span
                      layoutId="epsilon-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#FF375F] -z-10"
                    />
                  )}
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>Contradicciones (3)</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {epsilonTab === 'for' ? (
                  <motion.div
                    key="for"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3.5"
                  >
                    {EPSILON_FOR_CLUES.map((clue) => (
                      <div
                        key={clue.title}
                        className="p-5 rounded-2xl bg-black/60 border border-[#5AC8FA]/20"
                      >
                        <h4 className="text-[16px] font-semibold text-[#F5F5F7]">{clue.title}</h4>
                        <p className="text-[14px] leading-relaxed text-[#D2D2D7] mt-1.5">
                          {clue.detail}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="against"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3.5"
                  >
                    {EPSILON_AGAINST_CLUES.map((clue) => (
                      <div
                        key={clue.title}
                        className="p-5 rounded-2xl bg-black/60 border border-[#FF375F]/25"
                      >
                        <h4 className="text-[16px] font-semibold text-[#F5F5F7]">{clue.title}</h4>
                        <p className="text-[14px] leading-relaxed text-[#D2D2D7] mt-1.5">
                          {clue.detail}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
