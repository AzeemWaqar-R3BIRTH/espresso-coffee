// Mobile-first procedural Web Audio synthesizer for Rex Media x Espresso.
// Pure Web Audio API synthesis (zero external audio file fetches, zero white-noise loops).
// Features iOS/iPadOS/Android hardware-mute bypass via navigator.audioSession + 1-sample silent PCM WAV unlock.

// 1-sample silent 8kHz 8-bit PCM WAV data URI for synchronous mobile gesture audio unlock
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

// Lush Rhodes / kalimba chord voicings (Hz) mapped to the 8 core services (01..08)
const SERVICE_CHORD_VOICINGS: number[][] = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // 01 Cmaj9 (Cinema Reels)
  [293.66, 349.23, 440.0, 523.25, 659.25], // 02 Dm9 (Art Direction)
  [329.63, 392.0, 493.88, 587.33, 739.99], // 03 Em9 (PR & Press)
  [349.23, 440.0, 523.25, 659.25, 783.99], // 04 Fmaj9 (Performance Ads)
  [392.0, 493.88, 587.33, 698.46, 880.0],  // 05 G13 (4 Branch Maps)
  [220.0, 261.63, 329.63, 392.0, 493.88],  // 06 Am9 (SEO & AI GEO)
  [246.94, 293.66, 369.99, 440.0, 587.33], // 07 Bm7add11 (Direct Web UX)
  [261.63, 329.63, 440.0, 493.88, 659.25], // 08 Cmaj13 (Attribution)
];

// Subtle 4-chord warm editorial ambient pad progression
const AMBIENT_PAD_CHORDS: number[][] = [
  [130.81, 196.0, 246.94, 329.63], // Cmaj7
  [110.0, 164.81, 220.0, 261.63],  // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [146.83, 220.0, 261.63, 349.23], // Dm7
];

class RexAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delaySend: GainNode | null = null;
  private ambientTimer: number | null = null;
  private ambientChordIdx = 0;
  private unlocked = false;
  private enabled = false;

  private configureAudioSession(): void {
    try {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession && 'type' in nav.audioSession) {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Safe fallback when browser does not expose audioSession API
    }
  }

  private playSilentWavUnlock(): void {
    try {
      const audio = new Audio(SILENT_WAV_DATA_URI);
      audio.volume = 0.01;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore autoplay restriction if triggered outside gesture
        });
      }
    } catch {
      // Safe fallback
    }
  }

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.18;

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.value = 2400;
    warmthFilter.Q.value = 0.7;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.42;

    // Warm room delay return
    const delayNode = ctx.createDelay(1.0);
    delayNode.delayTime.value = 0.28;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.24;
    const delayTone = ctx.createBiquadFilter();
    delayTone.type = 'lowpass';
    delayTone.frequency.value = 1350;
    const delaySend = ctx.createGain();
    delaySend.gain.value = 0.26;

    warmthFilter.connect(compressor);
    warmthFilter.connect(delaySend);
    delaySend.connect(delayNode);
    delayNode.connect(delayTone);
    delayTone.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayTone.connect(compressor);

    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.filterNode = warmthFilter;
    this.masterGain = masterGain;
    this.delaySend = delaySend;
    return ctx;
  }

  /**
   * Synchronously unlocks Web Audio inside the user's first tap/click gesture.
   */
  public unlockAndSetEnabled(nextEnabled: boolean): void {
    this.enabled = nextEnabled;
    if (!nextEnabled) {
      this.stopAmbientLoop();
      return;
    }

    this.configureAudioSession();
    if (!this.unlocked) {
      this.playSilentWavUnlock();
      this.unlocked = true;
    }

    const ctx = this.ensureGraph();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    this.playSoftChime([392.0, 587.33, 783.99], 0.11, 0.75);
    this.startAmbientLoop();
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private playRhodesVoice(freq: number, startTime: number, duration: number, velocity: number): void {
    if (!this.ctx || !this.filterNode) return;
    const ctx = this.ctx;

    const oscFundamental = ctx.createOscillator();
    const oscTine = ctx.createOscillator();
    const gain = ctx.createGain();
    const tineGain = ctx.createGain();

    oscFundamental.type = 'triangle';
    oscFundamental.frequency.setValueAtTime(freq, startTime);

    oscTine.type = 'sine';
    oscTine.frequency.setValueAtTime(freq * 2, startTime);

    tineGain.gain.setValueAtTime(velocity * 0.28, startTime);
    tineGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.28, duration * 0.45));

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscFundamental.connect(gain);
    oscTine.connect(tineGain);
    tineGain.connect(gain);
    gain.connect(this.filterNode);

    oscFundamental.start(startTime);
    oscTine.start(startTime);
    oscFundamental.stop(startTime + duration + 0.04);
    oscTine.stop(startTime + duration + 0.04);
  }

  private playSoftChime(freqs: number[], velocity: number, duration: number): void {
    if (!this.enabled) return;
    const ctx = this.ensureGraph();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    freqs.forEach((f, idx) => {
      this.playRhodesVoice(f, now + idx * 0.045, duration, velocity);
    });
  }

  /**
   * Lush Rhodes / kalimba chord voicing unique to each of the 8 service stations.
   */
  public playServiceChord(serviceIndex: number): void {
    if (!this.enabled) return;
    const voicing = SERVICE_CHORD_VOICINGS[serviceIndex % SERVICE_CHORD_VOICINGS.length];
    this.playSoftChime(voicing, 0.095, 1.35);
  }

  /**
   * Custom ascending brass portafilter lock + golden espresso crema dive chime cue.
   */
  public playEspressoDiveCue(): void {
    if (!this.enabled) return;
    const ctx = this.ensureGraph();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    // Mechanical brass portafilter lock pulse
    this.playRhodesVoice(196.0, now, 0.32, 0.14);
    this.playRhodesVoice(293.66, now + 0.08, 0.42, 0.13);

    // Ascending golden espresso extraction arpeggio
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((freq, idx) => {
      this.playRhodesVoice(freq, now + 0.24 + idx * 0.14, 1.45, 0.085);
    });
  }

  private triggerAmbientChord(): void {
    if (!this.enabled || !this.ctx || !this.filterNode) return;
    if (this.ctx.state !== 'running') return;

    const chord = AMBIENT_PAD_CHORDS[this.ambientChordIdx % AMBIENT_PAD_CHORDS.length];
    this.ambientChordIdx += 1;

    const now = this.ctx.currentTime;
    chord.forEach((freq) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 1.4);
      gain.gain.linearRampToValueAtTime(0.018, now + 3.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

      osc.connect(gain);
      gain.connect(this.filterNode);
      osc.start(now);
      osc.stop(now + 5.4);
    });
  }

  private startAmbientLoop(): void {
    this.stopAmbientLoop();
    this.triggerAmbientChord();
    this.ambientTimer = window.setInterval(() => {
      this.triggerAmbientChord();
    }, 4800);
  }

  private stopAmbientLoop(): void {
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }

  public dispose(): void {
    this.stopAmbientLoop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.filterNode = null;
      this.delaySend = null;
    }
  }
}

export const rexAudio = new RexAudioEngine();
