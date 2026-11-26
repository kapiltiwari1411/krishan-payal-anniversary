import { useMemo } from 'react';

interface RoseParticlesProps {
  reducedMotion?: boolean;
}

export function RoseParticles({ reducedMotion = false }: RoseParticlesProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 96}%`,
        size: 12 + (i % 4) * 4,
        duration: `${11 + (i % 6) * 2.4}s`,
        delay: `${-(i * 1.3)}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (28 + (i % 5) * 14)}px`,
        color: i % 3 === 0 ? '#D98B9B' : i % 2 === 0 ? '#7A1937' : '#531024',
      })),
    [],
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, rgba(53, 11, 25, 0.85) 0%, #100D12 72%)',
      }}
      aria-hidden="true"
    >
      {/* Subtle golden glow */}
      <div
        className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{ background: 'rgba(216, 181, 109, 0.12)' }}
      />

      {!reducedMotion &&
        petals.map((petal) => (
          <span
            key={petal.id}
            className="css-petal absolute -top-8 block rounded-tl-full rounded-br-full opacity-60"
            style={
              {
                left: petal.left,
                width: `${petal.size}px`,
                height: `${petal.size * 1.3}px`,
                background: `linear-gradient(135deg, ${petal.color}, #290713)`,
                boxShadow: '0 0 12px rgba(217, 139, 155, 0.18)',
                '--duration': petal.duration,
                '--delay': petal.delay,
                '--drift': petal.drift,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
}
