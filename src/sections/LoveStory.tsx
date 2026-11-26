import { motion } from 'framer-motion';
import { AnniversaryCounter } from '../components/AnniversaryCounter';
import { ANNIVERSARY_DATA } from '../data/anniversary';

export function LoveStory() {
  const { counterSection } = ANNIVERSARY_DATA;

  return (
    <section
      id="story"
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="one-year-heading"
    >
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85 }}
        >
          <p className="text-xs tracking-[0.34em] text-[#D8B56D] uppercase">
            {counterSection.eyebrow}
          </p>
          <h2
            id="one-year-heading"
            className="mx-auto mt-4 max-w-3xl font-serif-editorial text-3xl font-medium leading-tight tracking-[0.04em] text-[#FFF3E1] sm:text-5xl"
          >
            {counterSection.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#FFF3E1]/75 sm:text-base">
            {counterSection.subheading}
          </p>
        </motion.div>

        <div className="gold-hairline mx-auto my-12 w-40" />

        <AnniversaryCounter />
      </div>
    </section>
  );
}
