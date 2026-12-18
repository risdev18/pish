'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

interface HeartWord {
  text: string;
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  angle: number;
  size: number;
  color: string;
  targetAlpha: number;
  delay: number;
  duration: number;
  isOutline: boolean;
}

const PALETTE = [
  '216, 163, 157', // rosegold
  '244, 212, 215', // blush
  '242, 208, 150', // candle
  '245, 240, 230', // cream
];

// Parametric heart point normalized roughly to [-1, 1]
function heartPoint(t: number, scale = 1) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  return {
    nx: (x / 16.5) * scale,
    ny: ((y + 2.2) / 16.5) * scale,
  };
}

function buildHeartPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number) {
  ctx.beginPath();
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const { nx, ny } = heartPoint(t, 1);
    const px = cx + nx * rx;
    const py = cy + ny * ry;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export function MultilingualHeart({ onContinue }: { onContinue: () => void }) {
  const cfg = SITE_CONTENT.multilingualHeart;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);
  const [keyOpen, setKeyOpen] = useState(false);
  const [keyCode, setKeyCode] = useState('');
  const [loveUnlocked, setLoveUnlocked] = useState(false);

  const activePhrases = loveUnlocked ? cfg.lovePhrases : cfg.phrases;

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let words: HeartWord[] = [];
    const startTime = performance.now();

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width / 2;
      const cy = height * 0.48;
      const rx = Math.min(width * 0.44, 240);
      const ry = Math.min(height * 0.44, 235);
      const baseScale = width < 480 ? 0.88 : 1;

      const phrases = activePhrases;
      const built: HeartWord[] = [];
      let idx = 0;

      // 1. Dense interior rows clipped to heart shape
      const rowStep = width < 480 ? 11 : 13;
      for (let y = cy - ry * 0.92; y <= cy + ry * 0.96; y += rowStep) {
        const rowOffset = ((Math.round(y) % 2) * 28) - 18;
        let x = cx - rx * 1.05 + rowOffset;
        while (x < cx + rx * 1.05) {
          const phrase = phrases[idx % phrases.length];
          const fontSize = (idx % 3 === 0 ? 10.5 : idx % 3 === 1 ? 8.5 : 9.5) * baseScale;
          ctx.font = `400 ${fontSize}px Inter, system-ui, sans-serif`;
          const w = ctx.measureText(phrase).width;

          // Distance from center (for denser glow near middle & clear halo behind name)
          const dx = (x + w / 2 - cx) / rx;
          const dy = (y - cy) / ry;
          const distCenter = Math.hypot(dx, dy);

          // Skip words right over the "Piyusha" center badge
          if (Math.abs(dx) > 0.24 || Math.abs(dy + 0.02) > 0.14) {
            const angle = ((idx % 5) - 2) * 0.02;
            const driftAngle = Math.atan2(dy, dx);
            const driftDist = 28 + (idx % 5) * 14;
            built.push({
              text: phrase,
              tx: x + w / 2,
              ty: y,
              sx: x + w / 2 + Math.cos(driftAngle) * driftDist,
              sy: y + Math.sin(driftAngle) * driftDist + 14,
              angle,
              size: fontSize,
              color: PALETTE[idx % PALETTE.length],
              targetAlpha: distCenter < 0.55 ? 0.82 : 0.56,
              delay: 0.25 + (idx % 18) * 0.09,
              duration: 1.25,
              isOutline: false,
            });
          }

          x += w + (width < 480 ? 8 : 11);
          idx++;
        }
      }

      // 2. Crisp tangent-aligned perimeter phrases tracing the heart outline
      const outlineCount = width < 480 ? 22 : 28;
      for (let i = 0; i < outlineCount; i++) {
        const t = (i / outlineCount) * Math.PI * 2;
        const p = heartPoint(t, 0.99);
        const pNext = heartPoint(t + 0.05, 0.99);
        let angle = Math.atan2((pNext.ny - p.ny) * ry, (pNext.nx - p.nx) * rx);
        if (angle > Math.PI / 2 || angle < -Math.PI / 2) {
          angle += Math.PI;
        }
        const tx = cx + p.nx * rx;
        const ty = cy + p.ny * ry;
        const phrase = phrases[(i * 3) % phrases.length];
        built.push({
          text: phrase,
          tx,
          ty,
          sx: tx + p.nx * 44,
          sy: ty + p.ny * 44 + 18,
          angle,
          size: (i % 2 === 0 ? 11 : 9.5) * baseScale,
          color: PALETTE[(i + 1) % PALETTE.length],
          targetAlpha: 0.92,
          delay: (i % 10) * 0.08,
          duration: 1.15,
          isOutline: true,
        });
      }

      words = built;
    };

    setup();
    window.addEventListener('resize', setup);

    const draw = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height * 0.48;
      const rx = Math.min(width * 0.44, 240);
      const ry = Math.min(height * 0.44, 235);

      // Soft ambient heart glow behind everything
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(rx, ry) * 1.15);
      glow.addColorStop(0, 'rgba(216, 163, 157, 0.18)');
      glow.addColorStop(0.55, 'rgba(137, 146, 194, 0.07)');
      glow.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle breathing pulse after settling
      const pulse = elapsed > 2.6 ? 1 + Math.sin((elapsed - 2.6) * 1.8) * 0.012 : 1;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);
      ctx.translate(-cx, -cy);

      // Clipped interior words
      ctx.save();
      buildHeartPath(ctx, cx, cy, rx * 0.97, ry * 0.97);
      ctx.clip();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const w of words) {
        if (w.isOutline) continue;
        const p = Math.min(1, Math.max(0, (elapsed - w.delay) / w.duration));
        if (p <= 0) continue;
        const ease = 1 - Math.pow(1 - p, 3);
        const x = w.sx + (w.tx - w.sx) * ease;
        const y = w.sy + (w.ty - w.sy) * ease;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(w.angle);
        ctx.font = `400 ${w.size}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = `rgba(${w.color}, ${(w.targetAlpha * ease).toFixed(3)})`;
        ctx.fillText(w.text, 0, 0);
        ctx.restore();
      }
      ctx.restore();

      // Delicate glowing heart outline stroke
      const strokeAlpha = Math.min(0.28, elapsed * 0.14);
      buildHeartPath(ctx, cx, cy, rx, ry);
      ctx.strokeStyle = `rgba(216, 163, 157, ${strokeAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Tangent-aligned outline phrases
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const w of words) {
        if (!w.isOutline) continue;
        const p = Math.min(1, Math.max(0, (elapsed - w.delay) / w.duration));
        if (p <= 0) continue;
        const ease = 1 - Math.pow(1 - p, 3);
        const x = w.sx + (w.tx - w.sx) * ease;
        const y = w.sy + (w.ty - w.sy) * ease;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(w.angle);
        ctx.font = `500 ${w.size}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = `rgba(${w.color}, ${(w.targetAlpha * ease).toFixed(3)})`;
        ctx.fillText(w.text, 0, 0);
        ctx.restore();
      }

      // Soft dark halo right behind center name so "Piyusha" is crisp
      const centerHalo = ctx.createRadialGradient(cx, cy - ry * 0.03, 10, cx, cy - ry * 0.03, rx * 0.42);
      centerHalo.addColorStop(0, 'rgba(5, 8, 22, 0.88)');
      centerHalo.addColorStop(0.65, 'rgba(5, 8, 22, 0.52)');
      centerHalo.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = centerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy - ry * 0.03, rx * 0.42, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      if (!reduced && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onVis = () => {
      if (!document.hidden && !reduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    if (reduced) {
      draw(startTime + 4000);
    } else {
      rafId = requestAnimationFrame(draw);
    }
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', setup);
    };
  }, [activePhrases]);

  async function handleKeyChange(val: string) {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    setKeyCode(clean);
    if (clean.length === 4) {
      try {
        const res = await fetch('/api/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: clean, scope: 'heart' }),
        });
        if (res.ok) {
          soundEngine.playCelebration();
          setLoveUnlocked(true);
          setKeyOpen(false);
          setKeyCode('');
        } else {
          setKeyCode('');
        }
      } catch {
        setKeyCode('');
      }
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-3 py-12 overflow-hidden"
    >
      {/* Subtle upper star key (1818 unlocks the deeper heart words) */}
      <div className="absolute top-5 left-5 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setKeyOpen((v) => !v)}
          aria-label="Star key"
          title="Star key"
          className={`min-w-[44px] min-h-[44px] rounded-full border backdrop-blur-md flex items-center justify-center transition-colors ${
            loveUnlocked
              ? 'border-candle/60 bg-candle/15 text-candle'
              : 'border-rosegold/25 bg-[#0b1024]/70 text-cream/70 hover:text-candle'
          }`}
        >
          <span className="text-sm leading-none">✦</span>
        </button>

        {keyOpen && !loveUnlocked && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-1.5 rounded-full border border-rosegold/30 bg-[#0b1024]/90 backdrop-blur-md px-3 py-1.5"
          >
            <input
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              value={keyCode}
              onChange={(e) => handleKeyChange(e.target.value)}
              placeholder="••••"
              aria-label="Enter star key"
              className="w-14 bg-transparent text-center text-xs tracking-[0.3em] text-cream placeholder:text-lavender/40 focus:outline-none"
              autoFocus
            />
          </motion.div>
        )}
      </div>
      <div className="relative w-full max-w-2xl h-[420px] sm:h-[520px]">
        <canvas
          ref={canvasRef}
          aria-label="Heart formed from I love Piyusha in many languages"
          className="w-full h-full block"
        />

        {/* Soft glowing center name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 -mt-3 flex items-center justify-center text-center pointer-events-none"
        >
          <span
            className="font-serif italic text-3xl sm:text-5xl text-cream"
            style={{ textShadow: '0 0 28px rgba(242,208,150,0.75)' }}
          >
            {cfg.centerName}
          </span>
        </motion.div>
      </div>

      <div className="mt-4 min-h-[52px] flex items-center justify-center">
        {ready && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.7 }}
            onClick={() => {
              soundEngine.playChime(4);
              onContinue();
            }}
            className="min-h-[46px] px-8 py-3 rounded-full border border-rosegold/45 bg-rosegold/10 text-cream text-xs sm:text-sm tracking-[0.2em] uppercase hover:bg-rosegold/20 transition-colors"
          >
            {cfg.continueLabel}
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}
