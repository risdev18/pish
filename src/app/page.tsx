'use client';

import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { AmbientLayer } from '@/components/AmbientLayer';
import { NameLoader } from '@/components/NameLoader';
import { TheDoor } from '@/components/TheDoor';
import { TerminalReveal } from '@/components/TerminalReveal';
import { MultilingualHeart } from '@/components/MultilingualHeart';
import { ConstellationOfYou } from '@/components/ConstellationOfYou';
import { LittleGravity } from '@/components/LittleGravity';
import { TheQuietGame } from '@/components/TheQuietGame';
import { RoseSilhouette } from '@/components/RoseSilhouette';
import { TheLetter } from '@/components/TheLetter';
import { JerseyReveal } from '@/components/JerseyReveal';
import { TimeCapsule } from '@/components/TimeCapsule';
import { FinalClosing } from '@/components/FinalClosing';
import { ChaandBaaliyanPlayer } from '@/components/ChaandBaaliyanPlayer';
import { HiddenLayerModal } from '@/components/HiddenLayerModal';
import { soundEngine } from '@/lib/soundEngine';

type Stage = 'door' | 'terminal' | 'heart' | 'universe';

const CHAPTERS = [
  { id: 'sec-constellation', num: '01', label: 'Constellation' },
  { id: 'sec-gravity', num: '02', label: 'Little Gravity' },
  { id: 'sec-game', num: '03', label: 'Quiet Game' },
  { id: 'sec-rose', num: '04', label: 'A Rose' },
  { id: 'sec-letter', num: '05', label: 'The Letter' },
  { id: 'sec-jersey', num: '06', label: 'Number 18' },
  { id: 'sec-capsule', num: '07', label: 'Time Capsule' },
  { id: 'sec-closing', num: '08', label: 'Closing' },
] as const;

