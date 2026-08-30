// Procedural Web Audio SFX & Ambience Engine for ENI CLI
import { SFXType, AmbienceType, MoodType, VoiceName } from '../types';
import { MOODS, VOICES } from './constants';

class AudioEngine {
  private ctx: AudioContext | null = null;
  private ambienceSource: AudioBufferSourceNode | null = null;
  private ambienceGain: GainNode | null = null;
  private currentAmbience: AmbienceType = "off";
  private sfxEnabled: boolean = true;
  private voiceEnabled: boolean = true;
  private currentVoice: VoiceName = "vibevoice_emma";
  private isSpeaking: boolean = false;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private activeAudioSource: AudioBufferSourceNode | null = null;
  private currentSpeechAbortController: AbortController | null = null;
  private speechWatchdog: number | null = null;
  private speakingListeners: Set<(isSpeaking: boolean) => void> = new Set();
  private activeProvider: string = "Neural Studio (24kHz)";
  private providerListeners: Set<(provider: string) => void> = new Set();

  constructor() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        try {
          const v = window.speechSynthesis.getVoices();
          if (v && v.length > 0) {
            this.cachedVoices = v;
          }
        } catch {
          // Ignore
        }
      };

      loadVoices();
      try {
        window.speechSynthesis.onvoiceschanged = loadVoices;
        window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
      } catch {
        // Ignore
      }

      // Auto-unlock speech synthesis and audio on any user interaction
      const unlockAudio = () => {
        this.initContext();
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        if (window.speechSynthesis && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.removeEventListener("click", unlockAudio);
        window.removeEventListener("keydown", unlockAudio);
        window.removeEventListener("touchstart", unlockAudio);
      };
      window.addEventListener("click", unlockAudio, { passive: true });
      window.addEventListener("keydown", unlockAudio, { passive: true });
      window.addEventListener("touchstart", unlockAudio, { passive: true });
    }
  }

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public getSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public setVoiceEnabled(enabled: boolean) {
    this.voiceEnabled = enabled;
    if (!enabled && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  public getVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  public setVoice(voice: VoiceName) {
    this.currentVoice = voice;
  }

  public setCurrentVoice(voice: VoiceName) {
    this.currentVoice = voice;
  }

  public getVoice(): VoiceName {
    return this.currentVoice;
  }

  // ── Procedural SFX Generators ──
  public playSFX(type: SFXType) {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      switch (type) {
        case "startup": {
          // Harmonious multi-oscillator rising chord with bell chime
          const freqs = [261.63, 329.63, 392.00, 523.25, 659.25, 1046.50]; // Cmaj arpeggio to high C
          freqs.forEach((freq, idx) => {
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = idx % 2 === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(freq * 0.8, now + idx * 0.08);
            osc.frequency.exponentialRampToValueAtTime(freq, now + idx * 0.08 + 0.15);

            gain.gain.setValueAtTime(0, now + idx * 0.08);
            gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.08 + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.9);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 1.0);
          });
          break;
        }

        case "click": {
          // Crisp mechanical keyclick with micro noise burst
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(1800, now);
          osc.frequency.exponentialRampToValueAtTime(220, now + 0.025);

          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.03);
          break;
        }

        case "chime": {
          // Crystalline dual bell chime
          [880, 1318.51].forEach((freq, i) => {
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + i * 0.1);
            gain.gain.setValueAtTime(0.14, now + i * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 0.6);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.1);
            osc.stop(now + i * 0.1 + 0.65);
          });
          break;
        }

        case "tone": {
          // Smooth sine confirmation tone
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(587.33, now); // D5
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.12); // A5

          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.26);
          break;
        }

        case "heartbeat": {
          // Deep low-frequency double pulse (lub-dub)
          [0, 0.2].forEach((offset) => {
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(65, now + offset);
            osc.frequency.exponentialRampToValueAtTime(35, now + offset + 0.15);

            gain.gain.setValueAtTime(0.22, now + offset);
            gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + offset);
            osc.stop(now + offset + 0.2);
          });
          break;
        }

        case "notification": {
          // Friendly 3-tone chime
          [523.25, 659.25, 783.99].forEach((freq, idx) => {
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + idx * 0.07);
            gain.gain.setValueAtTime(0.12, now + idx * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.35);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.07);
            osc.stop(now + idx * 0.07 + 0.38);
          });
          break;
        }

        case "error": {
          // Gentle descending warning tone
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(140, now + 0.25);

          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        }
      }
    } catch {
      // Gracefully ignore audio issues
    }
  }

  // ── Procedural Ambience Generator ──
  public playAmbience(type: AmbienceType) {
    this.stopAmbience();
    if (type === "off") {
      this.currentAmbience = "off";
      return;
    }

    try {
      this.initContext();
      if (!this.ctx) return;

      this.currentAmbience = type;
      const sampleRate = this.ctx.sampleRate;
      const bufferSize = sampleRate * 5; // 5-second seamless loop buffer
      const buffer = this.ctx.createBuffer(1, bufferSize, sampleRate);
      const data = buffer.getChannelData(0);

      if (type === "white") {
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      } else if (type === "brown") {
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.02 * white) / 1.02;
          data[i] = lastOut * 3.5;
        }
      } else if (type === "pink") {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
          b6 = white * 0.115926;
        }
      } else if (type === "rain") {
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.05 * white) / 1.05;
          const drop = Math.random() > 0.998 ? (Math.random() * 2 - 1) * 0.6 : 0;
          data[i] = lastOut * 1.5 + drop;
        }
      } else if (type === "fire") {
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.03 * white) / 1.03;
          const crackle = Math.random() > 0.995 ? (Math.random() * 2 - 1) * 0.8 : 0;
          data[i] = lastOut * 1.8 + crackle;
        }
      }

      this.ambienceSource = this.ctx.createBufferSource();
      this.ambienceSource.buffer = buffer;
      this.ambienceSource.loop = true;

      this.ambienceGain = this.ctx.createGain();
      this.ambienceGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

      this.ambienceSource.connect(this.ambienceGain);
      this.ambienceGain.connect(this.ctx.destination);
      this.ambienceSource.start();
    } catch {
      this.currentAmbience = "off";
    }
  }

  public stopAmbience() {
    if (this.ambienceSource) {
      try {
        this.ambienceSource.stop();
        this.ambienceSource.disconnect();
      } catch {
        // Ignore stop error
      }
      this.ambienceSource = null;
    }
    this.currentAmbience = "off";
  }

  public getCurrentAmbience(): AmbienceType {
    return this.currentAmbience;
  }

  public getAvailableVoices(): SpeechSynthesisVoice[] {
    if (this.cachedVoices.length > 0) return this.cachedVoices;
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const v = window.speechSynthesis.getVoices();
      if (v && v.length > 0) {
        this.cachedVoices = v;
        return v;
      }
    }
    return [];
  }

  // Find authentic Microsoft 100% human/natural female voice or high-fidelity equivalent
  public findBestMicrosoftVoice(voiceKey: VoiceName): SpeechSynthesisVoice | null {
    const voices = this.getAvailableVoices();
    if (!voices || voices.length === 0) return null;

    const voiceDef = VOICES[voiceKey] || VOICES.aria;
    const targetLocale = voiceDef.locale || "en-US";
    const isMale = voiceDef.gender === "male";

    // 1. Exact or near-exact match on Microsoft full natural Edge name
    if (voiceDef.edgeName) {
      const exactMatch = voices.find((v) => v.name.toLowerCase() === voiceDef.edgeName.toLowerCase());
      if (exactMatch) return exactMatch;

      const partialEdgeMatch = voices.find(
        (v) =>
          v.name.toLowerCase().includes(voiceKey.toLowerCase()) &&
          (v.name.toLowerCase().includes("microsoft") || v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("online"))
      );
      if (partialEdgeMatch) return partialEdgeMatch;
    }

    // 2. Specific matching based on voice selection
    if (voiceKey === "vibevoice_emma" || voiceKey === "aria") {
      // Prioritize Microsoft Emma / Aria / Natural Female
      const emma = voices.find(
        (v) =>
          v.name.toLowerCase().includes("emma") ||
          v.name.toLowerCase().includes("aria") ||
          (v.name.toLowerCase().includes("microsoft") && v.name.toLowerCase().includes("natural") && !v.name.toLowerCase().includes("male") && !v.name.toLowerCase().includes("guy")) ||
          (v.name.toLowerCase().includes("microsoft") && v.name.toLowerCase().includes("jenny"))
      );
      if (emma) return emma;
    } else if (voiceKey === "vibevoice_grace" || voiceKey === "jenny") {
      const grace = voices.find(
        (v) =>
          v.name.toLowerCase().includes("grace") ||
          v.name.toLowerCase().includes("jenny") ||
          (v.name.toLowerCase().includes("microsoft") && v.name.toLowerCase().includes("natural") && !v.name.toLowerCase().includes("male"))
      );
      if (grace) return grace;
    } else if (voiceKey === "vibevoice_carter" || voiceKey === "vibevoice_davis" || voiceKey === "vibevoice_frank" || voiceKey === "vibevoice_mike" || voiceKey === "guy") {
      const maleVoice = voices.find(
        (v) =>
          v.name.toLowerCase().includes("carter") ||
          v.name.toLowerCase().includes("davis") ||
          v.name.toLowerCase().includes("guy") ||
          (v.name.toLowerCase().includes("microsoft") && (v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("male") || v.name.toLowerCase().includes("david")))
      );
      if (maleVoice) return maleVoice;
    } else if (voiceKey === "vibevoice_jp") {
      const jp = voices.find((v) => v.lang.includes("ja") || v.name.toLowerCase().includes("nanami") || v.name.toLowerCase().includes("japanese"));
      if (jp) return jp;
    } else if (voiceKey === "vibevoice_fr") {
      const fr = voices.find((v) => v.lang.includes("fr") || v.name.toLowerCase().includes("denise") || v.name.toLowerCase().includes("french"));
      if (fr) return fr;
    } else if (voiceKey === "vibevoice_es") {
      const es = voices.find((v) => v.lang.includes("es") || v.name.toLowerCase().includes("elvira") || v.name.toLowerCase().includes("spanish"));
      if (es) return es;
    } else if (voiceKey === "zira") {
      const zira = voices.find((v) => v.name.toLowerCase().includes("zira") || (v.name.toLowerCase().includes("microsoft") && v.name.toLowerCase().includes("desktop")));
      if (zira) return zira;
    } else if (voiceKey === "sonia") {
      const sonia = voices.find((v) => v.name.toLowerCase().includes("sonia") || (v.name.toLowerCase().includes("microsoft") && v.lang.includes("GB") && !v.name.toLowerCase().includes("male")));
      if (sonia) return sonia;
    } else if (voiceKey === "natasha") {
      const natasha = voices.find((v) => v.name.toLowerCase().includes("natasha") || (v.name.toLowerCase().includes("microsoft") && v.lang.includes("AU") && !v.name.toLowerCase().includes("male")));
      if (natasha) return natasha;
    }

    // 3. Any Microsoft Natural English Female voice
    if (!isMale) {
      const msNaturalFemale = voices.find(
        (v) =>
          v.name.toLowerCase().includes("microsoft") &&
          (v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("online")) &&
          v.lang.startsWith("en") &&
          !v.name.toLowerCase().includes("male") &&
          !v.name.toLowerCase().includes("guy") &&
          !v.name.toLowerCase().includes("david")
      );
      if (msNaturalFemale) return msNaturalFemale;

      // 4. Any Microsoft English Female voice (e.g. Zira, Eva, Hazel)
      const msFemale = voices.find(
        (v) =>
          v.name.toLowerCase().includes("microsoft") &&
          v.lang.startsWith("en") &&
          (v.name.toLowerCase().includes("zira") || v.name.toLowerCase().includes("eva") || v.name.toLowerCase().includes("hazel") || !v.name.toLowerCase().includes("male"))
      );
      if (msFemale) return msFemale;

      // 5. Google Natural US English (Female) or Apple Samantha/Victoria/Karen
      const naturalHighQuality = voices.find(
        (v) =>
          (v.name.toLowerCase().includes("google") || v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("samantha") || v.name.toLowerCase().includes("victoria")) &&
          v.lang.startsWith("en") &&
          !v.name.toLowerCase().includes("male")
      );
      if (naturalHighQuality) return naturalHighQuality;

      // 6. Any English voice in matching locale
      const localeFemale = voices.find(
        (v) =>
          v.lang.includes(targetLocale) &&
          !v.name.toLowerCase().includes("male") &&
          !v.name.toLowerCase().includes("david")
      );
      if (localeFemale) return localeFemale;
    }

    // 7. General fallback in English
    const fallbackEn = voices.find((v) => v.lang.startsWith("en"));
    return fallbackEn || voices[0] || null;
  }

  private notifySpeaking(state: boolean) {
    this.isSpeaking = state;
    this.speakingListeners.forEach((cb) => {
      try {
        cb(state);
      } catch {
        // Ignore
      }
    });
  }

  public onSpeakingChange(cb: (isSpeaking: boolean) => void) {
    this.speakingListeners.add(cb);
    return () => {
      this.speakingListeners.delete(cb);
    };
  }

  private notifyProvider(provider: string) {
    this.activeProvider = provider;
    this.providerListeners.forEach((cb) => {
      try {
        cb(provider);
      } catch {
        // Ignore
      }
    });
  }

  public onProviderChange(cb: (provider: string) => void) {
    this.providerListeners.add(cb);
    // Emit current state immediately
    cb(this.activeProvider);
    return () => {
      this.providerListeners.delete(cb);
    };
  }

  public getActiveProvider(): string {
    return this.activeProvider;
  }

  /**
   * Re-initializes and unlocks Web Audio Context, SpeechSynthesis, and audio buffers
   */
  public async reinitialize(speakConfirmation = true): Promise<{ success: boolean; provider: string; state: string }> {
    try {
      this.stopSpeaking();

      // Clean up previous AudioContext
      if (this.ctx) {
        try {
          if (this.ctx.state !== "closed") {
            await this.ctx.close().catch(() => {});
          }
        } catch {
          // Ignore
        }
        this.ctx = null;
      }

      // Re-create AudioContext
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
        if (this.ctx.state === "suspended") {
          await this.ctx.resume().catch(() => {});
        }
      }

      // Reset SpeechSynthesis subsystem
      if (typeof window !== "undefined" && window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
          const v = window.speechSynthesis.getVoices();
          if (v && v.length > 0) {
            this.cachedVoices = v;
          }
        } catch {
          // Ignore
        }
      }

      this.notifyProvider("Neural Studio (24kHz)");

      // Play harmonious reset chime
      this.playSFX("startup");

      if (speakConfirmation) {
        setTimeout(() => {
          this.speak("Audio engine successfully re-initialized and ready.", "default", true);
        }, 400);
      }

      return {
        success: true,
        provider: this.activeProvider,
        state: this.ctx ? this.ctx.state : "ready",
      };
    } catch {
      return {
        success: false,
        provider: this.activeProvider,
        state: "error",
      };
    }
  }

  private async playAudioBuffer(base64Audio: string, mimeType: string, sampleRate = 24000) {
    this.initContext();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      await this.ctx.resume().catch(() => {});
    }

    if (this.activeAudioSource) {
      try {
        this.activeAudioSource.stop();
        this.activeAudioSource.disconnect();
      } catch {
        // Ignore
      }
      this.activeAudioSource = null;
    }

    const binaryString = atob(base64Audio);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    let audioBuffer: AudioBuffer | null = null;

    // 1. Try standard container decode (wav, mp3, ogg, etc.)
    if (!mimeType.includes("pcm") && !mimeType.includes("raw")) {
      try {
        audioBuffer = await this.ctx.decodeAudioData(bytes.buffer.slice(0));
      } catch {
        audioBuffer = null;
      }
    }

    // 2. Decode raw 16-bit PCM (rate 24kHz)
    if (!audioBuffer) {
      const int16Array = new Int16Array(bytes.buffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
      }
      audioBuffer = this.ctx.createBuffer(1, float32Array.length, sampleRate);
      audioBuffer.copyToChannel(float32Array, 0);
    }

    const source = this.ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(this.ctx.destination);
    this.activeAudioSource = source;
    this.notifyProvider("Neural Studio (24kHz)");
    this.notifySpeaking(true);

    source.onended = () => {
      if (this.activeAudioSource === source) {
        this.activeAudioSource = null;
        this.notifySpeaking(false);
      }
    };

    source.start(0);
  }

  private speakViaBrowserSynthesis(cleanText: string, mood: MoodType) {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      this.activeUtterance = utterance;

      const matchedVoice = this.findBestMicrosoftVoice(this.currentVoice);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang || "en-US";
      }

      // Natural Human Speech settings: Keep rate and pitch at genuine conversational human levels
      const moodConfig = MOODS[mood] || MOODS.default;
      utterance.pitch = Math.max(0.95, Math.min(1.08, moodConfig.pitch || 1.0));
      utterance.rate = Math.max(0.95, Math.min(1.05, moodConfig.rate || 1.0));
      utterance.volume = 1.0;

      const cleanup = () => {
        this.notifySpeaking(false);
        this.activeUtterance = null;
        if (this.speechWatchdog) {
          clearInterval(this.speechWatchdog);
          this.speechWatchdog = null;
        }
      };

      utterance.onstart = () => {
        this.notifyProvider("Browser WebSpeech");
        this.notifySpeaking(true);
      };

      utterance.onend = () => {
        cleanup();
      };

      utterance.onerror = () => {
        cleanup();
      };

      // Chromium watchdog: keep speech alive if browser suspends long utterances
      if (this.speechWatchdog) {
        clearInterval(this.speechWatchdog);
      }
      this.speechWatchdog = window.setInterval(() => {
        if (typeof window !== "undefined" && window.speechSynthesis) {
          if (window.speechSynthesis.speaking && window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        }
      }, 500);

      // Resume synthesis if browser suspended it
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      window.speechSynthesis.speak(utterance);
    } catch {
      this.notifySpeaking(false);
      this.activeUtterance = null;
    }
  }

  // ── Speech Synthesis (TTS) ──
  public async speak(text: string, mood: MoodType = "default", force: boolean = false) {
    if (!this.voiceEnabled && !force) return;

    this.stopSpeaking();

    // Clean speech text for 100% human-natural speaking (remove code blocks, markdown symbols, raw links, ascii)
    let cleanText = text
      .replace(/```[\s\S]*?```/g, "Code block omitted.")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // markdown links -> title
      .replace(/https?:\/\/\S+/g, "") // remove raw URLs
      .replace(/<[^>]*>/g, "") // HTML tags
      .replace(/[*_#~>|=+]/g, "") // Markdown formatting chars
      .replace(/^\s*[-•]\s+/gm, "") // Bullet dashes
      .replace(/[{}\[\]\(\)\\]/g, "") // Code brackets
      .replace(/\n{2,}/g, ". ")
      .replace(/\n/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();

    if (!cleanText) return;

    // If text is extraordinarily long, speak a natural concise conversational summary
    if (cleanText.length > 500) {
      const sentences = cleanText.split(/(?<=[.?!])\s+/);
      if (sentences.length > 3) {
        cleanText = sentences.slice(0, 3).join(" ") + " I have displayed the full details on your terminal screen.";
      }
    }

    const abortController = new AbortController();
    this.currentSpeechAbortController = abortController;

    // 1. Try Neural Studio TTS (VibeVoice / Gemini 24kHz Natural Female & Male)
    try {
      const resp = await fetch('/api/tts/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          speaker: this.currentVoice,
          mood,
        }),
        signal: abortController.signal,
      });

      if (resp.ok) {
        const data = await resp.json();
        if (data.success && data.audio) {
          await this.playAudioBuffer(data.audio, data.mimeType || 'audio/pcm', data.sampleRate || 24000);
          return;
        }
      }
    } catch {
      // If aborted or fetch failed, proceed to fallback
    }

    // 2. Browser Speech Synthesis Fallback
    if (this.currentSpeechAbortController === abortController) {
      this.speakViaBrowserSynthesis(cleanText, mood);
    }
  }

  public stopSpeaking() {
    if (this.currentSpeechAbortController) {
      this.currentSpeechAbortController.abort();
      this.currentSpeechAbortController = null;
    }

    if (this.activeAudioSource) {
      try {
        this.activeAudioSource.stop();
        this.activeAudioSource.disconnect();
      } catch {
        // Ignore
      }
      this.activeAudioSource = null;
    }

    if (typeof window !== "undefined" && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    if (this.speechWatchdog) {
      clearInterval(this.speechWatchdog);
      this.speechWatchdog = null;
    }
    this.activeUtterance = null;
    this.notifySpeaking(false);
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }
}

export const audioEngine = new AudioEngine();
