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
    for (let i = 0; i < 64; i++) {
      const kind: Particle['kind'] = i % 9 === 0 ? 'petal' : i % 4 === 0 ? 'orb' : 'star';
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: kind === 'petal' ? 0.18 + Math.random() * 0.2 : -0.08 - Math.random() * 0.12,
        size: kind === 'orb' ? 2.8 + Math.random() * 3 : 0.8 + Math.random() * 1.4,
        kind,
        alpha: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      });
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === 'touch') return;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursorRef.current.style.opacity = '1';
      }
      if (!reduced && trail.length < 24) {
        trail.push({ x: e.clientX, y: e.clientY, alpha: 0.55, r: 2.2 });
      }
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        p.phase += 0.015;
        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));

        if (p.kind === 'petal') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase * 0.6);
          ctx.fillStyle = `rgba(242, 215, 217, ${(a * 0.45).toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 2.2, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'orb') {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          g.addColorStop(0, `rgba(232, 197, 135, ${(a * 0.45).toFixed(2)})`);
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
        t.alpha -= 0.025;
        t.y -= 0.3;
        if (t.alpha <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(200, 155, 140, ${t.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) rafId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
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
        className="hidden md:block fixed top-0 left-0 -ml-3 -mt-3 w-6 h-6 rounded-full pointer-events-none z-50 opacity-0 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(232,197,135,0.45) 0%, rgba(200,155,140,0.15) 55%, transparent 75%)'
        }}
      />
    </>
  );
}
