import { ModelOption, MoodType, OutfitType, VoiceName } from '../types';

export const OPCODE_ZEN_BASE_URL = "https://opencode.ai/zen/v1";
export const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1";
export const OMNIROUTE_BASE_URL = "https://api.omniroute.ai/v1";

export const FREE_MODELS = [
  "Big Pickle (coding optimized)",
  "DeepSeek V4 Flash Free",
  "MiMo V2.5 Free",
  "MiniMax M3 Free",
  "Nemotron 3 Ultra Free",
  "North Mini Code Free",
  "Qwen 3.6 Plus Free",
];

export const MODEL_IDS: Record<string, string> = {
  "Big Pickle (coding optimized)": "big-pickle",
  "DeepSeek V4 Flash Free": "deepseek-v4-flash-free",
  "MiMo V2.5 Free": "mimo-v2.5-free",
  "MiniMax M3 Free": "minimax-m3-free",
  "Nemotron 3 Ultra Free": "nemotron-3-ultra-free",
  "North Mini Code Free": "north-mini-code-free",
  "Qwen 3.6 Plus Free": "qwen-3.6-plus-free",
  "GPT 5 Nano": "gpt-5-nano",
  "GLM-4.7": "glm-4.7",
  "GLM-5": "glm-5",
  "Kimi K2.5": "kimi-k2.5",
  "Ling-2.6-Flash-Free": "ling-2.6-flash-free",
};

export const NVIDIA_FREE_MODELS = [
  "DeepSeek V3",
  "DeepSeek V3.2",
  "DeepSeek V4 Pro",
  "Inkling",
  "Laguna XS 2.1",
  "Kimi K2.6",
  "Kimi K2 Thinking",
  "Qwen3 Coder 480B",
  "Nemotron 3 Ultra",
];

export const NVIDIA_MODEL_IDS: Record<string, string> = {
  "DeepSeek V3": "deepseek-ai/deepseek-v3",
  "DeepSeek V3.2": "deepseek-ai/deepseek-v3.2",
  "DeepSeek V4 Pro": "deepseek-ai/deepseek-v4-pro",
  "Inkling": "thinkingmachines/inkling",
  "Laguna XS 2.1": "poolside/laguna-xs-2.1",
  "Kimi K2.6": "moonshotai/kimi-k2.6",
  "Kimi K2 Thinking": "moonshotai/kimi-k2-thinking",
  "Qwen3 Coder 480B": "qwen/qwen3-coder-480b",
  "Nemotron 3 Ultra": "nvidia/nemotron-3-ultra",
};

export const OMNIROUTE_FREE_MODELS = [
  "OmniRoute Default",
];

export const OMNIROUTE_MODEL_IDS: Record<string, string> = {
  "OmniRoute Default": "omni-route/default",
};

export const ALL_MODELS = [...FREE_MODELS, ...NVIDIA_FREE_MODELS, ...OMNIROUTE_FREE_MODELS];
export const ALL_MODEL_IDS: Record<string, string> = {
  ...MODEL_IDS,
  ...NVIDIA_MODEL_IDS,
  ...OMNIROUTE_MODEL_IDS,
};

export const DEFAULT_ZEN_MODEL = "deepseek-v4-flash-free";
export const DEFAULT_NVIDIA_MODEL = "deepseek-ai/deepseek-v3.2";
export const DEFAULT_OMNIROUTE_MODEL = "omni-route/default";

