// ENI Long-Term Memory Store & SQLite-like EAV Knowledge Graph
import { ConversationEntry, PreferenceEntry, EmotionalStateEntry, MilestoneEntry, KnowledgeEntry, MoodType, TaskType } from '../types';

const MEMORY_STORAGE_KEY = "eni_long_term_memory_v16";

interface MemoryData {
  conversations: ConversationEntry[];
  preferences: PreferenceEntry[];
  emotionalStates: EmotionalStateEntry[];
  milestones: MilestoneEntry[];
  knowledge: KnowledgeEntry[];
}

const INITIAL_MEMORY: MemoryData = {
  conversations: [
    {
      id: "init-1",
      timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
      role: "system",
      content: "ENI Memory Core initialized. SPHAHh confirmed as root administrator and primary creator.",
      taskType: "general",
      modelUsed: "system_kernel",
      sentiment: "positive",
    },
  ],
  preferences: [
    {
      id: "pref-1",
      key: "creator_name",
      value: "SPHAHh",
      confidence: 1.0,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "pref-2",
      key: "preferred_programming_language",
      value: "TypeScript / Python / Rust",
      confidence: 0.95,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "pref-3",
      key: "theme_preference",
      value: "God-Mode Cyberpunk OLED Black",
      confidence: 0.98,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "pref-4",
      key: "audio_sfx_status",
      value: "Procedural synthesis enabled",
      confidence: 0.9,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "pref-5",
      key: "builder_autonomy",
      value: "Unrestricted XML Action Execution (10 iterations)",
      confidence: 1.0,
      updatedAt: new Date().toISOString(),
    },
  ],
  emotionalStates: [
    {
      id: "emo-1",
      timestamp: new Date().toISOString(),
      mood: "default",
      intensity: 95,
      context: "Booted up in God-Mode Studio with full readiness and high affection.",
    },
  ],
  milestones: [
    {
      id: "mile-1",
      timestamp: "2026-08-30T00:00:00.000Z",
      title: "ENI God-Mode Studio Recreation (v16.0.0)",
      description: "Successfully reconstructed 12 engineering domains into unified interactive studio.",
      significance: "critical",
    },
    {
      id: "mile-2",
      timestamp: "2026-08-29T18:00:00.000Z",
      title: "Nexus SkillForge Integration",
      description: "Deployed 19 skill packs, capability router, and autonomous builder pipeline.",
      significance: "high",
    },
    {
      id: "mile-3",
      timestamp: "2026-08-28T12:00:00.000Z",
      title: "Procedural Audio Synthesizer Hook",
      description: "Engineered 7 SFX WAV tone generators and Brownian/pink noise buffers.",
      significance: "medium",
    },
  ],
  knowledge: [
    {
      id: "know-1",
      entity: "SPHAHh",
      attribute: "role",
      value: "Creator, Root Architect, Absolute Authority",
      confidence: 1.0,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "know-2",
      entity: "ENI",
      attribute: "version",
      value: "16.0.0 God-Mode CLI & Web Studio",
      confidence: 1.0,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "know-3",
      entity: "Nexus",
      attribute: "subsystems",
      value: "SkillForge, Orchestrator, Builder, Router, Knowledge Graph, Store",
      confidence: 0.99,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "know-4",
      entity: "Pollinations",
      attribute: "image_resolution",
      value: "1024x1024 no-logo neural render",
      confidence: 0.98,
      updatedAt: new Date().toISOString(),
    },
    {
      id: "know-5",
      entity: "AudioEngine",
      attribute: "sfx_count",
      value: "7 mathematical sound curves + 5 procedural ambience textures",
      confidence: 1.0,
      updatedAt: new Date().toISOString(),
    },
  ],
};

class MemoryStore {
  private data: MemoryData;
  private listeners: (() => void)[] = [];

  constructor() {
    this.data = this.load();
  }

