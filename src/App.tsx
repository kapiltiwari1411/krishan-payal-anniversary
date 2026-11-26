import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Scene, type ExperienceStage } from './three/Scene';
import { LoadingScreen } from './components/LoadingScreen';
import { IntroScreen } from './components/IntroScreen';
import { Navigation } from './components/Navigation';
import { MusicPlayer } from './components/MusicPlayer';
import { Hero } from './sections/Hero';
import { LoveStory } from './sections/LoveStory';
import { Timeline } from './sections/Timeline';
import { Memories } from './sections/Memories';
import { LoveLetter } from './sections/LoveLetter';
import { Celebration } from './sections/Celebration';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const OBSERVED_SECTIONS = [
  'hero',
  'story',
  'timeline',
  'memories',
  'love-letter',
  'celebration',
] as const;

export function App() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [stage, setStage] = useState<ExperienceStage>('intro');
  const [activeNav, setActiveNav] = useState<string>('hero');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [musicStartSignal, setMusicStartSignal] = useState(0);

  const isIntroVisible = stage === 'intro';

  // Graceful loading curtain
  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), reducedMotion ? 200 : 750);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  // Lenis smooth scroll when main story is active
  useEffect(() => {
    if (isIntroVisible || reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onLightboxToggle = (event: Event) => {
      const custom = event as CustomEvent<{ open: boolean }>;
      if (custom.detail?.open) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    window.addEventListener('forever-lightbox-state', onLightboxToggle);

    return () => {
      window.removeEventListener('forever-lightbox-state', onLightboxToggle);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isIntroVisible, reducedMotion]);

  // Track active section and back-to-top visibility
  useEffect(() => {
    if (isIntroVisible) return;

    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          if (id === 'timeline') {
            setActiveNav('story');
          } else {
            setActiveNav(id);
          }

          if (id === 'celebration') {
            setStage('celebration');
          } else if (stage === 'celebration') {
            setStage('story');
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [isIntroVisible, stage]);

  const handleEnterStory = useCallback(() => {
    setMusicStartSignal((prev) => prev + 1);
    setStage('entering');
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.setTimeout(() => {
      setStage((current) => (current === 'entering' ? 'story' : current));
      ScrollTrigger.refresh();
    }, 950);
  }, []);

  const handleSkipIntro = useCallback(() => {
    setStage('story');
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  }, []);

  const handleReplay = useCallback(() => {
    setActiveNav('hero');
    setShowBackToTop(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setStage('intro');
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-dvh bg-[#100D12] text-[#FFF3E1]">
      <LoadingScreen visible={isLoading} />

      {/* Persistent 3D Atmospheric Canvas (with CSS fallback) */}
      <Scene stage={stage} />

      {/* Subtle Cinema Grain Overlay */}
      <div className="film-grain fixed inset-0 z-20" aria-hidden="true" />

      {/* Intro Overlay */}
      <AnimatePresence mode="wait">
        {isIntroVisible && (
          <IntroScreen onEnter={handleEnterStory} onSkip={handleSkipIntro} />
        )}
      </AnimatePresence>

      {/* Main Story Experience */}
      {!isIntroVisible && (
        <>
          <Navigation
            activeSection={activeNav}
            onNavigate={handleNavigate}
            showBackToTop={showBackToTop}
          />

          <main className="relative z-10">
            <Hero onExplore={() => handleNavigate('story')} />
            <LoveStory />
            <Timeline />
            <Memories />
            <LoveLetter />
            <Celebration onReplay={handleReplay} />
          </main>
        </>
      )}

      {/* Persistent Ambient Music Controller */}
      <MusicPlayer autoStartSignal={musicStartSignal} />
    </div>
  );
}

export default App;