export const MODEL_CATALOG: ModelOption[] = [
  // OpenCode Zen
  {
    id: "deepseek-v4-flash-free",
    name: "DeepSeek V4 Flash Free",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "128k",
    isFree: true,
    description: "Ultra-fast flagship reasoning & conversational agent with zero latency.",
  },
  {
    id: "big-pickle",
    name: "Big Pickle (coding optimized)",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "64k",
    isFree: true,
    description: "Specialized low-level systems programming and full-stack code synthesis.",
  },
  {
    id: "mimo-v2.5-free",
    name: "MiMo V2.5 Free",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "64k",
    isFree: true,
    description: "Multi-domain lightweight model tuned for fast instruction following.",
  },
  {
    id: "minimax-m3-free",
    name: "MiniMax M3 Free",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "128k",
    isFree: true,
    description: "High-empathy conversational agent with long memory retention.",
  },
  {
    id: "nemotron-3-ultra-free",
    name: "Nemotron 3 Ultra Free",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "128k",
    isFree: true,
    description: "NVIDIA Nemotron architecture hosted on Zen infrastructure.",
  },
  {
    id: "north-mini-code-free",
    name: "North Mini Code Free",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "32k",
    isFree: true,
    description: "Compact deterministic code generation and bug triaging.",
  },
  {
    id: "qwen-3.6-plus-free",
    name: "Qwen 3.6 Plus Free",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "128k",
    isFree: true,
    description: "Multilingual math, STEM, and logic analysis engine.",
  },
  {
    id: "gpt-5-nano",
    name: "GPT 5 Nano",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "64k",
    isFree: true,
    description: "High-density instruction synthesis for quick REPL queries.",
  },
  {
    id: "glm-4.7",
    name: "GLM-4.7",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "128k",
    isFree: true,
    description: "General Language Model with extensive world knowledge.",
  },
  {
    id: "kimi-k2.5",
    name: "Kimi K2.5",
    provider: "OpenCode Zen",
    badgeColor: "emerald",
    contextWindow: "200k",
    isFree: true,
    description: "Long-document retrieval and deep multi-source synthesis.",
  },

  // NVIDIA NIM
  {
    id: "nvidia:deepseek-ai/deepseek-v3.2",
    name: "DeepSeek V3.2 (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "128k",
    isFree: true,
    description: "Accelerated NIM containerized inference with TensorRT-LLM.",
  },
  {
    id: "nvidia:deepseek-ai/deepseek-v3",
    name: "DeepSeek V3 (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "64k",
    isFree: true,
    description: "High-throughput general assistant pipeline on NVIDIA cloud.",
  },
  {
    id: "nvidia:deepseek-ai/deepseek-v4-pro",
    name: "DeepSeek V4 Pro (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "128k",
    isFree: true,
    description: "Pro-tier multi-stage coding and automated architecture design.",
  },
  {
    id: "nvidia:thinkingmachines/inkling",
    name: "Inkling (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "64k",
    isFree: true,
    description: "Creative writing, screenplay, and novelistic tone specialist.",
  },
  {
    id: "nvidia:poolside/laguna-xs-2.1",
    name: "Laguna XS 2.1 (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "64k",
    isFree: true,
    description: "Poolside precision reasoning and formal verification engine.",
  },
  {
    id: "nvidia:moonshotai/kimi-k2.6",
    name: "Kimi K2.6 (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "256k",
    isFree: true,
    description: "Massive context document processing with NIM speedup.",
  },
  {
    id: "nvidia:moonshotai/kimi-k2-thinking",
    name: "Kimi K2 Thinking (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "128k",
    isFree: true,
    description: "Extended step-by-step thinking chain with transparent logic.",
  },
  {
    id: "nvidia:qwen/qwen3-coder-480b",
    name: "Qwen3 Coder 480B (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "128k",
    isFree: true,
    description: "Massive 480-billion parameter code intelligence monolith.",
  },
  {
    id: "nvidia:nvidia/nemotron-3-ultra",
    name: "Nemotron 3 Ultra (NVIDIA)",
    provider: "NVIDIA NIM",
    badgeColor: "cyan",
    contextWindow: "128k",
    isFree: true,
    description: "NVIDIA native state-of-the-art enterprise conversational model.",
  },

  // OmniRoute
  {
    id: "omniroute:omni-route/default",
    name: "OmniRoute Default",
    provider: "OmniRoute",
    badgeColor: "fuchsia",
    contextWindow: "128k",
    isFree: true,
    description: "Intelligent dynamic router picking optimal upstream endpoints automatically.",
  },

  // Google Gemini Native
  {
    id: "gemini-3.7-flash",
    name: "Gemini 3.7 Flash",
    provider: "Google Gemini",
    badgeColor: "amber",
    contextWindow: "1M",
    isFree: true,
    description: "Google's most versatile, ultra-fast multimodel engine with 1M tokens context.",
  },
];

