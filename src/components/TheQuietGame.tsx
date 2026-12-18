'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useMemo, useState } from 'react';
import { SITE_CONTENT, QuietPair } from '@/config/content';
import { soundEngine } from '@/lib/soundEngine';

interface CardItem {
  uid: number;
  pair: QuietPair;
}

export function TheQuietGame() {
  const pairs = SITE_CONTENT.quietGame.pairs;
  const deck = useMemo<CardItem[]>(() => {
    const raw = [...pairs, ...pairs].map((pair, uid) => ({ uid, pair }));
    return raw.sort((a, b) => ((a.uid * 7 + 3) % 11) - ((b.uid * 5 + 1) % 11));
  }, [pairs]);

  const [openUids, setOpenUids] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [lastLine, setLastLine] = useState<string>('Touch any glowing symbol to begin.');
  const [busy, setBusy] = useState(false);

  function handleFlip(card: CardItem) {
    if (busy || openUids.includes(card.uid) || matchedIds.includes(card.pair.id)) return;
    soundEngine.playChime(card.uid);

    const nextOpen = [...openUids, card.uid];
    setOpenUids(nextOpen);

    if (nextOpen.length === 2) {
      setBusy(true);
      const first = deck.find((d) => d.uid === nextOpen[0])!;
      if (first.pair.id === card.pair.id) {
        const nextMatched = [...matchedIds, card.pair.id];
        if (nextMatched.length === pairs.length) {
          soundEngine.playCelebration();
        } else {
          soundEngine.playChime(4);
        }
        setMatchedIds(nextMatched);
        setLastLine(card.pair.line);
        setOpenUids([]);
        setBusy(false);
      } else {
        setTimeout(() => {
          setOpenUids([]);
          setBusy(false);
        }, 680);
      }
    }
  }

  const allMatched = matchedIds.length === pairs.length;

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="max-w-xl text-center"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-candle/80">III · The Quiet Game</p>
        <h2 className="mt-2 font-serif italic text-4xl sm:text-5xl text-cream">
          {SITE_CONTENT.quietGame.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-lavender/75">
          {SITE_CONTENT.quietGame.subheading}
        </p>
      </motion.div>

      {/* Mini progress constellation */}
      <div className="mt-6 flex items-center gap-3">
        {pairs.map((p) => {
          const lit = matchedIds.includes(p.id);
          return (
            <span
              key={p.id}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                lit ? 'bg-candle shadow-[0_0_12px_rgba(232,197,135,0.9)] scale-125' : 'bg-cream/20'
              }`}
            />
          );
        })}
        <span className="ml-2 text-[11px] tracking-[0.18em] uppercase text-lavender/65">
          {matchedIds.length} / {pairs.length}
        </span>
      </div>

      <div className="mt-7 grid grid-cols-4 gap-3 sm:gap-4 w-full max-w-md">
        {deck.map((card) => {
          const isOpen = openUids.includes(card.uid);
          const isMatched = matchedIds.includes(card.pair.id);
          return (
            <motion.button
              key={card.uid}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => handleFlip(card)}
              aria-label={card.pair.label}
              className={`aspect-square rounded-2xl border flex items-center justify-center text-2xl transition-all duration-300 ${
                isMatched
                  ? 'border-candle/70 bg-candle/15 text-candle shadow-[0_0_24px_rgba(232,197,135,0.25)]'
                  : isOpen
                  ? 'border-rosegold bg-rosegold/20 text-cream'
                  : 'border-rosegold/25 bg-[#0c1226]/75 text-lavender/50 hover:border-rosegold/50'
              }`}
            >
              {isOpen || isMatched ? card.pair.symbol : '·'}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-7 min-h-[72px] max-w-lg text-center px-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={allMatched ? 'done' : lastLine}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`font-serif italic text-xl ${allMatched ? 'text-candle' : 'text-cream/90'}`}
          >
            {allMatched ? SITE_CONTENT.quietGame.hiddenMessage : lastLine}
          </motion.p>
        </AnimatePresence>
        {allMatched && (
          <button
            type="button"
            onClick={() => {
              setMatchedIds([]);
              setOpenUids([]);
              setLastLine('Touch any glowing symbol to begin.');
            }}
            className="mt-4 min-h-[40px] px-5 py-1.5 rounded-full border border-rosegold/30 text-[11px] tracking-[0.18em] uppercase text-lavender/75 hover:text-cream transition-colors"
          >
            Play again
          </button>
        )}
      </div>
    </section>
  );
}
