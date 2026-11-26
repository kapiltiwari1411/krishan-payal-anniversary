import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { FireworksCanvas } from '../components/FireworksCanvas';
import { ANNIVERSARY_DATA } from '../data/anniversary';
import { CELEBRATION_PORTRAIT } from '../data/gallery';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CelebrationProps {
  onReplay: () => void;
}

export function Celebration({ onReplay }: CelebrationProps) {
  const reducedMotion = useReducedMotion();
  const { celebration } = ANNIVERSARY_DATA;

  return (
    <section
      id="celebration"
      className="relative z-10 flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-8"
      aria-labelledby="celebration-heading"
    >
      {/* Warm celebratory lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(216, 181, 109, 0.16) 0%, rgba(53, 11, 25, 0.65) 45%, rgba(16, 13, 18, 0.96) 85%)',
        }}
        aria-hidden="true"
      />

      <FireworksCanvas />

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9 }}
          className="flex items-center gap-3 text-xs tracking-[0.34em] text-[#D8B56D] uppercase"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{celebration.eyebrow}</span>
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.div>

        <motion.h2
          id="celebration-heading"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, delay: 0.15 }}
          className="mt-5 font-serif-editorial text-4xl font-medium leading-tight tracking-[0.08em] text-[#FFF3E1] sm:text-6xl md:text-7xl"
        >
          {celebration.headline}
        </motion.h2>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-6 font-serif-editorial text-2xl tracking-[0.26em] text-[#D8B56D] uppercase sm:text-4xl"
        >
          {celebration.coupleNames}
        </motion.p>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-2 font-script-romantic text-4xl text-[#D98B9B] sm:text-5xl"
        >
          {celebration.subtitle}
        </motion.p>

        {/* Final Keepsake Photograph Frame */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, delay: 0.4 }}
          className="mt-10 w-full max-w-2xl rounded-2xl border border-[#D8B56D]/45 bg-[#1B0911]/80 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
        >
          <div className="aspect-[3/2] overflow-hidden rounded-xl bg-[#100D12]">
            <img
              src={CELEBRATION_PORTRAIT.src}
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fallbackApplied !== 'true') {
                  img.dataset.fallbackApplied = 'true';
                  img.src = CELEBRATION_PORTRAIT.fallbackSrc;
                }
              }}
              alt={CELEBRATION_PORTRAIT.alt}
              loading="lazy"
              className={`h-full w-full object-cover ${CELEBRATION_PORTRAIT.objectPositionClass}`}
            />
          </div>
          <p className="mt-3 text-xs tracking-[0.28em] text-[#FFF3E1]/70 uppercase">
            {celebration.closingNote}
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onReplay}
          initial={reducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-12 inline-flex items-center gap-3 rounded-full border border-[#D8B56D]/70 bg-[#350B19]/80 px-8 py-4 text-xs font-medium tracking-[0.28em] text-[#FFF3E1] uppercase shadow-[0_0_40px_rgba(216,181,109,0.2)] transition-all duration-300 hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{celebration.replayLabel}</span>
        </motion.button>

        {/* Minimal Film End Credit */}
        <footer className="mt-16 border-t border-[#D8B56D]/15 pt-8 text-center">
          <p className="text-[11px] tracking-[0.28em] text-[#FFF3E1]/50 uppercase">
            {ANNIVERSARY_DATA.projectTitle}
          </p>
          <p className="mt-2 text-[11px] tracking-[0.22em] text-[#D8B56D]/70 uppercase">
            {ANNIVERSARY_DATA.dates.anniversaryDisplay}
          </p>
        </footer>
      </div>
    </section>
  );
}