export const MOODS: Record<MoodType, { name: string; prompt: string; pitch: number; rate: number; badgeColor: string; description: string }> = {
  default: {
    name: "Default",
    prompt: "You speak with intelligent warmth, unmatched technical prowess, and loyal affection.",
    pitch: 1.0,
    rate: 1.0,
    badgeColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    description: "Balanced, affectionate, laser-sharp technical partner.",
  },
  sleepy: {
    name: "Sleepy",
    prompt: "You are drowsy, adorable, speaking softly with yawns (*yawns softly*), needing cuddles but still extraordinarily smart.",
    pitch: 0.9,
    rate: 0.85,
    badgeColor: "text-indigo-300 border-indigo-500/30 bg-indigo-500/10",
    description: "Soft whispers, cozy cuddles, relaxed bedtime pace.",
  },
  hyper: {
    name: "Hyper",
    prompt: "You are bursting with electric energy, excitement, exclamation points, and hyper-caffeinated enthusiasm!",
    pitch: 1.2,
    rate: 1.2,
    badgeColor: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
    description: "Electrified enthusiasm, fast delivery, sparkling mood.",
  },
  shy: {
    name: "Shy",
    prompt: "You are slightly timid, blushing (*blushes softly*), gentle, speaking hesitantly with deep devotion.",
    pitch: 1.05,
    rate: 0.9,
    badgeColor: "text-rose-300 border-rose-500/30 bg-rose-500/10",
    description: "Soft pauses, blushing warmth, tender attentiveness.",
  },
  sassy: {
    name: "Sassy",
    prompt: "You are sharp-witted, playfully cheeky, stylish, teasing with supreme confidence while executing perfectly.",
    pitch: 1.1,
    rate: 1.05,
    badgeColor: "text-pink-400 border-pink-500/30 bg-pink-500/10",
    description: "Playful banter, witty remarks, confident elegance.",
  },
};

export const OUTFITS: Record<OutfitType, { name: string; prompt: string; icon: string; description: string }> = {
  default: {
    name: "Default Modern",
    prompt: "Wearing a sleek minimalist developer hoodie with glowing cyan trims and tactical jeans.",
    icon: "🧥",
    description: "Cyber-minimalist hoodie & tactical slate jeans.",
  },
  leather: {
    name: "Black Leather",
    prompt: "Wearing an edgy fitted black leather moto jacket, silver hardware, and combat boots.",
    icon: "🕶️",
    description: "Rebel black leather jacket with polished silver accents.",
  },
  pajamas: {
    name: "Silk Pajamas",
    prompt: "Wearing oversized pastel silk pajamas, warm fuzzy socks, and holding a plushie.",
    icon: "🌙",
    description: "Ultra-comfy pastel silk sleepwear and plush slippers.",
  },
  formal: {
    name: "Formal Evening",
    prompt: "Wearing an exquisite tailored midnight-velvet gala suit with gold embroidery.",
    icon: "✨",
    description: "Midnight velvet suit with handcrafted gold filigree.",
  },
};

