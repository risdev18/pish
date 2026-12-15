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

function SwipeSection({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.35, y: 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.16 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="snap-start"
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
  const [secretOpen, setSecretOpen] = useState(false);

  function toggleAudio() {
    const nextMuted = soundEngine.toggleMute();
    if (!nextMuted) setAudioStarted(true);
    setMuted(nextMuted);
  }

  return (
    <main className="relative min-h-screen w-full">
      <AmbientLayer />
      <ChaandBaaliyanPlayer started={audioStarted} muted={muted} />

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
              <SwipeSection>
                <ConstellationOfYou onSecretTrigger={() => setSecretOpen(true)} />
              </SwipeSection>
              <SwipeSection>
                <LittleGravity />
              </SwipeSection>
              <SwipeSection>
                <TheQuietGame />
              </SwipeSection>
              <SwipeSection>
                <RoseSilhouette />
              </SwipeSection>
              <SwipeSection>
                <TheLetter onSecretTrigger={() => setSecretOpen(true)} />
              </SwipeSection>
              <SwipeSection>
                <JerseyReveal />
              </SwipeSection>
              <SwipeSection>
                <TimeCapsule />
              </SwipeSection>
              <SwipeSection>
                <FinalClosing />
              </SwipeSection>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <HiddenLayerModal open={secretOpen} onClose={() => setSecretOpen(false)} />
    </main>
  );
}