function SwipeSection({
  id,
  onVisible,
  children,
}: {
  id: string;
  onVisible?: (id: string) => void;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0.4, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={() => onVisible?.(id)}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const [stage, setStage] = useState<Stage>('door');
  const [muted, setMuted] = useState(false);
  const [audioStarted, setAudioStarted] = useState(true);
  const [activeSec, setActiveSec] = useState<string>(CHAPTERS[0].id);
  const [chapterMenuOpen, setChapterMenuOpen] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  const activeIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeSec)
  );
  const activeChapter = CHAPTERS[activeIdx] || CHAPTERS[0];
  const nextChapter = activeIdx + 1 < CHAPTERS.length ? CHAPTERS[activeIdx + 1] : null;

  function toggleAudio() {
    const nextMuted = soundEngine.toggleMute();
    if (!nextMuted) setAudioStarted(true);
    setMuted(nextMuted);
  }

  function jumpToSection(id: string) {
    setActiveSec(id);
    setChapterMenuOpen(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }

  return (
    <main className="relative min-h-screen w-full">
      <AmbientLayer />
      <ChaandBaaliyanPlayer started={loaded && audioStarted} muted={muted} />

      {/* Discreet top progress hairline in universe stage */}
      {loaded && stage === 'universe' && (
        <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-cream/5 pointer-events-none">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-full bg-gradient-to-r from-rosegold via-candle to-lavender"
          />
        </div>
      )}

      {/* Discreet chapter indicator + quick chapter switcher */}
      {loaded && stage === 'universe' && (
        <div className="fixed top-5 left-5 z-40">
          <button
            type="button"
            onClick={() => setChapterMenuOpen((v) => !v)}
            aria-expanded={chapterMenuOpen}
            aria-label={`Chapter ${activeChapter.num} of 08: ${activeChapter.label}`}
            className="min-h-[44px] px-4 rounded-full border border-rosegold/25 bg-[#0b1024]/75 backdrop-blur-md text-[11px] tracking-[0.2em] uppercase text-cream/80 hover:border-candle/50 hover:text-candle transition-colors flex items-center gap-2"
          >
            <span className="text-candle font-medium">{activeChapter.num}</span>
            <span className="text-cream/30">/</span>
            <span className="text-lavender/65">08</span>
            <span className="hidden sm:inline text-cream/70 ml-1">· {activeChapter.label}</span>
          </button>

          <AnimatePresence>
            {chapterMenuOpen && (
              <motion.nav
                aria-label="Chapters"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="mt-2 w-52 rounded-2xl border border-rosegold/25 bg-[#0b1024]/95 backdrop-blur-xl p-2 shadow-2xl"
              >
                {CHAPTERS.map((ch) => {
                  const isCurrent = ch.id === activeSec;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playChime(1);
                        jumpToSection(ch.id);
                      }}
                      className={`w-full min-h-[40px] px-3 py-1.5 rounded-xl text-left text-xs tracking-wider flex items-center gap-2.5 transition-colors ${
                        isCurrent
                          ? 'bg-candle/15 text-candle'
                          : 'text-cream/75 hover:bg-cream/5 hover:text-cream'
                      }`}
                    >
                      <span className="text-[10px] opacity-70">{ch.num}</span>
                      <span>{ch.label}</span>
                    </button>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Clear, accessible sound toggle */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={!muted}
        aria-label={muted ? 'Unmute ambient sound' : 'Mute ambient sound'}
        title={muted ? 'Sound off — tap to play' : 'Sound on — tap to mute'}
        className={`fixed top-5 right-5 z-40 min-w-[44px] min-h-[44px] px-3 rounded-full border backdrop-blur-md flex items-center justify-center gap-1.5 transition-colors ${
          muted
            ? 'border-rosegold/25 bg-[#0b1024]/75 text-cream/70 hover:text-cream'
            : 'border-candle/45 bg-[#0b1024]/80 text-candle hover:border-candle'
        }`}
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-candle" />}
        <span className="hidden sm:inline text-[10px] tracking-[0.18em] uppercase">
          {muted ? 'Muted' : 'Sound'}
        </span>
      </button>

      <AnimatePresence mode="wait">
        {!loaded && <NameLoader key="loader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <AnimatePresence mode="wait">
          {stage === 'door' && (
            <motion.div
              key="door"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.7 }}
            >
              <TheDoor
                onUnlock={() => setStage('terminal')}
                onAudioUnlock={() => {
                  setAudioStarted(true);
                  setMuted(false);
                }}
              />
            </motion.div>
          )}

          {stage === 'terminal' && (
            <TerminalReveal key="terminal" onComplete={() => setStage('heart')} />
          )}

          {stage === 'heart' && (
            <MultilingualHeart
              key="heart"
              onContinue={() => {
                setStage('universe');
                soundEngine.setSection('constellation');
              }}
            />
          )}

          {stage === 'universe' && (
            <motion.div
              key="universe"
              initial={{ opacity: 0, filter: 'blur(8px)', scale: 0.98 }}
              animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <SwipeSection id="sec-constellation" onVisible={setActiveSec}>
                <ConstellationOfYou onSecretTrigger={() => setSecretOpen(true)} />
              </SwipeSection>
              <SwipeSection id="sec-gravity" onVisible={setActiveSec}>
                <LittleGravity />
              </SwipeSection>
              <SwipeSection id="sec-game" onVisible={setActiveSec}>
                <TheQuietGame />
              </SwipeSection>
              <SwipeSection id="sec-rose" onVisible={setActiveSec}>
                <RoseSilhouette />
              </SwipeSection>
              <SwipeSection id="sec-letter" onVisible={setActiveSec}>
                <TheLetter onSecretTrigger={() => setSecretOpen(true)} />
              </SwipeSection>
              <SwipeSection id="sec-jersey" onVisible={setActiveSec}>
                <JerseyReveal />
              </SwipeSection>
              <SwipeSection id="sec-capsule" onVisible={setActiveSec}>
                <TimeCapsule />
              </SwipeSection>
              <SwipeSection id="sec-closing" onVisible={setActiveSec}>
                <FinalClosing onRevisit={() => jumpToSection('sec-constellation')} />
              </SwipeSection>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {loaded && stage === 'universe' && nextChapter && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
          <button
            type="button"
            onClick={() => {
              soundEngine.playChime(2);
              jumpToSection(nextChapter.id);
            }}
            className="min-h-[44px] px-5 py-2 rounded-full border border-candle/50 bg-[#0b1024]/90 backdrop-blur-md text-cream text-[11px] sm:text-xs tracking-[0.18em] uppercase shadow-[0_8px_28px_rgba(0,0,0,0.6)] hover:border-candle hover:text-candle transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <span>Scroll or tap</span>
            <motion.span
              animate={{ y: [0, 3.5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-candle text-sm leading-none"
            >
              ↓
            </motion.span>
          </button>
        </div>
      )}

      <HiddenLayerModal open={secretOpen} onClose={() => setSecretOpen(false)} />
    </main>
  );
}