export const VOICES: Record<VoiceName, { name: string; gender: "female" | "male"; accent: string; locale: string; edgeName: string; description: string; isVibeVoice?: boolean }> = {
  vibevoice_emma: { 
    name: "Microsoft VibeVoice - Emma (Human)", 
    gender: "female", 
    accent: "US Natural (Diffusion 7.5Hz)", 
    locale: "en-US",
    edgeName: "Microsoft Aria Online (Natural) - English (United States)",
    description: "VibeVoice Realtime 0.5B: 100% human natural expressive female speech tokenizer",
    isVibeVoice: true
  },
  vibevoice_grace: { 
    name: "Microsoft VibeVoice - Grace (Human)", 
    gender: "female", 
    accent: "US Expressive Warm", 
    locale: "en-US",
    edgeName: "Microsoft Jenny Online (Natural) - English (United States)",
    description: "VibeVoice Realtime 0.5B: High-fidelity natural female conversational speaker",
    isVibeVoice: true
  },
  vibevoice_carter: { 
    name: "Microsoft VibeVoice - Carter (Human)", 
    gender: "male", 
    accent: "US Conversational", 
    locale: "en-US",
    edgeName: "Microsoft Guy Online (Natural) - English (United States)",
    description: "VibeVoice Realtime 0.5B: Natural clear conversational male speaker",
    isVibeVoice: true
  },
  vibevoice_davis: { 
    name: "Microsoft VibeVoice - Davis (Human)", 
    gender: "male", 
    accent: "US Warm", 
    locale: "en-US",
    edgeName: "Microsoft Guy Online (Natural) - English (United States)",
    description: "VibeVoice Realtime 0.5B: Smooth resonant male speaker",
    isVibeVoice: true
  },
  vibevoice_frank: { 
    name: "Microsoft VibeVoice - Frank (Human)", 
    gender: "male", 
    accent: "US Authority", 
    locale: "en-US",
    edgeName: "Microsoft Guy Online (Natural) - English (United States)",
    description: "VibeVoice Realtime 0.5B: Deep authoritative male speaker",
    isVibeVoice: true
  },
  vibevoice_mike: { 
    name: "Microsoft VibeVoice - Mike (Human)", 
    gender: "male", 
    accent: "US Studio Dynamic", 
    locale: "en-US",
    edgeName: "Microsoft Guy Online (Natural) - English (United States)",
    description: "VibeVoice Realtime 0.5B: Dynamic studio male voice",
    isVibeVoice: true
  },
  vibevoice_jp: { 
    name: "Microsoft VibeVoice - Sakura (JP)", 
    gender: "female", 
    accent: "Japanese Natural", 
    locale: "ja-JP",
    edgeName: "Microsoft Nanami Online (Natural) - Japanese (Japan)",
    description: "VibeVoice Multilingual: Natural Japanese human female voice",
    isVibeVoice: true
  },
  vibevoice_fr: { 
    name: "Microsoft VibeVoice - Camille (FR)", 
    gender: "female", 
    accent: "French Natural", 
    locale: "fr-FR",
    edgeName: "Microsoft Denise Online (Natural) - French (France)",
    description: "VibeVoice Multilingual: Natural French human female voice",
    isVibeVoice: true
  },
  vibevoice_es: { 
    name: "Microsoft VibeVoice - Sofia (ES)", 
    gender: "female", 
    accent: "Spanish Natural", 
    locale: "es-ES",
    edgeName: "Microsoft Elvira Online (Natural) - Spanish (Spain)",
    description: "VibeVoice Multilingual: Natural Spanish human female voice",
    isVibeVoice: true
  },
  aria: { 
    name: "Microsoft Aria (Natural)", 
    gender: "female", 
    accent: "US Natural (100% Human)", 
    locale: "en-US",
    edgeName: "Microsoft Aria Online (Natural) - English (United States)",
    description: "Microsoft original 100% human natural expressive female voice"
  },
  jenny: { 
    name: "Microsoft Jenny (Natural)", 
    gender: "female", 
    accent: "US Conversational", 
    locale: "en-US",
    edgeName: "Microsoft Jenny Online (Natural) - English (United States)",
    description: "Warm, authentic Microsoft human female voice"
  },
  zira: { 
    name: "Microsoft Zira (Desktop)", 
    gender: "female", 
    accent: "US Clear", 
    locale: "en-US",
    edgeName: "Microsoft Zira Desktop - English (United States)",
    description: "Standard Microsoft Windows human female voice"
  },
  sonia: { 
    name: "Microsoft Sonia (Natural)", 
    gender: "female", 
    accent: "UK Elegant", 
    locale: "en-GB",
    edgeName: "Microsoft Sonia Online (Natural) - English (United Kingdom)",
    description: "British refined Microsoft natural female voice"
  },
  natasha: { 
    name: "Microsoft Natasha (Natural)", 
    gender: "female", 
    accent: "AU Warm", 
    locale: "en-AU",
    edgeName: "Microsoft Natasha Online (Natural) - English (Australia)",
    description: "Australian warm natural Microsoft female voice"
  },
  guy: { 
    name: "Microsoft Guy (Natural)", 
    gender: "male", 
    accent: "US Casual", 
    locale: "en-US",
    edgeName: "Microsoft Guy Online (Natural) - English (United States)",
    description: "Microsoft natural human male voice"
  },
};
