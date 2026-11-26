import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PhotoLightboxProps {
  items: GalleryItem[];
  selectedImageIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function PhotoLightbox({
  items,
  selectedImageIndex,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxProps) {
  const reducedMotion = useReducedMotion();
  const [zoomedItemId, setZoomedItemId] = useState<string | null>(null);

  const isOpen =
    selectedImageIndex !== null &&
    selectedImageIndex >= 0 &&
    selectedImageIndex < items.length;
  const activeItem = isOpen ? items[selectedImageIndex] : null;
  const zoomed = activeItem !== null && zoomedItemId === activeItem.id;

  const toggleZoom = () => {
    if (!activeItem) return;
    setZoomedItemId((prev) => (prev === activeItem.id ? null : activeItem.id));
  };

  // Lock background scroll, pause Lenis, and prevent background gallery interaction while open
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const rootEl = document.getElementById('root');

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if (rootEl) {
      rootEl.inert = true;
    }
    window.dispatchEvent(new CustomEvent('forever-lightbox-state', { detail: { open: true } }));

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      if (rootEl) {
        rootEl.inert = false;
      }
      window.dispatchEvent(new CustomEvent('forever-lightbox-state', { detail: { open: false } }));
    };
  }, [isOpen]);

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight) with clean teardown
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && activeItem && selectedImageIndex !== null && (
        <motion.div
          key="photo-lightbox-backdrop"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-[#100D12]/95 p-4 backdrop-blur-lg sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Memory frame: ${activeItem.title}`}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          {/* Top Controls Bar */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6"
          >
            <span className="pointer-events-auto rounded-full border border-[#D8B56D]/30 bg-[#100D12]/80 px-3.5 py-1.5 text-xs tracking-[0.26em] text-[#D8B56D] uppercase">
              {String(selectedImageIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>

            <div className="pointer-events-auto flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleZoom();
                }}
                aria-label={zoomed ? 'Zoom out photograph' : 'Zoom in photograph'}
                title={zoomed ? 'Zoom Out' : 'Zoom In'}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B56D]/45 bg-[#350B19]/85 text-[#FFF3E1] shadow-lg transition-colors hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B56D]"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                aria-label="Close lightbox"
                title="Close (Esc)"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B56D]/60 bg-[#350B19]/90 text-[#FFF3E1] shadow-lg transition-colors hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B56D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous photograph"
            title="Previous (Left Arrow)"
            className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8B56D]/45 bg-[#100D12]/85 text-[#FFF3E1] shadow-lg transition-colors hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B56D] sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next photograph"
            title="Next (Right Arrow)"
            className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8B56D]/45 bg-[#100D12]/85 text-[#FFF3E1] shadow-lg transition-colors hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B56D] sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Active Image Viewer — mode="wait" removes the previous image before mounting the new one */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none relative z-20 flex max-h-[86vh] max-w-4xl flex-col items-center px-10 sm:px-14"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="pointer-events-auto relative overflow-hidden rounded-lg border border-[#D8B56D]/35 bg-[#190A10] p-2 shadow-2xl sm:p-3"
              >
                <div
                  onClick={toggleZoom}
                  className="max-h-[60vh] overflow-auto"
                >
                  <img
                    src={activeItem.src}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied !== 'true') {
                        img.dataset.fallbackApplied = 'true';
                        img.src = activeItem.fallbackSrc;
                      }
                    }}
                    alt={activeItem.title}
                    className={`mx-auto max-h-[58vh] w-auto max-w-full object-contain transition-transform duration-500 ${
                      zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                    }`}
                  />
                </div>
              </div>

              <div
                onClick={(e) => e.stopPropagation()}
                className="pointer-events-auto mt-4 max-w-xl px-4 text-center"
              >
                <p className="text-[11px] tracking-[0.26em] text-[#D8B56D] uppercase">
                  {activeItem.dateLabel}
                </p>
                <h3 className="mt-1 font-serif-editorial text-2xl text-[#FFF3E1] sm:text-3xl">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#FFF3E1]/80">
                  {activeItem.caption}
                </p>
                {activeItem.isPlaceholder && (
                  <p className="mt-1.5 text-[10px] tracking-[0.2em] text-[#D98B9B]/75 uppercase">
                    Archival Placeholder Frame · Replace in public/images/memories/
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
