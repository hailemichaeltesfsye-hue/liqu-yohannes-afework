// Celestial & Church Audio Synthesizer via Web Audio API
// Zero external dependencies - pure web audio for holy chimes, bells, and gentle angelic drones

class CelestialAudioEngine {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private isAmbientPlaying = false;
  private ambientInterval: any = null;

  private getContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  // Play a single resonant cathedral bell / chime (ቃጭል)
  playBell(freq = 523.25, volume = 0.2, duration = 3.0) {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      // Fundamental harmonic
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      // Overtone harmonic for sacred metallic bell resonance
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2.76, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + duration);
      osc2.stop(now + duration);
    } catch (e) {
      console.error("Audio error:", e);
    }
  }

  // Play the 5-point Sign of the Cross Sacred Harmony (በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን)
  playCrossBlessingChords() {
    const ctx = this.getContext();
    if (!ctx) return;

    // Sacred Gregorian / Yaredic pentatonic chord sequence
    const chordPhases = [
      { freq: 523.25, time: 0.0 },   // C5 - Forehead (በስመ አብ)
      { freq: 659.25, time: 0.9 },   // E5 - Chest (ወወልድ)
      { freq: 783.99, time: 1.8 },   // G5 - Left shoulder (ወመንፈስ)
      { freq: 880.00, time: 2.7 },   // A5 - Right shoulder (ቅዱስ)
      { freq: 1046.5, time: 3.4 },   // C6 - Center blessing (አሐዱ አምላክ አሜን)
    ];

    chordPhases.forEach(({ freq, time }) => {
      setTimeout(() => {
        this.playBell(freq, 0.22, 2.5);
      }, time * 1000);
    });
  }

  // Start peaceful ambient heavenly harp & chimes (የመላእክት ማኅሌት)
  toggleAmbientCelestialMusic(onToggle?: (playing: boolean) => void): boolean {
    const ctx = this.getContext();
    if (!ctx) return false;

    if (this.isAmbientPlaying) {
      this.stopAmbient();
      if (onToggle) onToggle(false);
      return false;
    } else {
      this.startAmbient();
      if (onToggle) onToggle(true);
      return true;
    }
  }

  private startAmbient() {
    const ctx = this.getContext();
    if (!ctx) return;
    this.isAmbientPlaying = true;

    // Heavenly pentatonic scale notes (F4, A4, C5, D5, E5, G5, A5, C6)
    const scale = [349.23, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

    const playRandomAngelNote = () => {
      if (!this.isAmbientPlaying) return;
      const note = scale[Math.floor(Math.random() * scale.length)];
      this.playBell(note, 0.08, 4.0);
    };

    // Play first immediate chord
    this.playBell(523.25, 0.12, 4.0);
    setTimeout(() => this.playBell(659.25, 0.1, 4.0), 300);
    setTimeout(() => this.playBell(783.99, 0.1, 4.0), 600);

    // Continue gentle serene harp plucks every 1.8 - 3.2 seconds
    this.ambientInterval = setInterval(() => {
      playRandomAngelNote();
    }, 2400);
  }

  private stopAmbient() {
    this.isAmbientPlaying = false;
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
  }

  getIsAmbientPlaying(): boolean {
    return this.isAmbientPlaying;
  }
}

export const celestialAudio = new CelestialAudioEngine();
