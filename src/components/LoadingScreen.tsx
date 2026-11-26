import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#100D12] px-6 text-center"
          role="status"
          aria-live="polite"
          aria-label="Loading Forever Together experience"
        >
          <div className="relative flex flex-col items-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8B56D]/40 bg-[#350B19]/35">
              <span className="font-serif-editorial text-xl tracking-[0.22em] text-[#D8B56D]">
                K&amp;P
              </span>
            </div>
            <p className="font-serif-editorial text-lg tracking-[0.3em] text-[#FFF3E1]/90 uppercase">
              Forever Together
            </p>
            <div className="mt-4 h-px w-40 overflow-hidden bg-[#D8B56D]/20">
              <motion.div
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D8B56D] to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
