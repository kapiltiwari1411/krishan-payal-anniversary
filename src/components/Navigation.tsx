import { useEffect, useState } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'memories', label: 'Memories' },
  { id: 'love-letter', label: 'Love Letter' },
  { id: 'celebration', label: 'Celebration' },
];

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  showBackToTop: boolean;
}

export function Navigation({ activeSection, onNavigate, showBackToTop }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#D8B56D]/20 bg-[#100D12]/85 py-3 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#100D12]/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => handleSelect('hero')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D]"
            aria-label="Krishan and Payal — Back to Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8B56D]/50 bg-[#350B19]/60 font-serif-editorial text-xs tracking-wider text-[#D8B56D]">
              K&amp;P
            </span>
            <span className="font-serif-editorial text-sm tracking-[0.26em] text-[#FFF3E1] uppercase sm:text-base">
              Forever Together
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`relative py-1 text-xs tracking-[0.22em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B56D] ${
                    isActive ? 'text-[#D8B56D]' : 'text-[#FFF3E1]/75 hover:text-[#FFF3E1]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-1 h-px bg-[#D8B56D]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8B56D]/30 bg-[#350B19]/40 text-[#FFF3E1] transition-colors hover:border-[#D8B56D] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-x-0 top-[64px] z-30 border-b border-[#D8B56D]/25 bg-[#100D12]/95 px-6 py-6 backdrop-blur-lg md:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex items-center justify-between border-b border-[#D8B56D]/10 pb-3 text-left text-sm tracking-[0.22em] uppercase ${
                      isActive ? 'text-[#D8B56D]' : 'text-[#FFF3E1]/85'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#D8B56D]" />}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            type="button"
            onClick={() => handleSelect('hero')}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B56D]/45 bg-[#100D12]/85 text-[#D8B56D] shadow-lg backdrop-blur-md transition-colors hover:border-[#D8B56D] hover:bg-[#D8B56D] hover:text-[#100D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B56D] sm:bottom-7 sm:right-7"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
