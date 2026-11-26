import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ANNIVERSARY_DATA } from '../data/anniversary';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TimeBreakdown {
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  remHours: number;
  remMinutes: number;
  remSeconds: number;
  phase: 'before-wedding' | 'year-one' | 'anniversary-day' | 'beyond-year-one';
  daysUntilAnniversary: number;
}

function parseLocalDate(isoDateOnly: string): Date {
  const [datePart] = isoDateOnly.split('T');
  const [y, m, d] = datePart.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

function computeTimeBreakdown(now: Date): TimeBreakdown {
  const wedding = parseLocalDate(ANNIVERSARY_DATA.dates.weddingDateIso);
  const anniversary = parseLocalDate(ANNIVERSARY_DATA.dates.anniversaryDateIso);
  const anniversaryEnd = new Date(
    anniversary.getFullYear(),
    anniversary.getMonth(),
    anniversary.getDate() + 1,
    0,
    0,
    0,
    0,
  );

  const nowMs = now.getTime();
  const weddingMs = wedding.getTime();
  const anniversaryMs = anniversary.getTime();
  const anniversaryEndMs = anniversaryEnd.getTime();

  let phase: TimeBreakdown['phase'] = 'year-one';
  if (nowMs < weddingMs) {
    phase = 'before-wedding';
  } else if (nowMs >= anniversaryMs && nowMs < anniversaryEndMs) {
    phase = 'anniversary-day';
  } else if (nowMs >= anniversaryEndMs) {
    phase = 'beyond-year-one';
  }

  const diffMs = Math.max(0, nowMs - weddingMs);
  const totalMinutes = Math.floor(diffMs / 60_000);
  const totalHours = Math.floor(diffMs / 3_600_000);
  const totalDays = Math.floor(diffMs / 86_400_000);

  const remHours = Math.floor((diffMs % 86_400_000) / 3_600_000);
  const remMinutes = Math.floor((diffMs % 3_600_000) / 60_000);
  const remSeconds = Math.floor((diffMs % 60_000) / 1000);

  const daysUntilAnniversary =
    nowMs < anniversaryMs ? Math.ceil((anniversaryMs - nowMs) / 86_400_000) : 0;

  return {
    totalDays,
    totalHours,
    totalMinutes,
    remHours,
    remMinutes,
    remSeconds,
    phase,
    daysUntilAnniversary,
  };
}

export function AnniversaryCounter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  const [snapshot, setSnapshot] = useState<TimeBreakdown>(() => computeTimeBreakdown(new Date()));
  const [rawProgress, setRawProgress] = useState<number>(0);
  const introProgress = reducedMotion ? 1 : rawProgress;

  // Live clock tick every second
  useEffect(() => {
    const tick = () => setSnapshot(computeTimeBreakdown(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Smooth count-up multiplier on first view
  useEffect(() => {
    if (!isInView || reducedMotion) return;
    let rafId = 0;
    const duration = 1500;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setRawProgress(eased);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, reducedMotion]);

  const displayedDays = Math.round(snapshot.totalDays * introProgress);
  const displayedHours = Math.round(snapshot.totalHours * introProgress);
  const displayedMinutes = Math.round(snapshot.totalMinutes * introProgress);

  const statusText = (() => {
    if (snapshot.phase === 'before-wedding') {
      return `Counting forward to their wedding day · ${ANNIVERSARY_DATA.dates.weddingDisplay}`;
    }
    if (snapshot.phase === 'anniversary-day') {
      return ANNIVERSARY_DATA.counterSection.anniversaryDayBanner;
    }
    if (snapshot.phase === 'beyond-year-one') {
      return 'First Anniversary Celebrated · Counting Every Moment Beyond';
    }
    return `${snapshot.daysUntilAnniversary} ${
      snapshot.daysUntilAnniversary === 1 ? 'Day' : 'Days'
    } Until Their 1st Anniversary · ${ANNIVERSARY_DATA.dates.anniversaryDisplay}`;
  })();

  const stats = [
    {
      label: 'Days Together',
      value: displayedDays.toLocaleString('en-US'),
      sub: `Since ${ANNIVERSARY_DATA.dates.weddingDisplay}`,
    },
    {
      label: 'Hours Together',
      value: displayedHours.toLocaleString('en-US'),
      sub: `${String(snapshot.remHours).padStart(2, '0')} hrs today`,
    },
    {
      label: 'Minutes Together',
      value: displayedMinutes.toLocaleString('en-US'),
      sub: `${String(snapshot.remMinutes).padStart(2, '0')} min · ${String(snapshot.remSeconds).padStart(2, '0')} sec`,
    },
  ];

  return (
    <div ref={containerRef} className="w-full">
      {/* Status Ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-10 inline-flex items-center gap-3 rounded-full border border-[#D8B56D]/35 bg-[#350B19]/45 px-5 py-2 text-center"
      >
        <span
          className={`h-2 w-2 rounded-full ${
            snapshot.phase === 'anniversary-day' ? 'animate-ping bg-[#D8B56D]' : 'bg-[#D8B56D]'
          }`}
        />
        <span className="text-[11px] tracking-[0.22em] text-[#FFF3E1]/90 uppercase sm:text-xs">
          {statusText}
        </span>
      </motion.div>

      {/* Counter Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
        {stats.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: idx * 0.12 }}
            className="group relative overflow-hidden rounded-2xl border border-[#D8B56D]/25 bg-gradient-to-b from-[#350B19]/40 to-[#100D12]/90 px-6 py-8 text-center transition-colors duration-500 hover:border-[#D8B56D]/60"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D8B56D]/60 to-transparent"
              aria-hidden="true"
            />
            <p className="font-serif-editorial text-4xl font-medium tracking-tight text-[#D8B56D] tabular-nums sm:text-5xl md:text-6xl">
              {item.value}
            </p>
            <p className="mt-3 text-xs font-medium tracking-[0.26em] text-[#FFF3E1] uppercase">
              {item.label}
            </p>
            <p className="mt-2 text-xs tracking-[0.12em] text-[#D98B9B]/80">{item.sub}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
