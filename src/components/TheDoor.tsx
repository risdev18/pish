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
    if (!digits || loading) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: digits, scope: 'door' }),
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
      setTimeout(onUnlock, 850);
    } catch {
      setError('A small connection hiccup. Please try again.');
      setLoading(false);
    }
  }

  return (
    <section
      aria-label="Entrance"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-6 py-16 overflow-hidden"
    >
      {/* Subtle warm ambient halo behind title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-gradient-radial from-candle/12 via-rosegold/6 to-transparent blur-3xl"
        />
      </div>

      {/* Slow-moving constellation background */}
      <motion.svg
        viewBox="0 0 800 500"
        aria-hidden="true"
        animate={{ y: [-6, 6, -6], opacity: [0.22, 0.36, 0.22] }}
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
          [120, 160],
          [220, 120],
          [330, 210],
          [430, 145],
          [550, 235],
          [670, 175],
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
            <p className="text-[11px] tracking-[0.28em] uppercase text-candle/75 mb-4">
              For One Person
            </p>
            <motion.h1
              animate={{ opacity: [0.92, 1, 0.92] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="font-serif italic text-6xl sm:text-7xl tracking-wide text-cream"
              style={{ textShadow: '0 0 40px rgba(232,197,135,0.22)' }}
            >
              {SITE_CONTENT.herName}
            </motion.h1>

            <p className="mt-5 text-sm sm:text-base text-lavender/80 font-light leading-relaxed max-w-md mx-auto">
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
              className="mt-10 min-h-[46px] px-10 py-3 rounded-full border border-rosegold/45 bg-rosegold/10 text-cream text-xs sm:text-sm tracking-[0.24em] uppercase hover:bg-rosegold/20 hover:border-candle/60 transition-colors"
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
            className="relative z-10 w-full max-w-sm rounded-3xl border border-rosegold/25 bg-[#0c1124]/85 backdrop-blur-xl p-7 text-center shadow-2xl"
          >
            <label htmlFor="birthday-input" className="block font-serif italic text-2xl text-cream">
              {SITE_CONTENT.door.passwordLabel}
            </label>
            <p id="birthday-hint" className="mt-1.5 text-xs text-lavender/70 leading-relaxed">
              {SITE_CONTENT.door.passwordHint}
            </p>

            <input
              id="birthday-input"
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              aria-describedby="birthday-hint"
              aria-invalid={Boolean(error)}
              maxLength={6}
              value={digits}
              onChange={(e) => {
                setDigits(e.target.value.replace(/\D/g, ''));
                if (error) setError('');
              }}
              placeholder="••"
              className={`mt-5 w-full min-h-[48px] rounded-2xl border bg-midnight/80 px-4 text-center text-xl tracking-[0.35em] text-cream placeholder:text-lavender/35 focus:outline-none transition-colors ${
                error ? 'border-blush/70 focus:border-blush' : 'border-rosegold/30 focus:border-candle'
              }`}
              autoFocus
            />

            {error && (
              <motion.p
                role="alert"
                aria-live="polite"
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

            <button
              type="button"
              onClick={() => {
                setStep('landing');
                setError('');
              }}
              className="mt-3 min-h-[40px] px-4 text-[11px] tracking-[0.18em] uppercase text-lavender/55 hover:text-cream transition-colors"
            >
              ← Back
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Soft warm light expansion when password succeeds */}
      {expanding && (
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 18 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed z-50 w-24 h-24 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(232,197,135,0.45) 0%, rgba(216,163,157,0.18) 45%, rgba(5,8,22,0.96) 75%)',
          }}
        />
      )}
    </section>
  );
}
