'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function TheDoor({
  onUnlock,
  onAudioUnlock,
}: {
  onUnlock: () => void;
  onAudioUnlock?: () => void;
}) {
  const [step, setStep] = useState<'landing' | 'password'>('landing');
  const [digits, setDigits] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [expanding, setExpanding] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!digits) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: digits })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || SITE_CONTENT.door.wrongPasswordMessage);
        setLoading(false);
        return;
      }
      const isMuted = soundEngine.unlockAndPlay();
      if (!isMuted) onAudioUnlock?.();
      soundEngine.playCelebration();
      setExpanding(true);
      setTimeout(onUnlock, 950);
    } catch {
      setError('A small connection hiccup. Please try again.');
      setLoading(false);
    }
  }

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 overflow-hidden">
      {/* Slow-moving constellation background */}
      <motion.svg
        viewBox="0 0 800 500"
        aria-hidden="true"
        animate={{ y: [-6, 6, -6], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-30"
      >
        <polyline
          fill="none"
          stroke="rgba(232,197,135,0.35)"
          strokeWidth="0.9"
          points="120,160 220,120 330,210 430,145 550,235 670,175"
        />
        {[
          [120, 160], [220, 120], [330, 210], [430, 145], [550, 235], [670, 175]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.5" fill="#E8C587" />
        ))}
      </motion.svg>

      <AnimatePresence mode="wait">
        {step === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.97, filter: 'blur(6px)' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-lg text-center"
          >
            <motion.h1
              animate={{ opacity: [0.92, 1, 0.92] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="font-serif italic text-6xl sm:text-7xl tracking-wide text-cream"
              style={{ textShadow: '0 0 40px rgba(232,197,135,0.22)' }}
            >
              {SITE_CONTENT.herName}
            </motion.h1>

            <p className="mt-5 text-sm sm:text-base text-lavender/80 font-light leading-relaxed">
              {SITE_CONTENT.door.subtitle}
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const isMuted = soundEngine.unlockAndPlay();
                if (!isMuted) onAudioUnlock?.();
                soundEngine.playChime(1);
                setStep('password');
              }}
              className="mt-10 min-h-[46px] px-9 py-3 rounded-full border border-rosegold/40 bg-rosegold/10 text-cream text-sm tracking-[0.2em] uppercase hover:bg-rosegold/20 transition-colors"
            >
              {SITE_CONTENT.door.enterLabel}
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="password"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-sm rounded-3xl border border-rosegold/25 bg-[#0c1124]/80 backdrop-blur-xl p-7 text-center shadow-2xl"
          >
            <label htmlFor="birthday-input" className="block font-serif italic text-2xl text-cream">
              {SITE_CONTENT.door.passwordLabel}
            </label>
            <p className="mt-1.5 text-xs text-lavender/70">{SITE_CONTENT.door.passwordHint}</p>

            <input
              id="birthday-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              value={digits}
              onChange={(e) => setDigits(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="••••"
              className="mt-5 w-full min-h-[48px] rounded-2xl border border-rosegold/30 bg-midnight/80 px-4 text-center text-xl tracking-[0.35em] text-candle placeholder:text-lavender/30 focus:border-candle focus:outline-none"
            />

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-xs text-blush/90"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading || !digits}
              className="mt-5 w-full min-h-[46px] rounded-full bg-rosegold/20 border border-rosegold/50 text-cream text-sm tracking-widest uppercase hover:bg-rosegold/30 disabled:opacity-40 transition-colors"
            >
              {loading ? 'Opening...' : 'Unlock'}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Soft opening doorway when password succeeds */}
      {expanding && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scaleY: 0.2 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute inset-y-0 w-1.5 bg-candle/90 blur-[2px] shadow-[0_0_40px_rgba(232,197,135,0.95)]"
          />
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: '-55%' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#050816] border-r border-candle/40"
          />
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: '55%' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#050816] border-l border-candle/40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.95, scale: 2.8 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="w-72 h-72 rounded-full bg-gradient-radial from-candle/50 via-rosegold/25 to-transparent blur-2xl"
          />
        </div>
      )}
    </section>
  );
}
