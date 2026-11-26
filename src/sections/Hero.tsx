import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ANNIVERSARY_DATA } from '../data/anniversary';
import { HERO_PORTRAIT } from '../data/gallery';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:pt-32"
      aria-label="Main Anniversary Hero"
    >
      {/* Subtle luxury editorial backdrop glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(53, 11, 25, 0.55) 0%, rgba(16, 13, 18, 0.4) 55%, rgba(16, 13, 18, 0.85) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Editorial Typography Column */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-xs tracking-[0.32em] text-[#D8B56D] uppercase sm:text-sm"
          >
            {ANNIVERSARY_DATA.hero.eyebrow}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-serif-editorial text-xl tracking-[0.22em] text-[#FFF3E1]/90 uppercase sm:text-2xl lg:justify-start"
          >
            <span>{ANNIVERSARY_DATA.couple.groom}</span>
            <span className="font-script-romantic text-3xl text-[#D98B9B] normal-case">&amp;</span>
            <span>{ANNIVERSARY_DATA.couple.bride}</span>
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-3 inline-flex items-center gap-3 text-xs tracking-[0.34em] text-[#D98B9B] uppercase"
          >
            <span className="h-px w-6 bg-[#D8B56D]/50" />
            <span>{ANNIVERSARY_DATA.dates.anniversaryDisplay}</span>
            <span className="h-px w-6 bg-[#D8B56D]/50" />
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif-editorial text-4xl font-medium leading-[1.08] tracking-[0.08em] text-[#FFF3E1] sm:text-6xl xl:text-7xl"
          >
            {ANNIVERSARY_DATA.hero.heading}
          </motion.h1>

          <motion.div
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-7 h-px w-32 origin-left bg-gradient-to-r from-[#D8B56D] to-transparent"
          />

          <motion.blockquote
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-6 max-w-xl font-serif-editorial text-xl italic leading-relaxed text-[#FFF3E1]/85 sm:text-2xl"
          >
            “{ANNIVERSARY_DATA.hero.quote}”
          </motion.blockquote>

          <motion.button
            type="button"
            onClick={onExplore}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-10 inline-flex items-center gap-3 text-xs tracking-[0.28em] text-[#D8B56D] uppercase transition-colors hover:text-[#FFF3E1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D]"
          >
            <span>{ANNIVERSARY_DATA.hero.scrollLabel}</span>
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </motion.button>
        </div>

        {/* Couple Photograph Portrait Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 mx-auto w-full max-w-[270px] sm:max-w-sm lg:order-2 lg:col-span-5 lg:max-w-md"
        >
          <div className="relative rounded-2xl border border-[#D8B56D]/40 bg-[#1A0810]/70 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#100D12]">
              <img
                src={HERO_PORTRAIT.src}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied !== 'true') {
                    img.dataset.fallbackApplied = 'true';
                    img.src = HERO_PORTRAIT.fallbackSrc;
                  }
                }}
                alt={HERO_PORTRAIT.alt}
                className={`h-full w-full object-cover ${HERO_PORTRAIT.objectPositionClass}`}
              />
              {/* Soft warm vignette */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100D12]/65 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="mt-3 flex items-center justify-between px-1">
              <span className="font-script-romantic text-2xl text-[#D8B56D]">
                Krishan &amp; Payal
              </span>
              <span className="text-[10px] tracking-[0.22em] text-[#FFF3E1]/60 uppercase">
                {HERO_PORTRAIT.isPlaceholder ? 'Placeholder Frame' : 'Est. 29 Nov 2025'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
