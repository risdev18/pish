'use client';

export type UniverseSection =
  | 'door'
  | 'constellation'
  | 'gravity'
  | 'game'
  | 'letter'
  | 'capsule';

// "Chaand Baaliyan" inspired breezy acoustic progression in F major (F - Dm - Bb - C)
// Each step = 1 eighth-note (approx 240ms at ~125 BPM feel, gentle swing)
const PROGRESSION: { chord: number[]; melody: (number | null)[] }[] = [
  // Bar 1: F major ("Dekhun main tujhe ya dekhun...")
  {
    chord: [174.61, 220.0, 261.63, 349.23], // F3, A3, C4, F4
    melody: [440.0, null, 440.0, 392.0, 349.23, null, 392.0, 440.0],
  },
  // Bar 2: Dm7 ("...qudarat ke nazaare, mushkilon mein hai...")
  {
    chord: [146.83, 220.0, 261.63, 349.23], // D3, A3, C4, F4
    melody: [523.25, null, 440.0, 392.0, 349.23, null, 293.66, null],
  },
  // Bar 3: Bb major ("...chaandi sau taka bilauri...")
  {
    chord: [116.54, 174.61, 233.08, 293.66], // Bb2, F3, Bb3, D4
    melody: [293.66, 349.23, 392.0, null, 440.0, 466.16, 440.0, 392.0],
  },
  // Bar 4: C major ("...Chaand baaliyan...")
  {
    chord: [130.81, 196.0, 261.63, 329.63], // C3, G3, C4, E4
    melody: [440.0, null, 523.25, 440.0, 392.0, null, 349.23, null],
  },
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private busGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private muted = false;
  private userMutedManually = false;
  private section: UniverseSection = 'door';
  private loopTimer: ReturnType<typeof setInterval> | null = null;
  private barIdx = 0;
  private beatIdx = 0;

  isMuted() {
    return this.muted;
  }

  private ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();

      this.busGain = this.ctx.createGain();
      this.busGain.gain.value = 1.0;

      // Subtle warm delay/reverb tail so it sounds acoustic & dreamy, never dry 8-bit
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.28;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.22;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1300;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 3.5;

      // Dry path
      this.busGain.connect(this.masterGain);
      // Wet echo path
      this.busGain.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delay);
      delayFilter.connect(this.masterGain);

      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlockAndPlay(): boolean {
    if (this.userMutedManually) return this.muted;
    this.muted = false;
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      const targetGain = this.section === 'letter' ? 0.92 : 0.82;
      this.masterGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.15);
    }
    return this.muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    this.userMutedManually = this.muted;
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      const targetGain = this.muted ? 0 : this.section === 'letter' ? 0.92 : 0.82;
      this.masterGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.15);
    }
    return this.muted;
  }

  setSection(next: UniverseSection) {
    this.section = next;
    if (!this.muted && this.ctx && this.masterGain) {
      const target = next === 'letter' ? 0.92 : 0.82;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.45);
    }
  }

  /** Warm acoustic felt-piano note (sine fundamental + soft overtone, no harsh game waves) */
  private playFeltPiano(freq: number, when: number, peak = 0.28, decay = 0.9) {
    if (!this.ctx || !this.busGain) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, when);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, when);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.14;

    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(peak, when + 0.028);
    g.gain.exponentialRampToValueAtTime(0.0001, when + decay);

    osc1.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(this.busGain);

    osc1.start(when);
    osc2.start(when);
    osc1.stop(when + decay + 0.05);
    osc2.stop(when + decay + 0.05);
  }

  /** Gentle staggered ukulele / acoustic guitar chord strum */
  private playAcousticStrum(chord: number[], when: number, peak = 0.085) {
    if (!this.ctx || !this.busGain) return;
    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.busGain) return;
      const t = when + idx * 0.022;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, t);
      filter.frequency.exponentialRampToValueAtTime(420, t + 0.65);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);

      osc.connect(filter);
      filter.connect(g);
      g.connect(this.busGain);

      osc.start(t);
      osc.stop(t + 1.0);
    });
  }

  playChime(index = 0) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const scale = [349.23, 392.0, 440.0, 523.25, 587.33]; // F major pentatonic
    const freq = scale[Math.abs(index) % scale.length];
    this.playFeltPiano(freq, ctx.currentTime, 0.24, 0.85);
  }

  /** Warm celebratory flourish + soft cheering/applause shimmer */
  playCelebration() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    // Ascending F major sparkle
    const notes = [349.23, 440.0, 523.25, 698.46, 880.0];
    notes.forEach((freq, i) => {
      this.playFeltPiano(freq, now + i * 0.08, 0.26, 1.1);
    });

    // Soft warm cheering/applause-like shimmer
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 1.35);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.06;
      const flutter = 0.55 + 0.45 * Math.sin((i / sampleRate) * 26);
      data[i] = (b0 + b1) * flutter;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1050, now);
    bandpass.Q.value = 0.9;

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now + 0.05);
    nGain.gain.exponentialRampToValueAtTime(0.24, now + 0.3);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    noise.connect(bandpass);
    bandpass.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now + 0.05);
    noise.stop(now + 1.45);
  }

  private startLoop() {
    if (this.loopTimer) return;

    const tick = () => {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const bar = PROGRESSION[this.barIdx % PROGRESSION.length];

      // Acoustic ukulele strum on beats 0, 3, and 5 for that breezy Chaand Baaliyan groove
      if (this.beatIdx === 0 || this.beatIdx === 3 || this.beatIdx === 5) {
        this.playAcousticStrum(bar.chord, now, this.beatIdx === 0 ? 0.09 : 0.065);
      }

      // Soft felt-piano melody line
      const note = bar.melody[this.beatIdx];
      if (note) {
        this.playFeltPiano(note, now, 0.25, 0.78);
      }

      this.beatIdx += 1;
      if (this.beatIdx >= 8) {
        this.beatIdx = 0;
        this.barIdx = (this.barIdx + 1) % PROGRESSION.length;
      }
    };

    tick();
    this.loopTimer = setInterval(tick, 245);
  }
}

export const soundEngine = new SoundEngine();
