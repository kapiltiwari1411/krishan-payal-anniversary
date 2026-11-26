import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Volume2 } from 'lucide-react';
import { ANNIVERSARY_DATA } from '../data/anniversary';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface IntroScreenProps {
  onEnter: () => void;
  onSkip: () => void;
}

export function IntroScreen({ onEnter, onSkip }: IntroScreenProps) {
  const reducedMotion = useReducedMotion();
  const [rawStep, setRawStep] = useState<number>(0);
  const step = reducedMotion ? 3 : rawStep;

  useEffect(() => {
    if (reducedMotion) return;
    const timers = [
      window.setTimeout(() => setRawStep(1), 500),
      window.setTimeout(() => setRawStep(2), 2100),
      window.setTimeout(() => setRawStep(3), 3600),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [reducedMotion]);

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#100D12]/80 via-[#350B19]/70 to-[#100D12]/90 px-6 py-10 text-center"
      aria-label="Cinematic Opening"
    >
      {/* Subtle radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(216, 181, 109, 0.16) 0%, rgba(53, 11, 25, 0.25) 38%, rgba(16, 13, 18, 0.72) 78%)',
        }}
        aria-hidden="true"
      />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onSkip}
        className="absolute right-5 top-5 z-20 rounded-full border border-[#D8B56D]/30 bg-[#100D12]/60 px-4 py-2 text-xs tracking-[0.22em] text-[#FFF3E1]/80 uppercase transition-colors hover:border-[#D8B56D] hover:text-[#D8B56D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B56D] sm:right-8 sm:top-8"
      >
        {ANNIVERSARY_DATA.intro.skipLabel}
      </button>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* Monogram Emblem */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 12 }}
          transition={{ duration: 1 }}
          className="mb-8 flex items-center gap-3 text-xs tracking-[0.35em] text-[#D8B56D] uppercase"
        >
          <span className="h-px w-8 bg-[#D8B56D]/50" />
          <Sparkles className="h-3.5 w-3.5 text-[#D8B56D]" aria-hidden="true" />
          <span>1st Anniversary Film</span>
          <Sparkles className="h-3.5 w-3.5 text-[#D8B56D]" aria-hidden="true" />
          <span className="h-px w-8 bg-[#D8B56D]/50" />
        </motion.div>

        {/* Line 1 */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 18 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-script-romantic text-3xl leading-relaxed text-[#FFF3E1]/90 sm:text-4xl md:text-5xl"
        >
          {ANNIVERSARY_DATA.intro.lineOne}
        </motion.p>

        {/* Line 2 */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 18 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-script-romantic text-3xl leading-relaxed text-[#D8B56D] sm:text-4xl md:text-5xl"
        >
          {ANNIVERSARY_DATA.intro.lineTwo}
        </motion.p>

        {/* Names & CTA Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 24 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center"
        >
          <div className="gold-hairline mb-7 w-48" />
          <p className="text-xs tracking-[0.38em] text-[#D98B9B] uppercase">
            {ANNIVERSARY_DATA.dates.anniversaryDisplay}
          </p>
          <h1 className="mt-3 font-serif-editorial text-4xl font-medium tracking-[0.22em] text-[#FFF3E1] sm:text-6xl md:text-7xl">
            {ANNIVERSARY_DATA.intro.coupleTitle}
          </h1>

          <button
            type="button"
            onClick={onEnter}
            className="group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#D8B56D]/70 bg-[#350B19]/75 px-8 py-4 text-xs font-medium tracking-[0.28em] text-[#FFF3E1] uppercase shadow-[0_0_40px_rgba(216,181,109,0.2)] transition-all duration-500 hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] hover:shadow-[0_0_55px_rgba(216,181,109,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D]"
          >
            <span>{ANNIVERSARY_DATA.intro.enterLabel}</span>
            <Volume2
              className="h-4 w-4 text-[#D8B56D] transition-colors group-hover:text-[#100D12]"
              aria-hidden="true"
            />
          </button>

          <p className="mt-4 text-[11px] tracking-[0.18em] text-[#FFF3E1]/50 uppercase">
            Click to begin with romantic film soundtrack
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
