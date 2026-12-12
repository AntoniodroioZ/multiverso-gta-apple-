import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Play, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroKeynoteSectionProps {
  onStart: () => void;
  onTogglePresentation: () => void;
}

export function HeroKeynoteSection({
  onStart,
  onTogglePresentation,
}: HeroKeynoteSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Crisp Keynote entrance
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 1.0,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-linked Apple Keynote depth parallax
      if (titleRef.current) {
        gsap.to(titleRef.current, {
          y: -64,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (artRef.current) {
        gsap.to(artRef.current, {
          scale: 1.06,
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen bg-black text-[#F5F5F7] flex flex-col justify-between pt-28 pb-16 overflow-hidden"
    >
      {/* Subtle architectural radial glow — grounded in GTA VI Leonida + HD Blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 18%, rgba(41, 151, 255, 0.16), transparent 70%), radial-gradient(ellipse 45% 40% at 80% 70%, rgba(255, 55, 95, 0.10), transparent 65%)',
        }}
      />

      <div ref={stageRef} className="relative z-10 max-w-6xl mx-auto px-6 w-full flex-1 flex flex-col justify-center">
        <div ref={titleRef} className="text-center max-w-4xl mx-auto">
          <div className="hero-reveal inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#161617] border border-white/12 mb-8">
            <img
              src="./assets/gta-logo.png"
              alt="Grand Theft Auto"
              className="h-4 w-auto object-contain"
            />
            <span className="text-[13px] font-medium text-[#A1A1A6]">
              Análisis Narrativo · Rumbo a GTA VI (19 nov 2026)
            </span>
          </div>

          <h1 className="hero-reveal apple-hero-title text-[#F5F5F7]">
            Tres Universos.
            <br />
            <span className="bg-gradient-to-r from-[#F5A623] via-[#FF375F] to-[#2997FF] bg-clip-text text-transparent">
              Una Sola Mitología.
            </span>
          </h1>

          <p className="hero-reveal apple-lead text-[#A1A1A6] max-w-2xl mx-auto mt-7">
            De las calles cenitales de 1997 al hiperrealismo de Leonida en 2026.
            Cómo Rockstar diseñó tres continuidades independientes —2D, 3D y HD— unidas por
            marcas, voces de radio y el enigma del Programa Epsilon.
          </p>

          <div className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-7 h-12 rounded-full bg-[#2997FF] hover:bg-[#1A88F5] text-white text-[16px] font-medium transition-colors cursor-pointer"
            >
              <span>Comenzar recorrido</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onTogglePresentation}
              className="inline-flex items-center gap-2 px-7 h-12 rounded-full bg-[#1D1D1F] hover:bg-[#2A2A2E] text-[#F5F5F7] border border-white/14 text-[16px] font-medium transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Modo presentación</span>
            </button>
          </div>
        </div>

        {/* Product-stage visual centerpiece: 3 Eras Triptych */}
        <div ref={artRef} className="hero-reveal mt-16 md:mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              {
                era: '2D',
                years: '1997 – 1999',
                title: 'Génesis Arcade',
                cover: './assets/cover-gta1.png',
                accent: '#F5A623',
                desc: 'Vista cenital, Londres 1961 y caos urbano sin filtros.',
              },
              {
                era: '3D',
                years: '2001 – 2006',
                title: 'Edad Dorada PS2',
                cover: './assets/cover-gta-sa.png',
                accent: '#FF375F',
                desc: 'De 1984 a 2001: seis entregas entrelazadas con sátira cinematográfica.',
              },
              {
                era: 'HD',
                years: '2008 – 2026',
                title: 'Hiperrealismo RAGE',
                cover: './assets/cover-gta6.png',
                accent: '#2997FF',
                desc: 'Liberty City reescrita, Los Santos vivo y la llegada de Leonida.',
              },
            ].map((card) => (
              <div
                key={card.era}
                className="bento-dark p-5 flex items-center gap-4 group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="w-20 h-26 rounded-2xl overflow-hidden bg-black shrink-0 border border-white/10">
                  <img
                    src={card.cover}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ backgroundColor: card.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-mono-tech text-[12px] font-semibold tracking-wider uppercase text-[#A1A1A6]">
                      Era {card.era} · {card.years}
                    </span>
                  </div>
                  <h2 className="text-[19px] font-semibold text-[#F5F5F7] tracking-tight">
                    {card.title}
                  </h2>
                  <p className="text-[14px] leading-snug text-[#A1A1A6] mt-1">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom keynote stats strip */}
      <div className="hero-reveal relative z-10 max-w-5xl mx-auto px-6 w-full mt-14 pt-8 border-t border-white/10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center sm:text-left">
          <div>
            <p className="font-mono-tech text-[24px] font-bold text-[#F5F5F7]">1961–2026</p>
            <p className="text-[13px] text-[#A1A1A6] mt-0.5">Arco narrativo total</p>
          </div>
          <div>
            <p className="font-mono-tech text-[24px] font-bold text-[#F5F5F7]">3 Universos</p>
            <p className="text-[13px] text-[#A1A1A6] mt-0.5">Continuidades independientes</p>
          </div>
          <div>
            <p className="font-mono-tech text-[24px] font-bold text-[#F5F5F7]">17 Hitos</p>
            <p className="text-[13px] text-[#A1A1A6] mt-0.5">Entregas, expansiones y prólogo</p>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Sparkles className="w-4 h-4 text-[#2997FF] shrink-0" aria-hidden="true" />
            <p className="text-[13px] text-[#A1A1A6]">
              Navega con scroll o teclas <span className="font-mono-tech text-[#F5F5F7]">← →</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
