import { motion } from 'framer-motion';
import { Envelope } from '../components/Envelope';
import { ANNIVERSARY_DATA } from '../data/anniversary';

export function LoveLetter() {
  const { loveLetter } = ANNIVERSARY_DATA;

  return (
    <section
      id="love-letter"
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="love-letter-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(53, 11, 25, 0.45) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85 }}
          className="mb-14"
        >
          <p className="text-xs tracking-[0.34em] text-[#D8B56D] uppercase">
            {loveLetter.eyebrow}
          </p>
          <h2
            id="love-letter-heading"
            className="mt-4 font-serif-editorial text-3xl font-medium tracking-[0.06em] text-[#FFF3E1] sm:text-5xl"
          >
            {loveLetter.heading}
          </h2>
          <div className="gold-hairline mx-auto mt-6 w-36" />
        </motion.div>

        <Envelope />
      </div>
    </section>
  );
}
