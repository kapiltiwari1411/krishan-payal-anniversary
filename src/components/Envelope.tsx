import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MailOpen, RotateCcw } from 'lucide-react';
import { ANNIVERSARY_DATA } from '../data/anniversary';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Envelope() {
  const [isOpen, setIsOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const { loveLetter } = ANNIVERSARY_DATA;

  const toggleOpen = () => setIsOpen((prev) => !prev);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
      {/* Interactive 3D Envelope Stage */}
      <div className="perspective-1200 relative w-full max-w-[540px]">
        {/* Letter Card rising from inside */}
        <motion.div
          initial={false}
          animate={
            isOpen
              ? { y: -24, opacity: 1, scale: 1 }
              : { y: 80, opacity: 0, scale: 0.94 }
          }
          transition={{
            duration: reducedMotion ? 0.2 : 0.95,
            delay: isOpen && !reducedMotion ? 0.35 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`relative z-20 mx-auto w-[92%] rounded-xl border border-[#D8B56D]/45 bg-[#FFF3E1] px-6 py-8 text-[#280814] shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:px-10 sm:py-10 ${
            isOpen ? 'pointer-events-auto' : 'pointer-events-none hidden'
          }`}
          aria-hidden={!isOpen}
        >
          {/* Decorative top corner crest */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#350B19]/25" />
            <Heart className="h-4 w-4 fill-[#350B19]/80 text-[#350B19]" aria-hidden="true" />
            <span className="h-px w-10 bg-[#350B19]/25" />
          </div>

          <div className="space-y-4 text-left font-serif-editorial text-lg leading-relaxed text-[#2A0B15] sm:text-xl">
            {loveLetter.paragraphs.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{
                  duration: 0.65,
                  delay: isOpen ? (reducedMotion ? 0 : 0.65 + index * 0.16) : 0,
                }}
                className={index === 0 || index === 1 ? 'font-semibold text-[#350B19]' : ''}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{
              duration: 0.7,
              delay: isOpen ? (reducedMotion ? 0 : 0.65 + loveLetter.paragraphs.length * 0.16) : 0,
            }}
            className="mt-8 border-t border-[#350B19]/15 pt-5 text-right"
          >
            {loveLetter.closing && (
              <p className="font-serif-editorial text-lg italic text-[#350B19]/85">
                {loveLetter.closing}
              </p>
            )}
            <p className="mt-1 font-script-romantic text-3xl text-[#350B19]">
              {loveLetter.signature}
            </p>
          </motion.div>
        </motion.div>

        {/* Closed / Base 3D Envelope Shell */}
        <motion.div
          animate={{
            marginTop: isOpen ? 16 : 0,
            opacity: isOpen ? 0.88 : 1,
          }}
          transition={{ duration: 0.6 }}
          className={`preserve-3d relative mx-auto w-full overflow-visible rounded-xl border border-[#D8B56D]/45 bg-gradient-to-b from-[#450F21] to-[#280712] shadow-[0_30px_70px_rgba(0,0,0,0.65)] ${
            isOpen ? 'h-32 sm:h-36' : 'h-72 sm:h-80'
          }`}
        >
          {/* Inner Envelope Backing */}
          <div
            className="absolute inset-0 rounded-xl opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 25%, rgba(216,181,109,0.25), transparent 65%)',
            }}
          />

          {/* Top Flap (3D RotateX) */}
          <motion.div
            initial={false}
            animate={{ rotateX: isOpen ? -175 : 0 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="backface-hidden absolute inset-x-0 top-0 z-30 h-44 sm:h-48"
          >
            <svg viewBox="0 0 540 190" className="h-full w-full drop-shadow-md" preserveAspectRatio="none">
              <polygon
                points="0,0 540,0 270,170"
                fill="#3E0D1D"
                stroke="#D8B56D"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Bottom & Side Pocket Folds */}
          {!isOpen && (
            <svg
              viewBox="0 0 540 320"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
              preserveAspectRatio="none"
            >
              <polygon
                points="0,320 0,30 270,175"
                fill="#310917"
                stroke="#D8B56D"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <polygon
                points="540,320 540,30 270,175"
                fill="#2C0814"
                stroke="#D8B56D"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <polygon
                points="0,320 270,155 540,320"
                fill="#3A0C1C"
                stroke="#D8B56D"
                strokeOpacity="0.38"
                strokeWidth="1.2"
              />
            </svg>
          )}

          {/* Golden Wax Seal with Heart */}
          <motion.button
            type="button"
            onClick={toggleOpen}
            aria-label={isOpen ? loveLetter.buttonClose : loveLetter.buttonOpen}
            animate={
              isOpen
                ? { scale: 0.65, opacity: 0, y: -24, rotate: -25 }
                : { scale: 1, opacity: 1, y: 0, rotate: 0 }
            }
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.55 }}
            className={`absolute left-1/2 top-[52%] z-40 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#FFF3E1]/40 bg-gradient-to-br from-[#F2DEB0] via-[#D8B56D] to-[#987231] text-[#280814] shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_25px_rgba(216,181,109,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D] ${
              isOpen ? 'pointer-events-none' : ''
            }`}
          >
            <Heart className="h-5 w-5 fill-[#350B19] text-[#350B19]" aria-hidden="true" />
            <span className="mt-0.5 font-serif-editorial text-[10px] font-bold tracking-[0.18em] text-[#350B19]">
              {loveLetter.waxMonogram}
            </span>
          </motion.button>

          {isOpen && (
            <div className="relative z-10 flex h-full items-center justify-center px-4 text-center">
              <p className="font-serif-editorial text-sm italic tracking-wide text-[#D8B56D]/80">
                Forever Sealed With Love · Krishan &amp; Payal
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Primary Action Button */}
      <button
        type="button"
        onClick={toggleOpen}
        className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#D8B56D]/65 bg-[#350B19]/75 px-8 py-3.5 text-xs font-medium tracking-[0.26em] text-[#FFF3E1] uppercase shadow-[0_0_30px_rgba(216,181,109,0.16)] transition-all duration-300 hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D]"
      >
        {isOpen ? (
          <>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{loveLetter.buttonClose}</span>
          </>
        ) : (
          <>
            <MailOpen className="h-4 w-4" aria-hidden="true" />
            <span>{loveLetter.buttonOpen}</span>
          </>
        )}
      </button>
    </div>
  );
}
