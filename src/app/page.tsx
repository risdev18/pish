'use client';

import { AnimatePresence, motion } from 'framer-motion';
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

const SECTION_IDS = [
  'sec-constellation',
  'sec-gravity',
  'sec-game',
  'sec-rose',
  'sec-letter',
  'sec-jersey',
  'sec-capsule',
  'sec-closing',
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
      initial={{ opacity: 0.4, y: 20 }}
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
  const [activeSec, setActiveSec] = useState<string>(SECTION_IDS[0]);
  const [secretOpen, setSecretOpen] = useState(false);

  const nextSectionIdx = SECTION_IDS.indexOf(activeSec as (typeof SECTION_IDS)[number]) + 1;
  const nextSectionId =
    nextSectionIdx > 0 && nextSectionIdx < SECTION_IDS.length
      ? SECTION_IDS[nextSectionIdx]
      : null;

  function toggleAudio() {
    const nextMuted = soundEngine.toggleMute();
    if (!nextMuted) setAudioStarted(true);
    setMuted(nextMuted);
  }

  return (
    <main className="relative min-h-screen w-full">
      <AmbientLayer />
      <ChaandBaaliyanPlayer started={loaded && audioStarted} muted={muted} />

      <button
        type="button"
        onClick={toggleAudio}
        aria-label={muted ? 'Unmute ambient sound' : 'Mute ambient sound'}
        className="fixed top-5 right-5 z-40 min-w-[44px] min-h-[44px] rounded-full border border-rosegold/30 bg-[#0b1024]/75 backdrop-blur-md flex items-center justify-center text-cream/85 hover:text-candle transition-colors"
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-candle" />}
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
                <FinalClosing />
              </SwipeSection>

              {nextSectionId && (
                <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playChime(2);
                      setActiveSec(nextSectionId);
                      document.getElementById(nextSectionId)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="min-h-[44px] px-5 py-2 rounded-full border border-candle/45 bg-[#0b1024]/90 backdrop-blur-md text-cream text-[11px] sm:text-xs tracking-[0.18em] uppercase shadow-[0_8px_28px_rgba(0,0,0,0.6)] hover:border-candle hover:text-candle transition-colors flex items-center gap-2 whitespace-nowrap"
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
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <HiddenLayerModal open={secretOpen} onClose={() => setSecretOpen(false)} />
    </main>
  );
}
