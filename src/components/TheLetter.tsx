'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

export function TheLetter({ onSecretTrigger }: { onSecretTrigger: () => void }) {
  const fullText = SITE_CONTENT.letter.body;
  const [visibleChars, setVisibleChars] = useState(0);
  const [inView, setInView] = useState(false);
  const sigTaps = useRef(0);

  useEffect(() => {
    if (!inView) return;
    soundEngine.setSection('letter');
    if (visibleChars >= fullText.length) return;
    const t = setTimeout(() => {
      setVisibleChars((c) => Math.min(fullText.length, c + 3));
    }, 22);
    return () => clearTimeout(t);
  }, [inView, visibleChars, fullText.length]);

  function handleSignatureTap() {
    sigTaps.current += 1;
    soundEngine.playChime(sigTaps.current);
    if (sigTaps.current >= 3) {
      sigTaps.current = 0;
      onSecretTrigger();
    }
  }

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-24">
      <motion.article
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => soundEngine.setSection('constellation')}
        viewport={{ amount: 0.35 }}
        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="letter-paper w-full max-w-2xl rounded-3xl p-7 sm:p-12"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-candle/80">IV · The Letter</p>
        <h2 className="mt-2 font-serif italic text-3xl sm:text-4xl text-cream">
          {SITE_CONTENT.letter.salutation}
        </h2>

        <div className="mt-6 whitespace-pre-line font-sans text-sm sm:text-base leading-relaxed text-cream/90 min-h-[220px]">
          {fullText.slice(0, visibleChars)}
          {visibleChars < fullText.length && (
            <span className="inline-block w-0.5 h-4 ml-0.5 bg-candle animate-pulse align-middle" />
          )}
        </div>

        <button
          type="button"
          onClick={handleSignatureTap}
          className="mt-8 block ml-auto font-serif italic text-lg text-rosegold hover:text-candle transition-colors cursor-pointer"
          title="Tap gently"
        >
          {SITE_CONTENT.letter.signature}
        </button>
      </motion.article>
    </section>
  );
}
