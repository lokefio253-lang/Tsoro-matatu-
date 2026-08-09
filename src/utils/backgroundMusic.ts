// Background Music Engine - Handles custom user audio uploads and Web Audio API synthesized Zimbabwean Mbira Ambient loop

class BackgroundMusicEngine {
  private audioCtx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private volume: number = 0.35;
  private customAudio: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;
  private customFileName: string = '';
  private timerId: number | null = null;
  private noteIndex: number = 0;
  private listeners: Set<() => void> = new Set();

  constructor() {
    // Restore custom audio if stored in memory or session
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach(cb => cb());
  }

  private initCtx() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getCustomFileName(): string {
    return this.customFileName;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
    this.notify();
  }

  public setCustomAudioFile(file: File) {
    if (this.customAudioUrl) {
      URL.revokeObjectURL(this.customAudioUrl);
    }
    this.stopSynth();

    this.customFileName = file.name;
    this.customAudioUrl = URL.createObjectURL(file);
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio.src = '';
    }

    this.customAudio = new Audio(this.customAudioUrl);
    this.customAudio.loop = true;
    this.customAudio.volume = this.volume;

    if (this.isPlaying) {
      this.customAudio.play().catch(() => {});
    }

    this.notify();
  }

  public removeCustomAudio() {
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    if (this.customAudioUrl) {
      URL.revokeObjectURL(this.customAudioUrl);
      this.customAudioUrl = null;
    }
    this.customFileName = '';

    if (this.isPlaying) {
      this.startSynth();
    }
    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public play() {
    this.initCtx();
    this.isPlaying = true;

    if (this.customAudio) {
      this.customAudio.play().catch(() => {});
    } else {
      this.startSynth();
    }
    this.notify();
  }

  public pause() {
    this.isPlaying = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.stopSynth();
    this.notify();
  }

  // Synthesizes a soothing Zimbabwean Mbira Dzavadzimu polyrhythmic background lullaby
  private startSynth() {
    this.stopSynth();
    if (!this.audioCtx) return;

    // Traditional Shona pentatonic scale frequencies (Hz)
    // E3, G3, A3, B3, D4, E4, G4, A4
    const scale = [164.81, 196.0, 220.0, 246.94, 293.66, 329.63, 392.0, 440.0];
    const pattern = [
      0, 4, 2, 6, 1, 5, 3, 7,
      2, 5, 0, 4, 3, 6, 1, 7,
      0, 2, 4, 6, 1, 3, 5, 7,
      7, 5, 3, 1, 6, 4, 2, 0,
    ];

    const stepTimeMs = 380; // Gentle, relaxed tempo

    const tick = () => {
      if (!this.isPlaying || !this.audioCtx) return;

      const now = this.audioCtx.currentTime;
      const freq = scale[pattern[this.noteIndex % pattern.length]];
      this.noteIndex++;

      try {
        // Main Mbira tine pluck
        const osc1 = this.audioCtx.createOscillator();
        const osc2 = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc1.type = 'sine';
        osc2.type = 'triangle';

        osc1.frequency.setValueAtTime(freq, now);
        osc2.frequency.setValueAtTime(freq * 2, now); // Warm octave overtone

        // Gentle envelope
        gain.gain.setValueAtTime(this.volume * 0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.9);

        // Every 4 beats, trigger a soft Hosho gourd shaker accent
        if (this.noteIndex % 4 === 0) {
          const bufSize = Math.floor(this.audioCtx.sampleRate * 0.08);
          const buf = this.audioCtx.createBuffer(1, bufSize, this.audioCtx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < bufSize; i++) {
            data[i] = (Math.random() * 2 - 1) * 0.15;
          }
          const noise = this.audioCtx.createBufferSource();
          noise.buffer = buf;
          const noiseGain = this.audioCtx.createGain();
          noiseGain.gain.setValueAtTime(this.volume * 0.06, now);
          noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

          noise.connect(noiseGain);
          noiseGain.connect(this.audioCtx.destination);
          noise.start(now);
        }
      } catch {
        // Fallback
      }

      if (this.isPlaying) {
        this.timerId = window.setTimeout(tick, stepTimeMs);
      }
    };

    tick();
  }

  private stopSynth() {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const bgMusic = new BackgroundMusicEngine();
