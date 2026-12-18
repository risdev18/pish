'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: 'star' | 'orb' | 'petal';
  alpha: number;
  phase: number;
}

interface TrailDot {
  x: number;
  y: number;
  alpha: number;
  r: number;
}

export function AmbientLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let rafId = 0;

    const particles: Particle[] = [];
    const trail: TrailDot[] = [];

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    const count = w < 640 ? 36 : 56;
    for (let i = 0; i < count; i++) {
      const kind: Particle['kind'] = i % 10 === 0 ? 'petal' : i % 4 === 0 ? 'orb' : 'star';
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.14,
        vy: kind === 'petal' ? 0.16 + Math.random() * 0.18 : -0.07 - Math.random() * 0.1,
        size: kind === 'orb' ? 2.6 + Math.random() * 2.8 : 0.8 + Math.random() * 1.3,
        kind,
        alpha: 0.22 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
      });
    }

    function onPointerMove(e: PointerEvent) {
      if (isCoarsePointer || e.pointerType === 'touch') return;
      const target = e.target as HTMLElement | null;
      const overInteractive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursorRef.current.style.opacity = reduced || overInteractive ? '0' : '1';
      }
      if (!reduced && !overInteractive && trail.length < 18) {
        trail.push({ x: e.clientX, y: e.clientY, alpha: 0.45, r: 2.0 });
      }
    }

    function onPointerLeave() {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (!reduced) {
          p.x = (p.x + p.vx + w) % w;
          p.y = (p.y + p.vy + h) % h;
          p.phase += 0.014;
        }
        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));

        if (p.kind === 'petal') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase * 0.55);
          ctx.fillStyle = `rgba(242, 215, 217, ${(a * 0.4).toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 2.1, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'orb') {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          g.addColorStop(0, `rgba(232, 197, 135, ${(a * 0.42).toFixed(2)})`);
          g.addColorStop(1, 'rgba(232, 197, 135, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(245, 239, 230, ${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.alpha -= 0.028;
        t.y -= 0.25;
        if (t.alpha <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(200, 155, 140, ${t.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function onVisibilityChange() {
      if (!document.hidden && !reduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 -ml-2.5 -mt-2.5 w-5 h-5 rounded-full pointer-events-none z-50 opacity-0 transition-opacity duration-200"
        style={{
          background:
            'radial-gradient(circle, rgba(232,197,135,0.42) 0%, rgba(200,155,140,0.14) 55%, transparent 75%)',
        }}
      />
    </>
  );
}
