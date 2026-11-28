import type { AmbientSceneId } from '../types/world';

/**
 * Procedural Web Audio ambient synthesizer for 15th-century Bohemia.
 * Starts muted by default; only activates upon explicit user interaction.
 */
class BohemiaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeIntervals: number[] = [];
  private enabled = false;
  private volume = 0.35;
  private currentScene: AmbientSceneId = 'rain';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, seconds = 3, brown = false): AudioBuffer {
    const bufferSize = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (brown) {
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.2;
      } else {
        data[i] = white * 0.45;
      }
    }
    return buffer;
  }

  private stopActiveScene() {
    this.activeIntervals.forEach((id) => window.clearInterval(id));
    this.activeIntervals = [];
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped nodes
      }
    });
    this.activeNodes = [];
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getScene(): AmbientSceneId {
    return this.currentScene;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public toggle(scene?: AmbientSceneId): boolean {
    if (scene) this.currentScene = scene;
    if (this.enabled) {
      this.disable();
      return false;
    } else {
      this.enable(this.currentScene);
      return true;
    }
  }

  public enable(scene: AmbientSceneId = this.currentScene) {
    this.currentScene = scene;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.enabled = true;
    this.startScene(scene);
  }

  public disable() {
    this.enabled = false;
    this.stopActiveScene();
  }

  public setScene(scene: AmbientSceneId) {
    this.currentScene = scene;
    if (this.enabled) {
      this.startScene(scene);
    }
  }

  private startScene(scene: AmbientSceneId) {
    this.stopActiveScene();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Base atmospheric bed
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = this.createNoiseBuffer(ctx, 4, scene !== 'rain');
    noiseSrc.loop = true;

    const filter = ctx.createBiquadFilter();
    const sceneGain = ctx.createGain();

    if (scene === 'rain') {
      filter.type = 'bandpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.65;
      sceneGain.gain.value = 0.24;

      // Low wind bed
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = this.createNoiseBuffer(ctx, 4, true);
      windSrc.loop = true;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'lowpass';
      windFilter.frequency.value = 260;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.22;
      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(this.masterGain);
      windSrc.start();
      this.activeNodes.push(windSrc, windFilter, windGain);
    } else if (scene === 'forest') {
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      sceneGain.gain.value = 0.22;

      // Occasional distant bird call
      const birdTimer = window.setInterval(() => {
        if (!this.enabled || !this.ctx || !this.masterGain) return;
        if (Math.random() > 0.55) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        const base = 1850 + Math.random() * 750;
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.24, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(base * 0.92, now + 0.2);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.04, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.24);
      }, 2800);
      this.activeIntervals.push(birdTimer);
    } else if (scene === 'castle') {
      filter.type = 'lowpass';
      filter.frequency.value = 220;
      sceneGain.gain.value = 0.18;

      // Distant blacksmith anvil strike
      const anvilTimer = window.setInterval(() => {
        if (!this.enabled || !this.ctx || !this.masterGain) return;
        if (Math.random() > 0.65) return;
        const now = this.ctx.currentTime;
        [980, 1470, 2210].forEach((freq, idx) => {
          if (!this.ctx || !this.masterGain) return;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 20, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.045 / (idx + 1), now + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start(now);
          osc.stop(now + 0.6);
        });
      }, 3200);
      this.activeIntervals.push(anvilTimer);
    } else if (scene === 'tavern') {
      filter.type = 'lowpass';
      filter.frequency.value = 180;
      sceneGain.gain.value = 0.3;

      // Subtle hearth crackle
      const crackleTimer = window.setInterval(() => {
        if (!this.enabled || !this.ctx || !this.masterGain) return;
        if (Math.random() > 0.7) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(700 + Math.random() * 1400, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.025, now + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.04);
      }, 450);
      this.activeIntervals.push(crackleTimer);
    } else if (scene === 'monastery') {
      filter.type = 'lowpass';
      filter.frequency.value = 190;
      sceneGain.gain.value = 0.14;

      // Distant bronze monastery bell
      const playBell = () => {
        if (!this.enabled || !this.ctx || !this.masterGain) return;
        const now = this.ctx.currentTime;
        [220, 440, 659, 880].forEach((freq, i) => {
          if (!this.ctx || !this.masterGain) return;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.055 / (i + 1), now + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start(now);
          osc.stop(now + 3.5);
        });
      };
      playBell();
      const bellTimer = window.setInterval(playBell, 9500);
      this.activeIntervals.push(bellTimer);
    }

    noiseSrc.connect(filter);
    filter.connect(sceneGain);
    sceneGain.connect(this.masterGain);
    noiseSrc.start();
    this.activeNodes.push(noiseSrc, filter, sceneGain);
  }

  /** Subtle wooden gate / parchment sound on major navigation if audio is enabled */
  public playGateSound() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(54, now + 0.45);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, now);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.58);
  }
}

export const bohemiaAudio = new BohemiaAudioEngine();
