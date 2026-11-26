import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface HeartFloat {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  phase: number;
}

export function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const particles: Particle[] = [];
    const hearts: HeartFloat[] = [];
    const palette = ['#D8B56D', '#FFF3E1', '#D98B9B', '#F0D59B'];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = () => {
      if (width === 0 || height === 0) return;
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.14 + Math.random() * 0.42);
      const count = width < 640 ? 28 : 46;
      const baseColor = palette[Math.floor(Math.random() * palette.length)];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = 1.1 + Math.random() * 2.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.01,
          color: i % 3 === 0 ? '#FFF3E1' : baseColor,
          size: 1.4 + Math.random() * 1.6,
        });
      }
    };

    const initHearts = () => {
      hearts.length = 0;
      const count = width < 640 ? 10 : 18;
      for (let i = 0; i < count; i++) {
        hearts.push({
          x: Math.random() * (width || 800),
          y: Math.random() * (height || 600),
          vy: -(0.35 + Math.random() * 0.45),
          vx: (Math.random() - 0.5) * 0.2,
          size: 7 + Math.random() * 7,
          alpha: 0.18 + Math.random() * 0.35,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const drawHeart = (x: number, y: number, size: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 20, size / 20);
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.bezierCurveTo(-10, -4, -14, -12, -6, -15);
      ctx.bezierCurveTo(-2, -16, 0, -12, 0, -10);
      ctx.bezierCurveTo(0, -12, 2, -16, 6, -15);
      ctx.bezierCurveTo(14, -12, 10, -4, 0, 6);
      ctx.closePath();
      ctx.fillStyle = `rgba(217, 139, 155, ${alpha})`;
      ctx.fill();
      ctx.restore();
    };

    resize();
    initHearts();
    spawnBurst();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    let frameTick = 0;
    const render = () => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      frameTick += 1;
      ctx.clearRect(0, 0, width, height);

      if (frameTick % 85 === 0) {
        spawnBurst();
      }

      // Draw floating hearts
      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];
        h.y += h.vy;
        h.x += h.vx + Math.sin(frameTick * 0.02 + h.phase) * 0.25;
        if (h.y < -24) {
          h.y = height + 24;
          h.x = Math.random() * width;
        }
        drawHeart(h.x, h.y, h.size, h.alpha);
      }

      // Draw golden firework embers
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.022;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    window.addEventListener('resize', resize, { passive: true });
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  );
}
