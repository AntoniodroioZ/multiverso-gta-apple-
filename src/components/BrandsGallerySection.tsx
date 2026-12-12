import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Globe2 } from 'lucide-react';
import { BRANDS_DATA, type BrandItem } from '../data/gtaData';
import { AppleSectionHeader } from './AppleSectionHeader';

export function BrandsGallerySection() {
  const [selected, setSelected] = useState<BrandItem>(BRANDS_DATA[0]);

  return (
    <section
      id="marcas"
      className="bg-[#FFFFFF] text-[#1D1D1F] py-28 md:py-36"
    >
      <div className="max-w-6xl mx-auto px-6">
        <AppleSectionHeader
          eyebrow="ADN Cultural Compartido"
          title="10 marcas que unen el multiverso."
          subtitle="Aunque los mapas se reinicien y los protagonistas cambien, el ecosistema comercial satírico de Rockstar permanece intacto —e incluso cruza hacia Manhunt y Bully."
          theme="light"
        />

        {/* Interactive Brand Spotlight Tile */}
        <div className="bento-light-subtle p-7 sm:p-10 mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              <div
                className={`md:col-span-4 rounded-2xl p-8 flex items-center justify-center h-48 border ${
                  selected.darkBg
                    ? 'bg-[#1D1D1F] border-black/15'
                    : 'bg-white border-black/[0.06]'
                }`}
              >
                <img
                  src={selected.logo}
                  alt={`Logo oficial de ${selected.name}`}
                  className="max-h-28 max-w-full object-contain"
                />
              </div>

              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0066CC]/10 text-[#0066CC] text-[12px] font-semibold">
                    <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                    {selected.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/[0.06] text-[#1D1D1F] text-[12px] font-semibold font-mono-tech">
                    {selected.universes}
                  </span>
                  {selected.crossIp && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A7F37]/12 text-[#1A7F37] text-[12px] font-semibold">
                      <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Cross-IP: {selected.crossIp}
                    </span>
                  )}
                </div>

                <h3 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-[#1D1D1F]">
                  {selected.name}
                </h3>
                <p className="text-[16px] font-medium italic text-[#515154] mt-1">
                  {selected.slogan}
                </p>
                <p className="text-[17px] leading-relaxed text-[#1D1D1F] mt-4 max-w-2xl">
                  {selected.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 10 Brands Interactive Grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
          role="listbox"
          aria-label="Seleccionar marca de Rockstar"
        >
          {BRANDS_DATA.map((brand) => {
            const isSelected = brand.id === selected.id;
            return (
              <button
                key={brand.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelected(brand)}
                className={`rounded-2xl p-5 text-left transition-all cursor-pointer border flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-white border-[#0066CC] ring-2 ring-[#0066CC]/20 shadow-md -translate-y-0.5'
                    : 'bg-[#F5F5F7] border-black/[0.06] hover:bg-white hover:shadow-sm'
                }`}
              >
                <div
                  className={`h-20 rounded-xl p-3 flex items-center justify-center ${
                    brand.darkBg ? 'bg-[#1D1D1F]' : 'bg-white border border-black/[0.04]'
                  }`}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    loading="lazy"
                    className="max-h-14 max-w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-[#1D1D1F] leading-tight">
                    {brand.name}
                  </p>
                  <p className="text-[12px] text-[#515154] mt-0.5 truncate">
                    {brand.category}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