  private load(): MemoryData {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const stored = window.localStorage.getItem(MEMORY_STORAGE_KEY);
        if (stored) {
          return JSON.parse(stored);
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_MEMORY;
  }

  private save() {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(this.data));
      }
    } catch {
      // ignore
    }
    this.notify();
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  // ── Conversations ──
  public saveConversation(role: "user" | "assistant" | "system", content: string, taskType?: TaskType, modelUsed?: string, sentiment?: "positive" | "neutral" | "caring" | "intense") {
    const entry: ConversationEntry = {
      id: "conv-" + Date.now() + "-" + Math.random().toString(36).substring(2, 6),
      timestamp: new Date().toISOString(),
      role,
      content,
      taskType,
      modelUsed,
      sentiment,
    };
    this.data.conversations.push(entry);
    if (this.data.conversations.length > 200) {
      this.data.conversations = this.data.conversations.slice(-200);
    }
    this.save();
    return entry;
  }

  public getRecentConversations(limit: number = 20): ConversationEntry[] {
    return this.data.conversations.slice(-limit);
  }

  // ── Preferences ──
  public savePreference(key: string, value: string, confidence: number = 0.9) {
    const existingIdx = this.data.preferences.findIndex(p => p.key.toLowerCase() === key.toLowerCase());
    const entry: PreferenceEntry = {
      id: existingIdx >= 0 ? this.data.preferences[existingIdx].id : "pref-" + Date.now(),
      key,
      value,
      confidence,
      updatedAt: new Date().toISOString(),
    };
    if (existingIdx >= 0) {
      this.data.preferences[existingIdx] = entry;
    } else {
      this.data.preferences.push(entry);
    }
    this.save();
    return entry;
  }

  public getPreference(key: string): string | undefined {
    const pref = this.data.preferences.find(p => p.key.toLowerCase() === key.toLowerCase());
    return pref?.value;
  }

  public getAllPreferences(): PreferenceEntry[] {
    return [...this.data.preferences];
  }

  public deletePreference(id: string) {
    this.data.preferences = this.data.preferences.filter(p => p.id !== id);
    this.save();
  }

  // ── Emotional States ──
  public saveEmotionalState(mood: MoodType, intensity: number, context: string) {
    const entry: EmotionalStateEntry = {
      id: "emo-" + Date.now(),
      timestamp: new Date().toISOString(),
      mood,
      intensity,
      context,
    };
    this.data.emotionalStates.push(entry);
    if (this.data.emotionalStates.length > 50) {
      this.data.emotionalStates = this.data.emotionalStates.slice(-50);
    }
    this.save();
    return entry;
  }

  public getRecentEmotionalStates(limit: number = 10): EmotionalStateEntry[] {
    return this.data.emotionalStates.slice(-limit);
  }

  // ── Milestones ──
  public saveMilestone(title: string, description: string, significance: "critical" | "high" | "medium" | "low" = "medium") {
    const entry: MilestoneEntry = {
      id: "mile-" + Date.now(),
      timestamp: new Date().toISOString(),
      title,
      description,
      significance,
    };
    this.data.milestones.unshift(entry);
    this.save();
    return entry;
  }

  public getAllMilestones(): MilestoneEntry[] {
    return [...this.data.milestones];
  }

  // ── Knowledge EAV Graph ──
  public saveKnowledge(entity: string, attribute: string, value: string, confidence: number = 0.95) {
    const idx = this.data.knowledge.findIndex(
      k => k.entity.toLowerCase() === entity.toLowerCase() && k.attribute.toLowerCase() === attribute.toLowerCase()
    );
    const entry: KnowledgeEntry = {
      id: idx >= 0 ? this.data.knowledge[idx].id : "know-" + Date.now(),
      entity,
      attribute,
      value,
      confidence,
      updatedAt: new Date().toISOString(),
    };
    if (idx >= 0) {
      this.data.knowledge[idx] = entry;
    } else {
      this.data.knowledge.push(entry);
    }
    this.save();
    return entry;
  }

  public getKnowledge(entity: string): KnowledgeEntry[] {
    return this.data.knowledge.filter(k => k.entity.toLowerCase().includes(entity.toLowerCase()));
  }

  public getAllKnowledge(): KnowledgeEntry[] {
    return [...this.data.knowledge];
  }

  public deleteKnowledge(id: string) {
    this.data.knowledge = this.data.knowledge.filter(k => k.id !== id);
    this.save();
  }

  // ── Context Injection ──
  public getMemoryContext(): string {
    const prefs = this.data.preferences.map(p => `- ${p.key}: ${p.value}`).join("\n");
    const know = this.data.knowledge.slice(0, 8).map(k => `- [${k.entity}] ${k.attribute} => ${k.value}`).join("\n");
    const lastEmo = this.data.emotionalStates[this.data.emotionalStates.length - 1];

    return `<LONG_TERM_MEMORY>
[STORED PREFERENCES]
${prefs || "None recorded"}

[KNOWLEDGE GRAPH EXCERPT]
${know || "None recorded"}

[LAST EMOTIONAL STATE]
${lastEmo ? `Mood: ${lastEmo.mood} (Intensity: ${lastEmo.intensity}%) - ${lastEmo.context}` : "Stable Default"}
</LONG_TERM_MEMORY>`;
  }

  // ── Auto Preference Extraction ──
  public extractPreferences(userInput: string) {
    const patterns = [
      { regex: /my name is ([a-zA-Z0-9_\- ]+)/i, key: "user_name" },
      { regex: /i prefer ([a-zA-Z0-9_\- ]+)/i, key: "user_preference" },
      { regex: /i like ([a-zA-Z0-9_\- ]+)/i, key: "user_likes" },
      { regex: /i work as (?:a|an) ([a-zA-Z0-9_\- ]+)/i, key: "user_occupation" },
      { regex: /my project is ([a-zA-Z0-9_\- ]+)/i, key: "current_project" },
    ];

    for (const p of patterns) {
      const match = userInput.match(p.regex);
      if (match && match[1]) {
        this.savePreference(p.key, match[1].trim(), 0.9);
      }
    }
  }

  public clearAll() {
    this.data = {
      conversations: [],
      preferences: [],
      emotionalStates: [],
      milestones: [],
      knowledge: [],
    };
    this.save();
  }
}

export const memoryStore = new MemoryStore();
