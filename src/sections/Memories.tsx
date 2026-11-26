import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { ANNIVERSARY_DATA } from '../data/anniversary';
import { MEMORY_GALLERY, type GalleryItem } from '../data/gallery';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PolaroidCardProps {
  item: GalleryItem;
  index: number;
  onOpen: (idx: number) => void;
  reducedMotion: boolean;
}

function PolaroidCard({ item, index, onOpen, reducedMotion }: PolaroidCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
      className="perspective-1200"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        aria-label={`Open memory: ${item.title}`}
        style={{
          transform: reducedMotion
            ? undefined
            : `rotate(${item.tiltDeg}deg) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="group relative flex w-full flex-col rounded-xl border border-[#D8B56D]/30 bg-[#FFF3E1] p-3 pb-5 text-left text-[#280814] shadow-[0_24px_55px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out hover:z-10 hover:scale-[1.03] hover:border-[#D8B56D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D]"
      >
        <div className={`relative w-full overflow-hidden rounded-lg bg-[#100D12] ${item.aspectClass}`}>
          <img
            src={item.src}
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied !== 'true') {
                img.dataset.fallbackApplied = 'true';
                img.src = item.fallbackSrc;
              }
            }}
            alt={item.title}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${item.objectPositionClass}`}
          />

          <div className="absolute inset-0 flex items-center justify-center bg-[#100D12]/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B56D]/70 bg-[#100D12]/80 px-4 py-1.5 text-[11px] tracking-[0.22em] text-[#FFF3E1] uppercase">
              <Expand className="h-3.5 w-3.5 text-[#D8B56D]" aria-hidden="true" />
              View Frame
            </span>
          </div>
        </div>

        <div className="mt-4 px-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium tracking-[0.24em] text-[#350B19]/70 uppercase">
              {item.dateLabel}
            </span>
            {item.isPlaceholder && (
              <span className="text-[9px] tracking-[0.18em] text-[#350B19]/55 uppercase">
                Placeholder
              </span>
            )}
          </div>
          <h3 className="mt-1 font-serif-editorial text-2xl font-semibold text-[#350B19]">
            {item.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#280814]/80">
            {item.caption}
          </p>
        </div>
      </button>
    </motion.div>
  );
}

export function Memories() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { memoriesSection } = ANNIVERSARY_DATA;

  const handleOpen = useCallback((idx: number) => {
    setSelectedImageIndex(idx);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedImageIndex((prev) =>
      prev === null ? null : (prev - 1 + MEMORY_GALLERY.length) % MEMORY_GALLERY.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedImageIndex((prev) =>
      prev === null ? null : (prev + 1) % MEMORY_GALLERY.length,
    );
  }, []);

  return (
    <section
      id="memories"
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="memories-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.34em] text-[#D8B56D] uppercase">
            {memoriesSection.eyebrow}
          </p>
          <h2
            id="memories-heading"
            className="mt-4 font-serif-editorial text-3xl font-medium tracking-[0.04em] text-[#FFF3E1] sm:text-5xl"
          >
            {memoriesSection.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FFF3E1]/75 sm:text-base">
            {memoriesSection.subheading}
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {MEMORY_GALLERY.map((item, idx) => (
            <PolaroidCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={handleOpen}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>

      {/* Single Lightbox Instance */}
      <PhotoLightbox
        items={MEMORY_GALLERY}
        selectedImageIndex={selectedImageIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
