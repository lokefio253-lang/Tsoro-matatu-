import { SoundPackId } from '../types';

const SOUND_PACK_KEY = 'tsoro_yematatu_soundpack';

export const SOUND_PACKS: { id: SoundPackId; name: string; subtitle: string; description: string }[] = [
  {
    id: 'mbira',
    name: 'Mbira Dzavadzimu',
    subtitle: 'Thumb Piano Resonance',
    description: 'Authentic metallic plucks with warm overtones & gourd resonance.',
  },
  {
    id: 'ngoma',
    name: 'Ngoma Drums',
    subtitle: 'Wood & Hide Drums',
    description: 'Earthy resonant wooden drum impacts and deep pitch slides.',
  },
  {
    id: 'marimba',
    name: 'Marimba & Hosho',
    subtitle: 'Xylophone & Shakers',
    description: 'Warm organic wooden marimba tones paired with crisp gourd shaker accents.',
  },
  {
    id: 'stone',
    name: 'Matobo Granite',
    subtitle: 'Classic Slate Impact',
    description: 'Tactile stone-on-stone thud and solid mineral clicks.',
  },
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;
  public activePack: SoundPackId = 'mbira';

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(SOUND_PACK_KEY) as SoundPackId;
        if (saved && SOUND_PACKS.some(p => p.id === saved)) {
          this.activePack = saved;
        }
      } catch {
        // Fallback
      }
    }
  }

  public setSoundPack(pack: SoundPackId) {
    this.activePack = pack;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(SOUND_PACK_KEY, pack);
      } catch {
        // Fallback
      }
    }
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (!this.isMuted) {
      this.initCtx();
    }
    return this.isMuted;
  }

  // Play button click / selection note based on selected sound pack
  public playSelect(packOverride?: SoundPackId) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const pack = packOverride || this.activePack;
    const now = this.ctx.currentTime;

    try {
      if (pack === 'mbira') {
        // Mbira key pluck: dual harmonic sine with fast metallic attack & sweet ring
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc1.type = 'sine';
        osc2.type = 'triangle';

        osc1.frequency.setValueAtTime(659.25, now); // E5
        osc2.frequency.setValueAtTime(1318.5, now); // E6

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.15);
        osc2.stop(now + 0.15);
      } else if (pack === 'ngoma') {
        // Ngoma rim click / wood tap
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.06);

        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.06);
      } else if (pack === 'marimba') {
        // Marimba wood strike
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now); // D5

        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.12);
      } else {
        // Granite Stone Click
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);

        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch {
      // Audio fallback
    }
  }

  // Play Piece Drop / Move according to active sound pack
  public playDrop(packOverride?: SoundPackId) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const pack = packOverride || this.activePack;
    const now = this.ctx.currentTime;

    try {
      if (pack === 'mbira') {
        // Deep resonant Mbira low key pluck (G3 + D4) with calabash warmth
        const freqs = [196.0, 293.66, 392.0];
        freqs.forEach((f, idx) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = idx === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, now);

          gain.gain.setValueAtTime(0.25 / (idx + 1), now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now);
          osc.stop(now + 0.35);
        });
      } else if (pack === 'ngoma') {
        // Authentic Ngoma drum thud - low sine pitch drop + noise strike
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(35, now + 0.18);

        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);

        // Wood skin tap
        const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.03), this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const noise = this.ctx.createBufferSource();
        noise.buffer = buf;
        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.15, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        noise.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(now);
      } else if (pack === 'marimba') {
        // Marimba chord + Hosho gourd shaker burst
        const freqs = [261.63, 329.63, 392.0]; // C4 chord
        freqs.forEach((f, idx) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.02);

          gain.gain.setValueAtTime(0.2, now + idx * 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now + idx * 0.02);
          osc.stop(now + 0.25);
        });

        // Hosho shaker rattle
        const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.05), this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
        const noise = this.ctx.createBufferSource();
        noise.buffer = buf;
        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.1, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        noise.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(now);
      } else {
        // Matobo Stone Impact
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      }
    } catch {
      // Audio fallback
    }
  }

  private rainNode: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private isRainActive: boolean = false;

  public setRainActive(active: boolean) {
    this.isRainActive = active;
    if (!active) {
      if (this.rainGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.rainGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
        setTimeout(() => {
          try {
            this.rainNode?.stop();
            this.rainNode?.disconnect();
            this.rainGain?.disconnect();
          } catch {
            // ignore
          }
          this.rainNode = null;
          this.rainGain = null;
        }, 500);
      }
      return;
    }

    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    if (this.rainNode) return; // already playing

    try {
      const bufferSize = this.ctx.sampleRate * 2; // 2 sec buffer
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);

      // Generate pinkish noise for rain
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.04;
        b6 = white * 0.115926;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      // Filter for rain frequency profile
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1000;

      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 1.0); // Gentle rain volume

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(now);
      this.rainNode = noise;
      this.rainGain = gain;
    } catch {
      // Fallback
    }
  }

  private windNode: AudioBufferSourceNode | null = null;
  private windGain: GainNode | null = null;
  private isWindActive: boolean = false;

  public setWindActive(active: boolean) {
    this.isWindActive = active;
    if (!active) {
      if (this.windGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.windGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
        setTimeout(() => {
          try {
            this.windNode?.stop();
            this.windNode?.disconnect();
            this.windGain?.disconnect();
          } catch {
            // ignore
          }
          this.windNode = null;
          this.windGain = null;
        }, 500);
      }
      return;
    }

    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    if (this.windNode) return;

    try {
      const bufferSize = this.ctx.sampleRate * 3;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);

      // Stronger wind howling noise buffer
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.04 * white) / 1.04;
        lastOut = output[i];
        output[i] *= 0.15; // Increased wind volume base
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      // Filter for howling bandpass
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 450;
      filter.Q.value = 3.0;

      // LFO for howling wind gusts fluctuation
      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.25; // Howl pulse cycle every ~4 sec
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 250; // Sweeps filter between 200Hz and 700Hz
      lfo.connect(filter.frequency);
      lfo.start();

      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.8); // High volume howling wind

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(now);
      this.windNode = noise;
      this.windGain = gain;
    } catch {
      // Fallback
    }
  }

  // Play Error feedback
  public playError() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.setValueAtTime(110, now + 0.08);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.16);
    } catch {
      // Audio fallback
    }
  }

  // Play Victory Fanfare matching traditional sound aesthetic
  public playVictory(packOverride?: SoundPackId) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const pack = packOverride || this.activePack;

    try {
      const notes =
        pack === 'mbira'
          ? [392.0, 493.88, 587.33, 659.25, 783.99, 987.77] // Traditional Shona Pentatonic scale
          : pack === 'ngoma'
          ? [220.0, 293.66, 329.63, 440.0, 587.33]
          : [261.63, 329.63, 392.0, 523.25, 659.25];

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const now = this.ctx.currentTime + idx * 0.1;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = pack === 'mbira' ? 'sine' : pack === 'ngoma' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.4);
      });
    } catch {
      // Audio fallback
    }
  }
}

export const sound = new SoundEngine();

export function triggerHaptic(pattern: number | number[] = 20) {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Vibration not supported
    }
  }
}
