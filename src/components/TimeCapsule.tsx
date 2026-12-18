'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function TimeCapsule() {
  const [preset, setPreset] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [sealed, setSealed] = useState(false);
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSeal(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setError('');

    if (!message.trim()) {
      setError('Please write a few words in the box below before sending.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/reaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preset: preset || null, message: message.trim() || null }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not seal right now. Please try again.');
        setSaving(false);
        return;
      }
      setPersisted(Boolean(data.persisted));
      soundEngine.playCelebration();
      setSaving(false);
      setSealed(true);
    } catch {
      setError('Connection hiccup while sealing. Please try again.');
      setSaving(false);
    }
  }

  return (
    <section
      aria-label="Time Capsule"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-5 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="w-full max-w-lg text-center"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-candle/80">V · Time Capsule</p>
        <h2 className="mt-2 font-serif italic text-4xl sm:text-5xl text-cream">
          {SITE_CONTENT.timeCapsule.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-lavender/75">
          {SITE_CONTENT.timeCapsule.subheading}
        </p>

        <motion.div
          animate={
            sealed
              ? { scale: [1, 1.03, 0.98], boxShadow: '0 0 60px rgba(232,197,135,0.4)' }
              : { y: [0, -3, 0] }
          }
          transition={{ duration: sealed ? 1.0 : 5, repeat: sealed ? 0 : Infinity, ease: 'easeInOut' }}
          className="mt-8 rounded-3xl border border-candle/30 bg-[#0b1024]/85 backdrop-blur-xl p-7 shadow-2xl"
        >
          {sealed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8"
            >
              <div className="mx-auto w-12 h-12 rounded-full border border-candle/60 bg-candle/15 flex items-center justify-center text-candle text-xl">
                ✦
              </div>
              <p className="mt-5 font-serif italic text-2xl text-cream">
                {SITE_CONTENT.timeCapsule.sealedMessage}
              </p>
              <p className="mt-2 text-xs text-lavender/65">
                {persisted
                  ? 'Saved safely to the capsule.'
                  : 'Kept quietly in this session.'}
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSeal} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2.5">
                {SITE_CONTENT.timeCapsule.presets.map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={preset === p}
                    onClick={() => {
                      setPreset(preset === p ? '' : p);
                      if (error) setError('');
                    }}
                    className={`flex-1 min-h-[44px] px-4 py-2 rounded-full border text-xs sm:text-sm transition-colors ${
                      preset === p
                        ? 'border-candle bg-candle/20 text-cream'
                        : 'border-rosegold/25 bg-midnight/60 text-lavender/80 hover:border-rosegold/50'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                maxLength={600}
                required
                value={message}
                aria-label="Your message"
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                placeholder={SITE_CONTENT.timeCapsule.placeholder}
                className="w-full rounded-2xl border border-rosegold/25 bg-midnight/75 p-4 text-sm text-cream placeholder:text-lavender/40 focus:border-candle focus:outline-none"
              />

              {error && (
                <p role="alert" aria-live="polite" className="text-xs text-blush/90">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={saving}
                className="w-full min-h-[46px] rounded-full border border-candle/50 bg-candle/15 text-cream text-xs tracking-[0.2em] uppercase hover:bg-candle/25 disabled:opacity-50 transition-colors"
              >
                {saving ? 'Sending...' : error ? 'Try sending again' : 'Send quietly'}
              </button>
            </form>
          )}
        </motion.div>

        <p className="mt-10 text-xs text-lavender/50">
          {SITE_CONTENT.hiddenLayer.hint}
        </p>
      </motion.div>
    </section>
  );
}
