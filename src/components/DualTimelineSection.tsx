import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Compass, MapPin, User, Monitor, X, ArrowUpRight } from 'lucide-react';
import {
  GTA_TIMELINE_GAMES,
  UNIVERSE_TOKENS,
  type TimelineGame,
  type UniverseId,
} from '../data/gtaData';
import { AppleSectionHeader } from './AppleSectionHeader';

type SortMode = 'release' | 'setting';
type FilterMode = 'ALL' | UniverseId;

export function DualTimelineSection() {
  const [sortMode, setSortMode] = useState<SortMode>('release');
  const [filter, setFilter] = useState<FilterMode>('ALL');
  const [selectedGame, setSelectedGame] = useState<TimelineGame | null>(null);

  const visibleGames = useMemo(() => {
    const filtered = GTA_TIMELINE_GAMES.filter((g) => {
      if (sortMode === 'release' && g.showInRelease === false) return false;
      if (sortMode === 'setting' && g.showInSetting === false) return false;
      if (filter !== 'ALL' && g.universe !== filter) return false;
      return true;
    });

    return [...filtered].sort((a, b) =>
      sortMode === 'release' ? a.releaseOrder - b.releaseOrder : a.settingOrder - b.settingOrder
    );
  }, [sortMode, filter]);

  // Accessible Escape key dismissal for modal sheet (apple-design/modality.md)
  useEffect(() => {
    if (!selectedGame) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedGame(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedGame]);

  return (
    <section
      id="cronologia"
      className="bg-[#000000] text-[#F5F5F7] py-28 md:py-36"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AppleSectionHeader
          eyebrow="Cronología Dual"
          title="Dos formas de leer 65 años de historia."
          subtitle="Alterna entre el orden real de lanzamiento (1997–2026) y la cronología interna de ambientación (1961–2026). Selecciona cualquier entrega para abrir su ficha."
          theme="dark"
        />

        {/* Controls Bar: Segmented Control + Universe Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          {/* Apple Segmented Control */}
          <div
            role="tablist"
            aria-label="Modo de ordenamiento cronológico"
            className="inline-flex items-center p-1.5 rounded-full bg-[#161617] border border-white/10 self-start"
          >
            {[
              { id: 'release' as const, label: 'Orden de Estreno (1997–2026)', icon: Calendar },
              { id: 'setting' as const, label: 'Orden de Ambientación (1961–2026)', icon: Compass },
            ].map((tab) => {
              const active = sortMode === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSortMode(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#A1A1A6] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="timeline-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#2997FF] -z-10"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Universe Filter Pills */}
          <div className="inline-flex items-center gap-1.5 flex-wrap" role="group" aria-label="Filtrar por universo">
            {(['ALL', '2D', '3D', 'HD'] as const).map((u) => {
              const active = filter === u;
              const label = u === 'ALL' ? `Todos (${visibleGames.length})` : `Era ${u}`;
              return (
                <button
                  key={u}
                  type="button"
                  onClick={() => setFilter(u)}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#F5F5F7] text-[#1D1D1F] border-transparent'
                      : 'bg-[#161617] text-[#A1A1A6] border-white/10 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kinetic Timeline Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleGames.map((game) => {
              const t = UNIVERSE_TOKENS[game.universe];
              const primaryYear =
                sortMode === 'release' ? game.releaseYearLabel : game.settingSortLabel;
              const secondaryYear =
                sortMode === 'release'
                  ? `Ambientado: ${game.settingYear}`
                  : `Estreno: ${game.releaseYearLabel}`;

              return (
                <motion.button
                  layout
                  key={game.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => setSelectedGame(game)}
                  className="bento-dark text-left p-5 group hover:bg-[#1D1D1F] transition-colors cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-26 rounded-2xl overflow-hidden bg-black border border-white/10 shrink-0">
                        <img
                          src={game.cover}
                          alt={`Portada de ${game.title}`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${t.darkBg} ${t.darkText} ${t.darkBorder}`}
                          >
                            {t.shortLabel}
                          </span>
                          <span className="font-mono-tech text-[13px] font-semibold text-[#F5F5F7]">
                            {primaryYear}
                          </span>
                        </div>

                        <h3 className="text-[18px] font-semibold text-[#F5F5F7] tracking-tight leading-snug group-hover:text-[#2997FF] transition-colors">
                          {game.shortTitle}
                        </h3>

                        <p className="font-mono-tech text-[12px] text-[#A1A1A6] mt-1">
                          {secondaryYear}
                        </p>

                        <p className="text-[13px] text-[#A1A1A6] mt-2 line-clamp-2">
                          {game.city}
                        </p>
                      </div>
                    </div>

                    <p className="text-[14px] leading-relaxed text-[#D2D2D7] mt-4 line-clamp-3">
                      {game.continuityFact}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-white/8 flex items-center justify-between text-[13px] text-[#A1A1A6] group-hover:text-[#F5F5F7] transition-colors">
                    <span className="truncate pr-2">{game.protagonists}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#2997FF]" aria-hidden="true" />
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Apple-style Detail Sheet Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGame(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="timeline-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[28px] bg-[#161617] border border-white/14 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Liquid Glass Sheet Header */}
              <div className="liquid-glass-dark px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold border ${
                      UNIVERSE_TOKENS[selectedGame.universe].darkBg
                    } ${UNIVERSE_TOKENS[selectedGame.universe].darkText} ${
                      UNIVERSE_TOKENS[selectedGame.universe].darkBorder
                    }`}
                  >
                    {UNIVERSE_TOKENS[selectedGame.universe].label}
                  </span>
                  <span className="font-mono-tech text-[13px] text-[#A1A1A6] truncate">
                    Estreno: {selectedGame.releaseDate}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedGame(null)}
                  aria-label="Cerrar ficha del juego"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="w-36 sm:w-40 aspect-[3/4] rounded-2xl overflow-hidden bg-black border border-white/10 shrink-0 mx-auto sm:mx-0">
                    <img
                      src={selectedGame.cover}
                      alt={`Portada oficial de ${selectedGame.title}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      id="timeline-modal-title"
                      className="text-[24px] sm:text-[28px] font-bold tracking-tight text-[#F5F5F7] leading-tight"
                    >
                      {selectedGame.title}
                    </h3>

                    <div className="mt-4 space-y-2.5 text-[14px]">
                      <div className="flex items-start gap-2.5 text-[#D2D2D7]">
                        <Compass className="w-4 h-4 mt-0.5 text-[#2997FF] shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="text-white">Ambientación:</strong> {selectedGame.settingYear}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5 text-[#D2D2D7]">
                        <MapPin className="w-4 h-4 mt-0.5 text-[#2997FF] shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="text-white">Escenario:</strong> {selectedGame.city}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5 text-[#D2D2D7]">
                        <User className="w-4 h-4 mt-0.5 text-[#2997FF] shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="text-white">Protagonista(s):</strong> {selectedGame.protagonists}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5 text-[#D2D2D7]">
                        <Monitor className="w-4 h-4 mt-0.5 text-[#2997FF] shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="text-white">Plataformas:</strong> {selectedGame.platforms}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-5 rounded-2xl bg-black/60 border border-white/10">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#2997FF] mb-1.5">
                    Clave de continuidad
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#F5F5F7]">
                    {selectedGame.continuityFact}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
