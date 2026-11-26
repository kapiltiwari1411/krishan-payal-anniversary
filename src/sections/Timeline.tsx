import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ANNIVERSARY_DATA } from '../data/anniversary';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.8,
          },
        },
      );

      const cards = gsap.utils.toArray<HTMLElement>('.timeline-card-item', section);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              once: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { timelineSection } = ANNIVERSARY_DATA;

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="timeline-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.34em] text-[#D8B56D] uppercase">
            {timelineSection.eyebrow}
          </p>
          <h2
            id="timeline-heading"
            className="mt-4 font-serif-editorial text-3xl font-medium tracking-[0.04em] text-[#FFF3E1] sm:text-5xl"
          >
            {timelineSection.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FFF3E1]/75 sm:text-base">
            {timelineSection.subheading}
          </p>
        </div>

        {/* Vertical Timeline Track */}
        <div className="relative mt-20">
          {/* Background track line */}
          <div
            className="absolute bottom-0 left-5 top-0 w-px bg-[#D8B56D]/15 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          {/* Animated gold fill line */}
          <div
            ref={lineRef}
            className="absolute bottom-0 left-5 top-0 w-px origin-top bg-gradient-to-b from-[#D8B56D] via-[#D98B9B] to-[#D8B56D] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-16 sm:space-y-24">
            {timelineSection.milestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={item.number}
                  className="timeline-card-item relative grid grid-cols-1 items-center gap-8 pl-14 md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  {/* Glowing Gold Node */}
                  <div
                    className="absolute left-5 top-4 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-[#FFF3E1]/70 bg-[#D8B56D] shadow-[0_0_20px_rgba(216,181,109,0.85)] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#350B19]" />
                  </div>

                  {/* Text Card */}
                  <div
                    className={`rounded-2xl border border-[#D8B56D]/25 bg-gradient-to-b from-[#350B19]/35 to-[#100D12]/85 p-6 shadow-xl sm:p-8 ${
                      isLeft ? 'md:order-1 md:text-right' : 'md:order-2 md:text-left'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 text-xs tracking-[0.28em] text-[#D8B56D] uppercase ${
                        isLeft ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      <span className="font-serif-editorial text-lg font-semibold">
                        {item.number}
                      </span>
                      <span className="h-px w-6 bg-[#D8B56D]/45" />
                      <span>{item.dateLabel}</span>
                    </div>

                    <h3 className="mt-3 font-serif-editorial text-2xl tracking-[0.08em] text-[#FFF3E1] sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 font-script-romantic text-2xl text-[#D98B9B] sm:text-3xl">
                      “{item.quote}”
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#FFF3E1]/75">
                      {item.description}
                    </p>
                  </div>

                  {/* Milestone Photograph */}
                  <div className={isLeft ? 'md:order-2' : 'md:order-1'}>
                    <div
                      className={`group overflow-hidden rounded-2xl border border-[#D8B56D]/30 bg-[#1B0911]/70 p-2.5 shadow-2xl ${
                        item.aspectClass?.includes('max-w-sm') ? 'mx-auto max-w-sm' : ''
                      }`}
                    >
                      <div
                        className={`overflow-hidden rounded-xl bg-[#100D12] ${
                          item.aspectClass?.replace('max-w-sm mx-auto', '').trim() || 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={item.image}
                          onError={(e) => {
                            const img = e.currentTarget;
                            if (item.fallbackImage && img.dataset.fallbackApplied !== 'true') {
                              img.dataset.fallbackApplied = 'true';
                              img.src = item.fallbackImage;
                            }
                          }}
                          alt={item.imageAlt}
                          loading="lazy"
                          className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                            item.objectPositionClass ?? 'object-center'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
